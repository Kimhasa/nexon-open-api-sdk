import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type {
  BattlePracticeCharacterInfo,
  BattlePracticeReplayId,
  BattlePracticeResult,
  BattlePracticeSkillTimeline,
} from './battle-practice/types.js';
import type {
  CharacterAbility,
  CharacterAndroidEquipment,
  CharacterBasic,
  CharacterBeautyEquipment,
  CharacterCashItemEquipment,
  CharacterDojang,
  CharacterHexaMatrix,
  CharacterHexaMatrixStat,
  CharacterHyperStat,
  CharacterItemEquipment,
  CharacterLinkSkill,
  CharacterList,
  CharacterOtherStat,
  CharacterPetEquipment,
  CharacterPopularity,
  CharacterPropensity,
  CharacterRingExchangeSkillEquipment,
  CharacterRingReserveSkillEquipment,
  CharacterSetEffect,
  CharacterSkill,
  CharacterStat,
  CharacterSymbolEquipment,
  CharacterVMatrix,
} from './character/types.js';
import type { GuildBasic, GuildIdResponse } from './guild/types.js';
import type {
  CubeHistory,
  PotentialHistory,
  SoulPotentialHistory,
  StarforceHistory,
} from './history/types.js';
import type {
  CashshopNoticeDetail,
  CashshopNoticeList,
  EventNoticeDetail,
  EventNoticeList,
  NoticeDetail,
  NoticeList,
  UpdateNoticeList,
} from './notice/types.js';
import type { OverallRanking } from './ranking/types.js';
import type { SchedulerCharacterState } from './scheduler/types.js';
import type { Union, UnionArtifact, UnionChampion, UnionRaider } from './union/types.js';
import type { Achievement } from './user-types.js';

/**
 * 메이플스토리 KMS 응답 shape descriptors.
 *
 * 각 엔드포인트의 top-level 키와 타입을 정의합니다.
 * `responseValidation: true` 시 런타임에서 응답 shape drift를 감지하는 데 사용됩니다.
 */

// ─── User / ID ──────────────────────────────────────────────────────────────

export const OCID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ocid: 'string',
  },
};

export const OUID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
  },
};

export const ACHIEVEMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    account_list: 'array',
  } satisfies ExpectedKeysOf<Achievement>,
};

// ─── Character ──────────────────────────────────────────────────────────────

export const CHARACTER_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    account_list: 'array',
  } satisfies ExpectedKeysOf<CharacterList>,
};

export const CHARACTER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_name: 'string',
    world_name: 'string',
    character_gender: 'string',
    character_class: 'string',
    character_class_level: 'string',
    character_level: 'number',
    character_exp: 'number',
    character_exp_rate: 'string',
    // 길드가 없는 캐릭터는 null이 온다
    character_guild_name: 'any',
    character_image: 'string',
    character_date_create: 'string',
    access_flag: 'string',
    liberation_quest_clear: 'string',
  } satisfies ExpectedKeysOf<CharacterBasic>,
};

export const CHARACTER_POPULARITY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    popularity: 'number',
  } satisfies ExpectedKeysOf<CharacterPopularity>,
};

export const CHARACTER_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_class: 'string',
    final_stat: 'array',
    remain_ap: 'number',
  } satisfies ExpectedKeysOf<CharacterStat>,
};

export const CHARACTER_HYPER_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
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
  } satisfies ExpectedKeysOf<CharacterHyperStat>,
};

export const CHARACTER_PROPENSITY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    charisma_level: 'number',
    sensibility_level: 'number',
    insight_level: 'number',
    willingness_level: 'number',
    handicraft_level: 'number',
    charm_level: 'number',
  } satisfies ExpectedKeysOf<CharacterPropensity>,
};

export const CHARACTER_ABILITY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    ability_grade: 'string',
    ability_info: 'array',
    remain_fame: 'number',
    // 적용 중인 프리셋 번호가 없으면 null이 온다
    preset_no: 'any',
    ability_preset_1: 'object',
    ability_preset_2: 'object',
    ability_preset_3: 'object',
  } satisfies ExpectedKeysOf<CharacterAbility>,
};

export const CHARACTER_ITEM_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_gender: 'string',
    character_class: 'string',
    // 적용 중인 프리셋 번호가 없으면 null이 온다
    preset_no: 'any',
    item_equipment: 'array',
    item_equipment_preset_1: 'array',
    item_equipment_preset_2: 'array',
    item_equipment_preset_3: 'array',
    // 칭호를 장착하지 않았으면 null이 온다 (object 검사는 null을 통과시킨다)
    title: 'object',
    // 포털 스펙에는 없고 실제 응답에 있는 칭호 프리셋 (2026-11-24 실측)
    title_preset1: 'optional',
    title_preset2: 'optional',
    title_preset3: 'optional',
    dragon_equipment: 'array',
    mechanic_equipment: 'array',
    // 2025년 1월 16일 점검 전 데이터에 이 필드가 있는지 확인한 기록이 없어, 빠져도 알리지 않는다
    medal_shape: 'optional',
  } satisfies ExpectedKeysOf<CharacterItemEquipment>,
};

export const CHARACTER_CASHITEM_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_gender: 'string',
    character_class: 'string',
    // 응답 타입에서 필수인 키라 있는지만 본다. 값 형식은 강제하지 않는다
    character_look_mode: 'any',
    // 적용 중인 프리셋 번호가 없으면 null이 온다
    preset_no: 'any',
    cash_item_equipment_base: 'array',
    cash_item_equipment_preset_1: 'array',
    cash_item_equipment_preset_2: 'array',
    cash_item_equipment_preset_3: 'array',
    additional_cash_item_equipment_base: 'array',
    additional_cash_item_equipment_preset_1: 'array',
    additional_cash_item_equipment_preset_2: 'array',
    additional_cash_item_equipment_preset_3: 'array',
    world_share_master_label_activate_flag: 'optional',
    world_share_master_label_base: 'optional',
  } satisfies ExpectedKeysOf<CharacterCashItemEquipment>,
};

export const CHARACTER_SYMBOL_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_class: 'string',
    symbol: 'array',
  } satisfies ExpectedKeysOf<CharacterSymbolEquipment>,
};

export const CHARACTER_SET_EFFECT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    set_effect: 'array',
  } satisfies ExpectedKeysOf<CharacterSetEffect>,
};

export const CHARACTER_BEAUTY_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_gender: 'string',
    character_class: 'string',
    character_hair: 'object',
    character_face: 'object',
    character_skin: 'object',
    // 제로, 엔젤릭버스터가 아니면 null이 온다
    additional_character_hair: 'object',
    additional_character_face: 'object',
    additional_character_skin: 'object',
  } satisfies ExpectedKeysOf<CharacterBeautyEquipment>,
};

export const CHARACTER_ANDROID_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    // 안드로이드를 장착하지 않은 캐릭터는 이름부터 잡화상점 이용 여부까지 null이 온다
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
    preset_no: 'any',
    // 비어 있는 프리셋은 null이 온다
    android_preset_1: 'object',
    android_preset_2: 'object',
    android_preset_3: 'object',
  } satisfies ExpectedKeysOf<CharacterAndroidEquipment>,
};

export const CHARACTER_PET_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    // 펫을 장착하지 않은 칸은 null이 온다
    pet_1_name: 'any',
    pet_1_nickname: 'any',
    pet_1_icon: 'any',
    pet_1_description: 'any',
    pet_1_equipment: 'object',
    pet_1_auto_skill: 'object',
    pet_1_pet_type: 'any',
    pet_1_skill: 'array',
    // 마법의 시간이 무제한이면 null이 온다
    pet_1_date_expire: 'any',
    pet_1_appearance: 'any',
    pet_1_appearance_icon: 'any',
    // 비어 있는 둘째, 셋째 칸의 키가 항상 오는지 확인한 기록이 없어, 빠져도 알리지 않는다
    pet_2_name: 'optional',
    pet_2_nickname: 'optional',
    pet_2_icon: 'optional',
    pet_2_description: 'optional',
    pet_2_equipment: 'optional',
    pet_2_auto_skill: 'optional',
    pet_2_pet_type: 'optional',
    pet_2_skill: 'optional',
    pet_2_date_expire: 'optional',
    pet_2_appearance: 'optional',
    pet_2_appearance_icon: 'optional',
    pet_3_name: 'optional',
    pet_3_nickname: 'optional',
    pet_3_icon: 'optional',
    pet_3_description: 'optional',
    pet_3_equipment: 'optional',
    pet_3_auto_skill: 'optional',
    pet_3_pet_type: 'optional',
    pet_3_skill: 'optional',
    pet_3_date_expire: 'optional',
    pet_3_appearance: 'optional',
    pet_3_appearance_icon: 'optional',
    pet_activate_flag: 'optional',
    world_share_pet_1_name: 'optional',
    world_share_pet_1_nickname: 'optional',
    world_share_pet_1_icon: 'optional',
    world_share_pet_1_description: 'optional',
    world_share_pet_1_pet_type: 'optional',
    world_share_pet_1_equipment_preset_no: 'optional',
    world_share_pet_1_equipment: 'optional',
    world_share_pet_1_auto_skill: 'optional',
    world_share_pet_1_skill: 'optional',
    world_share_pet_1_date_expire: 'optional',
    world_share_pet_1_appearance: 'optional',
    world_share_pet_1_appearance_icon: 'optional',
    world_share_pet_2_name: 'optional',
    world_share_pet_2_nickname: 'optional',
    world_share_pet_2_icon: 'optional',
    world_share_pet_2_description: 'optional',
    world_share_pet_2_pet_type: 'optional',
    world_share_pet_2_equipment_preset_no: 'optional',
    world_share_pet_2_equipment: 'optional',
    world_share_pet_2_auto_skill: 'optional',
    world_share_pet_2_skill: 'optional',
    world_share_pet_2_date_expire: 'optional',
    world_share_pet_2_appearance: 'optional',
    world_share_pet_2_appearance_icon: 'optional',
    world_share_pet_3_name: 'optional',
    world_share_pet_3_nickname: 'optional',
    world_share_pet_3_icon: 'optional',
    world_share_pet_3_description: 'optional',
    world_share_pet_3_pet_type: 'optional',
    world_share_pet_3_equipment_preset_no: 'optional',
    world_share_pet_3_equipment: 'optional',
    world_share_pet_3_auto_skill: 'optional',
    world_share_pet_3_skill: 'optional',
    world_share_pet_3_date_expire: 'optional',
    world_share_pet_3_appearance: 'optional',
    world_share_pet_3_appearance_icon: 'optional',
    world_share_pet_equipment_preset: 'optional',
    petite_luna_pet_skill: 'optional',
    world_link_pet_1_name: 'optional',
    world_link_pet_1_nickname: 'optional',
    world_link_pet_1_icon: 'optional',
    world_link_pet_1_description: 'optional',
    world_link_pet_1_pet_type: 'optional',
    world_link_pet_1_equipment_preset_no: 'optional',
    world_link_pet_1_equipment: 'optional',
    world_link_pet_1_auto_skill: 'optional',
    world_link_pet_1_skill: 'optional',
    world_link_pet_1_date_expire: 'optional',
    world_link_pet_1_appearance: 'optional',
    world_link_pet_1_appearance_icon: 'optional',
    world_link_pet_2_name: 'optional',
    world_link_pet_2_nickname: 'optional',
    world_link_pet_2_icon: 'optional',
    world_link_pet_2_description: 'optional',
    world_link_pet_2_pet_type: 'optional',
    world_link_pet_2_equipment_preset_no: 'optional',
    world_link_pet_2_equipment: 'optional',
    world_link_pet_2_auto_skill: 'optional',
    world_link_pet_2_skill: 'optional',
    world_link_pet_2_date_expire: 'optional',
    world_link_pet_2_appearance: 'optional',
    world_link_pet_2_appearance_icon: 'optional',
    world_link_pet_3_name: 'optional',
    world_link_pet_3_nickname: 'optional',
    world_link_pet_3_icon: 'optional',
    world_link_pet_3_description: 'optional',
    world_link_pet_3_pet_type: 'optional',
    world_link_pet_3_equipment_preset_no: 'optional',
    world_link_pet_3_equipment: 'optional',
    world_link_pet_3_auto_skill: 'optional',
    world_link_pet_3_skill: 'optional',
    world_link_pet_3_date_expire: 'optional',
    world_link_pet_3_appearance: 'optional',
    world_link_pet_3_appearance_icon: 'optional',
    // 포털 스펙은 객체, 스펙 정의가 같은 world_share_pet_equipment_preset 은 실측에서 배열이라 타입을 강제하지 않는다
    world_link_pet_equipment_preset: 'optional',
    world_link_petite_luna_pet_skill: 'optional',
    pet_look_slot_activate_flag: 'optional',
    pet_look_apply_flag: 'optional',
    pet_1_look: 'optional',
    pet_2_look: 'optional',
    pet_3_look: 'optional',
  } satisfies ExpectedKeysOf<CharacterPetEquipment>,
};

export const CHARACTER_SKILL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_class: 'string',
    // 값이 없으면 null이 온다
    character_skill_grade: 'any',
    character_skill: 'array',
  } satisfies ExpectedKeysOf<CharacterSkill>,
};

export const CHARACTER_LINK_SKILL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    // 직업 정보가 없으면 null이 온다
    character_class: 'any',
    character_link_skill: 'array',
    // 프리셋 키가 항상 오는지 확인한 기록이 없어, 빠져도 알리지 않는다
    character_link_skill_preset_1: 'optional',
    character_link_skill_preset_2: 'optional',
    character_link_skill_preset_3: 'optional',
    character_owned_link_skill: 'object',
    character_owned_link_skill_preset_1: 'optional',
    character_owned_link_skill_preset_2: 'optional',
    character_owned_link_skill_preset_3: 'optional',
  } satisfies ExpectedKeysOf<CharacterLinkSkill>,
};

export const CHARACTER_VMATRIX_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    // 직업 정보가 없으면 null이 온다
    character_class: 'any',
    character_v_core_equipment: 'array',
    // 잔여 강화 포인트 정보가 없으면 null이 온다
    character_v_matrix_remain_slot_upgrade_point: 'any',
    character_v_core_equipment_preset_1: 'optional',
    character_v_core_equipment_preset_2: 'optional',
    character_v_core_equipment_preset_3: 'optional',
    character_v_core_equipment_preset_4: 'optional',
    character_v_core_equipment_preset_5: 'optional',
  } satisfies ExpectedKeysOf<CharacterVMatrix>,
};

export const CHARACTER_HEXAMATRIX_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    // HEXA 코어 정보가 없으면 null이 온다
    character_hexa_core_equipment: 'any',
  } satisfies ExpectedKeysOf<CharacterHexaMatrix>,
};

export const CHARACTER_HEXAMATRIX_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    // 직업 정보가 없으면 null이 온다
    character_class: 'any',
    character_hexa_stat_core: 'array',
    // HEXA 스탯 II, III 코어 정보가 없으면 null이 온다
    character_hexa_stat_core_2: 'any',
    character_hexa_stat_core_3: 'any',
    character_hexa_stat_core_4: 'optional',
    preset_hexa_stat_core: 'array',
    preset_hexa_stat_core_2: 'any',
    preset_hexa_stat_core_3: 'any',
    preset_hexa_stat_core_4: 'optional',
  } satisfies ExpectedKeysOf<CharacterHexaMatrixStat>,
};

export const CHARACTER_DOJANG_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    character_class: 'string',
    world_name: 'string',
    dojang_best_floor: 'number',
    // 무릉도장 기록이 없으면 null이 온다
    date_dojang_record: 'any',
    dojang_best_time: 'number',
  } satisfies ExpectedKeysOf<CharacterDojang>,
};

export const CHARACTER_OTHER_STAT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    // 기타 능력치가 없는 캐릭터는 null이 온다
    other_stat: 'any',
  } satisfies ExpectedKeysOf<CharacterOtherStat>,
};

export const CHARACTER_RING_EXCHANGE_SKILL_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    date: 'string',
    character_class: 'string',
    // 등록한 반지가 없으면 null이 온다
    special_ring_exchange_name: 'any',
    special_ring_exchange_level: 'any',
    special_ring_exchange_icon: 'any',
    special_ring_exchange_description: 'any',
  } satisfies ExpectedKeysOf<CharacterRingExchangeSkillEquipment>,
};

export const CHARACTER_RING_RESERVE_SKILL_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 반지 미장착 시 null이 올 수 있어 문자열 필드는 타입을 강제하지 않는다
    date: 'any',
    character_class: 'string',
    special_ring_reserve_name: 'any',
    special_ring_reserve_level: 'any',
    special_ring_reserve_icon: 'any',
    special_ring_reserve_description: 'any',
  } satisfies ExpectedKeysOf<CharacterRingReserveSkillEquipment>,
};

// ─── Union ──────────────────────────────────────────────────────────────────

export const UNION_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    union_level: 'number',
    union_grade: 'string',
    // 아티팩트가 생기기 전 날짜의 값은 실 API로 확인하지 못해, 빠지거나 null이어도 알리지 않는다
    union_artifact_level: 'optional',
    union_artifact_exp: 'optional',
    // 2026년 12월 17일 점검 이후 데이터는 null이 온다 (포털 스펙 설명)
    union_artifact_point: 'optional',
  } satisfies ExpectedKeysOf<Union>,
};

export const UNION_RAIDER_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    union_raider_stat: 'array',
    union_occupied_stat: 'array',
    union_inner_stat: 'array',
    union_block: 'array',
    use_preset_no: 'number',
    // 응답 타입이 받는 null은 object 검사도 통과한다
    union_raider_preset_1: 'object',
    union_raider_preset_2: 'object',
    union_raider_preset_3: 'object',
    union_raider_preset_4: 'object',
    union_raider_preset_5: 'object',
    union_state_stat: 'optional',
    union_state_stat_preset: 'optional',
    union_max_point: 'optional',
  } satisfies ExpectedKeysOf<UnionRaider>,
};

export const UNION_ARTIFACT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    union_artifact_effect: 'array',
    union_artifact_crystal: 'array',
    // 잔여 아티팩트 AP 정보가 없으면 null이 온다
    union_artifact_remain_ap: 'any',
    use_preset_no: 'optional',
    union_artifact_preset_1: 'optional',
    union_artifact_preset_2: 'optional',
    union_artifact_preset_3: 'optional',
  } satisfies ExpectedKeysOf<UnionArtifact>,
};

export const UNION_CHAMPION_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    union_champion: 'array',
    champion_badge_total_info: 'array',
  } satisfies ExpectedKeysOf<UnionChampion>,
};

// ─── Guild ──────────────────────────────────────────────────────────────────

export const GUILD_ID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 없는 길드면 넥슨이 200과 null 을 준다 (2026-11-24 실측). SDK가 NexonNotFoundError 로 바꾼다
    oguild_id: 'any',
  } satisfies ExpectedKeysOf<GuildIdResponse>,
};

export const GUILD_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 최근 데이터 조회(date 생략)에서는 null이 온다
    date: 'any',
    world_name: 'string',
    guild_name: 'string',
    guild_level: 'number',
    guild_fame: 'number',
    guild_point: 'number',
    guild_master_name: 'string',
    guild_member_count: 'number',
    guild_user_count: 'optional',
    guild_member: 'array',
    guild_skill: 'array',
    guild_noblesse_skill: 'array',
  } satisfies ExpectedKeysOf<GuildBasic>,
};

// ─── Ranking ────────────────────────────────────────────────────────────────

export const RANKING_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ranking: 'array',
  } satisfies ExpectedKeysOf<OverallRanking>,
};

// ─── History ────────────────────────────────────────────────────────────────

export const STARFORCE_HISTORY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    count: 'number',
    starforce_history: 'array',
    // 마지막 페이지에서는 null이 온다
    next_cursor: 'any',
  } satisfies ExpectedKeysOf<StarforceHistory>,
};

export const POTENTIAL_HISTORY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    count: 'number',
    potential_history: 'array',
    // 마지막 페이지에서는 null이 온다
    next_cursor: 'any',
  } satisfies ExpectedKeysOf<PotentialHistory>,
};

export const CUBE_HISTORY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    count: 'number',
    cube_history: 'array',
    // 마지막 페이지에서는 null이 온다
    next_cursor: 'any',
  } satisfies ExpectedKeysOf<CubeHistory>,
};

export const SOUL_POTENTIAL_HISTORY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    count: 'number',
    soul_potential_history: 'array',
    // 마지막 페이지에서는 null이 온다
    next_cursor: 'any',
  } satisfies ExpectedKeysOf<SoulPotentialHistory>,
};

// ─── Notice ─────────────────────────────────────────────────────────────────

export const NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    notice: 'array',
  } satisfies ExpectedKeysOf<NoticeList>,
};

export const NOTICE_DETAIL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title: 'string',
    url: 'string',
    date: 'string',
    contents: 'string',
  } satisfies ExpectedKeysOf<NoticeDetail>,
};

export const UPDATE_NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    update_notice: 'array',
  } satisfies ExpectedKeysOf<UpdateNoticeList>,
};

export const EVENT_NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    event_notice: 'array',
  } satisfies ExpectedKeysOf<EventNoticeList>,
};

export const EVENT_NOTICE_DETAIL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title: 'string',
    url: 'string',
    contents: 'string',
    date: 'string',
    date_event_start: 'string',
    date_event_end: 'string',
  } satisfies ExpectedKeysOf<EventNoticeDetail>,
};

export const CASHSHOP_NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    cashshop_notice: 'array',
  } satisfies ExpectedKeysOf<CashshopNoticeList>,
};

export const CASHSHOP_NOTICE_DETAIL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title: 'string',
    url: 'string',
    contents: 'string',
    date: 'string',
    // 상시 판매 공지는 null이 올 수 있다 (목록 응답에서 실측)
    date_sale_start: 'any',
    date_sale_end: 'any',
    ongoing_flag: 'string',
  } satisfies ExpectedKeysOf<CashshopNoticeDetail>,
};

// ─── Battle Practice ────────────────────────────────────────────────────────

export const BATTLE_PRACTICE_REPLAY_ID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    replay_list: 'array',
  } satisfies ExpectedKeysOf<BattlePracticeReplayId>,
};

export const BATTLE_PRACTICE_RESULT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    register_date: 'string',
    total_play_time: 'number',
    total_damage: 'number',
    total_dps: 'number',
    end_type: 'string',
    like_count: 'number',
    skill_statistic: 'array',
  } satisfies ExpectedKeysOf<BattlePracticeResult>,
};

export const BATTLE_PRACTICE_SKILL_TIMELINE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    page_no: 'number',
    total_page_no: 'number',
    skill_timeline: 'array',
  } satisfies ExpectedKeysOf<BattlePracticeSkillTimeline>,
};

export const BATTLE_PRACTICE_CHARACTER_INFO_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    basic_object: 'object',
    stat_object: 'object',
    hyper_stat_object: 'object',
    propensity_object: 'object',
    ability_object: 'object',
    item_object: 'object',
    cash_item_object: 'object',
    pet_object: 'object',
    skill_object: 'object',
    link_skill_object: 'object',
    v_matrix_object: 'object',
    hexa_matrix_object: 'object',
    ring_reserve_skill_object: 'object',
    union_raider_object: 'object',
    union_artifact_object: 'object',
    union_champion_object: 'object',
    guild_object: 'object',
  } satisfies ExpectedKeysOf<BattlePracticeCharacterInfo>,
};

// ─── Scheduler ──────────────────────────────────────────────────────────────

export const SCHEDULER_CHARACTER_STATE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    // 기준일에 접속하지 않은 캐릭터는 값이 비어 올 수 있다
    date: 'any',
    character_name: 'string',
    world_name: 'string',
    character_level: 'number',
    character_class: 'string',
    daily_contents: 'array',
    weekly_contents: 'array',
    boss_contents: 'array',
    weekly_boss_clear_count: 'number',
    weekly_boss_clear_limit_count: 'number',
  } satisfies ExpectedKeysOf<SchedulerCharacterState>,
};
