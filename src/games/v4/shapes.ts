import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type {
  V4CharacterBasic,
  V4CharacterHonor,
  V4CharacterHonorEquipment,
} from './character/types.js';

/**
 * V4 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 */

// 캐릭터 식별자

export const V4_OCID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ocid: 'string',
  },
};

// 캐릭터

export const V4_CHARACTER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    server_name: 'string',
    character_name: 'string',
    character_date_create: 'string',
    character_create_type: 'any',
    character_date_last_login: 'string',
    character_date_last_logout: 'string',
    character_class_name: 'string',
    character_level: 'number',
  } satisfies ExpectedKeysOf<V4CharacterBasic>,
};

export const V4_CHARACTER_HONOR_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    honor: 'array',
  } satisfies ExpectedKeysOf<V4CharacterHonor>,
};

export const V4_CHARACTER_HONOR_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    honor_equipment: 'array',
  } satisfies ExpectedKeysOf<V4CharacterHonorEquipment>,
};
