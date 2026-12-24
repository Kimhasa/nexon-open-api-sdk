import type { OCID, NexonDate } from '../../_base/maple-base-types.js';

// GET /maplestory/v1/character/list

/** 계정에 있는 캐릭터 하나. `client.maplestory.character.getList()` 응답의 `character_list` 에 들어 있다. */
export interface CharacterSummary {
  /** 캐릭터 식별자(ocid). 캐릭터 정보를 조회하는 다른 메서드에 그대로 넣는다 */
  readonly ocid: OCID;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 (예: "스카니아") */
  readonly world_name: string;
  /** 캐릭터 직업 (예: "아크메이지(불,독)") */
  readonly character_class: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
}

/** 메이플스토리 계정 하나와 그 계정의 캐릭터 목록. `client.maplestory.character.getList()` 응답의 `account_list` 에 들어 있다. */
export interface AccountCharacterList {
  /** 메이플스토리 계정 식별자 */
  readonly account_id: string;
  /** 이 계정에 있는 캐릭터 목록 */
  readonly character_list: CharacterSummary[];
}

/** 내 계정의 캐릭터 목록. `client.maplestory.character.getList()` 의 응답이다. */
export interface CharacterList {
  /** 메이플스토리 계정 목록. API Key를 발급받은 넥슨 계정이 기준이다 */
  readonly account_list: AccountCharacterList[];
}

// GET /maplestory/v1/character/basic

/** 캐릭터 기본 정보. `client.maplestory.character.getBasic()` 의 응답이다. */
export interface CharacterBasic {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 (예: "스카니아") */
  readonly world_name: string;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 (예: "아크메이지(불,독)") */
  readonly character_class: string;
  /** 전직 차수 (문자열 숫자, 예: "6") */
  readonly character_class_level: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 현재 레벨에서 보유한 경험치 */
  readonly character_exp: number;
  /** 현재 레벨의 경험치 비율 (%, 문자열 숫자. 예: "43.75") */
  readonly character_exp_rate: string;
  /** 소속 길드 이름. 길드가 없으면 null */
  readonly character_guild_name: string | null;
  /**
   * 캐릭터 외형 이미지 URL. 동작, 감정표현, 무기 모션을 바꾼 주소는 `characterImageUrl()` 로 만든다.
   * 이펙트형 장비를 장착해도 이펙트는 이미지에 나오지 않는다 (넥슨 안내).
   */
  readonly character_image: string;
  /** 캐릭터 생성일 (KST, 시와 분은 항상 0) */
  readonly character_date_create: string;
  /** 최근 7일 동안 접속했는지 여부 ("true": 접속, "false": 미접속). boolean이 아니라 문자열이다 */
  readonly access_flag: string;
  /** 해방 퀘스트를 어디까지 완료했는지 ("0": 미완료, "1": 제네시스 무기 해방, "2": 데스티니 무기 1차 해방, "3": 데스티니 무기 2차 초월) */
  readonly liberation_quest_clear: string;
}

// GET /maplestory/v1/character/popularity

/** 캐릭터 인기도. `client.maplestory.character.getPopularity()` 의 응답이다. */
export interface CharacterPopularity {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 인기도 */
  readonly popularity: number;
}

// GET /maplestory/v1/character/stat

/** 캐릭터 정보창의 스탯 하나. `client.maplestory.character.getStat()` 응답의 `final_stat` 에 들어 있다. */
export interface FinalStat {
  /** 스탯 이름 (예: "전투력", "최소 스탯 공격력") */
  readonly stat_name: string;
  /** 스탯 값 (문자열 숫자, 예: "43.75"). 값이 없으면 null */
  readonly stat_value: string | null;
}

/** 캐릭터 정보창의 스탯(종합 능력치). `client.maplestory.character.getStat()` 의 응답이다. */
export interface CharacterStat {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 현재 스탯 목록. 전투력도 여기에 들어 있다 */
  readonly final_stat: FinalStat[];
  /** 아직 스탯에 투자하지 않은 AP */
  readonly remain_ap: number;
}

// GET /maplestory/v1/character/hyper-stat

/** 하이퍼 스탯 하나의 레벨과 상승량. `client.maplestory.character.getHyperStat()` 응답의 `hyper_stat_preset_1`~`3` 에 들어 있다. */
export interface HyperStatPreset {
  /** 하이퍼 스탯 종류 */
  readonly stat_type: string;
  /** 이 스탯에 투자한 포인트. 투자하지 않았으면 null */
  readonly stat_point: number | null;
  /** 하이퍼 스탯 레벨 */
  readonly stat_level: number;
  /** 스탯 상승량. 포인트를 투자하지 않았으면 null */
  readonly stat_increase: string | null;
}

/** 하이퍼 스탯. `client.maplestory.character.getHyperStat()` 의 응답이다. */
export interface CharacterHyperStat {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 적용 중인 프리셋 번호 (문자열 숫자, 예: "1") */
  readonly use_preset_no: string;
  /** 사용할 수 있는 최대 하이퍼 스탯 포인트 */
  readonly use_available_hyper_stat: number;
  /** 1번 프리셋의 하이퍼 스탯 목록 */
  readonly hyper_stat_preset_1: HyperStatPreset[];
  /** 1번 프리셋에 남은 하이퍼 스탯 포인트 */
  readonly hyper_stat_preset_1_remain_point: number;
  /** 2번 프리셋의 하이퍼 스탯 목록 */
  readonly hyper_stat_preset_2: HyperStatPreset[];
  /** 2번 프리셋에 남은 하이퍼 스탯 포인트 */
  readonly hyper_stat_preset_2_remain_point: number;
  /** 3번 프리셋의 하이퍼 스탯 목록 */
  readonly hyper_stat_preset_3: HyperStatPreset[];
  /** 3번 프리셋에 남은 하이퍼 스탯 포인트 */
  readonly hyper_stat_preset_3_remain_point: number;
}

// GET /maplestory/v1/character/propensity

/** 성향 6종의 레벨. `client.maplestory.character.getPropensity()` 의 응답이다. */
export interface CharacterPropensity {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 카리스마 레벨 */
  readonly charisma_level: number;
  /** 감성 레벨 */
  readonly sensibility_level: number;
  /** 통찰력 레벨 */
  readonly insight_level: number;
  /** 의지 레벨 */
  readonly willingness_level: number;
  /** 손재주 레벨 */
  readonly handicraft_level: number;
  /** 매력 레벨 */
  readonly charm_level: number;
}

// GET /maplestory/v1/character/ability

/** 어빌리티 옵션 한 줄. `client.maplestory.character.getAbility()` 응답의 `ability_info` 에 들어 있다. */
export interface AbilityInfo {
  /** 어빌리티 번호 (문자열 숫자) */
  readonly ability_no: string;
  /** 이 옵션의 등급 */
  readonly ability_grade: string;
  /** 옵션 내용과 수치를 함께 적은 문구 */
  readonly ability_value: string;
}

/** 어빌리티 프리셋 하나. `client.maplestory.character.getAbility()` 응답의 `ability_preset_1`~`3` 에 들어 있다. */
export interface AbilityPreset {
  /** 이 프리셋의 어빌리티 등급 */
  readonly ability_preset_grade: string;
  /** 이 프리셋의 어빌리티 옵션 목록 */
  readonly ability_info: AbilityInfo[];
}

/** 어빌리티. `client.maplestory.character.getAbility()` 의 응답이다. */
export interface CharacterAbility {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 적용 중인 어빌리티 등급 */
  readonly ability_grade: string;
  /** 적용 중인 어빌리티 옵션 목록 */
  readonly ability_info: AbilityInfo[];
  /** 보유 명성치 */
  readonly remain_fame: number;
  /** 적용 중인 어빌리티 프리셋 번호. 값이 없으면 null */
  readonly preset_no: number | null;
  /** 1번 어빌리티 프리셋. 값이 없으면 null */
  readonly ability_preset_1: AbilityPreset | null;
  /** 2번 어빌리티 프리셋. 값이 없으면 null */
  readonly ability_preset_2: AbilityPreset | null;
  /** 3번 어빌리티 프리셋. 값이 없으면 null */
  readonly ability_preset_3: AbilityPreset | null;
}

// GET /maplestory/v1/character/item-equipment

/**
 * 장비 최종 옵션(`item_total_option`). 기본 옵션에 추가 옵션, 주문서, 스타포스 등을 모두 더한 값이다. 수치는 "150" 같은 문자열 숫자로 온다.
 *
 * 장비 전체의 합계는 `sumItemTotalOptions()` 로 구한다.
 */
export interface ItemTotalOption {
  /** STR */
  readonly str: string;
  /** DEX */
  readonly dex: string;
  /** INT */
  readonly int: string;
  /** LUK */
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
  /** 보스 몬스터 공격 시 데미지 증가 (%) */
  readonly boss_damage: string;
  /** 몬스터 방어율 무시 (%) */
  readonly ignore_monster_armor: string;
  /** 올스탯 (%) */
  readonly all_stat: string;
  /** 데미지 (%) */
  readonly damage: string;
  /** 착용 레벨 감소 */
  readonly equipment_level_decrease: number;
  /** 최대 HP (%) */
  readonly max_hp_rate: string;
  /** 최대 MP (%) */
  readonly max_mp_rate: string;
}

/** 장비 기본 옵션(`item_base_option`). 아무 강화도 하지 않은 상태의 값이다. 수치는 "150" 같은 문자열 숫자로 온다. */
export interface ItemBaseOption {
  /** STR */
  readonly str: string;
  /** DEX */
  readonly dex: string;
  /** INT */
  readonly int: string;
  /** LUK */
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
  /** 보스 몬스터 공격 시 데미지 증가 (%) */
  readonly boss_damage: string;
  /** 몬스터 방어율 무시 (%) */
  readonly ignore_monster_armor: string;
  /** 올스탯 (%) */
  readonly all_stat: string;
  /** 최대 HP (%) */
  readonly max_hp_rate: string;
  /** 최대 MP (%) */
  readonly max_mp_rate: string;
  /** 기본 착용 레벨 */
  readonly base_equipment_level: number;
}

/** 익셉셔널 강화로 붙은 옵션(`item_exceptional_option`). 수치는 "150" 같은 문자열 숫자로 온다. */
export interface ItemExceptionalOption {
  /** STR */
  readonly str: string;
  /** DEX */
  readonly dex: string;
  /** INT */
  readonly int: string;
  /** LUK */
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 익셉셔널 강화 적용 횟수 */
  readonly exceptional_upgrade?: number | undefined;
}

/** 추가 옵션(`item_add_option`). 환생의 불꽃으로 붙는 옵션이다. 수치는 "150" 같은 문자열 숫자로 온다. */
export interface ItemAddOption {
  /** STR */
  readonly str: string;
  /** DEX */
  readonly dex: string;
  /** INT */
  readonly int: string;
  /** LUK */
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
  /** 보스 몬스터 공격 시 데미지 증가 (%) */
  readonly boss_damage: string;
  /** 데미지 (%) */
  readonly damage: string;
  /** 올스탯 (%) */
  readonly all_stat: string;
  /** 착용 레벨 감소 */
  readonly equipment_level_decrease: number;
}

/** 주문서 등으로 붙은 기타 옵션(`item_etc_option`)과 스타포스 옵션(`item_starforce_option`). 수치는 "150" 같은 문자열 숫자로 온다. */
export interface ItemEtcOption {
  /** STR */
  readonly str: string;
  /** DEX */
  readonly dex: string;
  /** INT */
  readonly int: string;
  /** LUK */
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
}

/** 장착 장비 하나. `client.maplestory.character.getItemEquipment()` 응답의 `item_equipment` 에 들어 있다. */
export interface ItemEquipment {
  /** 장비 부위 이름 */
  readonly item_equipment_part: string;
  /** 장비 슬롯 위치. 반지 1~4처럼 같은 부위가 여러 개일 때 구분하는 값이다 */
  readonly item_equipment_slot: string;
  /** 장비 이름 */
  readonly item_name: string;
  /** 장비 아이콘 URL */
  readonly item_icon: string;
  /** 장비 설명. 설명이 없는 장비면 null */
  readonly item_description: string | null;
  /** 외형으로 보이는 장비 이름 */
  readonly item_shape_name: string;
  /** 외형으로 보이는 장비의 아이콘 URL */
  readonly item_shape_icon: string;
  /** 착용할 수 있는 성별. 성별 제한이 없으면 null */
  readonly item_gender: string | null;
  /** 최종 옵션 (강화 수치를 모두 더한 값) */
  readonly item_total_option: ItemTotalOption;
  /** 기본 옵션 (강화하지 않은 상태의 값) */
  readonly item_base_option: ItemBaseOption;
  /** 잠재능력 봉인 여부 ("true": 봉인, "false": 봉인 없음) */
  readonly potential_option_flag: string;
  /** 에디셔널 잠재능력 봉인 여부 ("true": 봉인, "false": 봉인 없음) */
  readonly additional_potential_option_flag: string;
  /** 잠재능력 등급 (예: "레어", "에픽", "유니크", "레전드리"). 잠재능력이 없으면 null */
  readonly potential_option_grade: string | null;
  /** 에디셔널 잠재능력 등급 (예: "레어", "에픽", "유니크", "레전드리"). 에디셔널 잠재능력이 없으면 null */
  readonly additional_potential_option_grade: string | null;
  /** 잠재능력 첫 번째 옵션 (예: "STR +12%"). 없으면 null */
  readonly potential_option_1: string | null;
  /** 잠재능력 두 번째 옵션. 없으면 null */
  readonly potential_option_2: string | null;
  /** 잠재능력 세 번째 옵션. 없으면 null */
  readonly potential_option_3: string | null;
  /** 에디셔널 잠재능력 첫 번째 옵션. 없으면 null */
  readonly additional_potential_option_1: string | null;
  /** 에디셔널 잠재능력 두 번째 옵션. 없으면 null */
  readonly additional_potential_option_2: string | null;
  /** 에디셔널 잠재능력 세 번째 옵션. 없으면 null */
  readonly additional_potential_option_3: string | null;
  /** 착용 레벨 증가 */
  readonly equipment_level_increase: number;
  /** 익셉셔널 강화로 붙은 옵션 */
  readonly item_exceptional_option: ItemExceptionalOption;
  /** 추가 옵션 (환생의 불꽃으로 붙은 옵션) */
  readonly item_add_option: ItemAddOption;
  /** 성장 경험치 */
  readonly growth_exp: number;
  /** 성장 레벨 */
  readonly growth_level: number;
  /** 주문서로 업그레이드한 횟수 (문자열 숫자) */
  readonly scroll_upgrade: string;
  /** 가위 사용 가능 횟수 (문자열 숫자). 교환 불가 장비와 가위 횟수가 없는 교환 가능 장비는 "255" */
  readonly cuttable_count: string;
  /** 황금 망치 재련 적용 여부 ("1": 적용, 그 밖의 값: 미적용) */
  readonly golden_hammer_flag: string;
  /** 복구 가능 횟수 (문자열 숫자). 주문서 실패로 줄어든 업그레이드 횟수 중 되돌릴 수 있는 수다 */
  readonly scroll_resilience_count: string;
  /**
   * 남은 업그레이드 가능 횟수 (문자열 숫자).
   * 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `scroll_upgradable_count` 로 적혀 있다.
   */
  readonly scroll_upgradeable_count?: string | undefined;
  /** 포털 스펙에 적힌 이름이다. 실제 응답에는 없고 `scroll_upgradeable_count` 로 온다 (2026-11-24 실측) */
  readonly scroll_upgradable_count?: string | undefined;
  /** 소울 이름. 소울을 장착하지 않았으면 null */
  readonly soul_name: string | null;
  /** 소울 옵션. 소울을 장착하지 않았으면 null */
  readonly soul_option: string | null;
  /** 주문서 등으로 붙은 기타 옵션 */
  readonly item_etc_option: ItemEtcOption;
  /** 스타포스 별 개수 (문자열 숫자). 숫자로 비교하거나 정렬할 때는 `getItemStarforce()` 로 바꾼다 */
  readonly starforce: string;
  /** 놀라운 장비 강화 주문서(놀장강) 사용 여부 ("0": 미사용, "1": 사용) */
  readonly starforce_scroll_flag: string;
  /** 스타포스 강화로 붙은 옵션 */
  readonly item_starforce_option: ItemEtcOption;
  /** 특수 반지 레벨 */
  readonly special_ring_level: number;
  /** 장비 유효 기간 (KST, 예: "2023-12-21T17:28+09:00"). 만료되면 "expired", 무제한이면 null */
  readonly date_expire: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용). 값이 없으면 null */
  readonly freestyle_flag: string | null;
  /** 소울 잠재능력 등급. 소울 잠재능력이 없으면 null */
  readonly soul_potential_grade?: string | null | undefined;
  /** 소울 증폭 단계. 값이 없으면 null */
  readonly soul_potential_amplified_grade?: number | null | undefined;
  /** 소울 잠재능력 첫 번째 옵션. 없으면 null */
  readonly soul_potential_option_1?: string | null | undefined;
  /** 소울 잠재능력 두 번째 옵션. 없으면 null */
  readonly soul_potential_option_2?: string | null | undefined;
  /** 소울 잠재능력 세 번째 옵션. 없으면 null */
  readonly soul_potential_option_3?: string | null | undefined;
  /** 소울 공격력 증가 옵션. 값이 없으면 null */
  readonly soul_pad?: string | null | undefined;
  /** 소울 마력 증가 옵션. 값이 없으면 null */
  readonly soul_mad?: string | null | undefined;
  /** 소울 활성 여부 ("0": 비활성, "1": 활성). 값이 없으면 null */
  readonly soul_active?: string | null | undefined;
}

/**
 * 장비 프리셋에 등록한 장비 하나. `client.maplestory.character.getItemEquipment()` 응답의 `item_equipment_preset_1`~`3` 에 들어 있다.
 *
 * 포털 스펙과 달리 실제 응답의 필드는 장착 장비(`ItemEquipment`)와 같다 (2026-11-24 실측).
 */
export interface PresetItemEquipment extends Omit<
  ItemEquipment,
  'item_equipment_slot' | 'potential_option_flag' | 'additional_potential_option_flag'
> {
  /**
   * 장비 슬롯 위치. 반지 1~4처럼 같은 부위가 여러 개일 때 구분하는 값이다.
   * 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `equipment_slot` 으로 적혀 있다.
   */
  readonly item_equipment_slot?: string | undefined;
  /** 포털 스펙에 적힌 이름이다. 실제 응답에는 없고 `item_equipment_slot` 으로 온다 (2026-11-24 실측) */
  readonly equipment_slot?: string | undefined;
  /** 잠재능력 봉인 여부 ("true": 봉인, "false": 봉인 없음). 포털 스펙에는 없지만 실제 응답에 온다 (2026-11-24 실측) */
  readonly potential_option_flag?: string | undefined;
  /** 에디셔널 잠재능력 봉인 여부 ("true": 봉인, "false": 봉인 없음). 포털 스펙에는 없지만 실제 응답에 온다 (2026-11-24 실측) */
  readonly additional_potential_option_flag?: string | undefined;
}

/** 드래곤 장비와 메카닉 장비의 익셉셔널 강화 옵션. `ClassItemEquipment` 의 `item_exceptional_option` 에 들어 있다. */
export interface ClassItemExceptionalOption extends ItemExceptionalOption {
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 익셉셔널 강화 적용 횟수가 없다. */
  readonly exceptional_upgrade?: number | undefined;
}

/**
 * 에반의 드래곤 장비나 메카닉 장비 하나. `client.maplestory.character.getItemEquipment()` 응답의 `dragon_equipment`, `mechanic_equipment` 에 들어 있다.
 *
 * 실측한 캐릭터 중에 에반과 메카닉이 없어, 슬롯 위치와 남은 업그레이드 가능 횟수가 어떤 이름으로 오는지 확인하지 못했다.
 * `item_equipment_slot` 과 `equipment_slot`, `scroll_upgradeable_count` 와 `scroll_upgradable_count` 를 함께 확인한다.
 */
export interface ClassItemEquipment extends Omit<
  PresetItemEquipment,
  | 'potential_option_grade'
  | 'additional_potential_option_grade'
  | 'potential_option_1'
  | 'potential_option_2'
  | 'potential_option_3'
  | 'additional_potential_option_1'
  | 'additional_potential_option_2'
  | 'additional_potential_option_3'
> {
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력 등급이 없다. */
  readonly potential_option_grade?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 에디셔널 잠재능력 등급이 없다. */
  readonly additional_potential_option_grade?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력 옵션이 없다. */
  readonly potential_option_1?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력 옵션이 없다. */
  readonly potential_option_2?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력 옵션이 없다. */
  readonly potential_option_3?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 에디셔널 잠재능력 옵션이 없다. */
  readonly additional_potential_option_1?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 에디셔널 잠재능력 옵션이 없다. */
  readonly additional_potential_option_2?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 에디셔널 잠재능력 옵션이 없다. */
  readonly additional_potential_option_3?: string | null | undefined;
  /** 익셉셔널 강화로 붙은 옵션 */
  readonly item_exceptional_option: ClassItemExceptionalOption;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 잠재능력 등급이 없다. */
  readonly soul_potential_grade?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 증폭 단계가 없다. */
  readonly soul_potential_amplified_grade?: number | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 잠재능력 옵션이 없다. */
  readonly soul_potential_option_1?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 잠재능력 옵션이 없다. */
  readonly soul_potential_option_2?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 잠재능력 옵션이 없다. */
  readonly soul_potential_option_3?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 공격력 증가 옵션이 없다. */
  readonly soul_pad?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 마력 증가 옵션이 없다. */
  readonly soul_mad?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 소울 활성 여부가 없다. */
  readonly soul_active?: string | null | undefined;
}

/** 장착 중인 칭호. `client.maplestory.character.getItemEquipment()` 응답의 `title` 에 들어 있다. */
export interface TitleInfo {
  /** 칭호 이름 */
  readonly title_name: string;
  /** 칭호 아이콘 URL */
  readonly title_icon: string;
  /** 칭호 설명 */
  readonly title_description: string;
  /** 칭호 유효 기간 (KST, 예: "2023-12-21T17:28+09:00"). 만료되면 "expired", 무제한이면 null */
  readonly date_expire: string | null;
  /** 칭호 옵션 유효 기간 (KST, 예: "2023-12-21T17:28+09:00"). 만료되면 "expired", 무제한이면 null */
  readonly date_option_expire: string | null;
  /** 외형 설정에 등록한 칭호 이름. 등록한 칭호가 없으면 null. 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly title_shape_name: string | null;
  /** 외형 설정에 등록한 칭호의 아이콘 URL. 등록한 칭호가 없으면 null. 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly title_shape_icon: string | null;
  /** 외형 설정에 등록한 칭호의 설명. 등록한 칭호가 없으면 null. 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly title_shape_description: string | null;
  /** 적용 중인 칭호 프리셋 번호. 값이 없으면 null */
  readonly preset_no?: number | null | undefined;
  /** 칭호 프리셋 1번. 포털 스펙에 적힌 위치이고, 실제 응답에서는 최상위의 `title_preset1` 로 온다 (2026-11-24 실측) */
  readonly title_preset_1?: TitlePresetInfo | null | undefined;
  /** 칭호 프리셋 2번. 포털 스펙에 적힌 위치이고, 실제 응답에서는 최상위의 `title_preset2` 로 온다 (2026-11-24 실측) */
  readonly title_preset_2?: TitlePresetInfo | null | undefined;
  /** 칭호 프리셋 3번. 포털 스펙에 적힌 위치이고, 실제 응답에서는 최상위의 `title_preset3` 으로 온다 (2026-11-24 실측) */
  readonly title_preset_3?: TitlePresetInfo | null | undefined;
}

/** 칭호 프리셋 하나. `client.maplestory.character.getItemEquipment()` 응답의 `title_preset1`~`3` 에 들어 있다. */
export interface TitlePresetInfo {
  /** 칭호 이름. 프리셋에 칭호를 넣지 않았으면 null */
  readonly title_name: string | null;
  /** 칭호 아이콘 URL. 프리셋에 칭호를 넣지 않았으면 null */
  readonly title_icon: string | null;
  /** 칭호 설명. 프리셋에 칭호를 넣지 않았으면 null */
  readonly title_description: string | null;
  /** 칭호 유효 기간 (KST). 값이 없으면 null */
  readonly date_expire: string | null;
  /** 칭호 옵션 유효 기간 (KST, 예: "2023-12-21T17:28+09:00"). 만료되면 "expired", 무제한이면 null */
  readonly date_option_expire: string | null;
  /** 외형 설정에 등록한 칭호 이름. 값이 없으면 null */
  readonly title_shape_name: string | null;
  /** 외형 설정에 등록한 칭호의 아이콘 URL. 값이 없으면 null */
  readonly title_shape_icon: string | null;
  /** 외형 설정에 등록한 칭호의 설명. 값이 없으면 null */
  readonly title_shape_description: string | null;
  /** 이 프리셋의 비활성화 여부. 문자열로 오며, 값의 뜻은 포털 스펙에 적혀 있지 않다 */
  readonly disable_flag: string;
}

/** 외형 설정에 등록한 훈장. `client.maplestory.character.getItemEquipment()` 응답의 `medal_shape` 에 들어 있다. */
export interface MedalShape {
  /** 외형 설정에 등록한 훈장 이름 */
  readonly medal_shape_name: string;
  /** 외형 설정에 등록한 훈장의 아이콘 URL */
  readonly medal_shape_icon: string;
  /** 외형 설정에 등록한 훈장의 설명. 값이 없으면 null */
  readonly medal_shape_description: string | null;
  /** 등록한 훈장에 모루로 입힌 외형의 장비 이름 */
  readonly medal_shape_changed_name: string;
  /** 등록한 훈장에 모루로 입힌 외형의 아이콘 URL */
  readonly medal_shape_changed_icon: string;
  /** 등록한 훈장에 모루로 입힌 외형의 훈장 설명. 값이 없으면 null */
  readonly medal_shape_changed_description: string | null;
}

/** 장착 장비(캐시 장비 제외)와 장비 프리셋, 칭호. `client.maplestory.character.getItemEquipment()` 의 응답이다. */
export interface CharacterItemEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 적용 중인 장비 프리셋 번호. 값이 없으면 null */
  readonly preset_no: number | null;
  /** 장착 중인 장비 목록 */
  readonly item_equipment: ItemEquipment[];
  /** 1번 장비 프리셋의 장비 목록 */
  readonly item_equipment_preset_1: PresetItemEquipment[];
  /** 2번 장비 프리셋의 장비 목록 */
  readonly item_equipment_preset_2: PresetItemEquipment[];
  /** 3번 장비 프리셋의 장비 목록 */
  readonly item_equipment_preset_3: PresetItemEquipment[];
  /** 장착 중인 칭호. 칭호를 장착하지 않았으면 null */
  readonly title: TitleInfo | null;
  /**
   * 칭호 프리셋 1번. 빈 프리셋은 `title_name` 등이 null이다.
   * 실제 응답에 오는 위치와 이름이다 (2026-11-24 실측). 포털 스펙에는 `title.title_preset_1` 로 적혀 있다.
   */
  readonly title_preset1?: TitlePresetInfo | null | undefined;
  /**
   * 칭호 프리셋 2번. 빈 프리셋은 `title_name` 등이 null이다.
   * 실제 응답에 오는 위치와 이름이다 (2026-11-24 실측). 포털 스펙에는 `title.title_preset_2` 로 적혀 있다.
   */
  readonly title_preset2?: TitlePresetInfo | null | undefined;
  /**
   * 칭호 프리셋 3번. 빈 프리셋은 `title_name` 등이 null이다.
   * 실제 응답에 오는 위치와 이름이다 (2026-11-24 실측). 포털 스펙에는 `title.title_preset_3` 으로 적혀 있다.
   */
  readonly title_preset3?: TitlePresetInfo | null | undefined;
  /** 외형 설정에 등록한 훈장. 등록한 훈장이 없으면 null. 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly medal_shape: MedalShape | null;
  /** 에반의 드래곤 장비 목록. 에반일 때만 들어 있다 */
  readonly dragon_equipment: ClassItemEquipment[];
  /** 메카닉 장비 목록. 메카닉일 때만 들어 있다 */
  readonly mechanic_equipment: ClassItemEquipment[];
}

// GET /maplestory/v1/character/cashitem-equipment

/** 캐시 장비에 적용한 컬러링 프리즘(`cash_item_coloring_prism`)이나 이펙트 프리즘(`cash_item_effect_prism`)의 색상 설정. */
export interface CashItemColoringPrism {
  /** 프리즘을 적용한 색상 범위 */
  readonly color_range: string;
  /** 색조 */
  readonly hue: number;
  /** 채도 */
  readonly saturation: number;
  /** 명도 */
  readonly value: number;
  /** 순수한 검은색도 명도 조절에 포함하는지 여부 ("0": 미포함, "1": 포함) */
  readonly black_inclusive_flag?: string | undefined;
}

/** 캐시 장비의 커스텀 오리진 하나. 캐시 장비의 `custom_origin` 에 들어 있다. */
export interface CashItemCustomOrigin {
  /** 커스텀 오리진 번호 */
  readonly custom_origin_no: number;
  /** x축 위치 (문자열로 온다) */
  readonly x: string;
  /** y축 위치 (문자열로 온다) */
  readonly y: string;
}

/** 캐시 장비에 붙은 옵션 하나. `cash_item_option` 에 들어 있다. */
export interface CashItemOption {
  /** 옵션 종류 */
  readonly option_type: string;
  /** 옵션 수치 (문자열로 온다) */
  readonly option_value: string;
}

/** 캐시 장비 하나. `client.maplestory.character.getCashItemEquipment()` 응답의 장착 목록과 코디 프리셋에 들어 있다. */
export interface CashItemEquipmentItem {
  /** 캐시 장비 부위 이름 */
  readonly cash_item_equipment_part: string;
  /** 캐시 장비 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 장비 이름 */
  readonly cash_item_name: string;
  /** 캐시 장비 아이콘 URL */
  readonly cash_item_icon: string;
  /** 캐시 장비 설명. 설명이 없으면 null */
  readonly cash_item_description: string | null;
  /** 캐시 장비에 붙은 옵션 목록 */
  readonly cash_item_option: CashItemOption[];
  /** 캐시 장비 유효 기간 (KST, 예: "2023-12-21T17:28+09:00"). 만료되면 "expired", 무제한이면 null */
  readonly date_expire: string | null;
  /** 캐시 장비 옵션 유효 기간 (KST, 시간 단위라 분은 항상 0). 만료되면 "expired", 무제한이면 null */
  readonly date_option_expire: string | null;
  /** 캐시 장비 라벨 (예: 마스터라벨). 라벨이 없으면 null */
  readonly cash_item_label: string | null;
  /** 컬러링 프리즘 설정. 적용하지 않았으면 null */
  readonly cash_item_coloring_prism: CashItemColoringPrism | null;
  /** 캐시 무기에 적용한 이펙트 프리즘 설정. 적용하지 않았으면 null. 2025년 11월 20일 데이터부터 조회할 수 있다 */
  readonly cash_item_effect_prism: CashItemColoringPrism | null;
  /** 착용할 수 있는 성별. 성별 제한이 없으면 null */
  readonly item_gender: string | null;
  /**
   * 캐시 장비 스킬
   * @deprecated 포털 스펙에서 사라진 필드다. `skills` 로 읽는다. 다음 MAJOR에서 삭제한다.
   */
  readonly cash_item_skills?: string[] | undefined;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
  /** 표정 합성 정보. 값이 없으면 null. 2025년 11월 20일 데이터부터 조회할 수 있다 */
  readonly emotion_name: string | null;
  /** 컬러링 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly coloring_prism_flag?: string | undefined;
  /** 이펙트 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly effect_prism_flag?: string | undefined;
  /** 캐시 장비의 스킬 이름 목록. 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly skills?: string[] | undefined;
  /** 커스텀 오리진 목록 */
  readonly custom_origin?: CashItemCustomOrigin[] | undefined;
}

/** 월드 공유 마스터라벨 슬롯에 장착한 캐시 장비 하나. `client.maplestory.character.getCashItemEquipment()` 응답의 `world_share_master_label_base` 에 들어 있다. */
export interface WorldShareMasterLabelItem {
  /** 캐시 장비 부위 이름 */
  readonly cash_item_equipment_part: string;
  /** 캐시 장비 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 장비 이름 */
  readonly cash_item_name: string;
  /** 캐시 장비 아이콘 URL */
  readonly cash_item_icon: string;
  /** 캐시 장비 설명. 설명이 없으면 null */
  readonly cash_item_description: string | null;
  /** 캐시 장비에 붙은 옵션 목록 */
  readonly cash_item_option: CashItemOption[];
  /** 캐시 장비 유효 기간 (KST, 예: "2023-12-21T17:28+09:00"). 만료되면 "expired", 무제한이면 null */
  readonly date_expire: string | null;
  /** 캐시 장비 옵션 유효 기간 (KST, 시간 단위라 분은 항상 0). 만료되면 "expired", 무제한이면 null */
  readonly date_option_expire: string | null;
  /** 캐시 장비 라벨 (예: 마스터라벨). 라벨이 없으면 null */
  readonly cash_item_label: string | null;
  /** 컬러링 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly coloring_prism_flag: string;
  /** 컬러링 프리즘 설정. 적용하지 않았으면 null */
  readonly cash_item_coloring_prism: CashItemColoringPrism | null;
  /** 이펙트 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly effect_prism_flag: string;
  /** 캐시 무기에 적용한 이펙트 프리즘 설정. 적용하지 않았으면 null. 2025년 11월 20일 데이터부터 조회할 수 있다 */
  readonly cash_item_effect_prism: CashItemColoringPrism | null;
  /** 착용할 수 있는 성별. 성별 제한이 없으면 null */
  readonly item_gender: string | null;
  /** 캐시 장비의 스킬 이름 목록 */
  readonly skills: string[];
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
}

/** 장착 캐시 장비와 코디 프리셋. `client.maplestory.character.getCashItemEquipment()` 의 응답이다. */
export interface CharacterCashItemEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 캐릭터 외형 모드 ("0": 일반 모드, "1": 제로는 베타, 엔젤릭버스터는 드레스 업 모드) */
  readonly character_look_mode: string;
  /** 적용 중인 캐시 장비 프리셋 번호. 값이 없으면 null */
  readonly preset_no: number | null;
  /** 장착 중인 캐시 장비 목록 */
  readonly cash_item_equipment_base: CashItemEquipmentItem[];
  /** 1번 코디 프리셋의 캐시 장비 목록 */
  readonly cash_item_equipment_preset_1: CashItemEquipmentItem[];
  /** 2번 코디 프리셋의 캐시 장비 목록 */
  readonly cash_item_equipment_preset_2: CashItemEquipmentItem[];
  /** 3번 코디 프리셋의 캐시 장비 목록 */
  readonly cash_item_equipment_preset_3: CashItemEquipmentItem[];
  /** 제로는 베타, 엔젤릭버스터는 드레스 업 모드에서 장착 중인 캐시 장비 목록 */
  readonly additional_cash_item_equipment_base: CashItemEquipmentItem[];
  /** 제로는 베타, 엔젤릭버스터는 드레스 업 모드의 1번 코디 프리셋 */
  readonly additional_cash_item_equipment_preset_1: CashItemEquipmentItem[];
  /** 제로는 베타, 엔젤릭버스터는 드레스 업 모드의 2번 코디 프리셋 */
  readonly additional_cash_item_equipment_preset_2: CashItemEquipmentItem[];
  /** 제로는 베타, 엔젤릭버스터는 드레스 업 모드의 3번 코디 프리셋 */
  readonly additional_cash_item_equipment_preset_3: CashItemEquipmentItem[];
  /** 월드 공유 마스터라벨 슬롯 활성화 여부 ("0": 비활성, "1": 활성) */
  readonly world_share_master_label_activate_flag?: string | undefined;
  /** 월드 공유 마스터라벨 슬롯에 장착한 캐시 장비 목록 */
  readonly world_share_master_label_base?: WorldShareMasterLabelItem[] | undefined;
}

// GET /maplestory/v1/character/symbol-equipment

/** 심볼 하나의 레벨, 성장치, 증가 수치. 장착 심볼과 연무장 리플레이의 심볼 정보에 함께 쓴다. */
export interface SymbolInfo {
  /** 심볼 이름 */
  readonly symbol_name: string;
  /** 심볼 아이콘 URL */
  readonly symbol_icon: string;
  /** 심볼 설명 */
  readonly symbol_description: string;
  /** 심볼로 오르는 포스 수치 (문자열로 온다). 아케인심볼이면 아케인포스다 */
  readonly symbol_force: string;
  /** 심볼 레벨 */
  readonly symbol_level: number;
  /** 심볼로 증가한 STR (문자열로 온다) */
  readonly symbol_str: string;
  /** 심볼로 증가한 DEX (문자열로 온다) */
  readonly symbol_dex: string;
  /** 심볼로 증가한 INT (문자열로 온다) */
  readonly symbol_int: string;
  /** 심볼로 증가한 LUK (문자열로 온다) */
  readonly symbol_luk: string;
  /** 심볼로 증가한 HP (문자열로 온다) */
  readonly symbol_hp: string;
  /** 심볼로 증가한 아이템 드롭률 (%, 문자열로 온다) */
  readonly symbol_drop_rate: string;
  /** 심볼로 증가한 메소 획득량 (%, 문자열로 온다) */
  readonly symbol_meso_rate: string;
  /** 심볼로 증가한 경험치 획득량 (%, 문자열로 온다) */
  readonly symbol_exp_rate: string;
  /** 현재 보유한 성장치 */
  readonly symbol_growth_count: number;
  /** 다음 레벨로 올리는 데 필요한 성장치 */
  readonly symbol_require_growth_count: number;
  /** 심볼의 부가 효과 설명. 값이 없으면 null */
  readonly symbol_other_effect_description?: string | null | undefined;
}

/** 장착한 심볼 하나. `client.maplestory.character.getSymbolEquipment()` 응답의 `symbol` 에 들어 있다. */
export interface CharacterSymbolInfo extends SymbolInfo {
  /** 어센틱 스펙트럼 목록. 프라임 어센틱 심볼에만 있다 */
  readonly symbol_authentic_spectrum?: SymbolAuthenticSpectrum[] | null | undefined;
}

/** 프라임 어센틱 심볼의 어센틱 스펙트럼 스탯 하나. `symbol_authentic_spectrum` 에 들어 있다. */
export interface SymbolAuthenticSpectrum {
  /** 스펙트럼 스탯 이름 */
  readonly stat_name: string;
  /** 스펙트럼 스탯 레벨 */
  readonly stat_level: number;
  /** 스펙트럼 스탯 수치 (문자열로 온다) */
  readonly stat_value: string;
}

/** 장착한 심볼 목록. `client.maplestory.character.getSymbolEquipment()` 의 응답이다. */
export interface CharacterSymbolEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 장착한 심볼 목록 */
  readonly symbol: CharacterSymbolInfo[];
}

// GET /maplestory/v1/character/set-effect

/** 세트 효과 한 단계. 장비를 몇 개 착용하면 어떤 효과를 받는지 담으며, `set_effect_info` 와 `set_option_full` 에 들어 있다. */
export interface SetEffectOption {
  /** 이 효과를 받는 데 필요한 장비 수 (세트 효과 레벨) */
  readonly set_count: number;
  /** 세트 효과 내용 */
  readonly set_option: string;
}

/** 세트 하나와 그 세트 효과. `client.maplestory.character.getSetEffect()` 응답의 `set_effect` 에 들어 있다. */
export interface SetEffectInfo {
  /** 세트 효과 이름 */
  readonly set_name: string;
  /** 착용한 세트 장비 수 (럭키 아이템 포함) */
  readonly total_set_count: number;
  /** 지금 적용 중인 단계의 세트 효과 목록 */
  readonly set_effect_info: SetEffectOption[];
  /** 아직 적용되지 않은 단계까지 포함한 모든 세트 효과 목록 */
  readonly set_option_full: SetEffectOption[];
}

/** 적용 중인 세트 효과. `client.maplestory.character.getSetEffect()` 의 응답이다. */
export interface CharacterSetEffect {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 세트별 효과 목록 */
  readonly set_effect: SetEffectInfo[];
}

// GET /maplestory/v1/character/beauty-equipment

/** 헤어와 염색 정보. 캐릭터와 안드로이드에 함께 쓴다. */
export interface HairInfo {
  /** 헤어 이름. 값이 없으면 null */
  readonly hair_name: string | null;
  /** 헤어 베이스 컬러. 값이 없으면 null */
  readonly base_color: string | null;
  /** 헤어 믹스 컬러. 값이 없으면 null */
  readonly mix_color: string | null;
  /** 헤어 믹스 컬러의 염색 비율 (문자열 숫자) */
  readonly mix_rate: string;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용). 값이 없으면 null */
  readonly freestyle_flag: string | null;
}

/** 성형과 염색 정보. 캐릭터와 안드로이드에 함께 쓴다. */
export interface FaceInfo {
  /** 성형 이름. 값이 없으면 null */
  readonly face_name: string | null;
  /** 성형 베이스 컬러. 값이 없으면 null */
  readonly base_color: string | null;
  /** 성형 믹스 컬러. 값이 없으면 null */
  readonly mix_color: string | null;
  /** 성형 믹스 컬러의 염색 비율 (문자열 숫자) */
  readonly mix_rate: string;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용). 값이 없으면 null */
  readonly freestyle_flag: string | null;
}

/** 피부와 색상 조정 정보. 캐릭터와 안드로이드에 함께 쓴다. */
export interface SkinInfo {
  /** 피부 이름 */
  readonly skin_name: string;
  /** 색상 계열. 피부 색상을 따로 조정하지 않았으면 null */
  readonly color_style: string | null;
  /** 피부 색조. 피부 색상을 따로 조정하지 않았으면 null */
  readonly hue: number | null;
  /** 피부 채도. 피부 색상을 따로 조정하지 않았으면 null */
  readonly saturation: number | null;
  /** 피부 명도. 피부 색상을 따로 조정하지 않았으면 null */
  readonly brightness: number | null;
}

/** 헤어, 성형, 피부. `client.maplestory.character.getBeautyEquipment()` 의 응답이다. */
export interface CharacterBeautyEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 적용 중인 헤어. 제로는 알파, 엔젤릭버스터는 일반 모드의 헤어다 */
  readonly character_hair: HairInfo;
  /** 적용 중인 성형. 제로는 알파, 엔젤릭버스터는 일반 모드의 성형이다 */
  readonly character_face: FaceInfo;
  /** 적용 중인 피부. 제로는 알파, 엔젤릭버스터는 일반 모드의 피부다 */
  readonly character_skin: SkinInfo;
  /** 제로의 베타, 엔젤릭버스터의 드레스 업 모드에 적용 중인 헤어. 다른 직업이면 null */
  readonly additional_character_hair: HairInfo | null;
  /** 제로의 베타, 엔젤릭버스터의 드레스 업 모드에 적용 중인 성형. 다른 직업이면 null */
  readonly additional_character_face: FaceInfo | null;
  /** 제로의 베타, 엔젤릭버스터의 드레스 업 모드에 적용 중인 피부. 다른 직업이면 null */
  readonly additional_character_skin: SkinInfo | null;
}

// GET /maplestory/v1/character/android-equipment

/** 안드로이드 캐시 아이템에 적용한 컬러링 프리즘의 색상 설정. */
export interface AndroidCashItemColoringPrism extends CashItemColoringPrism {
  /** @deprecated 포털 스펙의 안드로이드 캐시 아이템에는 순수한 검은색 포함 여부가 없다. */
  readonly black_inclusive_flag?: string | undefined;
}

/** 안드로이드가 장착한 캐시 아이템 하나. `client.maplestory.character.getAndroidEquipment()` 응답의 `android_cash_item_equipment` 에 들어 있다. */
export interface AndroidCashItem {
  /** 캐시 아이템 부위 이름 */
  readonly cash_item_equipment_part: string;
  /** 캐시 아이템 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 아이템 이름 */
  readonly cash_item_name: string;
  /** 캐시 아이템 아이콘 URL */
  readonly cash_item_icon: string;
  /** 캐시 아이템 설명. 설명이 없으면 null */
  readonly cash_item_description: string | null;
  /** 캐시 아이템에 붙은 옵션 목록 */
  readonly cash_item_option: CashItemOption[];
  /** 캐시 아이템 유효 기간 (KST, 예: "2023-12-21T17:28+09:00"). 만료되면 "expired", 무제한이면 null */
  readonly date_expire: string | null;
  /** 캐시 아이템 옵션 유효 기간 (KST, 시간 단위라 분은 항상 0). 만료되면 "expired", 무제한이면 null */
  readonly date_option_expire: string | null;
  /** 캐시 아이템 라벨 (스페셜라벨, 레드라벨, 블랙라벨, 마스터라벨). 라벨이 없으면 null */
  readonly cash_item_label: string | null;
  /** 컬러링 프리즘 설정. 적용하지 않았으면 null */
  readonly cash_item_coloring_prism: AndroidCashItemColoringPrism | null;
  /** 착용할 수 있는 성별. 성별 제한이 없으면 null */
  readonly android_item_gender: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
}

/** 안드로이드 프리셋 하나. `client.maplestory.character.getAndroidEquipment()` 응답의 `android_preset_1`~`3` 에 들어 있다. */
export interface AndroidPresetInfo {
  /** 안드로이드 이름 */
  readonly android_name: string;
  /** 안드로이드 닉네임 */
  readonly android_nickname: string;
  /** 안드로이드 아이콘 URL */
  readonly android_icon: string;
  /** 안드로이드 아이템 설명. 설명이 없으면 null */
  readonly android_description: string | null;
  /** 안드로이드 성별 */
  readonly android_gender: string;
  /** 안드로이드 등급 */
  readonly android_grade: string;
  /** 안드로이드 피부. 값이 없으면 null */
  readonly android_skin: SkinInfo | null;
  /** 안드로이드 헤어 */
  readonly android_hair: HairInfo;
  /** 안드로이드 성형 */
  readonly android_face: FaceInfo;
  /** 이어센서 클립 적용 여부 (문자열로 온다) */
  readonly android_ear_sensor_clip_flag: string;
  /** 비인간형 안드로이드인지 여부 (문자열로 온다) */
  readonly android_non_humanoid_flag: string;
  /** 잡화상점 기능을 이용할 수 있는지 여부 (문자열로 온다) */
  readonly android_shop_usable_flag: string;
}

/** 장착 안드로이드와 안드로이드 프리셋. `client.maplestory.character.getAndroidEquipment()` 의 응답이다. */
export interface CharacterAndroidEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 안드로이드 이름. 안드로이드를 장착하지 않았으면 null */
  readonly android_name: string | null;
  /** 안드로이드 닉네임. 안드로이드를 장착하지 않았으면 null */
  readonly android_nickname: string | null;
  /** 안드로이드 아이콘 URL. 안드로이드를 장착하지 않았으면 null */
  readonly android_icon: string | null;
  /** 안드로이드 아이템 설명. 안드로이드를 장착하지 않았으면 null */
  readonly android_description: string | null;
  /** 안드로이드 헤어. 값이 없으면 null */
  readonly android_hair: HairInfo | null;
  /** 안드로이드 성형. 값이 없으면 null */
  readonly android_face: FaceInfo | null;
  /** 안드로이드 피부. 값이 없으면 null */
  readonly android_skin: SkinInfo | null;
  /** 안드로이드가 장착한 캐시 아이템 목록 */
  readonly android_cash_item_equipment: AndroidCashItem[];
  /** 이어센서 클립 적용 여부 (문자열로 온다) */
  readonly android_ear_sensor_clip_flag: string;
  /** 안드로이드 성별. 안드로이드를 장착하지 않았으면 null */
  readonly android_gender: string | null;
  /** 안드로이드 등급. 안드로이드를 장착하지 않았으면 null */
  readonly android_grade: string | null;
  /** 비인간형 안드로이드인지 여부 (문자열로 온다). 안드로이드를 장착하지 않았으면 null */
  readonly android_non_humanoid_flag: string | null;
  /** 잡화상점 기능을 이용할 수 있는지 여부 (문자열로 온다). 안드로이드를 장착하지 않았으면 null */
  readonly android_shop_usable_flag: string | null;
  /** 적용 중인 안드로이드 프리셋 번호. 값이 없으면 null */
  readonly preset_no: number | null;
  /** 1번 안드로이드 프리셋. 프리셋이 비어 있으면 null */
  readonly android_preset_1: AndroidPresetInfo | null;
  /** 2번 안드로이드 프리셋. 프리셋이 비어 있으면 null */
  readonly android_preset_2: AndroidPresetInfo | null;
  /** 3번 안드로이드 프리셋. 프리셋이 비어 있으면 null */
  readonly android_preset_3: AndroidPresetInfo | null;
}

// GET /maplestory/v1/character/pet-equipment

/** 펫 장비에 표시된 옵션 하나. `item_option` 에 들어 있다. */
export interface PetItemOption {
  /** 옵션 종류 */
  readonly option_type: string;
  /** 옵션 수치 (문자열로 온다) */
  readonly option_value: string;
}

/** 펫이 착용한 펫 장비. `client.maplestory.character.getPetEquipment()` 응답의 `pet_1_equipment` 등에 들어 있다. */
export interface PetEquipmentItem {
  /** 펫 장비 이름. 펫 장비를 착용하지 않았으면 null */
  readonly item_name: string | null;
  /** 펫 장비 아이콘 URL. 펫 장비를 착용하지 않았으면 null */
  readonly item_icon: string | null;
  /** 펫 장비 설명. 펫 장비를 착용하지 않았으면 null */
  readonly item_description: string | null;
  /** 펫 장비에 표시된 옵션 목록 */
  readonly item_option: PetItemOption[];
  /** 주문서로 업그레이드한 횟수 */
  readonly scroll_upgrade: number;
  /** 남은 주문서 업그레이드 횟수 */
  readonly scroll_upgradable: number;
  /** 외형으로 보이는 펫 장비 이름. 펫 장비를 착용하지 않았으면 null */
  readonly item_shape: string | null;
  /** 외형으로 보이는 펫 장비의 아이콘 URL. 펫 장비를 착용하지 않았으면 null */
  readonly item_shape_icon: string | null;
  /** 펫 장비 만료 시각 (KST, 분은 항상 0). 무제한이면 null, 미착용이면 "-1" */
  readonly item_date_expire?: string | null | undefined;
}

/** 월드 공유 펫의 장비 프리셋 한 칸. 월드 링크 펫의 장비 프리셋도 같은 모양이다. */
export interface WorldSharePetEquipmentPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 펫 장비를 장착한 슬롯 번호 */
  readonly slot_no: number;
  /** 펫 장비 이름 */
  readonly item_name: string;
  /** 펫 장비 아이콘 URL */
  readonly item_icon: string;
  /** 펫 장비 설명. 값이 없으면 null */
  readonly item_description: string | null;
  /** 펫 장비에 표시된 옵션 목록 */
  readonly item_option: PetItemOption[];
  /** 주문서로 업그레이드한 횟수 */
  readonly scroll_upgrade: number;
  /** 남은 주문서 업그레이드 횟수 */
  readonly scroll_upgradable: number;
  /** 외형으로 보이는 펫 장비 이름. 값이 없으면 null */
  readonly item_shape: string | null;
  /** 외형으로 보이는 펫 장비의 아이콘 URL. 값이 없으면 null */
  readonly item_shape_icon: string | null;
  /** 펫 장비 만료 시각 (KST, 분은 항상 0). 무제한이면 null, 미착용이면 "-1" */
  readonly item_date_expire: string | null;
}

/** 루나 쁘띠 펫 스킬 하나. `petite_luna_pet_skill` 과 `world_link_petite_luna_pet_skill` 에 들어 있다. */
export interface PetiteLunaPetSkill {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 효과 */
  readonly skill_effect: string;
  /** 스킬 아이콘 URL */
  readonly skill_icon: string;
}

/** 펫 버프 자동 스킬. 슬롯 두 칸에 등록한 스킬이며 `pet_1_auto_skill` 등에 들어 있다. */
export interface PetAutoSkill {
  /** 첫 번째 슬롯에 등록한 스킬 이름. 슬롯에 등록한 스킬이 없으면 null */
  readonly skill_1: string | null;
  /** 첫 번째 슬롯에 등록한 스킬의 아이콘 URL. 슬롯에 등록한 스킬이 없으면 null */
  readonly skill_1_icon: string | null;
  /** 두 번째 슬롯에 등록한 스킬 이름. 슬롯에 등록한 스킬이 없으면 null */
  readonly skill_2: string | null;
  /** 두 번째 슬롯에 등록한 스킬의 아이콘 URL. 슬롯에 등록한 스킬이 없으면 null */
  readonly skill_2_icon: string | null;
}

/** 펫 외형 슬롯 하나. `client.maplestory.character.getPetEquipment()` 응답의 `pet_1_look`~`pet_3_look` 에 들어 있다. 값이 없는 필드는 null이다. */
export interface PetLookSlot {
  /** 외형 슬롯에 넣은 펫 이름 */
  readonly pet_name?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫의 닉네임 */
  readonly pet_nickname?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫의 아이콘 URL */
  readonly pet_icon?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫의 외형 이름 */
  readonly pet_appearance?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫의 외형 아이콘 URL */
  readonly pet_appearance_icon?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫 장비 이름 */
  readonly item_name?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫 장비의 아이콘 URL */
  readonly item_icon?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫 장비의 외형 이름 */
  readonly item_shape?: string | null | undefined;
  /** 외형 슬롯에 넣은 펫 장비의 외형 아이콘 URL */
  readonly item_shape_icon?: string | null | undefined;
}

/**
 * 장착 펫과 펫 장비, 펫 스킬. `client.maplestory.character.getPetEquipment()` 의 응답이다.
 *
 * 캐릭터 펫(`pet_1_*`), 월드 공유 펫(`world_share_pet_1_*`), 월드 링크 펫(`world_link_pet_1_*`)이 따로 온다.
 * 셋 중 어느 펫이 활성화되어 있는지는 `pet_activate_flag` 로 알 수 있다.
 */
export interface CharacterPetEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 펫1 이름. 펫1 칸이 비어 있으면 null */
  readonly pet_1_name: string | null;
  /** 펫1 닉네임. 펫1 칸이 비어 있으면 null */
  readonly pet_1_nickname: string | null;
  /** 펫1 아이콘 URL. 펫1 칸이 비어 있으면 null */
  readonly pet_1_icon: string | null;
  /** 펫1 설명. 펫1 칸이 비어 있으면 null */
  readonly pet_1_description: string | null;
  /** 펫1의 펫 장비. 장착한 펫 장비가 없으면 null */
  readonly pet_1_equipment: PetEquipmentItem | null;
  /** 펫1의 버프 자동 스킬. 값이 없으면 null */
  readonly pet_1_auto_skill: PetAutoSkill | null;
  /** 펫1의 원더 펫 종류. 펫1 칸이 비어 있으면 null */
  readonly pet_1_pet_type: string | null;
  /** 펫1의 보유 스킬 목록 */
  readonly pet_1_skill: string[];
  /** 펫1의 마법의 시간 (KST, 분은 항상 0). 만료되면 "expired", 무제한이거나 펫1 칸이 비어 있으면 null */
  readonly pet_1_date_expire: string | null;
  /** 펫1 외형 이름. 펫1 칸이 비어 있으면 null */
  readonly pet_1_appearance: string | null;
  /** 펫1 외형 아이콘 URL. 펫1 칸이 비어 있으면 null */
  readonly pet_1_appearance_icon: string | null;
  /** 펫2 이름. 펫2 칸이 비어 있으면 null */
  readonly pet_2_name: string | null;
  /** 펫2 닉네임. 펫2 칸이 비어 있으면 null */
  readonly pet_2_nickname: string | null;
  /** 펫2 아이콘 URL. 펫2 칸이 비어 있으면 null */
  readonly pet_2_icon: string | null;
  /** 펫2 설명. 펫2 칸이 비어 있으면 null */
  readonly pet_2_description: string | null;
  /** 펫2의 펫 장비. 장착한 펫 장비가 없으면 null */
  readonly pet_2_equipment: PetEquipmentItem | null;
  /** 펫2의 버프 자동 스킬. 값이 없으면 null */
  readonly pet_2_auto_skill: PetAutoSkill | null;
  /** 펫2의 원더 펫 종류. 펫2 칸이 비어 있으면 null */
  readonly pet_2_pet_type: string | null;
  /** 펫2의 보유 스킬 목록 */
  readonly pet_2_skill: string[];
  /** 펫2의 마법의 시간 (KST, 분은 항상 0). 만료되면 "expired", 무제한이거나 펫2 칸이 비어 있으면 null */
  readonly pet_2_date_expire: string | null;
  /** 펫2 외형 이름. 펫2 칸이 비어 있으면 null */
  readonly pet_2_appearance: string | null;
  /** 펫2 외형 아이콘 URL. 펫2 칸이 비어 있으면 null */
  readonly pet_2_appearance_icon: string | null;
  /** 펫3 이름. 펫3 칸이 비어 있으면 null */
  readonly pet_3_name: string | null;
  /** 펫3 닉네임. 펫3 칸이 비어 있으면 null */
  readonly pet_3_nickname: string | null;
  /** 펫3 아이콘 URL. 펫3 칸이 비어 있으면 null */
  readonly pet_3_icon: string | null;
  /** 펫3 설명. 펫3 칸이 비어 있으면 null */
  readonly pet_3_description: string | null;
  /** 펫3의 펫 장비. 장착한 펫 장비가 없으면 null */
  readonly pet_3_equipment: PetEquipmentItem | null;
  /** 펫3의 버프 자동 스킬. 값이 없으면 null */
  readonly pet_3_auto_skill: PetAutoSkill | null;
  /** 펫3의 원더 펫 종류. 펫3 칸이 비어 있으면 null */
  readonly pet_3_pet_type: string | null;
  /** 펫3의 보유 스킬 목록 */
  readonly pet_3_skill: string[];
  /** 펫3의 마법의 시간 (KST, 분은 항상 0). 만료되면 "expired", 무제한이거나 펫3 칸이 비어 있으면 null */
  readonly pet_3_date_expire: string | null;
  /** 펫3 외형 이름. 펫3 칸이 비어 있으면 null */
  readonly pet_3_appearance: string | null;
  /** 펫3 외형 아이콘 URL. 펫3 칸이 비어 있으면 null */
  readonly pet_3_appearance_icon: string | null;
  /** 활성화된 펫 유형 ("0": 캐릭터 펫, "1": 월드 공유 펫, "2": 월드 링크 펫) */
  readonly pet_activate_flag?: string | undefined;
  /** 월드 공유 펫1 이름. 값이 없으면 null */
  readonly world_share_pet_1_name?: string | null | undefined;
  /** 월드 공유 펫1 닉네임. 값이 없으면 null */
  readonly world_share_pet_1_nickname?: string | null | undefined;
  /** 월드 공유 펫1 아이콘 URL. 값이 없으면 null */
  readonly world_share_pet_1_icon?: string | null | undefined;
  /** 월드 공유 펫1 설명. 값이 없으면 null */
  readonly world_share_pet_1_description?: string | null | undefined;
  /** 월드 공유 펫1의 원더 펫 종류. 값이 없으면 null */
  readonly world_share_pet_1_pet_type?: string | null | undefined;
  /** 월드 공유 펫1에 적용한 펫 장비 프리셋 번호. 값이 없으면 null */
  readonly world_share_pet_1_equipment_preset_no?: number | null | undefined;
  /** 월드 공유 펫1의 펫 장비. 값이 없으면 null */
  readonly world_share_pet_1_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫1의 버프 자동 스킬. 값이 없으면 null */
  readonly world_share_pet_1_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫1의 보유 스킬 목록 */
  readonly world_share_pet_1_skill?: string[] | undefined;
  /** 월드 공유 펫1의 마법의 시간 (KST, 분은 항상 0). 값이 없으면 null */
  readonly world_share_pet_1_date_expire?: string | null | undefined;
  /** 월드 공유 펫1 외형 이름. 값이 없으면 null */
  readonly world_share_pet_1_appearance?: string | null | undefined;
  /** 월드 공유 펫1 외형 아이콘 URL. 값이 없으면 null */
  readonly world_share_pet_1_appearance_icon?: string | null | undefined;
  /** 월드 공유 펫2 이름. 값이 없으면 null */
  readonly world_share_pet_2_name?: string | null | undefined;
  /** 월드 공유 펫2 닉네임. 값이 없으면 null */
  readonly world_share_pet_2_nickname?: string | null | undefined;
  /** 월드 공유 펫2 아이콘 URL. 값이 없으면 null */
  readonly world_share_pet_2_icon?: string | null | undefined;
  /** 월드 공유 펫2 설명. 값이 없으면 null */
  readonly world_share_pet_2_description?: string | null | undefined;
  /** 월드 공유 펫2의 원더 펫 종류. 값이 없으면 null */
  readonly world_share_pet_2_pet_type?: string | null | undefined;
  /** 월드 공유 펫2에 적용한 펫 장비 프리셋 번호. 값이 없으면 null */
  readonly world_share_pet_2_equipment_preset_no?: number | null | undefined;
  /** 월드 공유 펫2의 펫 장비. 값이 없으면 null */
  readonly world_share_pet_2_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫2의 버프 자동 스킬. 값이 없으면 null */
  readonly world_share_pet_2_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫2의 보유 스킬 목록 */
  readonly world_share_pet_2_skill?: string[] | undefined;
  /** 월드 공유 펫2의 마법의 시간 (KST, 분은 항상 0). 값이 없으면 null */
  readonly world_share_pet_2_date_expire?: string | null | undefined;
  /** 월드 공유 펫2 외형 이름. 값이 없으면 null */
  readonly world_share_pet_2_appearance?: string | null | undefined;
  /** 월드 공유 펫2 외형 아이콘 URL. 값이 없으면 null */
  readonly world_share_pet_2_appearance_icon?: string | null | undefined;
  /** 월드 공유 펫3 이름. 값이 없으면 null */
  readonly world_share_pet_3_name?: string | null | undefined;
  /** 월드 공유 펫3 닉네임. 값이 없으면 null */
  readonly world_share_pet_3_nickname?: string | null | undefined;
  /** 월드 공유 펫3 아이콘 URL. 값이 없으면 null */
  readonly world_share_pet_3_icon?: string | null | undefined;
  /** 월드 공유 펫3 설명. 값이 없으면 null */
  readonly world_share_pet_3_description?: string | null | undefined;
  /** 월드 공유 펫3의 원더 펫 종류. 값이 없으면 null */
  readonly world_share_pet_3_pet_type?: string | null | undefined;
  /** 월드 공유 펫3에 적용한 펫 장비 프리셋 번호. 값이 없으면 null */
  readonly world_share_pet_3_equipment_preset_no?: number | null | undefined;
  /** 월드 공유 펫3의 펫 장비. 값이 없으면 null */
  readonly world_share_pet_3_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫3의 버프 자동 스킬. 값이 없으면 null */
  readonly world_share_pet_3_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫3의 보유 스킬 목록 */
  readonly world_share_pet_3_skill?: string[] | undefined;
  /** 월드 공유 펫3의 마법의 시간 (KST, 분은 항상 0). 값이 없으면 null */
  readonly world_share_pet_3_date_expire?: string | null | undefined;
  /** 월드 공유 펫3 외형 이름. 값이 없으면 null */
  readonly world_share_pet_3_appearance?: string | null | undefined;
  /** 월드 공유 펫3 외형 아이콘 URL. 값이 없으면 null */
  readonly world_share_pet_3_appearance_icon?: string | null | undefined;
  /** 월드 공유 펫의 장비 프리셋 목록. 값이 없으면 null. 포털 스펙은 객체로 적지만 실제 응답은 배열이다 (2026-11-24 실측) */
  readonly world_share_pet_equipment_preset?: WorldSharePetEquipmentPreset[] | null | undefined;
  /** 루나 쁘띠 펫 스킬 목록 */
  readonly petite_luna_pet_skill?: PetiteLunaPetSkill[] | undefined;
  /** 월드 링크 펫1 이름. 링크가 없거나, 챌린저스 월드가 아니거나, 이벤트 기간이 아니면 null */
  readonly world_link_pet_1_name?: string | null | undefined;
  /** 월드 링크 펫1 닉네임. 값이 없으면 null */
  readonly world_link_pet_1_nickname?: string | null | undefined;
  /** 월드 링크 펫1 아이콘 URL. 값이 없으면 null */
  readonly world_link_pet_1_icon?: string | null | undefined;
  /** 월드 링크 펫1 설명. 값이 없으면 null */
  readonly world_link_pet_1_description?: string | null | undefined;
  /** 월드 링크 펫1의 원더 펫 종류. 값이 없으면 null */
  readonly world_link_pet_1_pet_type?: string | null | undefined;
  /** 월드 링크 펫1에 적용한 펫 장비 프리셋 번호. 값이 없으면 null */
  readonly world_link_pet_1_equipment_preset_no?: number | null | undefined;
  /** 월드 링크 펫1의 펫 장비. 값이 없으면 null */
  readonly world_link_pet_1_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫1의 버프 자동 스킬. 값이 없으면 null */
  readonly world_link_pet_1_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫1의 보유 스킬 목록. 값이 없으면 null */
  readonly world_link_pet_1_skill?: string[] | null | undefined;
  /** 월드 링크 펫1의 마법의 시간 (KST, 분은 항상 0). 값이 없으면 null */
  readonly world_link_pet_1_date_expire?: string | null | undefined;
  /** 월드 링크 펫1 외형 이름. 값이 없으면 null */
  readonly world_link_pet_1_appearance?: string | null | undefined;
  /** 월드 링크 펫1 외형 아이콘 URL. 값이 없으면 null */
  readonly world_link_pet_1_appearance_icon?: string | null | undefined;
  /** 월드 링크 펫2 이름. 링크가 없거나, 챌린저스 월드가 아니거나, 이벤트 기간이 아니면 null */
  readonly world_link_pet_2_name?: string | null | undefined;
  /** 월드 링크 펫2 닉네임. 값이 없으면 null */
  readonly world_link_pet_2_nickname?: string | null | undefined;
  /** 월드 링크 펫2 아이콘 URL. 값이 없으면 null */
  readonly world_link_pet_2_icon?: string | null | undefined;
  /** 월드 링크 펫2 설명. 값이 없으면 null */
  readonly world_link_pet_2_description?: string | null | undefined;
  /** 월드 링크 펫2의 원더 펫 종류. 값이 없으면 null */
  readonly world_link_pet_2_pet_type?: string | null | undefined;
  /** 월드 링크 펫2에 적용한 펫 장비 프리셋 번호. 값이 없으면 null */
  readonly world_link_pet_2_equipment_preset_no?: number | null | undefined;
  /** 월드 링크 펫2의 펫 장비. 값이 없으면 null */
  readonly world_link_pet_2_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫2의 버프 자동 스킬. 값이 없으면 null */
  readonly world_link_pet_2_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫2의 보유 스킬 목록. 값이 없으면 null */
  readonly world_link_pet_2_skill?: string[] | null | undefined;
  /** 월드 링크 펫2의 마법의 시간 (KST, 분은 항상 0). 값이 없으면 null */
  readonly world_link_pet_2_date_expire?: string | null | undefined;
  /** 월드 링크 펫2 외형 이름. 값이 없으면 null */
  readonly world_link_pet_2_appearance?: string | null | undefined;
  /** 월드 링크 펫2 외형 아이콘 URL. 값이 없으면 null */
  readonly world_link_pet_2_appearance_icon?: string | null | undefined;
  /** 월드 링크 펫3 이름. 링크가 없거나, 챌린저스 월드가 아니거나, 이벤트 기간이 아니면 null */
  readonly world_link_pet_3_name?: string | null | undefined;
  /** 월드 링크 펫3 닉네임. 값이 없으면 null */
  readonly world_link_pet_3_nickname?: string | null | undefined;
  /** 월드 링크 펫3 아이콘 URL. 값이 없으면 null */
  readonly world_link_pet_3_icon?: string | null | undefined;
  /** 월드 링크 펫3 설명. 값이 없으면 null */
  readonly world_link_pet_3_description?: string | null | undefined;
  /** 월드 링크 펫3의 원더 펫 종류. 값이 없으면 null */
  readonly world_link_pet_3_pet_type?: string | null | undefined;
  /** 월드 링크 펫3에 적용한 펫 장비 프리셋 번호. 값이 없으면 null */
  readonly world_link_pet_3_equipment_preset_no?: number | null | undefined;
  /** 월드 링크 펫3의 펫 장비. 값이 없으면 null */
  readonly world_link_pet_3_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫3의 버프 자동 스킬. 값이 없으면 null */
  readonly world_link_pet_3_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫3의 보유 스킬 목록. 값이 없으면 null */
  readonly world_link_pet_3_skill?: string[] | null | undefined;
  /** 월드 링크 펫3의 마법의 시간 (KST, 분은 항상 0). 값이 없으면 null */
  readonly world_link_pet_3_date_expire?: string | null | undefined;
  /** 월드 링크 펫3 외형 이름. 값이 없으면 null */
  readonly world_link_pet_3_appearance?: string | null | undefined;
  /** 월드 링크 펫3 외형 아이콘 URL. 값이 없으면 null */
  readonly world_link_pet_3_appearance_icon?: string | null | undefined;
  /**
   * 월드 링크 펫의 장비 프리셋. 링크가 없거나, 챌린저스 월드가 아니거나, 이벤트 기간이 아니면 null.
   * 포털 스펙은 객체로 적지만, 스펙 정의가 같은 `world_share_pet_equipment_preset` 은 배열로 왔다 (2026-11-24 실측).
   * 아직 실 API로 확인하지 못해 배열과 객체를 모두 받는다. 쓸 때는 `Array.isArray()` 로 구분한다.
   */
  readonly world_link_pet_equipment_preset?:
    | WorldSharePetEquipmentPreset[]
    | WorldSharePetEquipmentPreset
    | null
    | undefined;
  /** 월드 링크 루나 쁘띠 펫 스킬 목록. 링크가 없거나, 챌린저스 월드가 아니거나, 이벤트 기간이 아니면 null */
  readonly world_link_petite_luna_pet_skill?: PetiteLunaPetSkill[] | null | undefined;
  /** 펫 외형 슬롯 활성 여부 ("0": 비활성, "1": 활성). 값이 없으면 null */
  readonly pet_look_slot_activate_flag?: string | null | undefined;
  /** 펫 외형 적용 여부 ("0": 끔, "1": 켬). 값이 없으면 null */
  readonly pet_look_apply_flag?: string | null | undefined;
  /** 펫1의 외형 슬롯. 값이 없으면 null */
  readonly pet_1_look?: PetLookSlot | null | undefined;
  /** 펫2의 외형 슬롯. 값이 없으면 null */
  readonly pet_2_look?: PetLookSlot | null | undefined;
  /** 펫3의 외형 슬롯. 값이 없으면 null */
  readonly pet_3_look?: PetLookSlot | null | undefined;
}

// GET /maplestory/v1/character/skill

/** 스킬 하나의 레벨과 효과. `client.maplestory.character.getSkill()` 응답의 `character_skill` 에 들어 있다. */
export interface SkillInfo {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 현재 스킬 레벨의 효과 설명. 효과 설명이 없는 스킬이면 null */
  readonly skill_effect: string | null;
  /** 다음 스킬 레벨의 효과 설명. 다음 레벨이 없으면 null */
  readonly skill_effect_next: string | null;
  /** 스킬 아이콘 URL */
  readonly skill_icon: string;
  /** 컷인 이펙트 이름. 값이 없으면 null */
  readonly cutin_name?: string | null | undefined;
  /** 컷인 이펙트 설명. 값이 없으면 null */
  readonly cutin_description?: string | null | undefined;
  /** 컷인 이펙트 아이콘 URL. 값이 없으면 null */
  readonly cutin_icon?: string | null | undefined;
}

/**
 * 조회할 스킬의 전직 차수. `client.maplestory.character.getSkill()` 의 `character_skill_grade` 에 넣는다.
 *
 * - `"0"`: 0차 스킬, 제로 공용스킬
 * - `"1"`, `"1.5"`, `"2"`, `"2.5"`, `"3"`: 해당 차수 스킬
 * - `"4"`: 4차 스킬, 제로 알파/베타 스킬
 * - `"hyperpassive"`: 하이퍼 패시브 스킬
 * - `"hyperactive"`: 하이퍼 액티브 스킬
 * - `"5"`: 5차 스킬
 * - `"6"`: 6차 스킬
 */
export type SkillGrade =
  | '0'
  | '1'
  | '1.5'
  | '2'
  | '2.5'
  | '3'
  | '4'
  | 'hyperpassive'
  | 'hyperactive'
  | '5'
  | '6';

/** 조회할 캐릭터와 전직 차수. `client.maplestory.character.getSkill()` 의 요청이다. */
export interface SkillRequest {
  /** 캐릭터 식별자(ocid). `client.maplestory.getOcid('캐릭터명')` 으로 얻는다 */
  readonly ocid: OCID;
  /** 조회 기준일 (KST, YYYY-MM-DD). 2023-12-21부터 어제까지 넣을 수 있고, 생략하면 최신 데이터를 조회한다 */
  readonly date?: NexonDate | string | undefined;
  /** 조회할 전직 차수 또는 하이퍼 스킬 (예: `'6'`, `'hyperactive'`) */
  readonly character_skill_grade: SkillGrade;
}

/** 전직 차수별 스킬. `client.maplestory.character.getSkill()` 의 응답이다. */
export interface CharacterSkill {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 스킬 전직 차수. 요청에 넣은 값과 같다. 값이 없으면 null */
  readonly character_skill_grade: string | null;
  /** 이 전직 차수의 스킬 목록 */
  readonly character_skill: SkillInfo[];
}

// GET /maplestory/v1/character/link-skill

/** 장착 중인 링크 스킬 하나. `client.maplestory.character.getLinkSkill()` 응답의 `character_link_skill` 에 들어 있다. */
export interface EquippedLinkSkillInfo extends SkillInfo {
  /** 현재 스킬 레벨의 효과 설명 */
  readonly skill_effect: string;
  /** @deprecated 포털 스펙의 링크 스킬에는 컷인 이펙트 이름이 없다. */
  readonly cutin_name?: string | null | undefined;
  /** @deprecated 포털 스펙의 링크 스킬에는 컷인 이펙트 설명이 없다. */
  readonly cutin_description?: string | null | undefined;
  /** @deprecated 포털 스펙의 링크 스킬에는 컷인 이펙트 아이콘이 없다. */
  readonly cutin_icon?: string | null | undefined;
}

/** 링크 스킬 프리셋이나 내 링크 스킬에 들어 있는 스킬 하나. 장착 중인 링크 스킬과 달리 다음 레벨 효과(`skill_effect_next`)가 없다. */
export interface LinkSkillInfo {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 현재 스킬 레벨의 효과 설명 */
  readonly skill_effect: string;
  /** 스킬 아이콘 URL */
  readonly skill_icon: string;
}

/** 링크 스킬. `client.maplestory.character.getLinkSkill()` 의 응답이다. */
export interface CharacterLinkSkill {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업. 값이 없으면 null */
  readonly character_class: string | null;
  /** 장착 중인 링크 스킬 목록 */
  readonly character_link_skill: EquippedLinkSkillInfo[];
  /** 1번 프리셋의 링크 스킬 목록 */
  readonly character_link_skill_preset_1: LinkSkillInfo[];
  /** 2번 프리셋의 링크 스킬 목록 */
  readonly character_link_skill_preset_2: LinkSkillInfo[];
  /** 3번 프리셋의 링크 스킬 목록 */
  readonly character_link_skill_preset_3: LinkSkillInfo[];
  /** 이 캐릭터가 다른 캐릭터에게 주는 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill: LinkSkillInfo | null;
  /** 1번 프리셋의 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill_preset_1: LinkSkillInfo | null;
  /** 2번 프리셋의 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill_preset_2: LinkSkillInfo | null;
  /** 3번 프리셋의 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill_preset_3: LinkSkillInfo | null;
}

// GET /maplestory/v1/character/vmatrix

/** V매트릭스에 장착한 V코어 하나. `client.maplestory.character.getVMatrix()` 응답의 `character_v_core_equipment` 에 들어 있다. */
export interface VCoreEquipment {
  /** V매트릭스 슬롯 번호 (문자열로 온다) */
  readonly slot_id: string;
  /**
   * 슬롯 레벨
   * @deprecated 2025년 12월 18일 점검부터 쓰지 않는 항목이다. 점검 이후 데이터는 0으로, 그 전 데이터는 당시 값으로 온다.
   */
  readonly slot_level: number;
  /** 코어 이름. 값이 없으면 null */
  readonly v_core_name: string | null;
  /** 코어 종류. 값이 없으면 null */
  readonly v_core_type: string | null;
  /** 코어 레벨 */
  readonly v_core_level: number;
  /**
   * 코어에 해당하는 스킬 이름
   * @deprecated 2025년 12월 18일 점검부터 쓰지 않는 항목이다. 점검 이후 데이터는 null로, 그 전 데이터는 당시 값으로 온다.
   */
  readonly v_core_skill_1: string | null;
  /**
   * 강화 코어의 두 번째 스킬 이름
   * @deprecated 2025년 12월 18일 점검부터 쓰지 않는 항목이다. 점검 이후 데이터는 null로, 그 전 데이터는 당시 값으로 온다.
   */
  readonly v_core_skill_2: string | null;
  /**
   * 강화 코어의 세 번째 스킬 이름
   * @deprecated 2025년 12월 18일 점검부터 쓰지 않는 항목이다. 점검 이후 데이터는 null로, 그 전 데이터는 당시 값으로 온다.
   */
  readonly v_core_skill_3: string | null;
}

/** V매트릭스(5차)에 장착한 V코어. `client.maplestory.character.getVMatrix()` 의 응답이다. */
export interface CharacterVMatrix {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업. 값이 없으면 null */
  readonly character_class: string | null;
  /** 장착 중인 V코어 목록 */
  readonly character_v_core_equipment: VCoreEquipment[];
  /** 남은 매트릭스 강화 포인트. 값이 없으면 null */
  readonly character_v_matrix_remain_slot_upgrade_point: number | null;
  /** 1번 프리셋의 V코어 목록 */
  readonly character_v_core_equipment_preset_1?: VCorePresetEquipment[] | undefined;
  /** 2번 프리셋의 V코어 목록 */
  readonly character_v_core_equipment_preset_2?: VCorePresetEquipment[] | undefined;
  /** 3번 프리셋의 V코어 목록 */
  readonly character_v_core_equipment_preset_3?: VCorePresetEquipment[] | undefined;
  /** 4번 프리셋의 V코어 목록 */
  readonly character_v_core_equipment_preset_4?: VCorePresetEquipment[] | undefined;
  /** 5번 프리셋의 V코어 목록 */
  readonly character_v_core_equipment_preset_5?: VCorePresetEquipment[] | undefined;
}

/** V매트릭스 프리셋에 넣은 V코어 하나. `client.maplestory.character.getVMatrix()` 응답의 `character_v_core_equipment_preset_1`~`5` 에 들어 있다. */
export interface VCorePresetEquipment {
  /** 코어 이름. 값이 없으면 null */
  readonly v_core_name: string | null;
  /** 코어 종류. 값이 없으면 null */
  readonly v_core_type: string | null;
  /** 코어 레벨 */
  readonly v_core_level: number;
}

// GET /maplestory/v1/character/hexamatrix

/** HEXA 코어에 연결된 스킬 하나. `linked_skill` 에 들어 있다. */
export interface HexaLinkedSkill {
  /** HEXA 스킬 이름. 필드 이름은 id이지만 포털 스펙은 스킬 명이라고 설명한다 */
  readonly hexa_skill_id: string;
}

/** HEXA 매트릭스에 장착한 HEXA 코어 하나. `client.maplestory.character.getHexaMatrix()` 응답의 `character_hexa_core_equipment` 에 들어 있다. */
export interface HexaCoreEquipment {
  /** 코어 이름 */
  readonly hexa_core_name: string;
  /** 코어 레벨 */
  readonly hexa_core_level: number;
  /** 코어 종류 */
  readonly hexa_core_type: string;
  /** 이 코어에 연결된 스킬 목록 */
  readonly linked_skill: HexaLinkedSkill[];
  /** 코어 이벤트 레벨 */
  readonly hexa_core_event_level?: number | undefined;
}

/** HEXA 매트릭스(6차)에 장착한 HEXA 코어. `client.maplestory.character.getHexaMatrix()` 의 응답이다. */
export interface CharacterHexaMatrix {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 장착 중인 HEXA 코어 목록. 값이 없으면 null */
  readonly character_hexa_core_equipment: HexaCoreEquipment[] | null;
}

// GET /maplestory/v1/character/hexamatrix-stat

/** HEXA 스탯 코어 하나. `client.maplestory.character.getHexaMatrixStat()` 응답의 HEXA 스탯 I~IV와 그 프리셋에 들어 있다. */
export interface HexaStatCore {
  /** HEXA 스탯 코어 슬롯 번호 (문자열로 온다) */
  readonly slot_id: string;
  /** 메인 스탯 이름. 스탯을 정하지 않은 코어면 null */
  readonly main_stat_name: string | null;
  /** 첫 번째 서브 스탯 이름. 스탯을 정하지 않은 코어면 null */
  readonly sub_stat_name_1: string | null;
  /** 두 번째 서브 스탯 이름. 스탯을 정하지 않은 코어면 null */
  readonly sub_stat_name_2: string | null;
  /** 메인 스탯 레벨 */
  readonly main_stat_level: number;
  /** 첫 번째 서브 스탯 레벨 */
  readonly sub_stat_level_1: number;
  /** 두 번째 서브 스탯 레벨 */
  readonly sub_stat_level_2: number;
  /** 스탯 코어 등급 */
  readonly stat_grade: number;
}

/** HEXA 매트릭스에 설정한 HEXA 스탯. `client.maplestory.character.getHexaMatrixStat()` 의 응답이다. */
export interface CharacterHexaMatrixStat {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업. 값이 없으면 null */
  readonly character_class: string | null;
  /** 적용 중인 HEXA 스탯 I 코어 */
  readonly character_hexa_stat_core: HexaStatCore[];
  /** 적용 중인 HEXA 스탯 II 코어. 값이 없으면 null */
  readonly character_hexa_stat_core_2: HexaStatCore[] | null;
  /** 적용 중인 HEXA 스탯 III 코어. 값이 없으면 null */
  readonly character_hexa_stat_core_3: HexaStatCore[] | null;
  /** 적용 중인 HEXA 스탯 IV 코어. 값이 없으면 null */
  readonly character_hexa_stat_core_4?: HexaStatCore[] | null | undefined;
  /** 프리셋에 저장한 HEXA 스탯 I 코어 */
  readonly preset_hexa_stat_core: HexaStatCore[];
  /** 프리셋에 저장한 HEXA 스탯 II 코어. 값이 없으면 null */
  readonly preset_hexa_stat_core_2: HexaStatCore[] | null;
  /** 프리셋에 저장한 HEXA 스탯 III 코어. 값이 없으면 null */
  readonly preset_hexa_stat_core_3: HexaStatCore[] | null;
  /** 프리셋에 저장한 HEXA 스탯 IV 코어. 값이 없으면 null */
  readonly preset_hexa_stat_core_4?: HexaStatCore[] | null | undefined;
}

// GET /maplestory/v1/character/dojang

/** 무릉도장 최고 기록. `client.maplestory.character.getDojang()` 의 응답이다. */
export interface CharacterDojang {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 무릉도장 최고 기록 층수 */
  readonly dojang_best_floor: number;
  /** 무릉도장 최고 기록을 달성한 날짜 (KST, 시와 분은 항상 0). 기록이 없으면 null */
  readonly date_dojang_record: string | null;
  /** 무릉도장 최고 층수를 클리어하는 데 걸린 시간 (초) */
  readonly dojang_best_time: number;
}

// GET /maplestory/v1/character/other-stat

/** 기타 요소로 오른 스탯 하나. `stat_info` 에 들어 있다. */
export interface OtherStatInfo {
  /** 스탯 이름 */
  readonly stat_name: string;
  /** 스탯 값 (문자열로 온다) */
  readonly stat_value: string;
}

/** 능력치에 영향을 주는 기타 요소 하나. `client.maplestory.character.getOtherStat()` 응답의 `other_stat` 에 들어 있다. */
export interface OtherStatEntry {
  /** 기타 요소의 종류 (포털 표기는 스탯 타입) */
  readonly other_stat_type: string;
  /** 이 요소로 오른 스탯 목록 */
  readonly stat_info: OtherStatInfo[];
}

/** 능력치에 영향을 주는 기타 요소. `client.maplestory.character.getOtherStat()` 의 응답이다. */
export interface CharacterOtherStat {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 능력치에 영향을 주는 기타 요소 목록. 기타 능력치가 없는 캐릭터면 null */
  readonly other_stat: OtherStatEntry[] | null;
}

// GET /maplestory/v1/character/ring-exchange-skill-equipment

/** 링 익스체인지에 등록한 특수 반지. `client.maplestory.character.getRingExchangeSkillEquipment()` 의 응답이다. */
export interface CharacterRingExchangeSkillEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0) */
  readonly date: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 링 익스체인지에 등록한 특수 반지 이름. 등록한 반지가 없으면 null */
  readonly special_ring_exchange_name: string | null;
  /** 링 익스체인지에 등록한 특수 반지 레벨. 등록한 반지가 없으면 null */
  readonly special_ring_exchange_level: number | null;
  /** 링 익스체인지에 등록한 특수 반지의 아이콘 URL. 등록한 반지가 없으면 null */
  readonly special_ring_exchange_icon: string | null;
  /** 링 익스체인지에 등록한 특수 반지 설명. 등록한 반지가 없으면 null */
  readonly special_ring_exchange_description: string | null;
}

// GET /maplestory/v1/character/ring-reserve-skill-equipment

/** 예비 특수 반지 슬롯에 장착한 특수 반지. `client.maplestory.character.getRingReserveSkillEquipment()` 의 응답이다. */
export interface CharacterRingReserveSkillEquipment {
  /** 조회 기준일 (KST, 시와 분은 항상 0). `date` 를 생략해 최신 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 이름. 장착한 반지가 없으면 null */
  readonly special_ring_reserve_name: string | null;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 레벨. 장착한 반지가 없으면 null */
  readonly special_ring_reserve_level: number | null;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지의 아이콘 URL. 장착한 반지가 없으면 null */
  readonly special_ring_reserve_icon: string | null;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 설명. 장착한 반지가 없으면 null */
  readonly special_ring_reserve_description: string | null;
}
