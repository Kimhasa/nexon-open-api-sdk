import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type {
  BaramYeonCharacterBasic,
  BaramYeonCharacterTitle,
  BaramYeonCharacterTitleEquipment,
} from './character/types.js';

/**
 * 바람의나라: 연 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 */

// 캐릭터 식별자

export const BARAM_YEON_OCID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ocid: 'string',
  },
};

// 캐릭터

export const BARAM_YEON_CHARACTER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    server_name: 'string',
    character_name: 'string',
    character_date_create: 'string',
    character_class_group_name: 'string',
    character_class_name: 'string',
    character_nation: 'string',
    character_gender: 'string',
    character_exp: 'number',
    character_level: 'number',
  } satisfies ExpectedKeysOf<BaramYeonCharacterBasic>,
};

export const BARAM_YEON_CHARACTER_TITLE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title: 'array',
  } satisfies ExpectedKeysOf<BaramYeonCharacterTitle>,
};

export const BARAM_YEON_CHARACTER_TITLE_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title_equipment: 'array',
  } satisfies ExpectedKeysOf<BaramYeonCharacterTitleEquipment>,
};
