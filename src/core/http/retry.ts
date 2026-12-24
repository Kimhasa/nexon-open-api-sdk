/**
 * 다시 시도하기 전에 기다릴 시간을 계산한다 (지수 백오프).
 *
 * `baseDelayMs * 2^(attempt - 1)` 에 0부터 `baseDelayMs` 까지의 무작위 시간을 더하고 30초를 넘지 않게 한다.
 * 무작위 시간은 여러 요청이 같은 순간에 다시 몰리지 않게 하려고 더한다.
 *
 * @param attempt - 몇 번째 재시도인지 (1부터 센다)
 * @param baseDelayMs - 첫 재시도의 기본 대기 시간 (밀리초)
 */
export function computeRetryDelay(attempt: number, baseDelayMs: number): number {
  const exponential = baseDelayMs * Math.pow(2, attempt - 1);
  const jitter = Math.random() * baseDelayMs;
  const delay = exponential + jitter;
  const MAX_DELAY_MS = 30_000;
  return Math.min(delay, MAX_DELAY_MS);
}

/**
 * 자동으로 다시 시도할 HTTP 상태인지 확인한다.
 *
 * 호출량 초과(429)와 서버 오류(500~599)만 다시 시도한다. 잘못된 입력은 다시 보내도 결과가 같으므로 바로 알린다.
 * HTTP 400으로 오는 게임 점검 중과 데이터 준비 중도 바로 알린다. 점검은 몇 초 안에 끝나지 않고,
 * 데이터 준비 중은 날짜를 잘못 넣었을 때도 오기 때문이다.
 */
export function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status < 600);
}

/**
 * 재시도를 위해 기다리는 최대 시간 (밀리초).
 *
 * 서버가 이보다 긴 `Retry-After` 를 보내면 기다리지 않고 에러를 던진다. 1시간 뒤 날짜가 오면 조회가 1시간 동안
 * 끝나지 않는 것처럼 보이기 때문이다. 기다릴 시간은 `NexonRateLimitError.retryAfterMs` 로 알려 준다.
 */
export const MAX_RETRY_AFTER_MS = 60_000;

// 'Fri, 25 Dec 2026 00:00:00 GMT' 와 예전 형식 'Friday, 25-Dec-26 00:00:00 GMT'
const HTTP_DATE_PATTERN = /^[A-Za-z]+, \d{1,2}[ -][A-Za-z]{3}[ -]\d{2,4} \d{2}:\d{2}:\d{2} GMT$/i;

/**
 * `Retry-After` 헤더 값을 대기 시간(밀리초)으로 바꾼다.
 *
 * 헤더는 초 숫자(`120`)와 HTTP 날짜(`Fri, 25 Dec 2026 00:00:00 GMT`) 두 형식으로 올 수 있다 (RFC 9110).
 * 읽을 수 없는 값은 `undefined` 로 돌려주어 호출한 쪽이 지수 백오프를 쓰게 한다.
 * NaN 을 그대로 대기 시간으로 쓰면 `setTimeout` 이 1ms 로 처리해 재시도 횟수를 대기 없이 다 써 버린다.
 *
 * @param header - 헤더 값. 헤더가 없으면 `null`
 * @param now - 남은 시간을 셀 기준 시각 (밀리초, 기본값은 현재 시각)
 * @returns 0 이상의 대기 시간 (밀리초). 헤더가 없거나 읽을 수 없으면 `undefined`
 *
 * @example
 * ```ts
 * parseRetryAfter('2'); // 2000
 * parseRetryAfter('Fri, 25 Dec 2026 00:00:00 GMT'); // 그 시각까지 남은 밀리초 (지났으면 0)
 * parseRetryAfter('soon'); // undefined
 * ```
 */
export function parseRetryAfter(
  header: string | null | undefined,
  now: number = Date.now(),
): number | undefined {
  const value = typeof header === 'string' ? header.trim() : '';
  if (value === '') return undefined;

  // 서버와 프록시가 헤더를 각각 붙이면 fetch 가 '60, 60' 으로 합친다. 가장 긴 값을 쓴다
  if (/^\d+(?:\.\d+)?(?:\s*,\s*\d+(?:\.\d+)?)*$/.test(value)) {
    // 서버가 알려 준 시간보다 일찍 재시도하지 않도록 올림한다
    const ms = Math.ceil(Math.max(...value.split(',').map(Number)) * 1000);
    return Number.isFinite(ms) ? ms : undefined;
  }

  // HTTP 날짜는 요일로 시작해 GMT 로 끝난다. 그 밖의 날짜 문자열은 Date.parse 가 실행 기기의 시간대로
  // 해석하거나 엔진마다 다르게 읽어서 기기마다 대기 시간이 달라지므로 읽지 않는다.
  if (!HTTP_DATE_PATTERN.test(value)) return undefined;
  const time = Date.parse(value);
  return Number.isFinite(time) ? Math.max(0, time - now) : undefined;
}

/** 지정한 시간(밀리초)만큼 기다린다. */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
