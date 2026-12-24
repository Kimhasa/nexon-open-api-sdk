import type {
  CharacterAbility,
  CharacterAndroidEquipment,
  CharacterBasic,
  CharacterBeautyEquipment,
  CharacterCashItemEquipment,
  CharacterDojang,
  CharacterHexaMatrix,
  CharacterHexaMatrixStat,
  CharacterItemEquipment,
  CharacterLinkSkill,
  CharacterPetEquipment,
  CharacterSkill,
  CharacterStat,
  CharacterVMatrix,
} from '../../../src/games/maplestory/character/types.js';
import { characterBasicFixture } from './character-basic.fixture.js';
import {
  characterAbilityFixture,
  characterAndroidEquipmentFixture,
  characterBeautyEquipmentFixture,
  characterCashitemEquipmentFixture,
  characterDojangFixture,
  characterHexamatrixStatFixture,
  characterItemEquipmentFixture,
  characterLinkSkillFixture,
  characterPetEquipmentFixture,
  characterSkillFixture,
  characterStatFixture,
  characterVmatrixFixture,
} from './character.fixture.js';

// 아래 응답의 null 은 포털 스펙에 적혀 있지 않고, 실 API 로도 직접 확인하지 못했다.
// 공개된 다른 라이브러리의 실제 응답 기록에서 null 이 나온 필드를 따라 합성했다.

/** 길드가 없는 캐릭터의 기본 정보 */
export const characterBasicNoGuildFixture: CharacterBasic = {
  ...characterBasicFixture,
  character_guild_name: null,
};

/** 스탯 값이 비어 있는 캐릭터 */
export const characterStatNoValueFixture: CharacterStat = {
  ...characterStatFixture,
  final_stat: [{ stat_name: '최소 스탯 공격력', stat_value: null }],
};

/** 어빌리티 프리셋 정보가 없는 캐릭터 */
export const characterAbilityNoPresetFixture: CharacterAbility = {
  ...characterAbilityFixture,
  preset_no: null,
  ability_preset_1: null,
  ability_preset_2: null,
  ability_preset_3: null,
};

/** 칭호를 장착하지 않았고, 프리셋 번호와 프리스타일 쿠폰 정보가 없는 캐릭터 */
export const characterItemEquipmentNoTitleFixture: CharacterItemEquipment = {
  ...characterItemEquipmentFixture,
  preset_no: null,
  title: null,
  item_equipment: characterItemEquipmentFixture.item_equipment.map((item) => ({
    ...item,
    freestyle_flag: null,
  })),
  item_equipment_preset_1: characterItemEquipmentFixture.item_equipment_preset_1.map((item) => ({
    ...item,
    freestyle_flag: null,
  })),
  // 직업 전용 장비의 잠재능력은 포털 스펙에 없는 필드다. 값 없이 키만 오는 경우를 다룬다
  dragon_equipment: characterItemEquipmentFixture.dragon_equipment.map((item) => ({
    ...item,
    potential_option_grade: null,
    additional_potential_option_grade: null,
    potential_option_1: null,
    potential_option_2: null,
    potential_option_3: null,
    additional_potential_option_1: null,
    additional_potential_option_2: null,
    additional_potential_option_3: null,
  })),
};

/** 적용 중인 캐시 장비 프리셋 번호가 없는 캐릭터 */
export const characterCashitemEquipmentNoPresetFixture: CharacterCashItemEquipment = {
  ...characterCashitemEquipmentFixture,
  preset_no: null,
};

/** 헤어와 성형의 프리스타일 쿠폰 정보가 없는 캐릭터 */
export const characterBeautyEquipmentNoFreestyleFixture: CharacterBeautyEquipment = {
  ...characterBeautyEquipmentFixture,
  character_hair: { ...characterBeautyEquipmentFixture.character_hair, freestyle_flag: null },
  character_face: { ...characterBeautyEquipmentFixture.character_face, freestyle_flag: null },
};

/** 안드로이드를 장착하지 않은 캐릭터 */
export const characterAndroidEquipmentEmptyFixture: CharacterAndroidEquipment = {
  ...characterAndroidEquipmentFixture,
  android_name: null,
  android_nickname: null,
  android_icon: null,
  android_description: null,
  android_hair: null,
  android_face: null,
  android_skin: null,
  android_cash_item_equipment: [],
  android_gender: null,
  android_grade: null,
  android_non_humanoid_flag: null,
  android_shop_usable_flag: null,
  preset_no: null,
  // 프리셋에는 설명이 없는 안드로이드가 들어 있다
  android_preset_1: characterAndroidEquipmentFixture.android_preset_1 && {
    ...characterAndroidEquipmentFixture.android_preset_1,
    android_description: null,
  },
  android_preset_2: null,
  android_preset_3: null,
};

/** 펫을 한 마리도 장착하지 않은 캐릭터 */
export const characterPetEquipmentEmptyFixture: CharacterPetEquipment = {
  ...characterPetEquipmentFixture,
  pet_1_name: null,
  pet_1_nickname: null,
  pet_1_icon: null,
  pet_1_description: null,
  pet_1_equipment: null,
  pet_1_auto_skill: null,
  pet_1_pet_type: null,
  pet_1_skill: [],
  pet_1_date_expire: null,
  pet_1_appearance: null,
  pet_1_appearance_icon: null,
  pet_2_name: null,
  pet_2_nickname: null,
  pet_2_icon: null,
  pet_2_description: null,
  pet_2_equipment: null,
  pet_2_auto_skill: null,
  pet_2_pet_type: null,
  pet_2_skill: [],
  pet_2_date_expire: null,
  pet_2_appearance: null,
  pet_2_appearance_icon: null,
  pet_3_name: null,
  pet_3_nickname: null,
  pet_3_icon: null,
  pet_3_description: null,
  pet_3_equipment: null,
  pet_3_auto_skill: null,
  pet_3_pet_type: null,
  pet_3_skill: [],
  pet_3_date_expire: null,
  pet_3_appearance: null,
  pet_3_appearance_icon: null,
};

/** 효과 설명이 없는 스킬이 있는 캐릭터 */
export const characterSkillNoEffectFixture: CharacterSkill = {
  ...characterSkillFixture,
  character_skill_grade: null,
  character_skill: characterSkillFixture.character_skill.map((skill) => ({
    ...skill,
    skill_effect: null,
  })),
};

/** 다른 캐릭터에게 주는 링크 스킬이 없는 캐릭터 */
export const characterLinkSkillNoOwnedFixture: CharacterLinkSkill = {
  ...characterLinkSkillFixture,
  character_class: null,
  character_owned_link_skill: null,
  character_owned_link_skill_preset_1: null,
  character_owned_link_skill_preset_2: null,
  character_owned_link_skill_preset_3: null,
};

/** V코어 이름과 타입, 잔여 강화 포인트 정보가 없는 캐릭터 */
export const characterVmatrixEmptyFixture: CharacterVMatrix = {
  ...characterVmatrixFixture,
  character_class: null,
  character_v_core_equipment: characterVmatrixFixture.character_v_core_equipment.map((core) => ({
    ...core,
    v_core_name: null,
    v_core_type: null,
  })),
  character_v_matrix_remain_slot_upgrade_point: null,
  character_v_core_equipment_preset_1: [{ v_core_name: null, v_core_type: null, v_core_level: 0 }],
};

/** HEXA 코어 정보가 없는 캐릭터 */
export const characterHexamatrixEmptyFixture: CharacterHexaMatrix = {
  date: null,
  character_hexa_core_equipment: null,
};

/** HEXA 스탯 II, III 코어 정보가 없는 캐릭터 */
export const characterHexamatrixStatEmptyFixture: CharacterHexaMatrixStat = {
  ...characterHexamatrixStatFixture,
  character_class: null,
  character_hexa_stat_core_2: null,
  character_hexa_stat_core_3: null,
  preset_hexa_stat_core_2: null,
  preset_hexa_stat_core_3: null,
};

/** 무릉도장 기록이 없는 캐릭터 */
export const characterDojangNoRecordFixture: CharacterDojang = {
  ...characterDojangFixture,
  dojang_best_floor: 0,
  date_dojang_record: null,
  dojang_best_time: 0,
};
