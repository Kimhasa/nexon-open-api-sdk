import type { OCID } from '../../_base/maple-base-types.js';
import type {
  AbilityInfo,
  CashItemOption,
  ClassItemExceptionalOption,
  FinalStat,
  HexaLinkedSkill,
  HexaStatCore,
  ItemAddOption,
  ItemBaseOption,
  ItemEtcOption,
  ItemExceptionalOption,
  ItemTotalOption,
  LinkSkillInfo,
  OtherStatEntry,
  PetAutoSkill,
  PetEquipmentItem,
  PetiteLunaPetSkill,
  SetEffectOption,
  SymbolInfo,
  VCoreEquipment,
} from '../character/types.js';
import type { GuildSkill } from '../guild/types.js';

// 요청

/** 연무장 리플레이 목록 조회 요청. `client.maplestory.battlePractice.getReplayId()` 에 넣는다. */
export interface BattlePracticeReplayIdRequest {
  /** 캐릭터 식별자(ocid). 리플레이를 등록한 캐릭터만 조회할 수 있다 */
  readonly ocid: OCID;
}

/** 연무장 리플레이 한 개를 조회하는 요청. `client.maplestory.battlePractice` 의 `getResult()` 와 `getCharacterInfo()` 에 넣는다. */
export interface BattlePracticeReplayRequest {
  /** 연무장 리플레이 식별자. `client.maplestory.battlePractice.getReplayId()` 로 얻는다 */
  readonly replay_id: string;
}

/** 연무장 스킬 사용 내역 조회 요청. `client.maplestory.battlePractice.getSkillTimeline()` 에 넣는다. */
export interface BattlePracticeSkillTimelineRequest extends BattlePracticeReplayRequest {
  /** 페이지 번호 (1부터 시작). 생략하면 1페이지 */
  readonly page_no?: number | undefined;
}

// GET /maplestory/v1/battle-practice/replay-id

/** 등록한 연무장 리플레이 한 개 */
export interface BattlePracticeReplay {
  /** 기간 번호. 연무장이 초기화될 때마다 1씩 커진다 */
  readonly period_no: number;
  /** 리플레이 등록일 (KST). 일 단위 데이터라 시와 분은 항상 0이다 */
  readonly register_date: string;
  /** 연무장 리플레이 식별자. 측정 결과, 스킬 사용 내역, 캐릭터 정보를 조회할 때 넣는다 */
  readonly replay_id: string;
}

/** 캐릭터가 등록한 연무장 리플레이 목록. `client.maplestory.battlePractice.getReplayId()` 의 응답이다. */
export interface BattlePracticeReplayId {
  /** 리플레이 목록 */
  readonly replay_list: readonly BattlePracticeReplay[];
}

// GET /maplestory/v1/battle-practice/result

/** 스킬 하나의 전투 분석 (데미지, 점유율, 사용 횟수) */
export interface BattlePracticeSkillStatistic {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 누적 데미지 */
  readonly damage: number;
  /** 데미지 점유율 (%, 문자열로 오는 숫자) */
  readonly damage_percent: string;
  /** 초당 평균 데미지 */
  readonly dps: number;
  /** 사용 횟수 */
  readonly use_count: number;
  /** 1회당 평균 데미지 */
  readonly damage_per_use: number;
  /** 공격 횟수 */
  readonly attack_count: number;
  /** 1타 최대 데미지 */
  readonly max_damage: number;
  /** 1타 최소 데미지 */
  readonly min_damage: number;
}

/** 연무장 측정 결과. `client.maplestory.battlePractice.getResult()` 의 응답이다. */
export interface BattlePracticeResult {
  /** 리플레이 등록일 (KST). 일 단위 데이터라 시와 분은 항상 0이다 */
  readonly register_date: string;
  /** 총 연무 시간 (밀리초) */
  readonly total_play_time: number;
  /** 총합 데미지 */
  readonly total_damage: number;
  /** 초당 평균 데미지 */
  readonly total_dps: number;
  /** 종료 타입 ("1": 자동 종료, "2": 수동 종료, "3": 시간 초과, "9": 기타 종료) */
  readonly end_type: string;
  /** 리플레이 추천 수 */
  readonly like_count: number;
  /** 스킬별 전투 분석 목록 */
  readonly skill_statistic: readonly BattlePracticeSkillStatistic[];
}

// GET /maplestory/v1/battle-practice/skill-timeline

/** 연무 중 스킬을 한 번 사용한 기록 */
export interface BattlePracticeSkillTimelineItem {
  /** 연무 시작 후 경과 시간 (밀리초) */
  readonly elapse_time: number;
  /** 사용한 스킬 이름 */
  readonly skill_name: string;
  /** HEXA 스킬 종류 ("0": 그 외 스킬, "1": 오리진 스킬, "2": 어센트 스킬) */
  readonly hexa_skill_specificity_flag: string;
  /** 시퀀스 이름. 시퀀스가 없는 스킬이면 null */
  readonly sequence_name: string | null;
  /** 시퀀스 키. 시퀀스가 없는 스킬이면 null */
  readonly sequence_key: string | null;
}

/** 연무장 스킬 사용 내역 한 페이지. `client.maplestory.battlePractice.getSkillTimeline()` 의 응답이다. */
export interface BattlePracticeSkillTimeline {
  /** 조회된 페이지 번호 */
  readonly page_no: number;
  /** 마지막 페이지 번호 */
  readonly total_page_no: number;
  /** 스킬 사용 기록 목록 */
  readonly skill_timeline: readonly BattlePracticeSkillTimelineItem[];
}

// GET /maplestory/v1/battle-practice/character-info

/** 연무장 입장 당시의 캐릭터 기본 정보 */
export interface BattlePracticeBasic {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 캐릭터 전직 차수 (문자열로 오는 숫자) */
  readonly character_class_level: string;
  /** 캐릭터 외형 이미지 URL */
  readonly character_image: string;
}

/** 연무장 입장 당시의 스탯, 장착 심볼, 기타 능력치 영향 요소 */
export interface BattlePracticeStat {
  /** 캐릭터 정보창의 스탯 */
  readonly basic_stat_object: {
    /** 스탯 이름과 값 목록 */
    readonly final_stat: readonly FinalStat[];
  };
  /** 장착 심볼 */
  readonly symbol_stat_object: {
    /** 심볼 목록 */
    readonly symbol: readonly SymbolInfo[];
  };
  /** 기타 능력치 영향 요소 */
  readonly other_stat_object: {
    /** 능력치에 영향을 주는 요소와 그 스탯 목록 */
    readonly other_stat: readonly OtherStatEntry[];
  };
}

/** 연무장 입장 당시의 하이퍼 스탯 한 줄 */
export interface BattlePracticeHyperStatInfo {
  /** 스탯 종류 */
  readonly stat_type: string;
  /** 스탯 레벨 */
  readonly stat_level: number;
  /** 스탯 상승량 문구. 포인트를 투자하지 않은 스탯이면 null */
  readonly stat_increase: string | null;
}

/** 연무장 입장 당시의 성향 레벨 */
export interface BattlePracticePropensity {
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

/**
 * 연무장 입장 당시의 에반 드래곤 장비 또는 메카닉 장비 한 개.
 *
 * 포털 스펙의 슬롯 이름이 조회마다 다르다. 캐릭터 조회의 직업 전용 장비는 `equipment_slot`, 연무장은 `item_equipment_slot` 으로 적혀 있다.
 * 남은 주문서 횟수는 스펙에 적힌 이름 그대로 `scroll_upgrade_able_count` 다.
 */
export interface BattlePracticeSubItemEquipment {
  /** 장비 부위 이름 */
  readonly item_equipment_part: string;
  /** 장비 슬롯 위치 */
  readonly item_equipment_slot: string;
  /** 장비 이름 */
  readonly item_name: string;
  /** 장비 아이콘 이미지 URL */
  readonly item_icon: string;
  /** 장비 설명. 설명이 없으면 null */
  readonly item_description: string | null;
  /** 장비 외형 이름 */
  readonly item_shape_name: string;
  /** 장비 외형 아이콘 이미지 URL */
  readonly item_shape_icon: string;
  /** 전용 성별. 성별 제한이 없으면 null */
  readonly item_gender: string | null;
  /** 장비 최종 옵션 */
  readonly item_total_option: ItemTotalOption;
  /** 장비 기본 옵션 */
  readonly item_base_option: ItemBaseOption;
  /** 착용 레벨 증가 */
  readonly equipment_level_increase: number;
  /** 장비 특별 옵션 (익셉셔널 강화) */
  readonly item_exceptional_option: ClassItemExceptionalOption;
  /** 장비 추가 옵션 */
  readonly item_add_option: ItemAddOption;
  /** 성장 경험치 */
  readonly growth_exp: number;
  /** 성장 레벨 */
  readonly growth_level: number;
  /** 주문서 강화 횟수 (문자열로 오는 숫자) */
  readonly scroll_upgrade: string;
  /** 가위 사용 가능 횟수 (문자열로 오는 숫자). 교환 불가 장비와, 가위 횟수가 없는 교환 가능 장비는 "255" */
  readonly cuttable_count: string;
  /** 황금 망치 재련 적용 여부 ("1": 적용, 그 밖의 값: 미적용) */
  readonly golden_hammer_flag: string;
  /** 복구 가능 횟수 (문자열로 오는 숫자) */
  readonly scroll_resilience_count: string;
  /** 남은 주문서 횟수 (문자열로 오는 숫자). 캐릭터 장비 조회의 `scroll_upgradeable_count` 에 해당하며, 그쪽 포털 스펙에는 `scroll_upgradable_count` 로 적혀 있다 */
  readonly scroll_upgrade_able_count: string;
  /** 소울 이름. 소울을 장착하지 않았으면 null */
  readonly soul_name: string | null;
  /** 소울 옵션. 소울을 장착하지 않았으면 null */
  readonly soul_option: string | null;
  /** 주문서 등으로 붙은 기타 옵션 */
  readonly item_etc_option: ItemEtcOption;
  /** 스타포스 별 개수 (문자열로 오는 숫자) */
  readonly starforce: string;
  /** 놀라운 장비 강화 주문서 사용 여부 ("0": 미사용, "1": 사용) */
  readonly starforce_scroll_flag: string;
  /** 스타포스 강화로 붙은 옵션 */
  readonly item_starforce_option: ItemEtcOption;
  /** 특수 반지 레벨 */
  readonly special_ring_level: number;
  /** 장비 유효 기간 (KST). 캐릭터 조회에서는 "expired" 가 만료, null이 무제한을 뜻한다 */
  readonly date_expire: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용). 값이 없으면 null */
  readonly freestyle_flag: string | null;
}

/**
 * 연무장 입장 당시에 장착한 장비 한 개.
 *
 * 소울 잠재능력(`soul_potential_*`), `soul_pad`, `soul_mad`, `soul_active` 는 일반 캐릭터 조회에는 있지만
 * 연무장 리플레이의 실제 응답에는 없었다 (2026-11-24 실측).
 */
export interface BattlePracticeItemEquipment extends BattlePracticeSubItemEquipment {
  /** 장비 특별 옵션 (익셉셔널 강화) */
  readonly item_exceptional_option: ItemExceptionalOption;
  /** 잠재능력 봉인 여부. boolean이 아닌 문자열 ("true": 봉인, "false": 봉인 없음) */
  readonly potential_option_flag: string | null;
  /** 에디셔널 잠재능력 봉인 여부. boolean이 아닌 문자열 ("true": 봉인, "false": 봉인 없음) */
  readonly additional_potential_option_flag: string | null;
  /** 잠재능력 등급. 잠재능력이 없으면 null */
  readonly potential_option_grade: string | null;
  /** 에디셔널 잠재능력 등급. 에디셔널 잠재능력이 없으면 null */
  readonly additional_potential_option_grade: string | null;
  /** 소울 잠재능력 등급. 연무장 응답에는 없을 수 있다 */
  readonly soul_potential_grade?: string | null | undefined;
  /** 소울 증폭 단계. 연무장 응답에는 없을 수 있다 */
  readonly soul_potential_amplified_grade?: number | null | undefined;
  /** 잠재능력 첫 번째 옵션. 옵션이 없으면 null */
  readonly potential_option_1: string | null;
  /** 잠재능력 두 번째 옵션. 옵션이 없으면 null */
  readonly potential_option_2: string | null;
  /** 잠재능력 세 번째 옵션. 옵션이 없으면 null */
  readonly potential_option_3: string | null;
  /** 에디셔널 잠재능력 첫 번째 옵션. 옵션이 없으면 null */
  readonly additional_potential_option_1: string | null;
  /** 에디셔널 잠재능력 두 번째 옵션. 옵션이 없으면 null */
  readonly additional_potential_option_2: string | null;
  /** 에디셔널 잠재능력 세 번째 옵션. 옵션이 없으면 null */
  readonly additional_potential_option_3: string | null;
  /** 소울 잠재능력 첫 번째 옵션. 연무장 응답에는 없을 수 있다 */
  readonly soul_potential_option_1?: string | null | undefined;
  /** 소울 잠재능력 두 번째 옵션. 연무장 응답에는 없을 수 있다 */
  readonly soul_potential_option_2?: string | null | undefined;
  /** 소울 잠재능력 세 번째 옵션. 연무장 응답에는 없을 수 있다 */
  readonly soul_potential_option_3?: string | null | undefined;
  /** 소울 공격력 증가 옵션. 연무장 응답에는 없을 수 있다 */
  readonly soul_pad?: string | null | undefined;
  /** 소울 마력 증가 옵션. 연무장 응답에는 없을 수 있다 */
  readonly soul_mad?: string | null | undefined;
  /** 소울 활성 여부 ("0": 비활성, "1": 활성). 연무장 응답에는 없을 수 있다 */
  readonly soul_active?: string | null | undefined;
}

/** 연무장 입장 당시에 장착한 칭호 */
export interface BattlePracticeTitle {
  /** 칭호 이름 */
  readonly title_name: string;
  /** 칭호 아이콘 이미지 URL */
  readonly title_icon: string;
  /** 칭호 설명 */
  readonly title_description: string;
  /** 칭호 유효 기간 (KST). 캐릭터 조회에서는 "expired" 가 만료, null이 무제한을 뜻한다 */
  readonly date_expire: string | null;
  /** 칭호 옵션 유효 기간 (KST). "expired" 면 만료, null이면 무제한 */
  readonly date_option_expire: string | null;
  /** 외형 설정에 등록한 칭호 이름 */
  readonly title_shape_name: string | null;
  /** 외형 설정에 등록한 칭호의 아이콘 이미지 URL */
  readonly title_shape_icon: string | null;
  /** 외형 설정에 등록한 칭호의 설명 */
  readonly title_shape_description: string | null;
}

/** 연무장 입장 당시에 적용된 세트 효과 한 개 */
export interface BattlePracticeSetEffect {
  /** 세트 효과 이름 */
  readonly set_name: string;
  /** 세트 개수 (럭키 아이템 포함) */
  readonly total_set_count: number;
  /** 적용 중인 세트 효과 목록 */
  readonly set_effect_info: readonly SetEffectOption[];
}

/** 연무장 입장 당시의 장착 장비(캐시 장비 제외)와 세트 효과 */
export interface BattlePracticeItem {
  /** 장착 장비 */
  readonly item_equipment_object: {
    /** 장착한 장비 목록 */
    readonly item_equipment: readonly BattlePracticeItemEquipment[];
    /** 장착한 칭호. 칭호를 장착하지 않았으면 null */
    readonly title: BattlePracticeTitle | null;
    /** 에반의 드래곤 장비 목록 (에반일 때만 온다) */
    readonly dragon_equipment: readonly BattlePracticeSubItemEquipment[];
    /** 메카닉 장비 목록 (메카닉일 때만 온다) */
    readonly mechanic_equipment: readonly BattlePracticeSubItemEquipment[];
  };
  /** 적용된 세트 효과 */
  readonly set_effect_object: {
    /** 세트 효과 목록 */
    readonly set_effect: readonly BattlePracticeSetEffect[];
  };
}

/** 연무장 입장 당시에 장착한 캐시 장비 한 개 */
export interface BattlePracticeCashItemEquipment {
  /** 캐시 장비 부위 이름 */
  readonly cash_item_equipment_part: string;
  /** 캐시 장비 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 장비 이름 */
  readonly cash_item_name: string;
  /** 캐시 장비 아이콘 이미지 URL */
  readonly cash_item_icon: string;
  /** 캐시 장비 설명. 설명이 없으면 null */
  readonly cash_item_description: string | null;
  /** 캐시 장비 옵션 목록 */
  readonly cash_item_option: readonly CashItemOption[];
  /** 캐시 장비 유효 기간 (KST). 캐릭터 조회에서는 "expired" 가 만료, null이 무제한을 뜻한다 */
  readonly date_expire: string | null;
  /** 캐시 장비 옵션 유효 기간 (KST). 시간 단위 데이터라 분은 항상 0이다 */
  readonly date_option_expire: string | null;
}

/** 월드 공유 마스터라벨 슬롯에 장착한 캐시 장비 한 개 */
export interface BattlePracticeWorldShareMasterLabelItem extends BattlePracticeCashItemEquipment {
  /** 캐시 장비 라벨. 라벨이 없으면 null */
  readonly cash_item_label: string | null;
}

/**
 * 연무장 입장 당시에 장착한 캐시 장비.
 *
 * 월드 공유 마스터라벨(`world_share_master_label_*`)은 일반 캐릭터 조회에는 있지만
 * 연무장 리플레이의 실제 응답에는 없었다 (2026-11-24 실측).
 */
export interface BattlePracticeCashItem {
  /** 장착한 캐시 장비 목록 */
  readonly cash_item_equipment_base: readonly BattlePracticeCashItemEquipment[];
  /** 제로의 베타 또는 엔젤릭버스터의 드레스 업 모드가 장착한 캐시 장비 목록 */
  readonly additional_cash_item_equipment_base: readonly BattlePracticeCashItemEquipment[];
  /** 월드 공유 마스터라벨 슬롯 활성화 여부 ("0": 미활성, "1": 활성). 연무장 응답에는 없을 수 있다 */
  readonly world_share_master_label_activate_flag?: string | undefined;
  /** 월드 공유 마스터라벨 장착 장비. 연무장 응답에는 없을 수 있다 */
  readonly world_share_master_label_base?:
    | readonly BattlePracticeWorldShareMasterLabelItem[]
    | undefined;
}

/**
 * 연무장 입장 당시의 펫. 펫을 장착하지 않은 칸은 null이다.
 *
 * - `pet_activate_flag`, 월드 공유 펫(`world_share_pet_*`), 루나 쁘띠 펫 스킬(`petite_luna_pet_skill`)은
 *   일반 캐릭터 조회에는 있지만 연무장 리플레이의 실제 응답에는 없었다 (2026-11-24 실측).
 * - 월드 링크 펫(`world_link_*`)은 링크가 없거나, 챌린저스 외 월드이거나, 이벤트 기간이 아니면 null이다.
 * - 마법의 시간(`*_date_expire`)은 캐릭터 조회에서 "expired" 면 만료, null이면 무제한이다. 연무장 스펙에는 이 설명이 없다.
 */
export interface BattlePracticePet {
  /** 활성화된 펫 유형 ("0": 캐릭터 펫, "1": 월드 공유 펫, "2": 월드 링크 펫). 연무장 응답에는 없을 수 있다 */
  readonly pet_activate_flag?: string | undefined;
  /** 펫1 이름 */
  readonly pet_1_name: string | null;
  /** 펫1 닉네임 */
  readonly pet_1_nickname: string | null;
  /** 펫1 아이콘 이미지 URL */
  readonly pet_1_icon: string | null;
  /** 펫1 설명 */
  readonly pet_1_description: string | null;
  /** 펫1이 장착한 펫 장비 */
  readonly pet_1_equipment: PetEquipmentItem | null;
  /** 펫1에 등록한 버프 자동 스킬 */
  readonly pet_1_auto_skill: PetAutoSkill | null;
  /** 펫1의 원더 펫 종류 */
  readonly pet_1_pet_type: string | null;
  /** 펫1이 보유한 펫 스킬 목록 */
  readonly pet_1_skill: readonly string[];
  /** 펫1의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다 */
  readonly pet_1_date_expire: string | null;
  /** 펫2 이름 */
  readonly pet_2_name: string | null;
  /** 펫2 닉네임 */
  readonly pet_2_nickname: string | null;
  /** 펫2 아이콘 이미지 URL */
  readonly pet_2_icon: string | null;
  /** 펫2 설명 */
  readonly pet_2_description: string | null;
  /** 펫2가 장착한 펫 장비 */
  readonly pet_2_equipment: PetEquipmentItem | null;
  /** 펫2에 등록한 버프 자동 스킬 */
  readonly pet_2_auto_skill: PetAutoSkill | null;
  /** 펫2의 원더 펫 종류 */
  readonly pet_2_pet_type: string | null;
  /** 펫2가 보유한 펫 스킬 목록 */
  readonly pet_2_skill: readonly string[];
  /** 펫2의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다 */
  readonly pet_2_date_expire: string | null;
  /** 펫3 이름 */
  readonly pet_3_name: string | null;
  /** 펫3 닉네임 */
  readonly pet_3_nickname: string | null;
  /** 펫3 아이콘 이미지 URL */
  readonly pet_3_icon: string | null;
  /** 펫3 설명 */
  readonly pet_3_description: string | null;
  /** 펫3이 장착한 펫 장비 */
  readonly pet_3_equipment: PetEquipmentItem | null;
  /** 펫3에 등록한 버프 자동 스킬 */
  readonly pet_3_auto_skill: PetAutoSkill | null;
  /** 펫3의 원더 펫 종류 */
  readonly pet_3_pet_type: string | null;
  /** 펫3이 보유한 펫 스킬 목록 */
  readonly pet_3_skill: readonly string[];
  /** 펫3의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다 */
  readonly pet_3_date_expire: string | null;
  /** 월드 공유 펫1 이름. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_name?: string | null | undefined;
  /** 월드 공유 펫1 닉네임. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_nickname?: string | null | undefined;
  /** 월드 공유 펫1 아이콘 이미지 URL. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_icon?: string | null | undefined;
  /** 월드 공유 펫1 설명. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_description?: string | null | undefined;
  /** 월드 공유 펫1의 원더 펫 종류. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_pet_type?: string | null | undefined;
  /** 월드 공유 펫1이 장착한 펫 장비. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫1에 등록한 버프 자동 스킬. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫1이 보유한 펫 스킬 목록. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_skill?: readonly string[] | undefined;
  /** 월드 공유 펫1의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_1_date_expire?: string | null | undefined;
  /** 월드 공유 펫2 이름. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_name?: string | null | undefined;
  /** 월드 공유 펫2 닉네임. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_nickname?: string | null | undefined;
  /** 월드 공유 펫2 아이콘 이미지 URL. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_icon?: string | null | undefined;
  /** 월드 공유 펫2 설명. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_description?: string | null | undefined;
  /** 월드 공유 펫2의 원더 펫 종류. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_pet_type?: string | null | undefined;
  /** 월드 공유 펫2가 장착한 펫 장비. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫2에 등록한 버프 자동 스킬. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫2가 보유한 펫 스킬 목록. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_skill?: readonly string[] | undefined;
  /** 월드 공유 펫2의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_2_date_expire?: string | null | undefined;
  /** 월드 공유 펫3 이름. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_name?: string | null | undefined;
  /** 월드 공유 펫3 닉네임. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_nickname?: string | null | undefined;
  /** 월드 공유 펫3 아이콘 이미지 URL. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_icon?: string | null | undefined;
  /** 월드 공유 펫3 설명. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_description?: string | null | undefined;
  /** 월드 공유 펫3의 원더 펫 종류. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_pet_type?: string | null | undefined;
  /** 월드 공유 펫3이 장착한 펫 장비. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 공유 펫3에 등록한 버프 자동 스킬. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 공유 펫3이 보유한 펫 스킬 목록. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_skill?: readonly string[] | undefined;
  /** 월드 공유 펫3의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다. 연무장 응답에는 없을 수 있다 */
  readonly world_share_pet_3_date_expire?: string | null | undefined;
  /** 루나 쁘띠 펫 스킬 목록. 연무장 응답에는 없을 수 있다 */
  readonly petite_luna_pet_skill?: readonly PetiteLunaPetSkill[] | undefined;
  /** 월드 링크 펫1 이름 */
  readonly world_link_pet_1_name?: string | null | undefined;
  /** 월드 링크 펫1 닉네임 */
  readonly world_link_pet_1_nickname?: string | null | undefined;
  /** 월드 링크 펫1 아이콘 이미지 URL */
  readonly world_link_pet_1_icon?: string | null | undefined;
  /** 월드 링크 펫1 설명 */
  readonly world_link_pet_1_description?: string | null | undefined;
  /** 월드 링크 펫1의 원더 펫 종류 */
  readonly world_link_pet_1_pet_type?: string | null | undefined;
  /** 월드 링크 펫1이 장착한 펫 장비 */
  readonly world_link_pet_1_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫1에 등록한 버프 자동 스킬 */
  readonly world_link_pet_1_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫1이 보유한 펫 스킬 목록 */
  readonly world_link_pet_1_skill?: readonly string[] | null | undefined;
  /** 월드 링크 펫1의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다 */
  readonly world_link_pet_1_date_expire?: string | null | undefined;
  /** 월드 링크 펫2 이름 */
  readonly world_link_pet_2_name?: string | null | undefined;
  /** 월드 링크 펫2 닉네임 */
  readonly world_link_pet_2_nickname?: string | null | undefined;
  /** 월드 링크 펫2 아이콘 이미지 URL */
  readonly world_link_pet_2_icon?: string | null | undefined;
  /** 월드 링크 펫2 설명 */
  readonly world_link_pet_2_description?: string | null | undefined;
  /** 월드 링크 펫2의 원더 펫 종류 */
  readonly world_link_pet_2_pet_type?: string | null | undefined;
  /** 월드 링크 펫2가 장착한 펫 장비 */
  readonly world_link_pet_2_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫2에 등록한 버프 자동 스킬 */
  readonly world_link_pet_2_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫2가 보유한 펫 스킬 목록 */
  readonly world_link_pet_2_skill?: readonly string[] | null | undefined;
  /** 월드 링크 펫2의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다 */
  readonly world_link_pet_2_date_expire?: string | null | undefined;
  /** 월드 링크 펫3 이름 */
  readonly world_link_pet_3_name?: string | null | undefined;
  /** 월드 링크 펫3 닉네임 */
  readonly world_link_pet_3_nickname?: string | null | undefined;
  /** 월드 링크 펫3 아이콘 이미지 URL */
  readonly world_link_pet_3_icon?: string | null | undefined;
  /** 월드 링크 펫3 설명 */
  readonly world_link_pet_3_description?: string | null | undefined;
  /** 월드 링크 펫3의 원더 펫 종류 */
  readonly world_link_pet_3_pet_type?: string | null | undefined;
  /** 월드 링크 펫3이 장착한 펫 장비 */
  readonly world_link_pet_3_equipment?: PetEquipmentItem | null | undefined;
  /** 월드 링크 펫3에 등록한 버프 자동 스킬 */
  readonly world_link_pet_3_auto_skill?: PetAutoSkill | null | undefined;
  /** 월드 링크 펫3이 보유한 펫 스킬 목록 */
  readonly world_link_pet_3_skill?: readonly string[] | null | undefined;
  /** 월드 링크 펫3의 마법의 시간 만료 일시 (KST). 시간 단위 데이터라 분은 항상 0이다 */
  readonly world_link_pet_3_date_expire?: string | null | undefined;
  /** 월드 링크 루나 쁘띠 펫 스킬 목록 */
  readonly world_link_petite_luna_pet_skill?: readonly PetiteLunaPetSkill[] | null | undefined;
}

/** 연무장 입장 당시의 HEXA 코어 한 개 */
export interface BattlePracticeHexaCore {
  /** 코어 이름 */
  readonly hexa_core_name: string;
  /** 코어 레벨 */
  readonly hexa_core_level: number;
  /** 코어 타입 */
  readonly hexa_core_type: string;
  /** 코어에 연결된 스킬 목록 */
  readonly linked_skill: readonly HexaLinkedSkill[];
}

/** 연무장 입장 당시의 HEXA 매트릭스(HEXA 코어와 HEXA 스탯) */
export interface BattlePracticeHexaMatrix {
  /** HEXA 코어 */
  readonly hexa_core_object: {
    /** HEXA 코어 목록 */
    readonly character_hexa_core_equipment: readonly BattlePracticeHexaCore[];
  };
  /** HEXA 스탯 */
  readonly hexa_matrix_stat_object: {
    /** HEXA 스탯 I 코어 */
    readonly character_hexa_stat_core: readonly HexaStatCore[];
    /** HEXA 스탯 II 코어 */
    readonly character_hexa_stat_core_2: readonly HexaStatCore[];
    /** HEXA 스탯 III 코어 */
    readonly character_hexa_stat_core_3: readonly HexaStatCore[];
    /** HEXA 스탯 IV 코어. 값이 없으면 null */
    readonly character_hexa_stat_core_4?: readonly HexaStatCore[] | null | undefined;
  };
}

/** 연무장 입장 당시 예비 특수 반지 슬롯에 장착한 특수 반지. 장착하지 않았으면 모든 값이 null이다. */
export interface BattlePracticeRingReserveSkill {
  /** 특수 반지 이름 */
  readonly special_ring_reserve_name: string | null;
  /** 특수 반지 레벨 */
  readonly special_ring_reserve_level: number | null;
  /** 특수 반지 아이콘 이미지 URL */
  readonly special_ring_reserve_icon: string | null;
  /** 특수 반지 설명 */
  readonly special_ring_reserve_description: string | null;
}

/** 연무장 입장 당시의 스킬 한 개 */
export interface BattlePracticeSkillInfo extends Omit<LinkSkillInfo, 'skill_effect'> {
  /** 스킬 레벨에 따른 효과. 효과 설명이 없는 스킬이면 null */
  readonly skill_effect: string | null;
}

/** 연무장 입장 당시의 유니온 공격대 효과 */
export interface BattlePracticeUnionRaider {
  /** 유니온 공격대원 효과 문구 목록 */
  readonly union_raider_stat: readonly string[];
  /** 유니온 공격대 점령 효과 문구 목록. 리플레이에 따라 실제 응답에 없는 경우가 있었다 (2026-11-25 실측) */
  readonly union_occupied_stat?: readonly string[] | undefined;
  /** 적용 중인 유니온 스탯 효과 문구 목록. 일반 캐릭터의 유니온 조회에는 있지만 연무장 리플레이의 실제 응답에는 없었다 (2026-11-24 실측) */
  readonly union_state_stat?: readonly string[] | undefined;
}

/** 연무장 입장 당시의 유니온 아티팩트 효과 한 개 */
export interface BattlePracticeUnionArtifactEffect {
  /** 아티팩트 효과 이름 */
  readonly name: string;
  /** 아티팩트 효과 레벨 */
  readonly level: number;
}

/** 연무장 입장 당시의 유니온 챔피언 휘장 효과 한 개 */
export interface BattlePracticeChampionBadge {
  /** 휘장 효과 문구 */
  readonly stat: string;
}

/**
 * 연무장 입장 당시의 캐릭터 정보. `client.maplestory.battlePractice.getCharacterInfo()` 의 응답이다.
 *
 * 스탯, 장비, 펫, 스킬 등이 종류별로 나뉘어 `_object` 로 끝나는 키 아래에 담겨 온다.
 */
export interface BattlePracticeCharacterInfo {
  /** 캐릭터 기본 정보 */
  readonly basic_object: BattlePracticeBasic;
  /** 스탯, 장착 심볼, 기타 능력치 영향 요소 */
  readonly stat_object: BattlePracticeStat;
  /** 하이퍼 스탯 */
  readonly hyper_stat_object: {
    /** 하이퍼 스탯 목록 */
    readonly hyper_stat: readonly BattlePracticeHyperStatInfo[];
  };
  /** 성향 레벨 */
  readonly propensity_object: BattlePracticePropensity;
  /** 어빌리티 */
  readonly ability_object: {
    /** 어빌리티 옵션 목록 */
    readonly ability_info: readonly AbilityInfo[];
  };
  /** 장착 장비(캐시 장비 제외)와 세트 효과 */
  readonly item_object: BattlePracticeItem;
  /** 장착 캐시 장비 */
  readonly cash_item_object: BattlePracticeCashItem;
  /** 펫 */
  readonly pet_object: BattlePracticePet;
  /** 스킬 */
  readonly skill_object: {
    /** 스킬 목록 */
    readonly character_skill: readonly BattlePracticeSkillInfo[];
  };
  /** 링크 스킬 */
  readonly link_skill_object: {
    /** 장착한 링크 스킬 목록 */
    readonly character_link_skill: readonly LinkSkillInfo[];
    /** 이 캐릭터가 다른 캐릭터에게 주는 링크 스킬. 값이 없으면 null */
    readonly character_owned_link_skill: LinkSkillInfo | null;
  };
  /** V매트릭스 */
  readonly v_matrix_object: {
    /**
     * V코어 목록.
     *
     * `slot_level` 과 `v_core_skill_1`~`v_core_skill_3` 에 붙은 미사용 안내는 캐릭터 조회 스펙에서 온 것이고, 연무장 스펙에는 없다.
     * 연무장의 실제 응답 값은 확인하지 못했다.
     */
    readonly character_v_core_equipment: readonly VCoreEquipment[];
  };
  /** HEXA 매트릭스 */
  readonly hexa_matrix_object: BattlePracticeHexaMatrix;
  /** 예비 특수 반지 슬롯에 장착한 특수 반지 */
  readonly ring_reserve_skill_object: BattlePracticeRingReserveSkill;
  /** 유니온 공격대 효과 */
  readonly union_raider_object: BattlePracticeUnionRaider;
  /** 유니온 아티팩트 */
  readonly union_artifact_object: {
    /** 아티팩트 효과 목록 */
    readonly union_artifact_effect: readonly BattlePracticeUnionArtifactEffect[];
  };
  /** 유니온 챔피언 */
  readonly union_champion_object: {
    /** 챔피언 휘장 효과 전체 목록 */
    readonly champion_badge_total_info: readonly BattlePracticeChampionBadge[];
  };
  /** 길드 스킬과 노블레스 스킬 */
  readonly guild_object: {
    /** 길드 스킬 목록 */
    readonly guild_skill: readonly GuildSkill[];
    /** 노블레스 스킬 목록 */
    readonly guild_noblesse_skill: readonly GuildSkill[];
  };
}
