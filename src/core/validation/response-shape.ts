import { emitDeprecation } from '../deprecation/deprecation.js';

/**
 * 응답 필드에 기대하는 타입.
 *
 * - `'string'`, `'number'`, `'boolean'`: 그 타입의 값이어야 한다. `null` 은 받지 않는다
 * - `'object'`: 배열이 아닌 객체이거나 `null` 이어야 한다
 * - `'array'`: 배열이어야 한다. `null` 은 받지 않는다
 * - `'any'`: 키가 있는지만 확인하고 타입은 보지 않는다
 * - `'optional'`: 키가 없어도 된다. 타입은 보지 않는다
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
 * 응답에 있어야 할 키와 타입. `responseValidation: true` 일 때 실제 응답과 비교한다.
 *
 * 객체 응답은 최상위 키를, 배열 응답은 각 항목의 최상위 키를 검사한다.
 */
export interface ShapeDescriptor {
  /** 응답에 있어야 할 키와 타입 */
  readonly expectedKeys: Readonly<Record<string, ExpectedType>>;
  /** 더 이상 쓰지 않는 키와 경고 문구. 응답에 이 키가 있으면 경고를 출력한다 */
  readonly deprecatedKeys?: Readonly<Record<string, string>> | undefined;
  /** 배열 응답을 검사하는 설정. {@link arrayOf} 로 만든다 */
  readonly array?: ArrayShape | undefined;
}

/**
 * 응답 필드 타입에 맞는 `ExpectedType`.
 *
 * null 이 올 수 있는 문자열, 숫자, 배열은 `'any'` 만 맞는다. 객체로도 배열로도 올 수 있는 필드도 그렇다.
 */
type KindOf<V> = [V] extends [string]
  ? 'string'
  : [V] extends [number]
    ? 'number'
    : [V] extends [boolean]
      ? 'boolean'
      : [V] extends [readonly unknown[]]
        ? 'array'
        : [V] extends [object | null]
          ? [Extract<V, readonly unknown[]>] extends [never]
            ? 'object'
            : never
          : never;

/**
 * 응답 타입 `T` 를 검사하는 `expectedKeys` 의 타입.
 *
 * shape 를 응답 타입에 묶어, 필드를 한쪽에만 추가하거나 종류를 다르게 적으면 컴파일 에러가 나게 한다.
 * 선택 필드에는 `'optional'` 만 맞는다. 필수 필드라도 키가 빠진 응답을 알리지 않으려면 `'optional'` 로 적을 수 있다.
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
 * 최상위가 배열인 응답을 검사할 descriptor를 만든다.
 *
 * 맞지 않는 항목이 있으면 처음 찾은 항목의 순번과 키만 알린다 (예: `[0].id`).
 *
 * @param items - 배열 항목의 타입, 또는 항목이 객체일 때 그 shape
 * @param options.allowSingleObject - 배열 대신 객체 하나가 와도 같은 shape로 검사할지 여부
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

/** 넥슨 응답이 SDK가 아는 구조와 다른 점. `logger.onResponseShapeMismatch` 가 받는다. */
export interface ShapeMismatch {
  /** 응답을 받은 요청 URL. 식별자(ocid 등)가 들어 있으므로 로그에는 `maskIdentifiers()` 로 가려서 남긴다. */
  readonly url: string;
  /** 응답에는 있지만 SDK가 모르는 키 */
  readonly unexpectedKeys: readonly string[];
  /** 있어야 하는데 응답에 없는 키 */
  readonly missingKeys: readonly string[];
  /** 타입이 SDK가 아는 것과 다른 키 */
  readonly typeMismatches: ReadonlyArray<{
    readonly key: string;
    readonly expected: ExpectedType;
    /** 실제로 온 값의 타입. null 은 `'null'`, 배열은 `'array'`, 그 밖에는 `typeof` 결과다 */
    readonly actual: string;
  }>;
}

/**
 * 응답이 shape descriptor와 맞는지 비교한다.
 *
 * 맞으면 `null` 을, 다르면 다른 점을 돌려준다. 에러는 던지지 않는다.
 * `deprecatedKeys` 에 적은 키가 응답에 있으면 `emitDeprecation()` 으로 경고한다.
 *
 * @param url - 요청 URL. 결과에 담고, 같은 경고를 두 번 내지 않게 구분하는 데도 쓴다
 * @param data - JSON으로 읽은 응답
 * @param shape - 응답에 있어야 할 키와 타입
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
  // 배열을 그대로 통과시키면 순번('0', '1', ...)이 모두 unexpectedKeys 로 나와 원인이 가려진다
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
