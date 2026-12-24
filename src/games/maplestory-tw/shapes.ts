import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type {
  TWCharacterAbility,
  TWCharacterAndroidEquipment,
  TWCharacterBasic,
  TWCharacterBeautyEquipment,
  TWCharacterCashItemEquipment,
  TWCharacterDojang,
  TWCharacterFamiliar,
  TWCharacterHexaMatrix,
  TWCharacterHexaMatrixStat,
  TWCharacterHyperStat,
  TWCharacterItemEquipment,
  TWCharacterLinkSkill,
  TWCharacterPetEquipment,
  TWCharacterPopularity,
  TWCharacterPropensity,
  TWCharacterSetEffect,
  TWCharacterSkill,
  TWCharacterStat,
  TWCharacterSymbolEquipment,
  TWCharacterVMatrix,
} from './character/types.js';
import type { TWGuildBasic, TWGuildIdResponse } from './guild/types.js';
import type { TWOcidResponse } from './types.js';
import type { TWUnion, TWUnionArtifact, TWUnionChampion, TWUnionRaider } from './union/types.js';

// The shared validator uses 'any' to require a key whose value may be either a scalar, an array, or null.
export const TW_OCID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ocid: 'string',
  } satisfies ExpectedKeysOf<TWOcidResponse>,
};

export const TW_CHARACTER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_name: 'string',
    world_name: 'string',
    character_gender: 'string',
    character_class: 'string',
    character_class_level: 'string',
    character_level: 'number',
    character_exp: 'number',
    character_exp_rate: 'string',
    character_guild_name: 'any',
    character_image: 'string',
    character_date_create: 'string',
    access_flag: 'string',
    liberation_quest_clear: 'string',
  } satisfies ExpectedKeysOf<TWCharacterBasic>,
};

export const TW_CHARACTER_POPULARITY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    popularity: 'number',
  } satisfies ExpectedKeysOf<TWCharacterPopularity>,
};

export const TW_CHARACTER_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'string',
    final_stat: 'array',
    remain_ap: 'number',
    mentorship_stat: 'array',
  } satisfies ExpectedKeysOf<TWCharacterStat>,
};

export const TW_CHARACTER_HYPER_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'string',
    use_preset_no: 'string',
    use_available_hyper_stat: 'number',
    hyper_stat_preset_1: 'array',
    hyper_stat_preset_1_remain_point: 'number',
    hyper_stat_preset_2: 'array',
    hyper_stat_preset_2_remain_point: 'number',
    hyper_stat_preset_3: 'array',
    hyper_stat_preset_3_remain_point: 'number',
  } satisfies ExpectedKeysOf<TWCharacterHyperStat>,
};

export const TW_CHARACTER_PROPENSITY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    charisma_level: 'number',
    sensibility_level: 'number',
    insight_level: 'number',
    willingness_level: 'number',
    handicraft_level: 'number',
    charm_level: 'number',
  } satisfies ExpectedKeysOf<TWCharacterPropensity>,
};

export const TW_CHARACTER_ABILITY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    ability_grade: 'string',
    ability_info: 'array',
    remain_fame: 'number',
    preset_no: 'any',
    ability_preset_1: 'object',
    ability_preset_2: 'object',
    ability_preset_3: 'object',
  } satisfies ExpectedKeysOf<TWCharacterAbility>,
};

export const TW_CHARACTER_ITEM_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_gender: 'string',
    character_class: 'string',
    preset_no: 'any',
    item_equipment: 'array',
    item_equipment_preset_1: 'array',
    item_equipment_preset_2: 'array',
    item_equipment_preset_3: 'array',
    title: 'object',
    medal_shape: 'object',
    dragon_equipment: 'array',
    mechanic_equipment: 'array',
  } satisfies ExpectedKeysOf<TWCharacterItemEquipment>,
};

export const TW_CHARACTER_CASHITEM_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_gender: 'string',
    character_class: 'string',
    character_look_mode: 'string',
    preset_no: 'any',
    cash_item_equipment_base: 'array',
    cash_item_equipment_preset_1: 'array',
    cash_item_equipment_preset_2: 'array',
    cash_item_equipment_preset_3: 'array',
    additional_cash_item_equipment_base: 'array',
    additional_cash_item_equipment_preset_1: 'array',
    additional_cash_item_equipment_preset_2: 'array',
    additional_cash_item_equipment_preset_3: 'array',
  } satisfies ExpectedKeysOf<TWCharacterCashItemEquipment>,
};

export const TW_CHARACTER_SYMBOL_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'string',
    symbol: 'array',
  } satisfies ExpectedKeysOf<TWCharacterSymbolEquipment>,
};

export const TW_CHARACTER_SET_EFFECT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    set_effect: 'array',
  } satisfies ExpectedKeysOf<TWCharacterSetEffect>,
};

export const TW_CHARACTER_BEAUTY_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_gender: 'string',
    character_class: 'string',
    character_hair: 'object',
    character_face: 'object',
    character_skin: 'object',
    additional_character_hair: 'object',
    additional_character_face: 'object',
    additional_character_skin: 'object',
  } satisfies ExpectedKeysOf<TWCharacterBeautyEquipment>,
};

export const TW_CHARACTER_ANDROID_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    android_name: 'any',
    android_nickname: 'any',
    android_icon: 'any',
    android_description: 'any',
    android_hair: 'object',
    android_face: 'object',
    android_skin: 'object',
    android_cash_item_equipment: 'array',
    android_ear_sensor_clip_flag: 'string',
    android_gender: 'any',
    android_grade: 'any',
    android_non_humanoid_flag: 'any',
    android_shop_usable_flag: 'any',
    preset_no: 'number',
    android_preset_1: 'object',
    android_preset_2: 'object',
    android_preset_3: 'object',
  } satisfies ExpectedKeysOf<TWCharacterAndroidEquipment>,
};

export const TW_CHARACTER_PET_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    pet_1_name: 'any',
    pet_1_nickname: 'any',
    pet_1_icon: 'any',
    pet_1_description: 'any',
    pet_1_equipment: 'object',
    pet_1_auto_skill: 'object',
    pet_1_pet_type: 'any',
    pet_1_skill: 'any',
    pet_1_date_expire: 'any',
    pet_1_appearance: 'any',
    pet_1_appearance_icon: 'any',
    pet_1_potential: 'any',
    pet_2_name: 'any',
    pet_2_nickname: 'any',
    pet_2_icon: 'any',
    pet_2_description: 'any',
    pet_2_equipment: 'object',
    pet_2_auto_skill: 'object',
    pet_2_pet_type: 'any',
    pet_2_skill: 'any',
    pet_2_date_expire: 'any',
    pet_2_appearance: 'any',
    pet_2_appearance_icon: 'any',
    pet_2_potential: 'any',
    pet_3_name: 'any',
    pet_3_nickname: 'any',
    pet_3_icon: 'any',
    pet_3_description: 'any',
    pet_3_equipment: 'object',
    pet_3_auto_skill: 'object',
    pet_3_pet_type: 'any',
    pet_3_skill: 'any',
    pet_3_date_expire: 'any',
    pet_3_appearance: 'any',
    pet_3_appearance_icon: 'any',
    pet_3_potential: 'any',
  } satisfies ExpectedKeysOf<TWCharacterPetEquipment>,
};

export const TW_CHARACTER_SKILL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'string',
    character_skill_grade: 'any',
    character_skill: 'array',
  } satisfies ExpectedKeysOf<TWCharacterSkill>,
};

export const TW_CHARACTER_LINK_SKILL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'any',
    character_link_skill: 'array',
    character_link_skill_preset_1: 'array',
    character_link_skill_preset_2: 'array',
    character_link_skill_preset_3: 'array',
    character_owned_link_skill: 'object',
    character_owned_link_skill_preset_1: 'object',
    character_owned_link_skill_preset_2: 'object',
    character_owned_link_skill_preset_3: 'object',
  } satisfies ExpectedKeysOf<TWCharacterLinkSkill>,
};

export const TW_CHARACTER_VMATRIX_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'any',
    character_v_core_equipment: 'array',
    character_v_matrix_remain_slot_upgrade_point: 'any',
  } satisfies ExpectedKeysOf<TWCharacterVMatrix>,
};

export const TW_CHARACTER_HEXAMATRIX_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_hexa_core_equipment: 'any',
  } satisfies ExpectedKeysOf<TWCharacterHexaMatrix>,
};

export const TW_CHARACTER_HEXAMATRIX_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'any',
    character_hexa_stat_core: 'array',
    character_hexa_stat_core_2: 'any',
    character_hexa_stat_core_3: 'any',
    preset_hexa_stat_core: 'array',
    preset_hexa_stat_core_2: 'any',
    preset_hexa_stat_core_3: 'any',
  } satisfies ExpectedKeysOf<TWCharacterHexaMatrixStat>,
};

export const TW_CHARACTER_DOJANG_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    character_class: 'string',
    world_name: 'string',
    dojang_best_floor: 'number',
    date_dojang_record: 'any',
    dojang_best_time: 'number',
  } satisfies ExpectedKeysOf<TWCharacterDojang>,
};

export const TW_CHARACTER_FAMILIAR_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    familiar_link_slot: 'array',
    familiar_info: 'array',
  } satisfies ExpectedKeysOf<TWCharacterFamiliar>,
};

export const TW_USER_UNION_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    union_level: 'number',
    union_grade: 'string',
    union_artifact_level: 'number',
    union_artifact_exp: 'number',
    union_artifact_point: 'number',
  } satisfies ExpectedKeysOf<TWUnion>,
};

export const TW_USER_UNION_RAIDER_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    union_raider_stat: 'array',
    union_occupied_stat: 'array',
    union_inner_stat: 'array',
    union_block: 'array',
    use_preset_no: 'number',
    union_raider_preset_1: 'object',
    union_raider_preset_2: 'object',
    union_raider_preset_3: 'object',
    union_raider_preset_4: 'object',
    union_raider_preset_5: 'object',
  } satisfies ExpectedKeysOf<TWUnionRaider>,
};

export const TW_USER_UNION_ARTIFACT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    union_artifact_effect: 'array',
    union_artifact_crystal: 'array',
    union_artifact_remain_ap: 'any',
  } satisfies ExpectedKeysOf<TWUnionArtifact>,
};

export const TW_USER_UNION_CHAMPION_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    union_champion: 'array',
    champion_badge_total_info: 'array',
  } satisfies ExpectedKeysOf<TWUnionChampion>,
};

export const TW_GUILD_ID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 없는 길드면 넥슨이 200과 null 을 준다 (2026-11-24 실측). SDK가 NexonNotFoundError 로 바꾼다
    oguild_id: 'any',
  } satisfies ExpectedKeysOf<TWGuildIdResponse>,
};

export const TW_GUILD_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'any',
    world_name: 'string',
    guild_name: 'string',
    guild_level: 'number',
    guild_fame: 'number',
    guild_point: 'number',
    guild_master_name: 'string',
    guild_member_count: 'number',
    guild_member: 'array',
    guild_skill: 'array',
    guild_noblesse_skill: 'array',
  } satisfies ExpectedKeysOf<TWGuildBasic>,
};
