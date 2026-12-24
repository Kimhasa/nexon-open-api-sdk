import { describe, it, expect, vi, beforeEach } from 'vitest';
import { arrayOf, validateShape } from '../../../src/core/validation/response-shape.js';
import type { ShapeDescriptor } from '../../../src/core/validation/response-shape.js';
import { _resetDeprecationWarnings } from '../../../src/core/deprecation/deprecation.js';

const TEST_URL = 'https://open.api.nexon.com/maplestory/v1/character/basic';

const basicShape: ShapeDescriptor = {
  expectedKeys: {
    character_name: 'string',
    character_level: 'number',
    world_name: 'string',
    guild_name: 'optional',
    character_skills: 'array',
    extra_info: 'object',
  },
};

describe('validateShape', () => {
  beforeEach(() => {
    _resetDeprecationWarnings();
    vi.restoreAllMocks();
  });

  it('shape가 완전히 일치하면 null을 반환한다', () => {
    const data = {
      character_name: '테스트',
      character_level: 250,
      world_name: '스카니아',
      character_skills: ['스킬1'],
      extra_info: { key: 'value' },
    };
    expect(validateShape(TEST_URL, data, basicShape)).toBeNull();
  });

  it('optional 키가 없어도 null을 반환한다', () => {
    const data = {
      character_name: '테스트',
      character_level: 250,
      world_name: '스카니아',
      character_skills: [],
      extra_info: {},
    };
    // guild_name은 optional이라 없어도 된다
    expect(validateShape(TEST_URL, data, basicShape)).toBeNull();
  });

  it('필수 키가 누락되면 missingKeys에 포함된다', () => {
    const data = {
      character_name: '테스트',
      // character_level 누락
      world_name: '스카니아',
      character_skills: [],
      extra_info: {},
    };
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result).not.toBeNull();
    expect(result!.missingKeys).toContain('character_level');
  });

  it('예상에 없는 키가 있으면 unexpectedKeys에 포함된다', () => {
    const data = {
      character_name: '테스트',
      character_level: 250,
      world_name: '스카니아',
      character_skills: [],
      extra_info: {},
      new_nexon_field: 'surprise',
    };
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result).not.toBeNull();
    expect(result!.unexpectedKeys).toContain('new_nexon_field');
  });

  it('타입이 다르면 typeMismatches에 포함된다', () => {
    const data = {
      character_name: '테스트',
      character_level: '250', // number가 와야 할 자리의 string
      world_name: '스카니아',
      character_skills: [],
      extra_info: {},
    };
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result).not.toBeNull();
    expect(result!.typeMismatches).toEqual([
      { key: 'character_level', expected: 'number', actual: 'string' },
    ]);
  });

  it('array 타입을 정확히 감지한다', () => {
    const data = {
      character_name: '테스트',
      character_level: 250,
      world_name: '스카니아',
      character_skills: 'not-an-array', // array가 와야 할 자리의 string
      extra_info: {},
    };
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result).not.toBeNull();
    expect(result!.typeMismatches).toEqual([
      { key: 'character_skills', expected: 'array', actual: 'string' },
    ]);
  });

  it('null 값은 object로 허용한다', () => {
    const data = {
      character_name: '테스트',
      character_level: 250,
      world_name: '스카니아',
      character_skills: [],
      extra_info: null, // object로 선언한 키의 null은 허용한다
    };
    expect(validateShape(TEST_URL, data, basicShape)).toBeNull();
  });

  it('data가 null이면 전체 missingKeys를 반환하고 실제 타입을 null 로 알린다', () => {
    const result = validateShape(TEST_URL, null, basicShape);
    expect(result).not.toBeNull();
    expect(result!.missingKeys).toEqual(Object.keys(basicShape.expectedKeys));
    expect(result!.typeMismatches).toEqual([{ key: '(root)', expected: 'object', actual: 'null' }]);
  });

  it('객체 shape 에 배열이 오면 인덱스 키 대신 루트 타입 불일치 한 건으로 알린다', () => {
    const data = [{ character_name: '테스트' }, { character_name: '테스트2' }];
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result).toEqual({
      url: TEST_URL,
      unexpectedKeys: [],
      missingKeys: Object.keys(basicShape.expectedKeys),
      typeMismatches: [{ key: '(root)', expected: 'object', actual: 'array' }],
    });
  });

  it('필수 키가 없는 객체 shape 에 빈 배열이 와도 루트 타입 불일치로 알린다', () => {
    const result = validateShape(TEST_URL, [], { expectedKeys: { extra_info: 'optional' } });
    expect(result?.typeMismatches).toEqual([
      { key: '(root)', expected: 'object', actual: 'array' },
    ]);
  });

  it.each([
    ['string', 'character_name'],
    ['number', 'character_level'],
    ['array', 'character_skills'],
  ] as const)('%s 로 선언한 키에 null 이 오면 실제 타입을 null 로 알린다', (expected, key) => {
    const data = {
      character_name: '테스트',
      character_level: 250,
      world_name: '스카니아',
      character_skills: [],
      extra_info: {},
      [key]: null,
    };
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result).not.toBeNull();
    expect(result!.typeMismatches).toEqual([{ key, expected, actual: 'null' }]);
  });

  it('object 로 선언한 키에 배열이 오면 실제 타입을 array 로 알린다', () => {
    const data = {
      character_name: '테스트',
      character_level: 250,
      world_name: '스카니아',
      character_skills: [],
      extra_info: [],
    };
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result!.typeMismatches).toEqual([
      { key: 'extra_info', expected: 'object', actual: 'array' },
    ]);
  });

  it('data가 primitive이면 root type mismatch를 반환한다', () => {
    const result = validateShape(TEST_URL, 'string-response', basicShape);
    expect(result).not.toBeNull();
    expect(result!.typeMismatches[0]!.key).toBe('(root)');
    expect(result!.typeMismatches[0]!.actual).toBe('string');
  });

  it('any 타입은 키 존재만 확인한다', () => {
    const shape: ShapeDescriptor = {
      expectedKeys: { flexible_field: 'any' },
    };
    const data = { flexible_field: 42 };
    expect(validateShape(TEST_URL, data, shape)).toBeNull();

    const data2 = { flexible_field: [1, 2, 3] };
    expect(validateShape(TEST_URL, data2, shape)).toBeNull();
  });

  it('deprecated 키가 존재하면 emitDeprecation을 호출한다', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const shape: ShapeDescriptor = {
      expectedKeys: { name: 'string' },
      deprecatedKeys: { old_field: 'old_field는 제거 예정입니다.' },
    };
    const data = { name: '테스트', old_field: 'value' };
    const result = validateShape(TEST_URL, data, shape);
    // old_field는 deprecated로 선언해 unexpectedKeys에 들어가지 않는다
    expect(result).toBeNull();
    expect(spy).toHaveBeenCalledWith('[nexon-sdk] DEPRECATED: old_field는 제거 예정입니다.');
  });

  describe('deprecated 키 경고의 중복 제거', () => {
    const BASE = 'https://open.api.nexon.com/maplestorym/v1';
    const raiderShape: ShapeDescriptor = {
      expectedKeys: {},
      deprecatedKeys: { use_preset_no: '유니온 공격대의 use_preset_no는 제거되었습니다.' },
    };
    const otherShape: ShapeDescriptor = {
      expectedKeys: {},
      deprecatedKeys: { use_preset_no: '다른 조회의 use_preset_no는 제거되었습니다.' },
    };
    const data = { use_preset_no: 1 };

    it('다른 API의 같은 이름 키는 따로 경고한다', () => {
      const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      validateShape(`${BASE}/user/union-raider?ocid=aaa`, data, raiderShape);
      validateShape(`${BASE}/character/other?ocid=aaa`, data, otherShape);

      expect(spy.mock.calls).toEqual([
        ['[nexon-sdk] DEPRECATED: 유니온 공격대의 use_preset_no는 제거되었습니다.'],
        ['[nexon-sdk] DEPRECATED: 다른 조회의 use_preset_no는 제거되었습니다.'],
      ]);
    });

    it('같은 API는 조회한 캐릭터가 달라도 한 번만 경고한다', () => {
      const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      validateShape(`${BASE}/user/union-raider?ocid=aaa`, data, raiderShape);
      validateShape(`${BASE}/user/union-raider?ocid=bbb`, data, raiderShape);
      validateShape(`${BASE}/user/union-raider`, data, raiderShape);

      expect(spy).toHaveBeenCalledOnce();
    });

    it('URL 로 해석할 수 없는 주소도 쿼리를 뺀 경로로 구분한다', () => {
      const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      validateShape('/user/union-raider?ocid=aaa', data, raiderShape);
      validateShape('/user/union-raider?ocid=bbb', data, raiderShape);
      validateShape('/character/other?ocid=aaa', data, otherShape);

      expect(spy).toHaveBeenCalledTimes(2);
    });

    it('배열 응답의 항목에 있는 deprecated 키도 한 번만 경고한다', () => {
      const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const result = validateShape(`${BASE}/list`, [data, data], arrayOf(raiderShape));

      expect(result).toBeNull();
      expect(spy).toHaveBeenCalledOnce();
    });
  });

  it('url 필드가 결과에 포함된다', () => {
    const shape: ShapeDescriptor = { expectedKeys: { a: 'string' } };
    const result = validateShape(TEST_URL, {}, shape);
    expect(result).not.toBeNull();
    expect(result!.url).toBe(TEST_URL);
  });

  it('복합 불일치를 모두 감지한다', () => {
    const data = {
      character_name: 123, // 타입 불일치
      // character_level 누락
      world_name: '스카니아',
      character_skills: [],
      extra_info: {},
      bonus: true, // 예상에 없는 키
    };
    const result = validateShape(TEST_URL, data, basicShape);
    expect(result).not.toBeNull();
    expect(result!.missingKeys).toContain('character_level');
    expect(result!.typeMismatches).toEqual([
      { key: 'character_name', expected: 'string', actual: 'number' },
    ]);
    expect(result!.unexpectedKeys).toContain('bonus');
  });
});

describe('arrayOf', () => {
  const itemShape: ShapeDescriptor = { expectedKeys: { id: 'number', name: 'string' } };
  const item = { id: 1, name: 'Example' };

  it('accepts empty arrays and arrays of matching records', () => {
    const shape = arrayOf(itemShape);
    expect(validateShape(TEST_URL, [], shape)).toBeNull();
    expect(validateShape(TEST_URL, [item, { ...item, id: 2 }], shape)).toBeNull();
  });

  it('includes the index in the first invalid record’s fields', () => {
    const data = [item, { id: '2', extra: true }];
    expect(validateShape(TEST_URL, data, arrayOf(itemShape))).toEqual({
      url: TEST_URL,
      unexpectedKeys: ['[1].extra'],
      missingKeys: ['[1].name'],
      typeMismatches: [{ key: '[1].id', expected: 'number', actual: 'string' }],
    });
  });

  it('validates primitive array items', () => {
    const shape = arrayOf('string');
    expect(validateShape(TEST_URL, ['match-1'], shape)).toBeNull();
    expect(validateShape(TEST_URL, ['match-1', 2], shape)?.typeMismatches).toEqual([
      { key: '[1]', expected: 'string', actual: 'number' },
    ]);
  });

  it('rejects a null element in a record array', () => {
    expect(validateShape(TEST_URL, [null], arrayOf(itemShape))?.typeMismatches).toEqual([
      { key: '[0]', expected: 'object', actual: 'null' },
    ]);
  });

  it('validates a single object against the same keys when enabled', () => {
    const shape = arrayOf(itemShape, { allowSingleObject: true });
    expect(validateShape(TEST_URL, item, shape)).toBeNull();
    expect(validateShape(TEST_URL, { id: 1 }, shape)?.missingKeys).toEqual(['name']);
    expect(validateShape(TEST_URL, item, arrayOf(itemShape))?.typeMismatches).toEqual([
      { key: '(root)', expected: 'array', actual: 'object' },
    ]);
  });

  it('rejects a response that is neither an array nor an allowed object', () => {
    const shape = arrayOf(itemShape, { allowSingleObject: true });
    expect(validateShape(TEST_URL, 'invalid', shape)?.typeMismatches).toEqual([
      { key: '(root)', expected: 'array', actual: 'string' },
    ]);
  });
});
