import { NEXON_ERROR_CODES } from '../errors/error-codes.js';
import { NexonBadRequestError } from '../errors/NexonBadRequestError.js';

/** 요청을 보내기 전에 잘못된 입력을 `NexonBadRequestError`(`OPENAPI00004`)로 알린다. */
export function invalidInput(message: string, hint?: string): never {
  throw new NexonBadRequestError(hint ? `${message} ${hint}` : message, {
    code: NEXON_ERROR_CODES.BAD_REQUEST,
  });
}

/**
 * 값이 비어 있지 않은 문자열인지 확인한다.
 *
 * `trimMode` 의 기본값은 문자열이 아닌 값을 모두 거부한다. 나머지 두 방식은 값의 `trim()` 결과만 본다.
 */
export function assertNonEmptyString(
  value: unknown,
  name: string,
  hint?: string,
  trimMode: 'string' | 'trim-truthy' | 'trim-not-empty' = 'string',
): void {
  // trim() 을 직접 부르던 기존 메서드의 판정을 JavaScript 호출에서도 그대로 지킨다
  if (trimMode !== 'string' || typeof value === 'string') {
    try {
      const trimmed = (value as string).trim();
      if (trimMode === 'trim-truthy' ? Boolean(trimmed) : trimmed !== '') return;
    } catch {
      // trim() 이 없는 값도 빈 값과 같은 에러로 알린다
    }
  }
  invalidInput(
    `${name} 값이 비어 있거나 문자열이 아닙니다.`,
    hint ?? '비어 있지 않은 문자열을 입력해 주세요.',
  );
}

/** 값이 허용 목록에 있는지 확인한다. 에러 메시지에 고를 수 있는 값을 모두 보여 준다. */
export function assertOneOf<T extends string | number>(
  value: unknown,
  allowed: readonly T[],
  name: string,
  hint?: string,
): asserts value is T {
  if (!(allowed as readonly unknown[]).includes(value)) {
    const choices = allowed.map((choice) => JSON.stringify(choice)).join(', ');
    invalidInput(`${name} 값이 허용 목록에 없습니다. ${choices} 중 하나를 입력해 주세요.`, hint);
  }
}

interface IntegerOptions {
  readonly min?: number;
  readonly max?: number;
  readonly safe?: boolean;
  readonly hint?: string;
}

/** 값이 범위 안의 정수인지 확인한다. `safe` 는 안전한 정수만 받던 메서드에만 켠다. */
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
    invalidInput(`${name} 값이 올바르지 않습니다. ${expected}를 입력해 주세요.`, hint);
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
 * @param hint - 안내 뒤에 덧붙일 고치는 방법
 * @param language - 영어로 안내하는 게임(MapleStorySEA 등)은 `'en'` 을 넘긴다. 생략하면 한국어로 안내한다
 * @throws {NexonBadRequestError} 날짜가 기간 밖일 때 (`OPENAPI00004`)
 *
 * @example
 * ```ts
 * assertDateInRange('2026-01-02', '2025-10-14', '2026-01-01');
 * // NexonBadRequestError: date 값 "2026-01-02"은 조회할 수 없는 날짜입니다. 2025-10-14부터 2026-01-01까지의 날짜를 입력해 주세요.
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
        : `date 값 "${date}"은 조회할 수 없는 날짜입니다. ${min}부터 ${max}까지의 날짜를 입력해 주세요.`,
      hint,
    );
  }
}
