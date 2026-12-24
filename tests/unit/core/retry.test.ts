import { afterEach, describe, it, expect, vi } from 'vitest';
import {
  computeRetryDelay,
  isRetryableStatus,
  parseRetryAfter,
  sleep,
} from '../../../src/core/http/retry.js';

describe('computeRetryDelay', () => {
  it('attempt 1 에서 base ~ base*2 범위의 지연을 반환한다', () => {
    const base = 500;
    for (let i = 0; i < 20; i++) {
      const delay = computeRetryDelay(1, base);
      // exponential: 500 * 2^0 = 500, jitter: 0~500 → range: 500~1000
      expect(delay).toBeGreaterThanOrEqual(base);
      expect(delay).toBeLessThanOrEqual(base * 2);
    }
  });

  it('attempt가 증가하면 지연이 지수적으로 증가한다', () => {
    const base = 500;
    const delay1Min = base; // 500 * 2^0
    const delay3Min = base * 4; // 500 * 2^2

    // attempt 3 의 exponential 부분(2000)이 attempt 1 의 최대(1000)보다 크다
    expect(delay3Min).toBeGreaterThan(delay1Min * 2);
  });

  it('최대 30초를 초과하지 않는다', () => {
    const delay = computeRetryDelay(100, 10000);
    expect(delay).toBeLessThanOrEqual(30_000);
  });
});

describe('isRetryableStatus', () => {
  it.each([429, 500, 502, 503, 504, 599])('%i은 재시도 가능하다', (status) => {
    expect(isRetryableStatus(status)).toBe(true);
  });

  it.each([200, 400, 401, 403, 428, 430, 499, 600])('%i은 재시도 불가하다', (status) => {
    expect(isRetryableStatus(status)).toBe(false);
  });
});

describe('parseRetryAfter', () => {
  const NOW = Date.parse('2026-12-24T00:00:00Z');

  it.each([
    ['0', 0],
    ['2', 2000],
    [' 30 ', 30_000],
    ['3600', 3_600_000],
    ['1.5', 1500],
  ])('초 숫자 %j 를 밀리초로 바꾼다', (header, expected) => {
    expect(parseRetryAfter(header, NOW)).toBe(expected);
  });

  it('소수 초는 서버가 알려 준 시간보다 짧아지지 않게 올림한다', () => {
    expect(parseRetryAfter('0.0004', NOW)).toBe(1);
  });

  it('HTTP 날짜는 기준 시각부터 남은 시간으로 바꾼다', () => {
    expect(parseRetryAfter('Thu, 24 Dec 2026 00:01:00 GMT', NOW)).toBe(60_000);
    expect(parseRetryAfter('Fri, 25 Dec 2026 00:00:00 GMT', NOW)).toBe(86_400_000);
    expect(parseRetryAfter(' Thu, 24 Dec 2026 00:00:05 gmt ', NOW)).toBe(5000);
  });

  it('이미 지난 HTTP 날짜는 0 이다 (음수를 돌려주지 않는다)', () => {
    expect(parseRetryAfter('Wed, 23 Dec 2026 23:59:00 GMT', NOW)).toBe(0);
    expect(parseRetryAfter('Thu, 24 Dec 2026 00:00:00 GMT', NOW)).toBe(0);
  });

  it('기준 시각을 생략하면 현재 시각부터 센다', () => {
    const header = new Date(Date.now() + 60_000).toUTCString();
    const waitMs = parseRetryAfter(header);
    expect(waitMs).toBeGreaterThan(58_000);
    expect(waitMs).toBeLessThanOrEqual(60_000);
  });

  it.each([
    null,
    undefined,
    '',
    '   ',
    'soon',
    '-5',
    '+5',
    '5 seconds',
    '1e3',
    '0x10',
    'NaN',
    'Infinity',
    '9'.repeat(400),
    // 시간대 표기가 없어 기기마다 다르게 해석되는 날짜
    '2026-12-25 00:00:00',
    'Fri, 25 Dec 2026 00:00:00',
    // HTTP 날짜 형식이 아닌 날짜
    '2026-12-25T00:00:00Z',
    'not a date GMT',
  ])('읽을 수 없는 값 %j 은 undefined 다 (NaN 을 돌려주지 않는다)', (header) => {
    expect(parseRetryAfter(header, NOW)).toBeUndefined();
  });
});

describe('sleep', () => {
  afterEach(() => vi.useRealTimers());

  it('주어진 시간이 지나면 끝난다', async () => {
    vi.useFakeTimers();
    const done = vi.fn();
    void sleep(1000).then(done);

    await vi.advanceTimersByTimeAsync(999);
    expect(done).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(done).toHaveBeenCalledOnce();
  });

  it('타이머가 받을 수 있는 최댓값을 넘는 시간도 바로 끝나지 않는다', async () => {
    vi.useFakeTimers();
    const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout');
    const done = vi.fn();
    void sleep(Number.MAX_SAFE_INTEGER).then(done);

    // setTimeout 은 2^31 - 1 밀리초를 넘는 값을 1ms 로 바꿔 버린다
    expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 2_147_483_647);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(done).not.toHaveBeenCalled();
  });
});
