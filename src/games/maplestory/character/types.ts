import type { OCID, NexonDate } from '../../_base/maple-base-types.js';

// ─── GET /maplestory/v1/character/list ───────────────────────────────────────

/** 계정 내 캐릭터 요약 정보 */
export interface CharacterSummary {
  /** 캐릭터 식별자 */
  readonly ocid: OCID;
  /** 캐릭터 명 */
  readonly character_name: string;
  /** 월드 명 */
  readonly world_name: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
}

/** 메이플스토리 계정 정보 */
export interface AccountCharacterList {
  /** 메이플스토리 계정 식별자 */
  readonly account_id: string;
  /** 캐릭터 목록 */
  readonly character_list: CharacterSummary[];
}

/** 내 계정의 캐릭터 목록 — `client.maplestory.character.getList()` 의 응답. */
export interface CharacterList {
  /** 메이플스토리 계정 목록 */
  readonly account_list: AccountCharacterList[];
}

// ─── GET /maplestory/v1/character/basic ──────────────────────────────────────

/** 캐릭터 기본 정보 — `client.maplestory.character.getBasic()` 의 응답. */
export interface CharacterBasic {
  /** 조회 기준일 (KST, 일 단위 데이터로 시, 분은 일괄 0으로 표기). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 명 */
  readonly character_name: string;
  /** 월드 명 */
  readonly world_name: string;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 캐릭터 전직 차수 */
  readonly character_class_level: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 현재 레벨에서 보유한 경험치 */
  readonly character_exp: number;
  /** 현재 레벨의 경험치 퍼센트 (문자열, 예: "43.75") */
  readonly character_exp_rate: string;
  /** 소속 길드 이름 (길드가 없으면 null) */
  readonly character_guild_name: string | null;
  /** 캐릭터 외형 이미지 URL. 주소 뒤에 쿼리 파라미터를 붙이면 동작·감정표현을 바꿀 수 있다 (넥슨 안내) */
  readonly character_image: string;
  /** 캐릭터 생성일 (KST, 일 단위 데이터로 시, 분은 일괄 0으로 표기) */
  readonly character_date_create: string;
  /** 최근 7일간 접속 여부 ("true": 접속, "false": 미접속) */
  readonly access_flag: string;
  /** 해방 퀘스트 완료 여부 ("0": 미완료, "1": 제네시스 무기 해방, "2": 데스티니 무기 1차 해방, "3": 데스티니 무기 2차 초월) */
  readonly liberation_quest_clear: string;
}

// ─── GET /maplestory/v1/character/popularity ─────────────────────────────────

/** 캐릭터 인기도 — `client.maplestory.character.getPopularity()` 의 응답. */
export interface CharacterPopularity {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 인기도 */
  readonly popularity: number;
}

// ─── GET /maplestory/v1/character/stat ───────────────────────────────────────

/** 개별 스탯 정보 */
export interface FinalStat {
  /** 스탯 명 (예: "최소 스탯 공격력") */
  readonly stat_name: string;
  /** 스탯 값 (예: "43.75", 값이 없으면 null) */
  readonly stat_value: string | null;
}

/** 캐릭터 정보창의 스탯(종합 능력치) — `client.maplestory.character.getStat()` 의 응답. */
export interface CharacterStat {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 현재 스탯 정보 */
  readonly final_stat: FinalStat[];
  /** 잔여 AP */
  readonly remain_ap: number;
}

// ─── GET /maplestory/v1/character/hyper-stat ─────────────────────────────────

/** 하이퍼스탯 개별 정보 */
export interface HyperStatPreset {
  /** 스탯 종류 */
  readonly stat_type: string;
  /** 스탯 투자 포인트 (포인트를 투자하지 않은 스탯이면 null) */
  readonly stat_point: number | null;
  /** 스탯 레벨 */
  readonly stat_level: number;
  /** 스탯 상승량 (포인트를 투자하지 않은 스탯이면 null) */
  readonly stat_increase: string | null;
}

/** 하이퍼 스탯 — `client.maplestory.character.getHyperStat()` 의 응답. */
export interface CharacterHyperStat {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 적용 중인 프리셋 번호 */
  readonly use_preset_no: string;
  /** 사용 가능한 최대 하이퍼스탯 포인트 */
  readonly use_available_hyper_stat: number;
  /** 1번 프리셋 하이퍼 스탯 정보 */
  readonly hyper_stat_preset_1: HyperStatPreset[];
  /** 1번 프리셋 잔여 포인트 */
  readonly hyper_stat_preset_1_remain_point: number;
  /** 2번 프리셋 하이퍼 스탯 정보 */
  readonly hyper_stat_preset_2: HyperStatPreset[];
  /** 2번 프리셋 잔여 포인트 */
  readonly hyper_stat_preset_2_remain_point: number;
  /** 3번 프리셋 하이퍼 스탯 정보 */
  readonly hyper_stat_preset_3: HyperStatPreset[];
  /** 3번 프리셋 잔여 포인트 */
  readonly hyper_stat_preset_3_remain_point: number;
}

// ─── GET /maplestory/v1/character/propensity ─────────────────────────────────

/** 성향 — `client.maplestory.character.getPropensity()` 의 응답. */
export interface CharacterPropensity {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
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

// ─── GET /maplestory/v1/character/ability ────────────────────────────────────

/** 개별 어빌리티 정보 */
export interface AbilityInfo {
  /** 어빌리티 번호 */
  readonly ability_no: string;
  /** 어빌리티 등급 */
  readonly ability_grade: string;
  /** 어빌리티 옵션 및 수치 */
  readonly ability_value: string;
}

/** 어빌리티 프리셋 정보 */
export interface AbilityPreset {
  /** 어빌리티 등급 */
  readonly ability_preset_grade: string;
  /** 어빌리티 정보 */
  readonly ability_info: AbilityInfo[];
}

/** 어빌리티 — `client.maplestory.character.getAbility()` 의 응답. */
export interface CharacterAbility {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 어빌리티 등급 */
  readonly ability_grade: string;
  /** 어빌리티 정보 */
  readonly ability_info: AbilityInfo[];
  /** 보유 명성치 */
  readonly remain_fame: number;
  /** 적용 중인 어빌리티 프리셋 번호 (값이 없으면 null) */
  readonly preset_no: number | null;
  /** 1번 어빌리티 프리셋 (값이 없으면 null) */
  readonly ability_preset_1: AbilityPreset | null;
  /** 2번 어빌리티 프리셋 (값이 없으면 null) */
  readonly ability_preset_2: AbilityPreset | null;
  /** 3번 어빌리티 프리셋 (값이 없으면 null) */
  readonly ability_preset_3: AbilityPreset | null;
}

// ─── GET /maplestory/v1/character/item-equipment ─────────────────────────────

/** 장비 최종 옵션: 기본 옵션 + 추가 옵션 + 주문서·스타포스 등을 모두 더한 값. 값은 문자열 숫자다. */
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

/** 장비 기본 옵션: 아무 강화도 하지 않은 상태의 값. */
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

/** 익셉셔널 강화로 붙은 옵션. */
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

/** 추가 옵션(환생의 불꽃으로 붙는 옵션). */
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

/** 주문서 강화 옵션 또는 스타포스 강화 옵션. */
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

/** 장착 장비 개별 정보 */
export interface ItemEquipment {
  /** 장비 부위 명 */
  readonly item_equipment_part: string;
  /** 장비 슬롯 위치 */
  readonly item_equipment_slot: string;
  /** 장비 명 */
  readonly item_name: string;
  /** 장비 아이콘 */
  readonly item_icon: string;
  /** 장비 설명 (설명이 없는 장비면 null) */
  readonly item_description: string | null;
  /** 장비 외형 */
  readonly item_shape_name: string;
  /** 장비 외형 아이콘 */
  readonly item_shape_icon: string;
  /** 전용 성별 (성별 제한이 없으면 null) */
  readonly item_gender: string | null;
  /** 장비 최종 옵션 */
  readonly item_total_option: ItemTotalOption;
  /** 장비 기본 옵션 */
  readonly item_base_option: ItemBaseOption;
  /** 잠재능력 봉인 여부 ("true": 봉인, "false": 봉인 없음) */
  readonly potential_option_flag: string;
  /** 에디셔널 잠재능력 봉인 여부 */
  readonly additional_potential_option_flag: string;
  /** 잠재능력 등급 (예: 레어, 에픽, 유니크, 레전드리) (잠재능력이 없으면 null) */
  readonly potential_option_grade: string | null;
  /** 에디셔널 잠재능력 등급 (예: 레어, 에픽, 유니크, 레전드리) (에디셔널 잠재능력이 없으면 null) */
  readonly additional_potential_option_grade: string | null;
  /** 잠재능력 첫 번째 옵션 (없으면 null) */
  readonly potential_option_1: string | null;
  /** 잠재능력 두 번째 옵션 (없으면 null) */
  readonly potential_option_2: string | null;
  /** 잠재능력 세 번째 옵션 (없으면 null) */
  readonly potential_option_3: string | null;
  /** 에디셔널 잠재능력 첫 번째 옵션 (없으면 null) */
  readonly additional_potential_option_1: string | null;
  /** 에디셔널 잠재능력 두 번째 옵션 (없으면 null) */
  readonly additional_potential_option_2: string | null;
  /** 에디셔널 잠재능력 세 번째 옵션 (없으면 null) */
  readonly additional_potential_option_3: string | null;
  /** 착용 레벨 증가 */
  readonly equipment_level_increase: number;
  /** 익셉셔널 강화 옵션 */
  readonly item_exceptional_option: ItemExceptionalOption;
  /** 추가 옵션 */
  readonly item_add_option: ItemAddOption;
  /** 성장 경험치 */
  readonly growth_exp: number;
  /** 성장 레벨 */
  readonly growth_level: number;
  /** 주문서 강화 횟수 (업그레이드한 횟수) */
  readonly scroll_upgrade: string;
  /** 가위 사용 가능 횟수 (교환 불가 장비와 가위 횟수가 없는 교환 가능 장비는 255) */
  readonly cuttable_count: string;
  /** 황금 망치 재련 적용 ("1": 적용) */
  readonly golden_hammer_flag: string;
  /** 복구 가능 횟수 (실패로 줄어든 업그레이드 횟수 중 되돌릴 수 있는 수) */
  readonly scroll_resilience_count: string;
  /**
   * 남은 업그레이드 가능 횟수 (문자열 숫자). 실제 응답의 필드. 포털 스펙에는 `scroll_upgradable_count` 로 적혀 있다.
   * 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측)
   */
  readonly scroll_upgradeable_count?: string | undefined;
  /** 포털 스펙의 이름. 2026-11-24 실제 응답에는 없고 `scroll_upgradeable_count` 로 온다 */
  readonly scroll_upgradable_count?: string | undefined;
  /** 소울 명 (소울을 장착하지 않았으면 null) */
  readonly soul_name: string | null;
  /** 소울 옵션 (소울을 장착하지 않았으면 null) */
  readonly soul_option: string | null;
  /** 주문서 등으로 붙은 기타 옵션 */
  readonly item_etc_option: ItemEtcOption;
  /** 스타포스 강화 단계 (별 개수, 문자열 숫자) */
  readonly starforce: string;
  /** 놀장강 사용 여부 ("0": 미사용, "1": 사용) */
  readonly starforce_scroll_flag: string;
  /** 스타포스 옵션 */
  readonly item_starforce_option: ItemEtcOption;
  /** 특수 반지 레벨 */
  readonly special_ring_level: number;
  /** 장비 유효 기간 ("expired": 만료, null: 무제한) */
  readonly date_expire: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용, 값이 없으면 null) */
  readonly freestyle_flag: string | null;
  /** 소울 잠재능력 등급 */
  readonly soul_potential_grade?: string | null | undefined;
  /** 소울 증폭 단계 */
  readonly soul_potential_amplified_grade?: number | null | undefined;
  /** 소울 잠재능력 첫 번째 옵션 */
  readonly soul_potential_option_1?: string | null | undefined;
  /** 소울 잠재능력 두 번째 옵션 */
  readonly soul_potential_option_2?: string | null | undefined;
  /** 소울 잠재능력 세 번째 옵션 */
  readonly soul_potential_option_3?: string | null | undefined;
  /** 소울 공격력 증가 옵션 */
  readonly soul_pad?: string | null | undefined;
  /** 소울 마력 증가 옵션 */
  readonly soul_mad?: string | null | undefined;
  /** 소울 활성 여부 ("0": 비활성, "1": 활성) */
  readonly soul_active?: string | null | undefined;
}

/** 프리셋 장비 정보. 실제 응답의 필드는 장착 장비(`ItemEquipment`)와 같다. */
export interface PresetItemEquipment {
  readonly item_equipment_part: string;
  /**
   * 장비 슬롯 위치 (반지 1~4처럼 같은 부위가 여러 개일 때 구분). 실제 응답의 필드. 포털 스펙에는 `equipment_slot` 으로 적혀 있다.
   * 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측)
   */
  readonly item_equipment_slot?: string | undefined;
  /** 포털 스펙의 이름. 2026-11-24 실제 응답에는 없고 `item_equipment_slot` 으로 온다 */
  readonly equipment_slot?: string | undefined;
  readonly item_name: string;
  readonly item_icon: string;
  /** 설명이 없는 장비면 null */
  readonly item_description: string | null;
  readonly item_shape_name: string;
  readonly item_shape_icon: string;
  /** 성별 제한이 없으면 null */
  readonly item_gender: string | null;
  readonly item_total_option: ItemTotalOption;
  readonly item_base_option: ItemBaseOption;
  /** 잠재능력 봉인 여부 ("true": 봉인, "false": 봉인 없음). 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측) */
  readonly potential_option_flag?: string | undefined;
  /** 에디셔널 잠재능력 봉인 여부. 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측) */
  readonly additional_potential_option_flag?: string | undefined;
  /** 잠재능력이 없으면 null */
  readonly potential_option_grade: string | null;
  /** 에디셔널 잠재능력이 없으면 null */
  readonly additional_potential_option_grade: string | null;
  /** 없으면 null */
  readonly potential_option_1: string | null;
  /** 없으면 null */
  readonly potential_option_2: string | null;
  /** 없으면 null */
  readonly potential_option_3: string | null;
  /** 없으면 null */
  readonly additional_potential_option_1: string | null;
  /** 없으면 null */
  readonly additional_potential_option_2: string | null;
  /** 없으면 null */
  readonly additional_potential_option_3: string | null;
  readonly equipment_level_increase: number;
  readonly item_exceptional_option: ItemExceptionalOption;
  readonly item_add_option: ItemAddOption;
  readonly growth_exp: number;
  readonly growth_level: number;
  readonly scroll_upgrade: string;
  readonly cuttable_count: string;
  readonly golden_hammer_flag: string;
  readonly scroll_resilience_count: string;
  /**
   * 남은 업그레이드 가능 횟수 (문자열 숫자). 실제 응답의 필드. 포털 스펙에는 `scroll_upgradable_count` 로 적혀 있다.
   * 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측)
   */
  readonly scroll_upgradeable_count?: string | undefined;
  /** 포털 스펙의 이름. 2026-11-24 실제 응답에는 없고 `scroll_upgradeable_count` 로 온다 */
  readonly scroll_upgradable_count?: string | undefined;
  /** 소울을 장착하지 않았으면 null */
  readonly soul_name: string | null;
  /** 소울을 장착하지 않았으면 null */
  readonly soul_option: string | null;
  readonly item_etc_option: ItemEtcOption;
  readonly starforce: string;
  readonly starforce_scroll_flag: string;
  readonly item_starforce_option: ItemEtcOption;
  readonly special_ring_level: number;
  /** 장비 유효 기간 (KST, "expired": 만료, null: 무제한) */
  readonly date_expire: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용, 값이 없으면 null) */
  readonly freestyle_flag: string | null;
  /** 소울 잠재능력 등급 */
  readonly soul_potential_grade?: string | null | undefined;
  /** 소울 증폭 단계 */
  readonly soul_potential_amplified_grade?: number | null | undefined;
  /** 소울 잠재능력 첫 번째 옵션 */
  readonly soul_potential_option_1?: string | null | undefined;
  /** 소울 잠재능력 두 번째 옵션 */
  readonly soul_potential_option_2?: string | null | undefined;
  /** 소울 잠재능력 세 번째 옵션 */
  readonly soul_potential_option_3?: string | null | undefined;
  /** 소울 공격력 증가 옵션 */
  readonly soul_pad?: string | null | undefined;
  /** 소울 마력 증가 옵션 */
  readonly soul_mad?: string | null | undefined;
  /** 소울 활성 여부 ("0": 비활성, "1": 활성) */
  readonly soul_active?: string | null | undefined;
}

/** 직업 전용 장비의 익셉셔널 옵션. */
export interface ClassItemExceptionalOption extends ItemExceptionalOption {
  /** @deprecated 드래곤·메카닉 장비에는 강화 적용 횟수가 명세되어 있지 않습니다. */
  readonly exceptional_upgrade?: number | undefined;
}

/** 에반 드래곤 장비와 메카닉 장비 한 개의 정보. `dragon_equipment`, `mechanic_equipment` 의 원소다. */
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
  /** @deprecated 직업 전용 장비에는 잠재능력 등급이 명세되어 있지 않습니다. */
  readonly potential_option_grade?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 에디셔널 잠재능력 등급이 명세되어 있지 않습니다. */
  readonly additional_potential_option_grade?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly potential_option_1?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly potential_option_2?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly potential_option_3?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 에디셔널 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly additional_potential_option_1?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 에디셔널 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly additional_potential_option_2?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 에디셔널 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly additional_potential_option_3?: string | null | undefined;
  readonly item_exceptional_option: ClassItemExceptionalOption;
  /** @deprecated 직업 전용 장비에는 소울 잠재능력 등급이 명세되어 있지 않습니다. */
  readonly soul_potential_grade?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 소울 증폭 단계가 명세되어 있지 않습니다. */
  readonly soul_potential_amplified_grade?: number | null | undefined;
  /** @deprecated 직업 전용 장비에는 소울 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly soul_potential_option_1?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 소울 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly soul_potential_option_2?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 소울 잠재능력 옵션이 명세되어 있지 않습니다. */
  readonly soul_potential_option_3?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 소울 공격력 증가 옵션이 명세되어 있지 않습니다. */
  readonly soul_pad?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 소울 마력 증가 옵션이 명세되어 있지 않습니다. */
  readonly soul_mad?: string | null | undefined;
  /** @deprecated 직업 전용 장비에는 소울 활성 여부가 명세되어 있지 않습니다. */
  readonly soul_active?: string | null | undefined;
}

/** 칭호 정보 */
export interface TitleInfo {
  /** 칭호 장비 명 */
  readonly title_name: string;
  /** 칭호 아이콘 */
  readonly title_icon: string;
  /** 칭호 설명 */
  readonly title_description: string;
  /** 칭호 유효 기간 ("expired": 만료, null: 무제한) */
  readonly date_expire: string | null;
  /** 칭호 옵션 유효 기간 (KST, "expired": 만료, null: 무제한) */
  readonly date_option_expire: string | null;
  /** 외형 설정 칭호 장비 명 (외형 설정에 등록한 칭호가 없으면 null). 칭호 외형 정보는 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly title_shape_name: string | null;
  /** 외형 설정 칭호 아이콘 (외형 설정에 등록한 칭호가 없으면 null) */
  readonly title_shape_icon: string | null;
  /** 외형 설정 칭호 설명 (외형 설정에 등록한 칭호가 없으면 null) */
  readonly title_shape_description: string | null;
  /** 적용 중인 칭호 프리셋 번호 */
  readonly preset_no?: number | null | undefined;
  /** 프리셋 1번 칭호 정보 */
  readonly title_preset_1?: TitlePresetInfo | null | undefined;
  /** 프리셋 2번 칭호 정보 */
  readonly title_preset_2?: TitlePresetInfo | null | undefined;
  /** 프리셋 3번 칭호 정보 */
  readonly title_preset_3?: TitlePresetInfo | null | undefined;
}

/** 칭호 프리셋 개별 정보 */
export interface TitlePresetInfo {
  /** 칭호 장비 명 (프리셋에 칭호를 넣지 않았으면 null) */
  readonly title_name: string | null;
  /** 칭호 아이콘 (프리셋에 칭호를 넣지 않았으면 null) */
  readonly title_icon: string | null;
  /** 칭호 설명 (프리셋에 칭호를 넣지 않았으면 null) */
  readonly title_description: string | null;
  /** 칭호 유효 기간 (KST) */
  readonly date_expire: string | null;
  /** 칭호 옵션 유효 기간 (KST, "expired": 만료, null: 무제한) */
  readonly date_option_expire: string | null;
  /** 외형 설정에 등록한 칭호 장비 명 */
  readonly title_shape_name: string | null;
  /** 외형 설정에 등록한 칭호 아이콘 */
  readonly title_shape_icon: string | null;
  /** 외형 설정에 등록한 칭호 설명 */
  readonly title_shape_description: string | null;
  /** 비활성화 여부 */
  readonly disable_flag: string;
}

/** 훈장 외형 정보 */
export interface MedalShape {
  /** 외형 설정 훈장 장비 명 */
  readonly medal_shape_name: string;
  /** 외형 설정 훈장 아이콘 */
  readonly medal_shape_icon: string;
  /** 외형 설정 훈장 설명 (값이 없으면 null) */
  readonly medal_shape_description: string | null;
  /** 모루 적용 장비 명 */
  readonly medal_shape_changed_name: string;
  /** 모루 적용 아이콘 */
  readonly medal_shape_changed_icon: string;
  /** 모루 적용 훈장 설명 (값이 없으면 null) */
  readonly medal_shape_changed_description: string | null;
}

/** 장착 장비(캐시 장비 제외) — `client.maplestory.character.getItemEquipment()` 의 응답. */
export interface CharacterItemEquipment {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 적용 중인 장비 프리셋 번호 (값이 없으면 null) */
  readonly preset_no: number | null;
  /** 장착 장비 정보 */
  readonly item_equipment: ItemEquipment[];
  /** 1번 프리셋 장비 정보 */
  readonly item_equipment_preset_1: PresetItemEquipment[];
  /** 2번 프리셋 장비 정보 */
  readonly item_equipment_preset_2: PresetItemEquipment[];
  /** 3번 프리셋 장비 정보 */
  readonly item_equipment_preset_3: PresetItemEquipment[];
  /** 장착 중인 칭호 정보 (칭호를 장착하지 않았으면 null) */
  readonly title: TitleInfo | null;
  /**
   * 칭호 프리셋 1번에 넣어 둔 칭호. 빈 프리셋은 `title_name` 등이 null이다.
   * 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측). 포털 스펙은 `title.title_preset_1` 로 적고 있다.
   */
  readonly title_preset1?: TitlePresetInfo | null | undefined;
  /** 칭호 프리셋 2번에 넣어 둔 칭호. 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측) */
  readonly title_preset2?: TitlePresetInfo | null | undefined;
  /** 칭호 프리셋 3번에 넣어 둔 칭호. 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측) */
  readonly title_preset3?: TitlePresetInfo | null | undefined;
  /** 훈장 외형 정보 (훈장 외형을 설정하지 않았으면 null). 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly medal_shape: MedalShape | null;
  /** 에반 드래곤 장비 정보 (에반인 경우 응답) */
  readonly dragon_equipment: ClassItemEquipment[];
  /** 메카닉 장비 정보 (메카닉인 경우 응답) */
  readonly mechanic_equipment: ClassItemEquipment[];
}

// ─── GET /maplestory/v1/character/cashitem-equipment ─────────────────────────

/** 캐시 장비 컬러링프리즘 정보 */
export interface CashItemColoringPrism {
  /** 컬러링프리즘 색상 범위 */
  readonly color_range: string;
  /** 컬러링프리즘 색조 */
  readonly hue: number;
  /** 컬러링프리즘 채도 */
  readonly saturation: number;
  /** 컬러링프리즘 명도 */
  readonly value: number;
  /** 순수한 검은색도 명도 조절에 포함 여부 ("0": 미포함, "1": 포함) */
  readonly black_inclusive_flag?: string | undefined;
}

/** 캐시 장비 커스텀 오리진 정보 */
export interface CashItemCustomOrigin {
  /** 커스텀 오리진 번호 */
  readonly custom_origin_no: number;
  /** x축 위치 */
  readonly x: string;
  /** y축 위치 */
  readonly y: string;
}

/** 캐시 장비 옵션 정보 */
export interface CashItemOption {
  /** 옵션 타입 */
  readonly option_type: string;
  /** 옵션 값 */
  readonly option_value: string;
}

/** 캐시 장비 개별 정보 */
export interface CashItemEquipmentItem {
  /** 캐시 장비 부위 명 */
  readonly cash_item_equipment_part: string;
  /** 캐시 장비 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 장비 명 */
  readonly cash_item_name: string;
  /** 캐시 장비 아이콘 */
  readonly cash_item_icon: string;
  /** 캐시 장비 설명 (설명이 없으면 null) */
  readonly cash_item_description: string | null;
  /** 캐시 장비 옵션 */
  readonly cash_item_option: CashItemOption[];
  /** 캐시 장비 유효 기간 (KST, "expired": 만료, null: 무제한) */
  readonly date_expire: string | null;
  /** 캐시 장비 옵션 유효 기간 (KST, 분은 일괄 0, "expired": 만료, null: 무제한) */
  readonly date_option_expire: string | null;
  /** 캐시 장비 라벨 정보 (라벨이 없으면 null) */
  readonly cash_item_label: string | null;
  /** 캐시 장비 컬러링프리즘 정보 (null: 미적용) */
  readonly cash_item_coloring_prism: CashItemColoringPrism | null;
  /** 캐시 장비(무기) 이펙트 프리즘 정보 (null: 미적용). 2025년 11월 20일 데이터부터 조회할 수 있다 */
  readonly cash_item_effect_prism: CashItemColoringPrism | null;
  /** 아이템 장착 가능 성별 (성별 제한이 없으면 null) */
  readonly item_gender: string | null;
  /**
   * 캐시 장비 스킬
   * @deprecated 포털 스펙에서 사라진 필드. `skills` 를 사용하세요. 다음 MAJOR에서 삭제됩니다.
   */
  readonly cash_item_skills?: string[] | undefined;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
  /** 표정 합성 정보 (값이 없으면 null). 2025년 11월 20일 데이터부터 조회할 수 있다 */
  readonly emotion_name: string | null;
  /** 컬러링 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly coloring_prism_flag?: string | undefined;
  /** 이펙트 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly effect_prism_flag?: string | undefined;
  /** 스킬명. 장착 중인 캐시 장비의 스킬 정보는 2025년 1월 16일 메이플스토리 점검 이후 데이터부터 조회할 수 있다 */
  readonly skills?: string[] | undefined;
  /** 커스텀 오리진 정보 */
  readonly custom_origin?: CashItemCustomOrigin[] | undefined;
}

/** 월드 공유 마스터라벨 장착 장비 정보 */
export interface WorldShareMasterLabelItem {
  /** 캐시 장비 부위 명 */
  readonly cash_item_equipment_part: string;
  /** 캐시 장비 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 장비 명 */
  readonly cash_item_name: string;
  /** 캐시 장비 아이콘 */
  readonly cash_item_icon: string;
  /** 캐시 장비 설명 */
  readonly cash_item_description: string | null;
  /** 캐시 장비의 옵션 */
  readonly cash_item_option: CashItemOption[];
  /** 캐시 장비 유효 기간 (KST, "expired": 만료, null: 무제한) */
  readonly date_expire: string | null;
  /** 캐시 장비 옵션 유효 기간 (KST, 분은 일괄 0, "expired": 만료, null: 무제한) */
  readonly date_option_expire: string | null;
  /** 캐시 장비 라벨 정보 */
  readonly cash_item_label: string | null;
  /** 컬러링 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly coloring_prism_flag: string;
  /** 캐시 장비 컬러링 프리즘 정보 (null: 미적용) */
  readonly cash_item_coloring_prism: CashItemColoringPrism | null;
  /** 이펙트 프리즘 적용 여부 ("0": 미적용, "1": 적용) */
  readonly effect_prism_flag: string;
  /** 캐시 장비(무기) 이펙트 프리즘 정보. 2025년 11월 20일 데이터부터 조회할 수 있습니다. */
  readonly cash_item_effect_prism: CashItemColoringPrism | null;
  /** 아이템 장착 가능 성별 */
  readonly item_gender: string | null;
  /** 스킬명 */
  readonly skills: string[];
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
}

/** 장착 캐시 장비 — `client.maplestory.character.getCashItemEquipment()` 의 응답. */
export interface CharacterCashItemEquipment {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 캐릭터 외형 모드 ("0": 일반 모드, "1": 제로는 베타, 엔젤릭버스터는 드레스 업 모드) */
  readonly character_look_mode: string;
  /** 적용 중인 캐시 장비 프리셋 번호 (값이 없으면 null) */
  readonly preset_no: number | null;
  /** 장착 캐시 장비 정보 */
  readonly cash_item_equipment_base: CashItemEquipmentItem[];
  /** 1번 프리셋 캐시 장비 정보 */
  readonly cash_item_equipment_preset_1: CashItemEquipmentItem[];
  /** 2번 프리셋 캐시 장비 정보 */
  readonly cash_item_equipment_preset_2: CashItemEquipmentItem[];
  /** 3번 프리셋 캐시 장비 정보 */
  readonly cash_item_equipment_preset_3: CashItemEquipmentItem[];
  /** 제로/엔젤릭버스터 추가 장착 캐시 장비 정보 */
  readonly additional_cash_item_equipment_base: CashItemEquipmentItem[];
  /** 제로/엔젤릭버스터 1번 프리셋 추가 캐시 장비 정보 */
  readonly additional_cash_item_equipment_preset_1: CashItemEquipmentItem[];
  /** 제로/엔젤릭버스터 2번 프리셋 추가 캐시 장비 정보 */
  readonly additional_cash_item_equipment_preset_2: CashItemEquipmentItem[];
  /** 제로/엔젤릭버스터 3번 프리셋 추가 캐시 장비 정보 */
  readonly additional_cash_item_equipment_preset_3: CashItemEquipmentItem[];
  /** 월드 공유 마스터라벨 슬롯 활성화 여부 ("0": 비활성, "1": 활성) */
  readonly world_share_master_label_activate_flag?: string | undefined;
  /** 월드 공유 마스터라벨 장착 장비 */
  readonly world_share_master_label_base?: WorldShareMasterLabelItem[] | undefined;
}

// ─── GET /maplestory/v1/character/symbol-equipment ──────────────────────────

/** 심볼 개별 정보 */
export interface SymbolInfo {
  /** 심볼 명 */
  readonly symbol_name: string;
  /** 심볼 아이콘 */
  readonly symbol_icon: string;
  /** 심볼 설명 */
  readonly symbol_description: string;
  /** 심볼로 인한 추가 효과 (예: 아케인포스) */
  readonly symbol_force: string;
  /** 심볼 레벨 */
  readonly symbol_level: number;
  /** STR 증가량 */
  readonly symbol_str: string;
  /** DEX 증가량 */
  readonly symbol_dex: string;
  /** INT 증가량 */
  readonly symbol_int: string;
  /** LUK 증가량 */
  readonly symbol_luk: string;
  /** HP 증가량 */
  readonly symbol_hp: string;
  /** 드롭률 증가 (%) */
  readonly symbol_drop_rate: string;
  /** 메소 획득량 증가 (%) */
  readonly symbol_meso_rate: string;
  /** 경험치 획득량 증가 (%) */
  readonly symbol_exp_rate: string;
  /** 현재 성장치 */
  readonly symbol_growth_count: number;
  /** 다음 레벨까지 필요 성장치 */
  readonly symbol_require_growth_count: number;
  /** 심볼 부가 효과 설명 */
  readonly symbol_other_effect_description?: string | null | undefined;
}

/** 장착 심볼 조회 응답의 심볼 한 개. 프라임 어센틱 심볼은 어센틱 스펙트럼을 함께 준다. */
export interface CharacterSymbolInfo extends SymbolInfo {
  /** 어센틱 스펙트럼 정보 (프라임 어센틱 심볼만 해당) */
  readonly symbol_authentic_spectrum?: SymbolAuthenticSpectrum[] | null | undefined;
}

/** 프라임 어센틱 심볼의 어센틱 스펙트럼 스탯 */
export interface SymbolAuthenticSpectrum {
  /** 스펙트럼 스탯 명 */
  readonly stat_name: string;
  /** 스펙트럼 스탯 레벨 */
  readonly stat_level: number;
  /** 스펙트럼 스탯 수치 */
  readonly stat_value: string;
}

/** 장착 심볼 — `client.maplestory.character.getSymbolEquipment()` 의 응답. */
export interface CharacterSymbolEquipment {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 심볼 정보 */
  readonly symbol: CharacterSymbolInfo[];
}

// ─── GET /maplestory/v1/character/set-effect ─────────────────────────────────

/** 세트 효과 옵션 정보 */
export interface SetEffectOption {
  /** 세트 효과 레벨 (장비 수) */
  readonly set_count: number;
  /** 세트 효과 */
  readonly set_option: string;
}

/** 세트 효과 정보 */
export interface SetEffectInfo {
  /** 세트 효과 명 */
  readonly set_name: string;
  /** 세트 개수 (럭키 아이템 포함) */
  readonly total_set_count: number;
  /** 적용 중인 세트 효과 정보 */
  readonly set_effect_info: SetEffectOption[];
  /** 모든 세트 효과 정보 */
  readonly set_option_full: SetEffectOption[];
}

/** 적용 중인 세트 효과 — `client.maplestory.character.getSetEffect()` 의 응답. */
export interface CharacterSetEffect {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 세트 효과 정보 */
  readonly set_effect: SetEffectInfo[];
}

// ─── GET /maplestory/v1/character/beauty-equipment ──────────────────────────

/** 헤어 정보 (캐릭터/안드로이드 공용) */
export interface HairInfo {
  /** 헤어 명 (값이 없으면 null) */
  readonly hair_name: string | null;
  /** 헤어 베이스 컬러 (값이 없으면 null) */
  readonly base_color: string | null;
  /** 헤어 믹스 컬러 (값이 없으면 null) */
  readonly mix_color: string | null;
  /** 헤어 믹스 컬러의 염색 비율 */
  readonly mix_rate: string;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용, 값이 없으면 null) */
  readonly freestyle_flag: string | null;
}

/** 성형 정보 (캐릭터/안드로이드 공용) */
export interface FaceInfo {
  /** 성형 명 (값이 없으면 null) */
  readonly face_name: string | null;
  /** 성형 베이스 컬러 (값이 없으면 null) */
  readonly base_color: string | null;
  /** 성형 믹스 컬러 (값이 없으면 null) */
  readonly mix_color: string | null;
  /** 성형 믹스 컬러의 염색 비율 */
  readonly mix_rate: string;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용, 값이 없으면 null) */
  readonly freestyle_flag: string | null;
}

/** 피부 정보 (캐릭터/안드로이드 공용) */
export interface SkinInfo {
  /** 피부 명 */
  readonly skin_name: string;
  /** 색상 계열 (피부 색상을 따로 조정하지 않았으면 null) */
  readonly color_style: string | null;
  /** 피부 색조 (피부 색상을 따로 조정하지 않았으면 null) */
  readonly hue: number | null;
  /** 피부 채도 (피부 색상을 따로 조정하지 않았으면 null) */
  readonly saturation: number | null;
  /** 피부 명도 (피부 색상을 따로 조정하지 않았으면 null) */
  readonly brightness: number | null;
}

/** 헤어·성형·피부 — `client.maplestory.character.getBeautyEquipment()` 의 응답. */
export interface CharacterBeautyEquipment {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 캐릭터 헤어 정보 (제로: 알파, 엔젤릭버스터: 일반 모드) */
  readonly character_hair: HairInfo;
  /** 캐릭터 성형 정보 (제로: 알파, 엔젤릭버스터: 일반 모드) */
  readonly character_face: FaceInfo;
  /** 캐릭터 피부 정보 (제로: 알파, 엔젤릭버스터: 일반 모드) */
  readonly character_skin: SkinInfo;
  /** 추가 헤어 정보 (제로: 베타, 엔젤릭버스터: 드레스 업 모드) (제로·엔젤릭버스터가 아니면 null) */
  readonly additional_character_hair: HairInfo | null;
  /** 추가 성형 정보 (제로: 베타, 엔젤릭버스터: 드레스 업 모드) (제로·엔젤릭버스터가 아니면 null) */
  readonly additional_character_face: FaceInfo | null;
  /** 추가 피부 정보 (제로: 베타, 엔젤릭버스터: 드레스 업 모드) (제로·엔젤릭버스터가 아니면 null) */
  readonly additional_character_skin: SkinInfo | null;
}

// ─── GET /maplestory/v1/character/android-equipment ─────────────────────────

/** 안드로이드 캐시 장비의 컬러링프리즘. */
export interface AndroidCashItemColoringPrism extends CashItemColoringPrism {
  /** @deprecated 안드로이드 응답에는 순수한 검은색 포함 여부가 명세되어 있지 않습니다. */
  readonly black_inclusive_flag?: string | undefined;
}

/** 안드로이드 캐시 장비 개별 정보 */
export interface AndroidCashItem {
  /** 캐시 아이템 부위 명 */
  readonly cash_item_equipment_part: string;
  /** 캐시 아이템 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 아이템 명 */
  readonly cash_item_name: string;
  /** 캐시 아이템 아이콘 */
  readonly cash_item_icon: string;
  /** 캐시 아이템 설명 (설명이 없으면 null) */
  readonly cash_item_description: string | null;
  /** 캐시 아이템 옵션 */
  readonly cash_item_option: CashItemOption[];
  /** 캐시 아이템 유효 기간 ("expired": 만료, null: 무제한) */
  readonly date_expire: string | null;
  /** 캐시 아이템 옵션 유효 기간 ("expired": 만료, null: 무제한) */
  readonly date_option_expire: string | null;
  /** 캐시 아이템 라벨 정보 (스페셜라벨, 레드라벨, 블랙라벨, 마스터라벨. 라벨이 없으면 null) */
  readonly cash_item_label: string | null;
  /** 캐시 아이템 컬러링프리즘 정보 (null: 미적용) */
  readonly cash_item_coloring_prism: AndroidCashItemColoringPrism | null;
  /** 아이템 장착 가능 성별 (성별 제한이 없으면 null) */
  readonly android_item_gender: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
}

/** 안드로이드 프리셋 정보 */
export interface AndroidPresetInfo {
  /** 안드로이드 명 */
  readonly android_name: string;
  /** 안드로이드 닉네임 */
  readonly android_nickname: string;
  /** 안드로이드 아이콘 */
  readonly android_icon: string;
  /** 안드로이드 아이템 설명 (설명이 없으면 null) */
  readonly android_description: string | null;
  /** 안드로이드 성별 */
  readonly android_gender: string;
  /** 안드로이드 등급 */
  readonly android_grade: string;
  /** 안드로이드 피부 정보 (값이 없으면 null) */
  readonly android_skin: SkinInfo | null;
  /** 안드로이드 헤어 정보 */
  readonly android_hair: HairInfo;
  /** 안드로이드 성형 정보 */
  readonly android_face: FaceInfo;
  /** 이어센서 클립 적용 여부 */
  readonly android_ear_sensor_clip_flag: string;
  /** 비인간형 안드로이드 여부 */
  readonly android_non_humanoid_flag: string;
  /** 잡화상점 기능 이용 가능 여부 */
  readonly android_shop_usable_flag: string;
}

/** 장착 안드로이드 — `client.maplestory.character.getAndroidEquipment()` 의 응답. */
export interface CharacterAndroidEquipment {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 안드로이드 명 (안드로이드를 장착하지 않았으면 null) */
  readonly android_name: string | null;
  /** 안드로이드 닉네임 (안드로이드를 장착하지 않았으면 null) */
  readonly android_nickname: string | null;
  /** 안드로이드 아이콘 (안드로이드를 장착하지 않았으면 null) */
  readonly android_icon: string | null;
  /** 안드로이드 아이템 설명 (안드로이드를 장착하지 않았으면 null) */
  readonly android_description: string | null;
  /** 안드로이드 헤어 정보 (값이 없으면 null) */
  readonly android_hair: HairInfo | null;
  /** 안드로이드 성형 정보 (값이 없으면 null) */
  readonly android_face: FaceInfo | null;
  /** 안드로이드 피부 정보 (값이 없으면 null) */
  readonly android_skin: SkinInfo | null;
  /** 안드로이드 캐시 아이템 장착 정보 */
  readonly android_cash_item_equipment: AndroidCashItem[];
  /** 이어센서 클립 적용 여부 */
  readonly android_ear_sensor_clip_flag: string;
  /** 안드로이드 성별 (안드로이드를 장착하지 않았으면 null) */
  readonly android_gender: string | null;
  /** 안드로이드 등급 (안드로이드를 장착하지 않았으면 null) */
  readonly android_grade: string | null;
  /** 비인간형 안드로이드 여부 (안드로이드를 장착하지 않았으면 null) */
  readonly android_non_humanoid_flag: string | null;
  /** 잡화상점 기능 이용 가능 여부 (안드로이드를 장착하지 않았으면 null) */
  readonly android_shop_usable_flag: string | null;
  /** 적용 중인 프리셋 번호 (값이 없으면 null) */
  readonly preset_no: number | null;
  /** 1번 프리셋 안드로이드 정보 (프리셋이 비어 있으면 null) */
  readonly android_preset_1: AndroidPresetInfo | null;
  /** 2번 프리셋 안드로이드 정보 (프리셋이 비어 있으면 null) */
  readonly android_preset_2: AndroidPresetInfo | null;
  /** 3번 프리셋 안드로이드 정보 (프리셋이 비어 있으면 null) */
  readonly android_preset_3: AndroidPresetInfo | null;
}

// ─── GET /maplestory/v1/character/pet-equipment ─────────────────────────────

/** 펫 장비 옵션 */
export interface PetItemOption {
  /** 옵션 타입 */
  readonly option_type: string;
  /** 옵션 값 */
  readonly option_value: string;
}

/** 펫 장착 장비 정보 */
export interface PetEquipmentItem {
  /** 아이템 명 (펫 장비를 착용하지 않았으면 null) */
  readonly item_name: string | null;
  /** 아이템 아이콘 (펫 장비를 착용하지 않았으면 null) */
  readonly item_icon: string | null;
  /** 아이템 설명 (펫 장비를 착용하지 않았으면 null) */
  readonly item_description: string | null;
  /** 아이템 표기상 옵션 */
  readonly item_option: PetItemOption[];
  /** 주문서 횟수 */
  readonly scroll_upgrade: number;
  /** 주문서 잔여 횟수 */
  readonly scroll_upgradable: number;
  /** 아이템 외형 (펫 장비를 착용하지 않았으면 null) */
  readonly item_shape: string | null;
  /** 아이템 외형 아이콘 (펫 장비를 착용하지 않았으면 null) */
  readonly item_shape_icon: string | null;
  /** 아이템 만료시간 (KST, 분은 일괄 0. null: 무제한, "-1": 미착용) */
  readonly item_date_expire?: string | null | undefined;
}

/** 월드 공유 펫 장착 아이템 프리셋 정보 */
export interface WorldSharePetEquipmentPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 장착 슬롯 번호 */
  readonly slot_no: number;
  /** 아이템 명 */
  readonly item_name: string;
  /** 아이템 아이콘 */
  readonly item_icon: string;
  /** 아이템 설명 */
  readonly item_description: string | null;
  /** 아이템의 표기상 옵션 */
  readonly item_option: PetItemOption[];
  /** 주문서 횟수 */
  readonly scroll_upgrade: number;
  /** 주문서 잔여 횟수 */
  readonly scroll_upgradable: number;
  /** 아이템 외형 명 */
  readonly item_shape: string | null;
  /** 아이템 외형 아이콘 */
  readonly item_shape_icon: string | null;
  /** 아이템 만료시간 (KST, 분은 일괄 0. null: 무제한, "-1": 미착용) */
  readonly item_date_expire: string | null;
}

/** 루나 쁘띠 펫 스킬 정보 */
export interface PetiteLunaPetSkill {
  /** 스킬 명 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 효과 설명 */
  readonly skill_effect: string;
  /** 스킬 아이콘 */
  readonly skill_icon: string;
}

/** 펫 버프 자동스킬 정보 */
export interface PetAutoSkill {
  /** 첫 번째 슬롯에 등록된 자동 스킬 (슬롯에 등록한 스킬이 없으면 null) */
  readonly skill_1: string | null;
  /** 첫 번째 슬롯에 등록된 자동 스킬 아이콘 (슬롯에 등록한 스킬이 없으면 null) */
  readonly skill_1_icon: string | null;
  /** 두 번째 슬롯에 등록된 자동 스킬 (슬롯에 등록한 스킬이 없으면 null) */
  readonly skill_2: string | null;
  /** 두 번째 슬롯에 등록된 자동 스킬 아이콘 (슬롯에 등록한 스킬이 없으면 null) */
  readonly skill_2_icon: string | null;
}

/** 펫 외형 슬롯 정보 */
export interface PetLookSlot {
  /** 외형 슬롯 펫 명 */
  readonly pet_name?: string | null | undefined;
  /** 외형 슬롯 펫 닉네임 */
  readonly pet_nickname?: string | null | undefined;
  /** 외형 슬롯 펫 아이콘 */
  readonly pet_icon?: string | null | undefined;
  /** 외형 슬롯 펫 외형 명 */
  readonly pet_appearance?: string | null | undefined;
  /** 외형 슬롯 펫 외형 아이콘 */
  readonly pet_appearance_icon?: string | null | undefined;
  /** 외형 슬롯 펫장비 명 */
  readonly item_name?: string | null | undefined;
  /** 외형 슬롯 펫장비 아이콘 */
  readonly item_icon?: string | null | undefined;
  /** 외형 슬롯 펫장비 외형 */
  readonly item_shape?: string | null | undefined;
  /** 외형 슬롯 펫장비 외형 아이콘 */
  readonly item_shape_icon?: string | null | undefined;
}

/** 장착 펫과 펫 장비·펫 스킬 — `client.maplestory.character.getPetEquipment()` 의 응답. */
export interface CharacterPetEquipment {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 펫1 명 (펫1 칸이 비어 있으면 null) */
  readonly pet_1_name: string | null;
  /** 펫1 닉네임 (펫1 칸이 비어 있으면 null) */
  readonly pet_1_nickname: string | null;
  /** 펫1 아이콘 (펫1 칸이 비어 있으면 null) */
  readonly pet_1_icon: string | null;
  /** 펫1 설명 (펫1 칸이 비어 있으면 null) */
  readonly pet_1_description: string | null;
  /** 펫1 펫 장비 정보 (장착한 펫 장비가 없으면 null) */
  readonly pet_1_equipment: PetEquipmentItem | null;
  /** 펫1 펫 버프 자동스킬 정보 (값이 없으면 null) */
  readonly pet_1_auto_skill: PetAutoSkill | null;
  /** 펫1 원더 펫 종류 (펫1 칸이 비어 있으면 null) */
  readonly pet_1_pet_type: string | null;
  /** 펫1 펫 보유 스킬 */
  readonly pet_1_skill: string[];
  /** 펫1 마법의 시간 ("expired": 만료, null: 무제한) */
  readonly pet_1_date_expire: string | null;
  /** 펫1 외형 (펫1 칸이 비어 있으면 null) */
  readonly pet_1_appearance: string | null;
  /** 펫1 외형 아이콘 (펫1 칸이 비어 있으면 null) */
  readonly pet_1_appearance_icon: string | null;
  /** 펫2 명 (펫2 칸이 비어 있으면 null) */
  readonly pet_2_name: string | null;
  /** 펫2 닉네임 (펫2 칸이 비어 있으면 null) */
  readonly pet_2_nickname: string | null;
  /** 펫2 아이콘 (펫2 칸이 비어 있으면 null) */
  readonly pet_2_icon: string | null;
  /** 펫2 설명 (펫2 칸이 비어 있으면 null) */
  readonly pet_2_description: string | null;
  /** 펫2 펫 장비 정보 (장착한 펫 장비가 없으면 null) */
  readonly pet_2_equipment: PetEquipmentItem | null;
  /** 펫2 펫 버프 자동스킬 정보 (값이 없으면 null) */
  readonly pet_2_auto_skill: PetAutoSkill | null;
  /** 펫2 원더 펫 종류 (펫2 칸이 비어 있으면 null) */
  readonly pet_2_pet_type: string | null;
  /** 펫2 펫 보유 스킬 */
  readonly pet_2_skill: string[];
  /** 펫2 마법의 시간 ("expired": 만료, null: 무제한) */
  readonly pet_2_date_expire: string | null;
  /** 펫2 외형 (펫2 칸이 비어 있으면 null) */
  readonly pet_2_appearance: string | null;
  /** 펫2 외형 아이콘 (펫2 칸이 비어 있으면 null) */
  readonly pet_2_appearance_icon: string | null;
  /** 펫3 명 (펫3 칸이 비어 있으면 null) */
  readonly pet_3_name: string | null;
  /** 펫3 닉네임 (펫3 칸이 비어 있으면 null) */
  readonly pet_3_nickname: string | null;
  /** 펫3 아이콘 (펫3 칸이 비어 있으면 null) */
  readonly pet_3_icon: string | null;
  /** 펫3 설명 (펫3 칸이 비어 있으면 null) */
  readonly pet_3_description: string | null;
  /** 펫3 펫 장비 정보 (장착한 펫 장비가 없으면 null) */
  readonly pet_3_equipment: PetEquipmentItem | null;
  /** 펫3 펫 버프 자동스킬 정보 (값이 없으면 null) */
  readonly pet_3_auto_skill: PetAutoSkill | null;
  /** 펫3 원더 펫 종류 (펫3 칸이 비어 있으면 null) */
  readonly pet_3_pet_type: string | null;
  /** 펫3 펫 보유 스킬 */
  readonly pet_3_skill: string[];
  /** 펫3 마법의 시간 ("expired": 만료, null: 무제한) */
  readonly pet_3_date_expire: string | null;
  /** 펫3 외형 (펫3 칸이 비어 있으면 null) */
  readonly pet_3_appearance: string | null;
  /** 펫3 외형 아이콘 (펫3 칸이 비어 있으면 null) */
  readonly pet_3_appearance_icon: string | null;
  /** 활성화된 펫 유형 ("0": 캐릭터 펫, "1": 월드 공유 펫, "2": 월드 링크 펫) */
  readonly pet_activate_flag?: string | undefined;
  /** 월드 공유 펫1 명 */
  readonly world_share_pet_1_name?: string | null | undefined;
  /** 월드 공유 펫1 닉네임 */
  readonly world_share_pet_1_nickname?: string | null | undefined;
  /** 월드 공유 펫1 아이콘 */
  readonly world_share_pet_1_icon?: string | null | undefined;
  /** 월드 공유 펫1 설명 */
  readonly world_share_pet_1_description?: string | null | undefined;
  /** 월드 공유 펫1 원더 펫 종류 */
  readonly world_share_pet_1_pet_type?: string | null | undefined;
  /** 월드 공유 펫1 장착 프리셋 번호 */
  readonly world_share_pet_1_equipment_preset_no?: number | null | undefined;
  /** 월드 공유 펫1 장착 정보 */
  readonly world_share_pet_1_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫1 버프 자동스킬 정보 */
  readonly world_share_pet_1_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫1 펫 보유 스킬 */
  readonly world_share_pet_1_skill?: string[] | undefined;
  /** 월드 공유 펫1 마법의 시간 (KST, 분은 일괄 0) */
  readonly world_share_pet_1_date_expire?: string | null | undefined;
  /** 월드 공유 펫1 외형 명 */
  readonly world_share_pet_1_appearance?: string | null | undefined;
  /** 월드 공유 펫1 외형 아이콘 */
  readonly world_share_pet_1_appearance_icon?: string | null | undefined;
  /** 월드 공유 펫2 명 */
  readonly world_share_pet_2_name?: string | null | undefined;
  /** 월드 공유 펫2 닉네임 */
  readonly world_share_pet_2_nickname?: string | null | undefined;
  /** 월드 공유 펫2 아이콘 */
  readonly world_share_pet_2_icon?: string | null | undefined;
  /** 월드 공유 펫2 설명 */
  readonly world_share_pet_2_description?: string | null | undefined;
  /** 월드 공유 펫2 원더 펫 종류 */
  readonly world_share_pet_2_pet_type?: string | null | undefined;
  /** 월드 공유 펫2 장착 프리셋 번호 */
  readonly world_share_pet_2_equipment_preset_no?: number | null | undefined;
  /** 월드 공유 펫2 장착 정보 */
  readonly world_share_pet_2_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫2 버프 자동스킬 정보 */
  readonly world_share_pet_2_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫2 펫 보유 스킬 */
  readonly world_share_pet_2_skill?: string[] | undefined;
  /** 월드 공유 펫2 마법의 시간 (KST, 분은 일괄 0) */
  readonly world_share_pet_2_date_expire?: string | null | undefined;
  /** 월드 공유 펫2 외형 명 */
  readonly world_share_pet_2_appearance?: string | null | undefined;
  /** 월드 공유 펫2 외형 아이콘 */
  readonly world_share_pet_2_appearance_icon?: string | null | undefined;
  /** 월드 공유 펫3 명 */
  readonly world_share_pet_3_name?: string | null | undefined;
  /** 월드 공유 펫3 닉네임 */
  readonly world_share_pet_3_nickname?: string | null | undefined;
  /** 월드 공유 펫3 아이콘 */
  readonly world_share_pet_3_icon?: string | null | undefined;
  /** 월드 공유 펫3 설명 */
  readonly world_share_pet_3_description?: string | null | undefined;
  /** 월드 공유 펫3 원더 펫 종류 */
  readonly world_share_pet_3_pet_type?: string | null | undefined;
  /** 월드 공유 펫3 장착 프리셋 번호 */
  readonly world_share_pet_3_equipment_preset_no?: number | null | undefined;
  /** 월드 공유 펫3 장착 정보 */
  readonly world_share_pet_3_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫3 버프 자동스킬 정보 */
  readonly world_share_pet_3_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫3 펫 보유 스킬 */
  readonly world_share_pet_3_skill?: string[] | undefined;
  /** 월드 공유 펫3 마법의 시간 (KST, 분은 일괄 0) */
  readonly world_share_pet_3_date_expire?: string | null | undefined;
  /** 월드 공유 펫3 외형 명 */
  readonly world_share_pet_3_appearance?: string | null | undefined;
  /** 월드 공유 펫3 외형 아이콘 */
  readonly world_share_pet_3_appearance_icon?: string | null | undefined;
  /** 월드 공유 펫 장착 아이템 프리셋 목록. 포털 스펙은 객체로 적지만 실제 응답은 배열이다 (2026-11-24 실측) */
  readonly world_share_pet_equipment_preset?: WorldSharePetEquipmentPreset[] | null | undefined;
  /** 루나 쁘띠 펫 스킬 정보 */
  readonly petite_luna_pet_skill?: PetiteLunaPetSkill[] | undefined;
  /** 월드 링크 펫1 명 (링크가 없거나 챌린저스 외 월드, 이벤트 기간 외면 null) */
  readonly world_link_pet_1_name?: string | null | undefined;
  /** 월드 링크 펫1 닉네임 */
  readonly world_link_pet_1_nickname?: string | null | undefined;
  /** 월드 링크 펫1 아이콘 */
  readonly world_link_pet_1_icon?: string | null | undefined;
  /** 월드 링크 펫1 설명 */
  readonly world_link_pet_1_description?: string | null | undefined;
  /** 월드 링크 펫1 원더 펫 종류 */
  readonly world_link_pet_1_pet_type?: string | null | undefined;
  /** 월드 링크 펫1 장착 프리셋 번호 */
  readonly world_link_pet_1_equipment_preset_no?: number | null | undefined;
  /** 월드 링크 펫1 장착 정보 */
  readonly world_link_pet_1_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫1 버프 자동스킬 정보 */
  readonly world_link_pet_1_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫1 펫 보유 스킬 */
  readonly world_link_pet_1_skill?: string[] | null | undefined;
  /** 월드 링크 펫1 마법의 시간 (KST, 분은 일괄 0) */
  readonly world_link_pet_1_date_expire?: string | null | undefined;
  /** 월드 링크 펫1 외형 명 */
  readonly world_link_pet_1_appearance?: string | null | undefined;
  /** 월드 링크 펫1 외형 아이콘 */
  readonly world_link_pet_1_appearance_icon?: string | null | undefined;
  /** 월드 링크 펫2 명 (링크가 없거나 챌린저스 외 월드, 이벤트 기간 외면 null) */
  readonly world_link_pet_2_name?: string | null | undefined;
  /** 월드 링크 펫2 닉네임 */
  readonly world_link_pet_2_nickname?: string | null | undefined;
  /** 월드 링크 펫2 아이콘 */
  readonly world_link_pet_2_icon?: string | null | undefined;
  /** 월드 링크 펫2 설명 */
  readonly world_link_pet_2_description?: string | null | undefined;
  /** 월드 링크 펫2 원더 펫 종류 */
  readonly world_link_pet_2_pet_type?: string | null | undefined;
  /** 월드 링크 펫2 장착 프리셋 번호 */
  readonly world_link_pet_2_equipment_preset_no?: number | null | undefined;
  /** 월드 링크 펫2 장착 정보 */
  readonly world_link_pet_2_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫2 버프 자동스킬 정보 */
  readonly world_link_pet_2_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫2 펫 보유 스킬 */
  readonly world_link_pet_2_skill?: string[] | null | undefined;
  /** 월드 링크 펫2 마법의 시간 (KST, 분은 일괄 0) */
  readonly world_link_pet_2_date_expire?: string | null | undefined;
  /** 월드 링크 펫2 외형 명 */
  readonly world_link_pet_2_appearance?: string | null | undefined;
  /** 월드 링크 펫2 외형 아이콘 */
  readonly world_link_pet_2_appearance_icon?: string | null | undefined;
  /** 월드 링크 펫3 명 (링크가 없거나 챌린저스 외 월드, 이벤트 기간 외면 null) */
  readonly world_link_pet_3_name?: string | null | undefined;
  /** 월드 링크 펫3 닉네임 */
  readonly world_link_pet_3_nickname?: string | null | undefined;
  /** 월드 링크 펫3 아이콘 */
  readonly world_link_pet_3_icon?: string | null | undefined;
  /** 월드 링크 펫3 설명 */
  readonly world_link_pet_3_description?: string | null | undefined;
  /** 월드 링크 펫3 원더 펫 종류 */
  readonly world_link_pet_3_pet_type?: string | null | undefined;
  /** 월드 링크 펫3 장착 프리셋 번호 */
  readonly world_link_pet_3_equipment_preset_no?: number | null | undefined;
  /** 월드 링크 펫3 장착 정보 */
  readonly world_link_pet_3_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫3 버프 자동스킬 정보 */
  readonly world_link_pet_3_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫3 펫 보유 스킬 */
  readonly world_link_pet_3_skill?: string[] | null | undefined;
  /** 월드 링크 펫3 마법의 시간 (KST, 분은 일괄 0) */
  readonly world_link_pet_3_date_expire?: string | null | undefined;
  /** 월드 링크 펫3 외형 명 */
  readonly world_link_pet_3_appearance?: string | null | undefined;
  /** 월드 링크 펫3 외형 아이콘 */
  readonly world_link_pet_3_appearance_icon?: string | null | undefined;
  /**
   * 월드 링크 펫 장착 아이템 프리셋 정보 (링크가 없거나 챌린저스 외 월드, 이벤트 기간 외면 null).
   * 포털 스펙은 객체로 적지만, 스펙 정의가 같은 `world_share_pet_equipment_preset` 은 2026-11-24 실측에서 배열로 왔다.
   * 실 API로 확인하기 전이라 배열과 객체를 모두 받는다. 쓸 때는 `Array.isArray()` 로 구분한다.
   */
  readonly world_link_pet_equipment_preset?:
    | WorldSharePetEquipmentPreset[]
    | WorldSharePetEquipmentPreset
    | null
    | undefined;
  /** 월드 링크 루나 쁘띠 펫 스킬 정보 (링크가 없거나 챌린저스 외 월드, 이벤트 기간 외면 null) */
  readonly world_link_petite_luna_pet_skill?: PetiteLunaPetSkill[] | null | undefined;
  /** 펫 외형 슬롯 활성 여부 ("0": 비활성, "1": 활성) */
  readonly pet_look_slot_activate_flag?: string | null | undefined;
  /** 펫 외형 적용 여부 ("0": OFF, "1": ON) */
  readonly pet_look_apply_flag?: string | null | undefined;
  /** 펫1 외형 슬롯 정보 */
  readonly pet_1_look?: PetLookSlot | null | undefined;
  /** 펫2 외형 슬롯 정보 */
  readonly pet_2_look?: PetLookSlot | null | undefined;
  /** 펫3 외형 슬롯 정보 */
  readonly pet_3_look?: PetLookSlot | null | undefined;
}

// ─── GET /maplestory/v1/character/skill ──────────────────────────────────────

/** 스킬 개별 정보 */
export interface SkillInfo {
  /** 스킬 명 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 스킬 레벨 별 효과 설명 (효과 설명이 없는 스킬이면 null) */
  readonly skill_effect: string | null;
  /** 다음 스킬 레벨 효과 설명 (다음 레벨이 없으면 null) */
  readonly skill_effect_next: string | null;
  /** 스킬 아이콘 */
  readonly skill_icon: string;
  /** 컷인 이펙트 명 */
  readonly cutin_name?: string | null | undefined;
  /** 컷인 이펙트 설명 */
  readonly cutin_description?: string | null | undefined;
  /** 컷인 이펙트 아이콘 */
  readonly cutin_icon?: string | null | undefined;
}

/**
 * 스킬 전직 차수.
 *
 * - `"0"`: 0차 스킬 및 제로 공용스킬
 * - `"1"`, `"1.5"`, `"2"`, `"2.5"`, `"3"`: 해당 차수 스킬
 * - `"4"`: 4차 스킬 및 제로 알파/베타 스킬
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

/** 스킬 조회 요청 파라미터 */
export interface SkillRequest {
  /** 캐릭터 식별자 */
  readonly ocid: OCID;
  /** 조회 기준일 (한국 시간, YYYY-MM-DD). 생략하면 가장 최근 데이터 */
  readonly date?: NexonDate | string | undefined;
  /** 조회하고자 하는 전직 차수 */
  readonly character_skill_grade: SkillGrade;
}

/** 전직 차수별 스킬 — `client.maplestory.character.getSkill()` 의 응답. */
export interface CharacterSkill {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 스킬 전직 차수 (값이 없으면 null) */
  readonly character_skill_grade: string | null;
  /** 스킬 정보 */
  readonly character_skill: SkillInfo[];
}

// ─── GET /maplestory/v1/character/link-skill ─────────────────────────────────

/** 장착 링크 스킬 정보. */
export interface EquippedLinkSkillInfo extends SkillInfo {
  /** 스킬 레벨 별 효과 설명 */
  readonly skill_effect: string;
  /** @deprecated 장착 링크 스킬 응답에는 컷인 이펙트 명이 명세되어 있지 않습니다. */
  readonly cutin_name?: string | null | undefined;
  /** @deprecated 장착 링크 스킬 응답에는 컷인 이펙트 설명이 명세되어 있지 않습니다. */
  readonly cutin_description?: string | null | undefined;
  /** @deprecated 장착 링크 스킬 응답에는 컷인 이펙트 아이콘이 명세되어 있지 않습니다. */
  readonly cutin_icon?: string | null | undefined;
}

/** 링크 스킬 정보 (프리셋/owned 공용, skill_effect_next 없음) */
export interface LinkSkillInfo {
  /** 스킬 명 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 스킬 효과 */
  readonly skill_effect: string;
  /** 스킬 아이콘 */
  readonly skill_icon: string;
}

/** 링크 스킬 — `client.maplestory.character.getLinkSkill()` 의 응답. */
export interface CharacterLinkSkill {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 (값이 없으면 null) */
  readonly character_class: string | null;
  /** 장착 링크 스킬 정보 */
  readonly character_link_skill: EquippedLinkSkillInfo[];
  /** 1번 프리셋 링크 스킬 정보 */
  readonly character_link_skill_preset_1: LinkSkillInfo[];
  /** 2번 프리셋 링크 스킬 정보 */
  readonly character_link_skill_preset_2: LinkSkillInfo[];
  /** 3번 프리셋 링크 스킬 정보 */
  readonly character_link_skill_preset_3: LinkSkillInfo[];
  /** 내 링크 스킬 정보 (값이 없으면 null) */
  readonly character_owned_link_skill: LinkSkillInfo | null;
  /** 내 링크 스킬 1번 프리셋 정보 (값이 없으면 null) */
  readonly character_owned_link_skill_preset_1: LinkSkillInfo | null;
  /** 내 링크 스킬 2번 프리셋 정보 (값이 없으면 null) */
  readonly character_owned_link_skill_preset_2: LinkSkillInfo | null;
  /** 내 링크 스킬 3번 프리셋 정보 (값이 없으면 null) */
  readonly character_owned_link_skill_preset_3: LinkSkillInfo | null;
}

// ─── GET /maplestory/v1/character/vmatrix ────────────────────────────────────

/** V코어 개별 정보 */
export interface VCoreEquipment {
  /** 슬롯 인덱스 */
  readonly slot_id: string;
  /**
   * 슬롯 레벨
   * @deprecated 2025년 12월 18일 점검 이후 미사용. 이후 데이터는 0으로 응답.
   */
  readonly slot_level: number;
  /** 코어 명 (값이 없으면 null) */
  readonly v_core_name: string | null;
  /** 코어 타입 (값이 없으면 null) */
  readonly v_core_type: string | null;
  /** 코어 레벨 */
  readonly v_core_level: number;
  /**
   * 코어에 해당하는 스킬 명
   * @deprecated 2025년 12월 18일 점검 이후 미사용. 이후 데이터는 null로 응답.
   */
  readonly v_core_skill_1: string | null;
  /**
   * (강화 코어) 두 번째 스킬 명
   * @deprecated 2025년 12월 18일 점검 이후 미사용. 이후 데이터는 null로 응답.
   */
  readonly v_core_skill_2: string | null;
  /**
   * (강화 코어) 세 번째 스킬 명
   * @deprecated 2025년 12월 18일 점검 이후 미사용. 이후 데이터는 null로 응답.
   */
  readonly v_core_skill_3: string | null;
}

/** V매트릭스(5차) — `client.maplestory.character.getVMatrix()` 의 응답. */
export interface CharacterVMatrix {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 (값이 없으면 null) */
  readonly character_class: string | null;
  /** V코어 정보 */
  readonly character_v_core_equipment: VCoreEquipment[];
  /** 잔여 매트릭스 강화 포인트 (값이 없으면 null) */
  readonly character_v_matrix_remain_slot_upgrade_point: number | null;
  /** 프리셋 1의 V코어 정보 */
  readonly character_v_core_equipment_preset_1?: VCorePresetEquipment[] | undefined;
  /** 프리셋 2의 V코어 정보 */
  readonly character_v_core_equipment_preset_2?: VCorePresetEquipment[] | undefined;
  /** 프리셋 3의 V코어 정보 */
  readonly character_v_core_equipment_preset_3?: VCorePresetEquipment[] | undefined;
  /** 프리셋 4의 V코어 정보 */
  readonly character_v_core_equipment_preset_4?: VCorePresetEquipment[] | undefined;
  /** 프리셋 5의 V코어 정보 */
  readonly character_v_core_equipment_preset_5?: VCorePresetEquipment[] | undefined;
}

/** V코어 프리셋 개별 정보 */
export interface VCorePresetEquipment {
  /** 코어 명 (값이 없으면 null) */
  readonly v_core_name: string | null;
  /** 코어 타입 (값이 없으면 null) */
  readonly v_core_type: string | null;
  /** 코어의 레벨 */
  readonly v_core_level: number;
}

// ─── GET /maplestory/v1/character/hexamatrix ─────────────────────────────────

/** HEXA 코어 연결 스킬 정보 */
export interface HexaLinkedSkill {
  /** HEXA 스킬 명 */
  readonly hexa_skill_id: string;
}

/** HEXA 코어 개별 정보 */
export interface HexaCoreEquipment {
  /** 코어 명 */
  readonly hexa_core_name: string;
  /** 코어 레벨 */
  readonly hexa_core_level: number;
  /** 코어 타입 */
  readonly hexa_core_type: string;
  /** 연결된 스킬 */
  readonly linked_skill: HexaLinkedSkill[];
  /** 코어 이벤트 레벨 */
  readonly hexa_core_event_level?: number | undefined;
}

/** HEXA 매트릭스(6차)의 HEXA 코어 — `client.maplestory.character.getHexaMatrix()` 의 응답. */
export interface CharacterHexaMatrix {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** HEXA 코어 정보 (값이 없으면 null) */
  readonly character_hexa_core_equipment: HexaCoreEquipment[] | null;
}

// ─── GET /maplestory/v1/character/hexamatrix-stat ────────────────────────────

/** HEXA 스탯 코어 개별 정보 */
export interface HexaStatCore {
  /** 슬롯 인덱스 */
  readonly slot_id: string;
  /** 메인 스탯 명 (스탯을 정하지 않은 코어면 null) */
  readonly main_stat_name: string | null;
  /** 첫 번째 서브 명 (스탯을 정하지 않은 코어면 null) */
  readonly sub_stat_name_1: string | null;
  /** 두 번째 서브 명 (스탯을 정하지 않은 코어면 null) */
  readonly sub_stat_name_2: string | null;
  /** 메인 스탯 레벨 */
  readonly main_stat_level: number;
  /** 첫 번째 서브 레벨 */
  readonly sub_stat_level_1: number;
  /** 두 번째 서브 레벨 */
  readonly sub_stat_level_2: number;
  /** 스탯 코어 등급 */
  readonly stat_grade: number;
}

/** HEXA 스탯 — `client.maplestory.character.getHexaMatrixStat()` 의 응답. */
export interface CharacterHexaMatrixStat {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 (값이 없으면 null) */
  readonly character_class: string | null;
  /** HEXA 스탯 I 코어 정보 */
  readonly character_hexa_stat_core: HexaStatCore[];
  /** HEXA 스탯 II 코어 정보 (값이 없으면 null) */
  readonly character_hexa_stat_core_2: HexaStatCore[] | null;
  /** HEXA 스탯 III 코어 정보 (값이 없으면 null) */
  readonly character_hexa_stat_core_3: HexaStatCore[] | null;
  /** HEXA 스탯 IV 코어 정보 */
  readonly character_hexa_stat_core_4?: HexaStatCore[] | null | undefined;
  /** 프리셋 HEXA 스탯 I 코어 정보 */
  readonly preset_hexa_stat_core: HexaStatCore[];
  /** 프리셋 HEXA 스탯 II 코어 정보 (값이 없으면 null) */
  readonly preset_hexa_stat_core_2: HexaStatCore[] | null;
  /** 프리셋 HEXA 스탯 III 코어 정보 (값이 없으면 null) */
  readonly preset_hexa_stat_core_3: HexaStatCore[] | null;
  /** 프리셋 HEXA 스탯 IV 코어 정보 */
  readonly preset_hexa_stat_core_4?: HexaStatCore[] | null | undefined;
}

// ─── GET /maplestory/v1/character/dojang ─────────────────────────────────────

/** 무릉도장 최고 기록 — `client.maplestory.character.getDojang()` 의 응답. */
export interface CharacterDojang {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 월드 명 */
  readonly world_name: string;
  /** 무릉도장 최고 기록 층수 */
  readonly dojang_best_floor: number;
  /** 무릉도장 최고 기록 달성 일 (KST, 기록이 없으면 null) */
  readonly date_dojang_record: string | null;
  /** 무릉도장 최고 층수를 클리어하는 데 걸린 시간 (초) */
  readonly dojang_best_time: number;
}

// ─── GET /maplestory/v1/character/other-stat ─────────────────────────────────

/** 기타 스탯 개별 정보 */
export interface OtherStatInfo {
  /** 스탯 명 */
  readonly stat_name: string;
  /** 스탯 값 */
  readonly stat_value: string;
}

/** 기타 능력치 영향 요소 */
export interface OtherStatEntry {
  /** 스탯 타입 */
  readonly other_stat_type: string;
  /** 스탯 정보 */
  readonly stat_info: OtherStatInfo[];
}

/** 능력치에 영향을 주는 기타 요소 — `client.maplestory.character.getOtherStat()` 의 응답. */
export interface CharacterOtherStat {
  /** 조회 기준일 (KST). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 능력치에 영향을 주는 요소 및 스탯 정보 (기타 능력치가 없는 캐릭터면 null) */
  readonly other_stat: OtherStatEntry[] | null;
}

// ─── GET /maplestory/v1/character/ring-exchange-skill-equipment ──────────────

/** 링 익스체인지에 등록한 특수 반지 — `client.maplestory.character.getRingExchangeSkillEquipment()` 의 응답. */
export interface CharacterRingExchangeSkillEquipment {
  /** 조회 기준일 (KST) */
  readonly date: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 링 익스체인지에 등록된 특수 반지 (등록한 반지가 없으면 null) */
  readonly special_ring_exchange_name: string | null;
  /** 링 익스체인지에 등록된 특수 반지 레벨 (등록한 반지가 없으면 null) */
  readonly special_ring_exchange_level: number | null;
  /** 링 익스체인지에 등록된 특수 반지 아이콘 (등록한 반지가 없으면 null) */
  readonly special_ring_exchange_icon: string | null;
  /** 링 익스체인지에 등록된 특수 반지 설명 (등록한 반지가 없으면 null) */
  readonly special_ring_exchange_description: string | null;
}

// ─── GET /maplestory/v1/character/ring-reserve-skill-equipment ───────────────

/** 예비 특수 반지 슬롯의 특수 반지 — `client.maplestory.character.getRingReserveSkillEquipment()` 의 응답. */
export interface CharacterRingReserveSkillEquipment {
  /** 조회 기준일 (KST, 일 단위 데이터로 시, 분은 일괄 0으로 표기) */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 (null: 미장착) */
  readonly special_ring_reserve_name: string | null;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 레벨 (미장착이면 null) */
  readonly special_ring_reserve_level: number | null;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 아이콘 */
  readonly special_ring_reserve_icon: string | null;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 설명 */
  readonly special_ring_reserve_description: string | null;
}
