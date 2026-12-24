import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type {
  BaramCharacterBasic,
  BaramCharacterGuild,
  BaramCharacterItemEquipment,
  BaramCharacterStat,
  BaramCharacterTitle,
  BaramCharacterTitleEquipment,
} from './character/types.js';

/**
 * 바람의나라 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 */

// 캐릭터 식별자

export const BARAM_OCID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ocid: 'string',
  },
};

// 캐릭터

export const BARAM_CHARACTER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    character_name: 'string',
    character_date_create: 'string',
    character_create_type_name: 'string',
    character_class_name: 'string',
    character_nation_name: 'string',
    character_gender: 'string',
    character_exp: 'number',
    character_level: 'number',
  } satisfies ExpectedKeysOf<BaramCharacterBasic>,
};

export const BARAM_CHARACTER_TITLE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title: 'array',
  } satisfies ExpectedKeysOf<BaramCharacterTitle>,
};

export const BARAM_CHARACTER_TITLE_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title_equipment: 'array',
  } satisfies ExpectedKeysOf<BaramCharacterTitleEquipment>,
};

export const BARAM_CHARACTER_ITEM_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    item_equipment: 'array',
  } satisfies ExpectedKeysOf<BaramCharacterItemEquipment>,
};

export const BARAM_CHARACTER_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    stat: 'array',
  } satisfies ExpectedKeysOf<BaramCharacterStat>,
};

export const BARAM_CHARACTER_GUILD_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 문파에 가입하지 않은 캐릭터는 null일 수 있어 키가 있는지만 본다
    guild_name: 'any',
  } satisfies ExpectedKeysOf<BaramCharacterGuild>,
};
