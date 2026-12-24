import { NEXON_ERROR_CODES } from '../errors/error-codes.js';
import { NexonBadRequestError } from '../errors/NexonBadRequestError.js';

/** Report a validation failure before sending an API request. */
export function invalidInput(message: string, hint?: string): never {
  throw new NexonBadRequestError(hint ? `${message} ${hint}` : message, {
    code: NEXON_ERROR_CODES.BAD_REQUEST,
  });
}

export function assertNonEmptyString(
  value: unknown,
  name: string,
  hint?: string,
  trimMode: 'string' | 'trim-truthy' | 'trim-not-empty' = 'string',
): void {
  // Some existing endpoints call trim() directly. Preserve their checks for JavaScript callers.
  if (trimMode !== 'string' || typeof value === 'string') {
    try {
      const trimmed = (value as string).trim();
      if (trimMode === 'trim-truthy' ? Boolean(trimmed) : trimmed !== '') return;
    } catch {
      // Unsupported JavaScript input is reported with the same public error as a blank value.
    }
  }
  invalidInput(
    `${name} 값이 비어 있거나 문자열이 아닙니다.`,
    hint ?? '비어 있지 않은 문자열을 입력하세요.',
  );
}

export function assertOneOf<T extends string | number>(
  value: unknown,
  allowed: readonly T[],
  name: string,
  hint?: string,
): asserts value is T {
  if (!(allowed as readonly unknown[]).includes(value)) {
    const choices = allowed.map((choice) => JSON.stringify(choice)).join(', ');
    invalidInput(`${name} 값이 허용 목록에 없습니다. ${choices} 중 하나를 입력하세요.`, hint);
  }
}

interface IntegerOptions {
  readonly min?: number;
  readonly max?: number;
  readonly safe?: boolean;
  readonly hint?: string;
}

/** Use safe only for endpoints that already require a safe integer. */
export function assertInteger(
  value: unknown,
  name: string,
  { min = -Infinity, max = Infinity, safe = false, hint }: IntegerOptions = {},
): asserts value is number {
  const isInteger = safe ? Number.isSafeInteger : Number.isInteger;
  if (typeof value !== 'number' || !isInteger(value) || value < min || value > max) {
    const bounds = [min === -Infinity ? '' : `${min} 이상`, max === Infinity ? '' : `${max} 이하`]
      .filter(Boolean)
      .join(' ');
    const expected = [bounds, safe ? '안전한 정수' : '정수'].filter(Boolean).join(' ');
    invalidInput(`${name} 값이 올바르지 않습니다. ${expected}를 입력하세요.`, hint);
  }
}

/**
 * 날짜가 조회할 수 있는 기간 안에 있는지 확인한다.
 *
 * 세 날짜 모두 이미 `YYYY-MM-DD` 형식으로 확인된 값이어야 한다 (문자열 순서로 비교한다).
 * 시작일과 종료일도 기간에 포함한다.
 *
 * @param date - 확인할 날짜
 * @param min - 조회할 수 있는 첫 날짜
 * @param max - 조회할 수 있는 마지막 날짜
 * @param hint - 고치는 방법을 덧붙일 문장
 * @param language - 영어로 안내하는 게임(MapleStorySEA 등)은 `'en'` 을 넘긴다. 생략하면 한국어로 안내한다
 * @throws {NexonBadRequestError} 날짜가 기간 밖일 때 (`OPENAPI00004`)
 *
 * @example
 * ```ts
 * assertDateInRange('2026-01-02', '2025-10-14', '2026-01-01');
 * // NexonBadRequestError: date 값 "2026-01-02"은 조회할 수 없는 날짜입니다. 2025-10-14부터 2026-01-01까지의 날짜를 입력하세요.
 * ```
 */
export function assertDateInRange(
  date: string,
  min: string,
  max: string,
  hint?: string,
  language?: 'en',
): void {
  if (date < min || date > max) {
    invalidInput(
      language === 'en'
        ? `date "${date}" is out of range. Enter a date from ${min} through ${max}.`
        : `date 값 "${date}"은 조회할 수 없는 날짜입니다. ${min}부터 ${max}까지의 날짜를 입력하세요.`,
      hint,
    );
  }
}
