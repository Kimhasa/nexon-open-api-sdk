import type { TfdLanguageCode, TfdOuid } from '../types.js';

// 요청 타입

/** 계정 하나를 고르는 요청. `user.getBasic()`, `user.getDescendant()` 에 넣는다. */
export interface TfdUserRequest {
  /** 계정 식별자. `client.firstDescendant.getOuid()` 로 받는다 */
  readonly ouid: TfdOuid;
}

/** 계정과 옵션 이름의 언어를 고르는 요청. `user.getWeapon()`, `user.getReactor()`, `user.getExternalComponent()` 에 넣는다. */
export interface TfdUserLocalizedRequest extends TfdUserRequest {
  /** 랜덤 옵션과 코어 옵션의 이름을 받을 언어 (기본값: `'ko'`) */
  readonly language_code?: TfdLanguageCode | undefined;
}

/** 계정과 계승자 그룹을 고르는 요청. `user.getArcheTuning()` 에 넣는다. */
export interface TfdUserArcheTuningRequest extends TfdUserRequest {
  /** 계승자 그룹 번호 (`meta.getDescendantGroup()` 에서 찾는다) */
  readonly descendant_group_id: string;
}

// 계승자와 장비가 함께 쓰는 타입

/** 계승자나 무기에 장착한 모듈 한 개 */
export interface TfdUserModule {
  /** 모듈을 끼운 슬롯의 식별자 */
  readonly module_slot_id: string;
  /** 장착한 모듈 번호. `meta.getModule()` 에서 같은 번호를 찾으면 이름과 강화 효과를 알 수 있다 */
  readonly module_id: string;
  /** 모듈 강화 단계 */
  readonly module_enchant_level: number;
}

/** 무기, 반응로, 외장 부품에 붙은 랜덤 옵션 하나 */
export interface TfdUserAdditionalStat {
  /** 랜덤 옵션 이름 (요청한 언어) */
  readonly additional_stat_name: string;
  /** 랜덤 옵션 값. 문자열로 온다 */
  readonly additional_stat_value: string;
}

/** 무기와 외장 부품에 붙은 코어 옵션 하나 */
export interface TfdUserCore {
  /** 코어 슬롯 번호 (`meta.getCoreSlot()` 참고) */
  readonly core_slot_id: string;
  /** 코어 옵션 이름 (요청한 언어) */
  readonly core_option_name: string;
  /** 코어 옵션 값. 문자열로 온다 */
  readonly core_option_value: string;
}

// GET /tfd/v1/user/basic

/** 프로필의 닉네임, 마스터리 랭크, 칭호, 훈장. `client.firstDescendant.user.getBasic()` 의 응답이다. */
export interface TfdUserBasic {
  /** 계정 식별자 */
  readonly ouid: TfdOuid;
  /** 태그까지 포함한 닉네임 (예: `닉네임#1234`) */
  readonly user_name: string;
  /** 플랫폼 */
  readonly platform_type: string;
  /** 마스터리 랭크 */
  readonly mastery_rank_level: number;
  /** 마스터리 랭크 경험치 */
  readonly mastery_rank_exp: number;
  /** 접두 칭호 번호. `meta.getTitle()` 에서 이름을 찾는다. 달지 않았으면 null */
  readonly title_prefix_id: string | null;
  /** 접미 칭호 번호. `meta.getTitle()` 에서 이름을 찾는다. 달지 않았으면 null */
  readonly title_suffix_id: string | null;
  /** 운영체제(OS) 언어 */
  readonly os_language: string;
  /** 게임 설정 언어 */
  readonly game_language: string;
  /** 훈장 번호. `meta.getMedal()` 에서 이름과 이미지를 찾는다 */
  readonly medal_id: string;
  /** 훈장 단계. 같은 훈장이라도 단계마다 이름이 다르다 */
  readonly medal_level: number;
}

// GET /tfd/v1/user/descendant

/** 커스터마이징 아이템에 적용한 염색 하나 */
export interface TfdUserCustomizingPaint {
  /** 염색 슬롯의 식별자 */
  readonly customizing_item_slot_id: string;
  /** 염색 아이템 유형 */
  readonly customizing_item_type: string;
  /** 염색 아이템 번호 (`meta.getCustomizingItem()` 참고) */
  readonly customizing_item_id: string;
}

/** 계승자에 적용한 커스터마이징 하나 */
export interface TfdUserCustomizing {
  /** 커스터마이징 슬롯 식별자. 슬롯 구분이 없는 커스터마이징이면 null (2026-11-24 실측) */
  readonly customizing_item_slot_id: string | null;
  /** 커스터마이징 아이템 유형 */
  readonly customizing_item_type: string;
  /** 커스터마이징 아이템 번호 (`meta.getCustomizingItem()` 참고) */
  readonly customizing_item_id: string;
  /** 커스터마이징 아이템의 진화 단계. 값이 없으면 null */
  readonly customizing_item_evolution_stage: number | null;
  /** 지금 선택한 진화 단계. 값이 없으면 null */
  readonly customizing_item_current_evolution_stage: number | null;
  /** 적용한 염색 목록 */
  readonly paint: readonly TfdUserCustomizingPaint[];
}

/**
 * 장착한 계승자의 레벨, 모듈, 커스터마이징. `client.firstDescendant.user.getDescendant()` 의 응답이다.
 *
 * 장착 모듈과 커스터마이징 정보는 게임에 다시 접속하거나 매칭이 있는 콘텐츠를 완료한 뒤에 갱신된다.
 */
export interface TfdUserDescendant {
  /** 계정 식별자 */
  readonly ouid: TfdOuid;
  /** 닉네임 */
  readonly user_name: string;
  /** 장착한 계승자 번호. `meta.getDescendant()` 에서 이름과 이미지를 찾는다 */
  readonly descendant_id: string;
  /** 계승자 슬롯 식별자 */
  readonly descendant_slot_id: string;
  /** 장착한 계승자의 레벨 */
  readonly descendant_level: number;
  /** 장착 가능한 최대 모듈 수용량 */
  readonly module_max_capacity: number;
  /** 실제 적용된 모듈 수용량 */
  readonly module_capacity: number;
  /** 에너지 활성체 사용 횟수 */
  readonly energy_activator_use_count: number;
  /** 장착 모듈 목록 */
  readonly module: readonly TfdUserModule[];
  /** 적용한 커스터마이징 목록 */
  readonly customizing: readonly TfdUserCustomizing[];
}

// GET /tfd/v1/user/weapon

/** 장착한 무기 한 개 */
export interface TfdUserWeaponItem {
  /** 장착 가능한 최대 모듈 수용량. 값이 없으면 null */
  readonly module_max_capacity: number | null;
  /** 실제 적용된 모듈 수용량. 값이 없으면 null */
  readonly module_capacity: number | null;
  /** 에너지 활성체 사용 횟수. 값이 없으면 null */
  readonly energy_activator_use_count: number | null;
  /** 무기 슬롯 식별자 */
  readonly weapon_slot_id: string;
  /** 무기 번호. `meta.getWeapon()` 에서 이름과 이미지를 찾는다 */
  readonly weapon_id: string;
  /** 무기 레벨 */
  readonly weapon_level: number;
  /** 무기 고유 능력 강화 단계. 값이 없으면 null */
  readonly perk_ability_enchant_level: number | null;
  /** 랜덤 옵션 목록 */
  readonly weapon_additional_stat: readonly TfdUserAdditionalStat[];
  /** 장착 모듈 목록 */
  readonly module: readonly TfdUserModule[];
  /** 코어 개방 여부. 문자열 `"0"` 은 잠금, `"1"` 은 개방이다. 값이 없으면 null */
  readonly core_unlock_flag: string | null;
  /** 코어 옵션 목록 */
  readonly core: readonly TfdUserCore[];
}

/**
 * 모든 슬롯에 장착한 무기. `client.firstDescendant.user.getWeapon()` 의 응답이다.
 *
 * 장착 모듈 정보는 게임에 다시 접속하거나 매칭이 있는 콘텐츠를 완료한 뒤에 갱신된다.
 */
export interface TfdUserWeapon {
  /** 계정 식별자 */
  readonly ouid: TfdOuid;
  /** 닉네임 */
  readonly user_name: string;
  /** 슬롯별 무기 목록 */
  readonly weapon: readonly TfdUserWeaponItem[];
}

// GET /tfd/v1/user/reactor

/** 장착한 반응로의 레벨, 강화 단계, 랜덤 옵션. `client.firstDescendant.user.getReactor()` 의 응답이다. */
export interface TfdUserReactor {
  /** 계정 식별자 */
  readonly ouid: TfdOuid;
  /** 닉네임 */
  readonly user_name: string;
  /** 반응로 번호. `meta.getReactor()` 에서 이름과 스킬 위력을 찾는다 */
  readonly reactor_id: string;
  /** 반응로 슬롯 식별자 */
  readonly reactor_slot_id: string;
  /** 반응로 레벨 */
  readonly reactor_level: number;
  /** 랜덤 옵션 목록 */
  readonly reactor_additional_stat: readonly TfdUserAdditionalStat[];
  /** 반응로 강화 단계 */
  readonly reactor_enchant_level: number;
}

// GET /tfd/v1/user/external-component

/** 장착한 외장 부품 한 개 */
export interface TfdUserExternalComponentItem {
  /** 외장 부품 슬롯 식별자 */
  readonly external_component_slot_id: string;
  /** 외장 부품 번호. `meta.getExternalComponent()` 에서 이름과 세트 효과를 찾는다 */
  readonly external_component_id: string;
  /** 외장 부품 레벨 */
  readonly external_component_level: number;
  /** 랜덤 옵션 목록 */
  readonly external_component_additional_stat: readonly TfdUserAdditionalStat[];
  /** 코어 개방 여부. 문자열 `"0"` 은 잠금, `"1"` 은 개방이다 */
  readonly core_unlock_flag: string;
  /** 코어 옵션 목록 */
  readonly core: readonly TfdUserCore[];
}

/** 모든 슬롯에 장착한 외장 부품. `client.firstDescendant.user.getExternalComponent()` 의 응답이다. */
export interface TfdUserExternalComponent {
  /** 계정 식별자 */
  readonly ouid: TfdOuid;
  /** 닉네임 */
  readonly user_name: string;
  /** 슬롯별 외장 부품 목록 */
  readonly external_component: readonly TfdUserExternalComponentItem[];
}

// GET /tfd/v1/user/arche-tuning

/** 활성화한 아르케 조율 노드 하나 */
export interface TfdUserArcheTuningNode {
  /** 노드 번호. `meta.getArcheTuningNode()` 에서 이름과 효과를 찾는다 */
  readonly node_id: string;
  /** 보드 안에서 노드의 행 좌표. 보드 도감의 좌표는 숫자지만 여기서는 문자열로 온다 */
  readonly position_row: string;
  /** 보드 안에서 노드의 열 좌표. 보드 도감의 좌표는 숫자지만 여기서는 문자열로 온다 */
  readonly position_column: string;
}

/** 아르케 조율 보드와 그 안에서 활성화한 노드 */
export interface TfdUserArcheTuningBoard {
  /** 아르케 조율 보드 번호 (`meta.getArcheTuningBoard()` 참고) */
  readonly arche_tuning_board_id: string;
  /** 활성화한 노드 목록 */
  readonly node: readonly TfdUserArcheTuningNode[];
}

/** 아르케 조율 슬롯 */
export interface TfdUserArcheTuningSlot {
  /** 아르케 조율 슬롯의 식별자 */
  readonly slot_id: string;
  /** 이 슬롯의 아르케 조율 보드 목록 */
  readonly arche_tuning_board: readonly TfdUserArcheTuningBoard[];
}

/** 계승자 그룹 하나의 아르케 조율 상태. `client.firstDescendant.user.getArcheTuning()` 의 응답이다. */
export interface TfdUserArcheTuning {
  /** 계정 식별자 */
  readonly ouid: TfdOuid;
  /** 계승자 그룹 번호 (`meta.getDescendantGroup()` 참고) */
  readonly descendant_group_id: string;
  /** 아르케 조율 보드 그룹 번호 (`meta.getArcheTuningBoardGroup()` 참고). 아르케 조율을 하지 않은 계승자면 null (2026-11-24 실측) */
  readonly arche_tuning_board_group_id: string | null;
  /** 슬롯별 아르케 조율 목록 */
  readonly arche_tuning: readonly TfdUserArcheTuningSlot[];
}
