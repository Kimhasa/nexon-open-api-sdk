import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type { Hit2CharacterBasic } from './character/types.js';

/**
 * 히트2 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 */

// 캐릭터 식별자

export const HIT2_OCID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ocid: 'string',
  },
};

// 캐릭터

export const HIT2_CHARACTER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    server_name: 'string',
    character_name: 'string',
    character_date_create: 'string',
    // 실제 응답은 `date_` 가 붙은 이름으로 오고 포털 스펙의 이름은 오지 않는다 (2026-11-24 실측).
    // 두 이름 중 한쪽만 와도 경고하지 않도록 네 키를 모두 선택으로 둔다.
    character_date_last_login: 'optional',
    character_date_last_logout: 'optional',
    character_last_login: 'optional',
    character_last_logout: 'optional',
    character_class_group_name: 'string',
    character_class_name: 'string',
    character_level: 'number',
  } satisfies ExpectedKeysOf<Hit2CharacterBasic>,
};
