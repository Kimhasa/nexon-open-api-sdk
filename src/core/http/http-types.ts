import type { ShapeMismatch } from '../validation/response-shape.js';

/** `new NexonClient({ ... })` 에 넣는 설정. */
export interface HttpClientConfig {
  /** NEXON Open API에서 발급받은 API Key. 게임마다 따로 발급되므로 조회할 게임의 것을 넣는다. */
  readonly apiKey: string;

  /**
   * 응답을 기다리는 최대 시간 (밀리초). 넘기면 요청을 끊고 에러를 던진다.
   * @default 10_000
   */
  readonly timeoutMs?: number | undefined;

  /**
   * 자동으로 다시 시도하는 최대 횟수. 429(호출량 초과)와 5xx(서버 오류) 응답에 적용한다.
   * @default 3
   */
  readonly maxRetries?: number | undefined;

  /**
   * 첫 재시도 전에 기다리는 기본 시간 (밀리초).
   * 다음 재시도부터 두 배씩 늘리고, 매번 무작위 시간을 조금 더한다. 서버가 `Retry-After` 를 보내면 그 시간을 따른다.
   * @default 500
   */
  readonly retryBaseDelayMs?: number | undefined;

  /**
   * 기본 디버그 로거를 켠다. 요청, 응답, 재시도, 응답 구조 불일치를 콘솔에 출력한다.
   *
   * `logger` 와 함께 주면 `logger` 에 있는 함수가 그 이벤트의 기본 출력을 대신한다.
   *
   * @example
   * ```ts
   * import { maskIdentifiers, NexonClient } from 'nexon-open-api';
   *
   * const apiKey = '발급받은-메이플스토리-키';
   *
   * // 간단 디버그
   * new NexonClient({ apiKey, debug: true });
   *
   * // 직접 만든 로거에서 요청 URL을 출력할 때는 maskIdentifiers()로 식별자를 가린다
   * new NexonClient({
   *   apiKey,
   *   logger: { onRequest: ({ url }) => console.debug(maskIdentifiers(url)) },
   * });
   * ```
   */
  readonly debug?: boolean | undefined;

  /**
   * 요청, 응답, 재시도, 응답 구조 불일치를 받아 처리할 함수 묶음.
   *
   * `debug: true` 와 함께 줄 수 있다. 여기서 준 함수는 그 이벤트의 기본 디버그 출력을 대신하고,
   * 주지 않은 이벤트는 기본 디버그 출력을 그대로 쓴다.
   *
   * @example
   * ```ts
   * import { maskIdentifiers, NexonClient } from 'nexon-open-api';
   *
   * // 요청과 응답은 기본 디버그 출력으로 콘솔에 남기고, 응답 구조 불일치만 직접 받는다
   * const client = new NexonClient({
   *   apiKey: '발급받은-메이플스토리-키',
   *   debug: true,
   *   responseValidation: true,
   *   logger: {
   *     onResponseShapeMismatch: ({ url, missingKeys }) =>
   *       console.error('응답에서 빠진 항목:', maskIdentifiers(url), missingKeys),
   *   },
   * });
   * ```
   */
  readonly logger?: Partial<HttpLogger> | undefined;

  /**
   * 넥슨 응답의 구조가 SDK가 아는 것과 다르면 알려 준다.
   *
   * 응답의 최상위 키와 타입만 비교한다. 다른 점은 `debug: true` 의 콘솔 출력이나
   * `logger.onResponseShapeMismatch` 로 알리고, 에러를 던지지 않고 응답도 그대로 돌려준다.
   * 게임 업데이트로 응답 필드가 바뀌었는지 일찍 알아차리고 싶을 때 켠다.
   *
   * @default false
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({
   *   apiKey: '발급받은-메이플스토리-키',
   *   debug: true,
   *   responseValidation: true,
   * });
   * ```
   */
  readonly responseValidation?: boolean | undefined;
}

/**
 * `HttpClient.get()` 의 요청별 옵션.
 *
 * 클라이언트에 준 설정(타임아웃, 재시도, 로거, 인터셉터)은 그대로 적용하고, 이 요청 한 건의 헤더만 바꾼다.
 *
 * @example
 * ```ts
 * // 기본 API Key 헤더를 빼고 다른 인증 헤더로 보낸다
 * await http.get<{ ouid: string }>(url, undefined, undefined, {
 *   headers: { 'x-nxopen-api-key': undefined, 'x-nxopen-legacy-api-key': legacyApiKey },
 * });
 * ```
 */
export interface HttpRequestOptions {
  /**
   * 이 요청에만 적용할 헤더.
   *
   * - 기본 헤더(`x-nxopen-api-key`, `Accept`)에 더하고, 같은 이름이면 덮어쓴다.
   * - 값이 `undefined` 면 그 이름의 기본 헤더를 뺀다.
   * - 이름은 대소문자를 구분하지 않고 비교한다.
   */
  readonly headers?: Readonly<Record<string, string | undefined>> | undefined;
}

/** 요청을 보내기 전에 부르는 함수. 돌려준 값으로 요청을 보내므로 URL이나 헤더를 바꿀 수 있다. */
export type RequestInterceptor = (
  request: HttpRequestInfo,
) => HttpRequestInfo | Promise<HttpRequestInfo>;

/** 응답을 받은 뒤 부르는 함수. 상태 코드와 걸린 시간을 기록할 때 쓴다. 응답 본문은 받지 않는다. */
export type ResponseInterceptor = (response: HttpResponseInfo) => void | Promise<void>;

/** 다시 시도하려고 기다리기 직전에 부르는 함수. */
export type RetryInterceptor = (info: HttpRetryInfo) => void | Promise<void>;

/** 보내려는 요청의 정보. `logger.onRequest` 와 요청 인터셉터가 받는다. */
export interface HttpRequestInfo {
  /** 쿼리까지 붙은 전체 URL. 식별자(ocid 등)가 들어 있으므로 로그에는 `maskIdentifiers()` 로 가려서 남긴다. */
  readonly url: string;
  readonly method: string;
  /** 요청 헤더. API Key가 들어 있으므로 로그에 남기지 않는다. */
  readonly headers: Record<string, string>;
  /** URL에 붙인 쿼리 파라미터. 없으면 `undefined` 다. */
  readonly params?: Record<string, string> | undefined;
}

/** 받은 응답의 정보. `logger.onResponse` 와 응답 인터셉터가 받는다. */
export interface HttpResponseInfo {
  readonly request: HttpRequestInfo;
  /** HTTP 상태 코드 */
  readonly status: number;
  /** 요청을 보내고 응답이 오기 시작할 때까지 걸린 시간 (밀리초) */
  readonly durationMs: number;
}

/** 자동 재시도의 정보. `logger.onRetry` 와 재시도 인터셉터가 받는다. */
export interface HttpRetryInfo {
  readonly request: HttpRequestInfo;
  /** 몇 번째 재시도인지 (1부터 센다) */
  readonly attempt: number;
  /** 최대 재시도 횟수 */
  readonly maxRetries: number;
  /** 다시 시도하기 전에 기다릴 시간 (밀리초) */
  readonly waitMs: number;
  /** 다시 시도하는 이유 (예: `HTTP 429`) */
  readonly reason: string;
}

/** 요청, 응답, 재시도, 응답 구조 불일치를 받는 함수 묶음. `logger` 옵션에 필요한 것만 골라 넣는다. */
export interface HttpLogger {
  onRequest: (info: HttpRequestInfo) => void;
  onResponse: (info: HttpResponseInfo) => void;
  onRetry: (info: HttpRetryInfo) => void;
  /** 응답 구조가 SDK가 아는 것과 다를 때 부른다. `responseValidation: true` 일 때만 동작한다. */
  onResponseShapeMismatch?: ((mismatch: ShapeMismatch) => void) | undefined;
}
