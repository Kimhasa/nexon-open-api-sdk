import { emitDeprecation } from '../deprecation/deprecation.js';

/**
 * 응답 필드의 예상 타입.
 *
 * - `'string'`, `'number'`, `'boolean'`, `'object'` — `typeof` 체크
 * - `'array'` — `Array.isArray()` 체크
 * - `'any'` — 키 존재만 확인, 타입 무관
 * - `'optional'` — 키가 없어도 OK
 */
export type ExpectedType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'object'
  | 'array'
  | 'any'
  | 'optional';

/**
 * 런타임 응답 Shape descriptor.
 *
 * 객체의 최상위 키 또는 배열 응답의 원소를 검사합니다.
 */
export interface ShapeDescriptor {
  /** 예상 키와 타입 맵 */
  readonly expectedKeys: Readonly<Record<string, ExpectedType>>;
  /** deprecated 키와 경고 메시지 맵 (존재 시 emitDeprecation 호출) */
  readonly deprecatedKeys?: Readonly<Record<string, string>> | undefined;
  /** 배열 응답 검증 설정. {@link arrayOf}로 생성합니다. */
  readonly array?: ArrayShape | undefined;
}

/** 응답 필드 타입에 맞는 `ExpectedType`. null 이 올 수 있는 문자열, 숫자, 배열은 `'any'` 만 맞는다. */
type KindOf<V> = [V] extends [string]
  ? 'string'
  : [V] extends [number]
    ? 'number'
    : [V] extends [boolean]
      ? 'boolean'
      : [V] extends [readonly unknown[]]
        ? 'array'
        : [V] extends [object | null]
          ? [NonNullable<V>] extends [readonly unknown[]]
            ? never
            : 'object'
          : never;

/**
 * 응답 타입 `T` 를 검사하는 `expectedKeys` 의 타입.
 *
 * shape 를 응답 타입에 묶어, 필드를 한쪽에만 추가하거나 종류를 다르게 적으면 컴파일 에러가 나게 한다.
 * 선택 필드에는 `'optional'` 만 맞는다. 필수 필드에도 쓸 수 있으며, 키가 빠진 응답을 알리지 않으려는 경우다.
 * `deprecatedKeys` 로 옮긴 키는 `Skip` 으로 뺀다.
 *
 * @example
 * ```ts
 * expectedKeys: { ocid: 'string' } satisfies ExpectedKeysOf<{ readonly ocid: string }>,
 * ```
 */
export type ExpectedKeysOf<T, Skip extends keyof T = never> = {
  readonly [K in Exclude<keyof T, Skip>]-?:
    | 'optional'
    | (Partial<Pick<T, K>> extends Pick<T, K> ? never : 'any' | KindOf<T[K]>);
};

type ObjectShape = Pick<ShapeDescriptor, 'expectedKeys' | 'deprecatedKeys'>;
type ArrayItemShape = ObjectShape | Exclude<ExpectedType, 'optional'>;

interface ArrayShape {
  readonly items: ArrayItemShape;
  readonly allowSingleObject?: boolean | undefined;
}

/**
 * 최상위 배열의 각 항목에 적용할 응답 descriptor를 만든다.
 * 불일치가 있으면 첫 번째 항목의 인덱스와 키를 보고합니다.
 *
 * @param items - 배열 항목의 타입 또는 객체 shape
 * @param options.allowSingleObject - 객체 shape를 배열 항목 및 단일 객체에 적용할지 여부
 *
 * @example
 * ```ts
 * const idsShape = arrayOf('string');
 * const recordsShape = arrayOf({ expectedKeys: { id: 'number' } });
 * const flexibleShape = arrayOf({ expectedKeys: { id: 'number' } }, { allowSingleObject: true });
 * await http.get(url, undefined, flexibleShape);
 * ```
 */
export function arrayOf(
  items: ArrayItemShape,
  options?: { readonly allowSingleObject?: boolean | undefined },
): ShapeDescriptor {
  return { expectedKeys: {}, array: { items, allowSingleObject: options?.allowSingleObject } };
}

/** 응답 shape 불일치 정보. */
export interface ShapeMismatch {
  /** 응답을 받은 엔드포인트 URL */
  readonly url: string;
  /** 응답에 있지만 descriptor에 없는 키 */
  readonly unexpectedKeys: readonly string[];
  /** descriptor에 있지만 응답에 없는 필수 키 */
  readonly missingKeys: readonly string[];
  /** 타입이 예상과 다른 키 */
  readonly typeMismatches: ReadonlyArray<{
    readonly key: string;
    readonly expected: ExpectedType;
    /** 실제로 온 값의 타입. null 은 `'null'`, 배열은 `'array'`, 그 밖에는 `typeof` 결과다 */
    readonly actual: string;
  }>;
}

/**
 * 응답 데이터를 shape descriptor와 비교한다.
 *
 * - shape가 일치하면 `null` 반환
 * - 불일치가 있으면 `ShapeMismatch` 반환 (throw하지 않음)
 * - deprecated 키가 응답에 존재하면 `emitDeprecation()` 호출
 *
 * @param url - 요청 URL (로깅용)
 * @param data - 파싱된 JSON 응답
 * @param shape - 예상 shape descriptor
 */
export function validateShape(
  url: string,
  data: unknown,
  shape: ShapeDescriptor,
): ShapeMismatch | null {
  if (shape.array) return validateArrayShape(url, data, shape.array);
  return validateObjectShape(url, data, shape);
}

function validateArrayShape(url: string, data: unknown, shape: ArrayShape): ShapeMismatch | null {
  const { items, allowSingleObject } = shape;
  if (!Array.isArray(data)) {
    if (allowSingleObject && typeof items !== 'string' && isObjectRecord(data)) {
      return validateObjectShape(url, data, items);
    }
    return arrayTypeMismatch(url, '(root)', 'array', data);
  }

  for (let index = 0; index < data.length; index += 1) {
    const item: unknown = data[index];
    const key = `[${index}]`;
    if (typeof items === 'string') {
      if (items !== 'any' && responseType(item) !== items) {
        return arrayTypeMismatch(url, key, items, item);
      }
      continue;
    }

    if (!isObjectRecord(item)) return arrayTypeMismatch(url, key, 'object', item);
    const mismatch = validateObjectShape(url, item, items);
    if (mismatch) {
      return {
        url,
        unexpectedKeys: mismatch.unexpectedKeys.map((field) => `${key}.${field}`),
        missingKeys: mismatch.missingKeys.map((field) => `${key}.${field}`),
        typeMismatches: mismatch.typeMismatches.map((entry) => ({
          ...entry,
          key: `${key}.${entry.key}`,
        })),
      };
    }
  }

  return null;
}

function isObjectRecord(data: unknown): data is Record<string, unknown> {
  return typeof data === 'object' && data !== null && !Array.isArray(data);
}

function responseType(data: unknown): string {
  if (data === null) return 'null';
  return Array.isArray(data) ? 'array' : typeof data;
}

function arrayTypeMismatch(
  url: string,
  key: string,
  expected: ExpectedType,
  value: unknown,
): ShapeMismatch {
  return {
    url,
    unexpectedKeys: [],
    missingKeys: [],
    typeMismatches: [{ key, expected, actual: responseType(value) }],
  };
}

function validateObjectShape(url: string, data: unknown, shape: ObjectShape): ShapeMismatch | null {
  // null 과 배열도 typeof 로는 'object' 라서 따로 가려낸다.
  // 배열을 그대로 통과시키면 인덱스('0', '1', ...)가 모두 unexpectedKeys 로 나와 원인이 가려진다
  if (!isObjectRecord(data)) {
    return {
      url,
      unexpectedKeys: [],
      missingKeys: Object.keys(shape.expectedKeys),
      typeMismatches: [{ key: '(root)', expected: 'object', actual: responseType(data) }],
    };
  }

  const responseKeys = new Set(Object.keys(data));
  const expectedEntries = Object.entries(shape.expectedKeys);

  const missingKeys: string[] = [];
  const typeMismatches: Array<{ key: string; expected: ExpectedType; actual: string }> = [];

  for (const [key, expectedType] of expectedEntries) {
    if (!responseKeys.has(key)) {
      if (expectedType !== 'optional') {
        missingKeys.push(key);
      }
      continue;
    }

    responseKeys.delete(key);

    if (expectedType === 'any' || expectedType === 'optional') continue;

    const value = data[key];
    // null 은 'null' 로 보고한다. typeof 를 그대로 쓰면 "expected string, got object" 가 되어 원인을 알 수 없다
    const actualType = responseType(value);

    // 'object' 로 선언한 키에는 null 을 허용한다 (NEXON Open API는 값이 없는 객체를 null 로 준다)
    if (actualType !== expectedType && !(value === null && expectedType === 'object')) {
      typeMismatches.push({ key, expected: expectedType, actual: actualType });
    }
  }

  // deprecated 키 체크
  if (shape.deprecatedKeys) {
    for (const [key, message] of Object.entries(shape.deprecatedKeys)) {
      if (responseKeys.has(key)) {
        responseKeys.delete(key);
        emitDeprecation(deprecatedKeyId(url, key), message);
      }
    }
  }

  const unexpectedKeys = [...responseKeys];

  if (missingKeys.length === 0 && typeMismatches.length === 0 && unexpectedKeys.length === 0) {
    return null;
  }

  return { url, unexpectedKeys, missingKeys, typeMismatches };
}

/**
 * deprecated 키 경고를 한 번만 내기 위한 id 를 만든다.
 *
 * 키 이름만 쓰면 다른 API의 같은 이름 키(`use_preset_no` 등)가 먼저 경고한 쪽에 묻힌다.
 * 그래서 API 경로를 함께 넣는다. 쿼리는 뺀다. 식별자(ocid)가 들어 있어서 넣으면 캐릭터마다 경고가
 * 다시 나오고, 식별자가 프로세스가 끝날 때까지 경고 기록에 남기 때문이다.
 */
function deprecatedKeyId(url: string, key: string): string {
  let path: string;
  try {
    path = new URL(url).pathname;
  } catch {
    path = url.split(/[?#]/)[0] ?? url;
  }
  return `response:${path}:${key}`;
}
