import { classifyError } from '../errors/classify-error.js';
import type { NexonErrorPayload } from '../errors/NexonError.js';
import { NexonError } from '../errors/NexonError.js';
import { invalidInput } from '../validation/input.js';
import { validateShape } from '../validation/response-shape.js';
import type { ShapeDescriptor, ShapeMismatch } from '../validation/response-shape.js';
import { maskIdentifiers, readableUrl } from './mask.js';
import {
  computeRetryDelay,
  isRetryableStatus,
  MAX_RETRY_AFTER_MS,
  parseRetryAfter,
  sleep,
} from './retry.js';
import type {
  HttpClientConfig,
  HttpLogger,
  HttpRequestInfo,
  HttpRequestOptions,
  RequestInterceptor,
  ResponseInterceptor,
  RetryInterceptor,
} from './http-types.js';

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_MAX_RETRIES = 3;
const DEFAULT_RETRY_BASE_DELAY_MS = 500;

/**
 * NEXON Open API에 요청을 보내는 HTTP 클라이언트.
 *
 * - Node.js 18 이상에 들어 있는 `fetch` 를 쓴다
 * - `timeoutMs` 안에 응답을 받지 못하면 요청을 끊는다
 * - 429(호출량 초과)와 5xx(서버 오류) 응답은 간격을 늘려 가며 자동으로 다시 시도한다
 * - 요청, 응답, 재시도에 인터셉터를 붙일 수 있다
 *
 * 보통은 직접 만들지 않고 `NexonClient` 를 쓴다. 게임 하나의 클라이언트만 따로 만들 때 생성자에 넣는다.
 */
export class HttpClient {
  private readonly apiKey: string;
  private readonly timeoutMs: number;
  private readonly maxRetries: number;
  private readonly retryBaseDelayMs: number;
  private readonly responseValidation: boolean;
  private readonly logger: Partial<HttpLogger> | undefined;

  private readonly requestInterceptors: RequestInterceptor[] = [];
  private readonly responseInterceptors: ResponseInterceptor[] = [];
  private readonly retryInterceptors: RetryInterceptor[] = [];

  /**
   * @param config - API Key와 타임아웃, 재시도, 로그 설정
   * @throws {NexonBadRequestError} `apiKey` 가 없거나 공백뿐일 때 (`OPENAPI00004`)
   */
  constructor(config: HttpClientConfig) {
    // JavaScript에서는 타입과 달리 undefined 가 올 수 있다 (process.env 값이 없을 때)
    const apiKey: unknown = (config as HttpClientConfig | undefined)?.apiKey;
    if (typeof apiKey !== 'string' || apiKey.trim() === '') {
      invalidInput(
        'API Key가 비어 있습니다.',
        '.env 파일에 NEXON_API_KEY=발급받은_키 를 적고 node --env-file=.env 로 실행했는지, ' +
          '코드의 process.env 이름과 .env 의 이름이 같은지 확인해 주세요. ' +
          'API Key는 https://openapi.nexon.com/ 에 로그인해 애플리케이션을 등록하면 발급됩니다 (게임마다 따로 발급).',
      );
    }
    // 보내는 값은 다듬지 않는다. 앞뒤 공백이 섞인 API Key는 서버의 OPENAPI00005 안내로 알린다
    this.apiKey = apiKey;
    this.timeoutMs = config.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    this.maxRetries = config.maxRetries ?? DEFAULT_MAX_RETRIES;
    this.retryBaseDelayMs = config.retryBaseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;
    this.responseValidation = config.responseValidation ?? false;

    // debug 가 켜졌다고 logger 를 통째로 버리면 onResponseShapeMismatch 같은 사용자 함수가 불리지 않는다.
    // 그래서 사용자가 준 함수만 그 이벤트의 기본 디버그 출력을 대신하게 한다
    this.logger = config.debug === true ? withDebugDefaults(config.logger) : config.logger;
  }

  /**
   * 요청 인터셉터를 추가한다. 요청을 보내기 전에 추가한 순서대로 실행한다.
   */
  addRequestInterceptor(fn: RequestInterceptor): void {
    this.requestInterceptors.push(fn);
  }

  /**
   * 응답 인터셉터를 추가한다. 응답을 받을 때마다 추가한 순서대로 실행한다.
   */
  addResponseInterceptor(fn: ResponseInterceptor): void {
    this.responseInterceptors.push(fn);
  }

  /**
   * 재시도 인터셉터를 추가한다. 다시 시도하려고 기다리기 직전에 추가한 순서대로 실행한다.
   */
  addRetryInterceptor(fn: RetryInterceptor): void {
    this.retryInterceptors.push(fn);
  }

  /**
   * GET 요청을 보내고 JSON 응답을 돌려준다.
   *
   * @param url - 쿼리를 뺀 전체 URL
   * @param params - URL 쿼리 파라미터. 값이 `undefined` 나 `null` 인 항목은 보내지 않는다
   * @param shape - 응답에 있어야 할 최상위 키와 타입. `responseValidation: true` 일 때만 검사한다
   * @param options - 요청별 옵션. `headers` 로 이 요청의 헤더를 추가하거나 덮어쓰거나 제거한다.
   *   인터셉터, 재시도, 타임아웃, 로거, 응답 구조 검사는 옵션과 무관하게 똑같이 적용된다
   * @throws {NexonError} 넥슨이 에러를 돌려주면 에러 코드에 맞는 하위 클래스로 던진다. 타임아웃, 네트워크 오류,
   *   본문이 JSON이 아닌 성공 응답은 `NexonError` 그대로 던진다
   *
   * @example
   * ```ts
   * // 기본 호출: x-nxopen-api-key 가 자동으로 붙는다
   * const basic = await http.get<CharacterBasic>(url, { ocid }, CHARACTER_BASIC_SHAPE);
   *
   * // 요청별 헤더: 기본 API Key 헤더를 제거하고 다른 인증 헤더를 보낸다
   * const { ouid } = await http.get<{ ouid: string }>(url, undefined, OUID_SHAPE, {
   *   headers: { 'x-nxopen-api-key': undefined, 'x-nxopen-legacy-api-key': legacyApiKey },
   * });
   * ```
   */
  async get<T>(
    url: string,
    params?: Record<string, string | number | boolean | null | undefined>,
    shape?: ShapeDescriptor,
    options?: HttpRequestOptions,
  ): Promise<T> {
    const cleanedParams = cleanParams(params);
    const fullUrl = buildUrl(url, cleanedParams);

    let requestInfo: HttpRequestInfo = {
      url: fullUrl,
      method: 'GET',
      headers: mergeHeaders(
        {
          'x-nxopen-api-key': this.apiKey,
          Accept: 'application/json',
        },
        options?.headers,
      ),
      params: cleanedParams,
    };

    for (const interceptor of this.requestInterceptors) {
      requestInfo = await interceptor(requestInfo);
    }

    this.logger?.onRequest?.(requestInfo);

    return this.executeWithRetry<T>(requestInfo, shape, 0);
  }

  private async executeWithRetry<T>(
    requestInfo: HttpRequestInfo,
    shape: ShapeDescriptor | undefined,
    attempt: number,
  ): Promise<T> {
    const startTime = Date.now();

    let response: Response;
    try {
      response = await fetch(requestInfo.url, {
        method: requestInfo.method,
        headers: requestInfo.headers,
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (err) {
      throw this.transportError(err);
    }

    const durationMs = Date.now() - startTime;
    const responseInfo = {
      request: requestInfo,
      status: response.status,
      durationMs,
    };

    for (const interceptor of this.responseInterceptors) {
      await interceptor(responseInfo);
    }

    this.logger?.onResponse?.(responseInfo);

    if (response.ok) {
      const data = await this.readJsonBody(response);

      if (this.responseValidation && shape) {
        const mismatch = validateShape(requestInfo.url, data, shape);
        if (mismatch) {
          this.logger?.onResponseShapeMismatch?.(mismatch);
        }
      }

      return data as T;
    }

    let payload: NexonErrorPayload | undefined;
    try {
      payload = (await response.json()) as NexonErrorPayload;
    } catch {
      // 에러 응답의 본문이 JSON이 아니어도 HTTP 상태만으로 분류할 수 있다
    }

    // 초 숫자와 HTTP 날짜를 모두 읽는다. 읽을 수 없으면 undefined 라서 아래에서 지수 백오프를 쓴다
    const retryAfterMs = parseRetryAfter(response.headers.get('Retry-After'));

    // 서버가 너무 오래 기다리라고 하면 재시도하지 않고 바로 알린다
    const waitable = (retryAfterMs ?? 0) <= MAX_RETRY_AFTER_MS;

    if (isRetryableStatus(response.status) && attempt < this.maxRetries && waitable) {
      const waitMs = retryAfterMs ?? computeRetryDelay(attempt + 1, this.retryBaseDelayMs);
      const retryInfo = {
        request: requestInfo,
        attempt: attempt + 1,
        maxRetries: this.maxRetries,
        waitMs,
        reason: `HTTP ${response.status}`,
      };

      for (const interceptor of this.retryInterceptors) {
        await interceptor(retryInfo);
      }

      this.logger?.onRetry?.(retryInfo);

      await sleep(waitMs);
      return this.executeWithRetry<T>(requestInfo, shape, attempt + 1);
    }

    throw classifyError(response.status, payload, retryAfterMs, { url: requestInfo.url });
  }

  /**
   * 성공 응답의 본문을 JSON 으로 읽는다.
   *
   * 헤더가 온 뒤에도 본문을 받는 중에 타임아웃이 나거나 연결이 끊길 수 있고,
   * 중간 장비가 200 과 함께 HTML 이나 빈 본문을 돌려줄 수도 있다.
   * 이때 나오는 DOMException, SyntaxError 를 그대로 두면 사용자의 `err instanceof NexonError` 분기를 지나치므로 NexonError 로 바꾼다.
   */
  private async readJsonBody(response: Response): Promise<unknown> {
    try {
      return (await response.json()) as unknown;
    } catch (err) {
      if (errorName(err) === 'SyntaxError') {
        throw new NexonError(
          `응답 본문을 JSON으로 읽을 수 없습니다 (HTTP ${response.status}).\n` +
            '→ NEXON Open API가 JSON이 아닌 응답을 돌려줬습니다. 잠시 뒤 다시 조회해 주세요. ' +
            '계속되면 프록시나 보안 프로그램이 응답을 바꾸고 있지 않은지 확인해 주세요.',
          { status: response.status, cause: err },
        );
      }
      throw this.transportError(err);
    }
  }

  /** fetch 와 본문 읽기에서 난 타임아웃, 네트워크 오류를 NexonError 로 바꾼다. */
  private transportError(err: unknown): NexonError {
    if (errorName(err) === 'TimeoutError') {
      return new NexonError(
        `요청 타임아웃 (${this.timeoutMs}ms)\n→ timeoutMs 옵션을 늘리거나 네트워크를 확인해 주세요.`,
        { cause: err },
      );
    }
    return new NexonError(`네트워크 오류: ${err instanceof Error ? err.message : String(err)}`, {
      cause: err,
    });
  }
}

/**
 * 던져진 값의 `name` 을 읽는다.
 *
 * `instanceof` 대신 이름으로 구분한다. 테스트 러너나 fetch 폴리필이 다른 실행 영역의 에러를 던지면
 * `instanceof SyntaxError` 가 false 가 되기 때문이다.
 */
function errorName(err: unknown): string | undefined {
  if (typeof err !== 'object' || err === null) return undefined;
  const name: unknown = (err as { name?: unknown }).name;
  return typeof name === 'string' ? name : undefined;
}

/**
 * 기본 디버그 로거에 사용자 로거를 겹친다. 사용자가 함수를 준 이벤트만 사용자 쪽으로 보낸다.
 *
 * 객체 전개(`{ ...custom }`)를 쓰지 않는 이유는 두 가지다. 클래스 인스턴스로 만든 로거는 메서드가
 * 프로토타입에 있어 전개하면 사라지고, `{ onRequest: undefined }` 처럼 값이 비어 있는 항목은 기본 출력을 지운다.
 * 사용자 함수는 `custom` 을 거쳐 불러 `this` 를 지킨다.
 */
function withDebugDefaults(custom: Partial<HttpLogger> | undefined): Partial<HttpLogger> {
  if (!custom) return defaultDebugLogger;
  const merged: Partial<HttpLogger> = { ...defaultDebugLogger };
  if (typeof custom.onRequest === 'function') {
    merged.onRequest = (info) => custom.onRequest?.(info);
  }
  if (typeof custom.onResponse === 'function') {
    merged.onResponse = (info) => custom.onResponse?.(info);
  }
  if (typeof custom.onRetry === 'function') {
    merged.onRetry = (info) => custom.onRetry?.(info);
  }
  if (typeof custom.onResponseShapeMismatch === 'function') {
    merged.onResponseShapeMismatch = (mismatch) => custom.onResponseShapeMismatch?.(mismatch);
  }
  return merged;
}

/**
 * 기본 헤더에 요청별 헤더를 합친다.
 *
 * HTTP 헤더 이름은 대소문자를 구분하지 않으므로, 표기가 달라도 같은 헤더로 보고
 * 기본값을 먼저 지운 뒤 덮어쓴다 (`accept` 와 `Accept` 가 함께 나가지 않게 한다).
 * 값이 `undefined` 면 지우기만 한다.
 */
function mergeHeaders(
  base: Record<string, string>,
  overrides: Readonly<Record<string, string | undefined>> | undefined,
): Record<string, string> {
  if (!overrides) return base;
  const merged = { ...base };
  for (const [name, value] of Object.entries(overrides)) {
    const lower = name.toLowerCase();
    for (const existing of Object.keys(merged)) {
      if (existing.toLowerCase() === lower) delete merged[existing];
    }
    if (value !== undefined) merged[name] = value;
  }
  return merged;
}

function buildUrl(baseUrl: string, params?: Record<string, string>): string {
  if (!params || Object.keys(params).length === 0) return baseUrl;
  const qs = new URLSearchParams(params).toString();
  return `${baseUrl}?${qs}`;
}

/**
 * undefined 와 null 인 항목을 빼고 나머지 값을 문자열로 바꾼다.
 *
 * null 을 `String(null)` 로 바꾸면 쿼리에 문자열 "null" 이 실려 서버가 엉뚱한 값을 조회한다.
 * JavaScript 사용자는 "값 없음"을 null 로 넘기는 일이 흔하므로 undefined 와 똑같이 뺀다.
 */
function cleanParams(
  params?: Record<string, string | number | boolean | null | undefined>,
): Record<string, string> | undefined {
  if (!params) return undefined;
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) {
      result[key] = String(value);
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

/** `debug: true` 일 때 쓰는 기본 콘솔 로거. URL의 식별자는 가려서 출력한다. */
const defaultDebugLogger: Partial<HttpLogger> = {
  onRequest: (info) => {
    console.debug(`[nexon-sdk] → ${info.method} ${readableUrl(maskIdentifiers(info.url))}`);
  },
  onResponse: (info) => {
    console.debug(`[nexon-sdk] ← ${info.status} (${info.durationMs}ms)`);
  },
  onRetry: (info) => {
    console.debug(
      `[nexon-sdk] ↩ retry #${info.attempt}/${info.maxRetries} after ${info.waitMs}ms (${info.reason})`,
    );
  },
  onResponseShapeMismatch: (mismatch: ShapeMismatch) => {
    const parts: string[] = [];
    if (mismatch.missingKeys.length > 0) {
      parts.push(`missing keys: [${mismatch.missingKeys.join(', ')}]`);
    }
    if (mismatch.unexpectedKeys.length > 0) {
      parts.push(`unexpected keys: [${mismatch.unexpectedKeys.join(', ')}]`);
    }
    if (mismatch.typeMismatches.length > 0) {
      parts.push(
        `type mismatches: ${mismatch.typeMismatches
          .map((m) => `${m.key}: expected ${m.expected}, got ${m.actual}`)
          .join('; ')}`,
      );
    }
    console.warn(
      `[nexon-sdk] ⚠ Response shape mismatch for ${readableUrl(maskIdentifiers(mismatch.url))}\n  ${parts.join('\n  ')}`,
    );
  },
};
