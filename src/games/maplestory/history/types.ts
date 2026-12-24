import type { NexonDate } from '../../_base/maple-base-types.js';

// 공통 요청

/**
 * 강화 기록 조회 요청. `client.maplestory.history` 의 메서드 4개에 넣는다.
 *
 * `date` 와 `cursor` 중 하나는 반드시 넣어야 한다. 첫 페이지는 `date`, 다음 페이지는 `cursor` 를 넣는다.
 */
export interface HistoryRequest {
  /** 한 번에 가져올 기록 수 (10~1000) */
  readonly count: number;
  /** 기록을 볼 날짜 (KST, YYYY-MM-DD). 오늘을 포함해 최근 2년 이내 */
  readonly date?: NexonDate | string | undefined;
  /** 다음 페이지를 조회할 때 넣는 값. 이전 응답의 `next_cursor` 를 그대로 넣는다 */
  readonly cursor?: string | undefined;
}

// GET /maplestory/v1/history/starforce

/** 강화 당시 진행 중이던 스타포스 강화 이벤트 한 개. 확률, 할인율, 가중값은 모두 문자열로 온다. */
export interface StarforceEvent {
  /** 이벤트로 적용된 성공 확률 */
  readonly success_rate: string;
  /** 파괴 확률 감소율 */
  readonly destroy_decrease_rate: string;
  /** 강화 비용 할인율 */
  readonly cost_discount_rate: string;
  /** 강화 수치 가중값 */
  readonly plus_value: string;
  /** 이벤트가 적용되는 강화 단계(n성) 범위 */
  readonly starforce_event_range: string;
  /** 흔적 복구 비용 할인율 */
  readonly recovery_cost_discount_rate?: string | undefined;
}

/** 스타포스 강화 기록 한 건. 적용 여부를 나타내는 필드는 boolean이 아니라 문자열로 온다. */
export interface StarforceHistoryItem {
  /** 스타포스 강화 기록 식별자 */
  readonly id: string;
  /** 강화 시도 결과 */
  readonly item_upgrade_result: string;
  /** 강화 전 스타포스 별 개수 */
  readonly before_starforce_count: number;
  /** 강화 후 스타포스 별 개수 */
  readonly after_starforce_count: number;
  /** 스타 캐치 결과 */
  readonly starcatch_result: string;
  /** 슈페리얼 장비 여부 */
  readonly superior_item_flag: string;
  /** 파괴 방지 적용 여부 */
  readonly destroy_defence: string;
  /** 찬스 타임 적용 여부 */
  readonly chance_time: string;
  /** 파괴 방지 필드 이벤트 적용 여부 */
  readonly event_field_flag: string;
  /** 사용한 주문서 또는 특수 재화 이름 */
  readonly upgrade_item: string;
  /** 프로텍트 실드 적용 여부 */
  readonly protect_shield: string;
  /** 보너스 스탯 부여 아이템 여부 */
  readonly bonus_stat_upgrade: string;
  /** 강화한 캐릭터 이름 */
  readonly character_name: string;
  /** 강화한 캐릭터의 월드 이름 */
  readonly world_name: string;
  /** 강화한 장비 이름 */
  readonly target_item: string;
  /** 강화 일시 (KST) */
  readonly date_create: string;
  /** 강화 당시 진행 중이던 스타포스 강화 이벤트 목록 */
  readonly starforce_event_list: readonly StarforceEvent[];
}

/** 스타포스 강화 기록 한 페이지. `client.maplestory.history.getStarforce()` 의 응답이다. */
export interface StarforceHistory {
  /** 조회된 기록 수 */
  readonly count: number;
  /** 다음 페이지를 조회할 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
  /** 스타포스 강화 기록 목록 */
  readonly starforce_history: readonly StarforceHistoryItem[];
}

// 공통 옵션

/** 잠재능력 옵션 한 줄. 잠재능력 재설정, 소울 잠재능력 재설정, 큐브 사용 기록이 함께 쓴다. */
export interface PotentialOption {
  /** 옵션 이름 */
  readonly value: string;
  /** 옵션 등급 */
  readonly grade: string;
}

// GET /maplestory/v1/history/potential

/** 잠재능력 재설정 기록 한 건 */
export interface PotentialHistoryItem {
  /** 잠재능력 재설정 기록 식별자 */
  readonly id: string;
  /** 재설정한 캐릭터 이름 */
  readonly character_name: string;
  /** 재설정한 일시 (KST) */
  readonly date_create: string;
  /** 재설정한 대상 (잠재능력, 에디셔널 잠재능력) */
  readonly potential_type: string;
  /** 재설정 결과 */
  readonly item_upgrade_result: string;
  /** 미라클 타임 적용 여부 (boolean이 아니라 문자열) */
  readonly miracle_time_flag: string;
  /** 장비 분류 */
  readonly item_equipment_part: string;
  /** 장비 레벨 */
  readonly item_level: number;
  /** 재설정한 장비 이름 */
  readonly target_item: string;
  /** 잠재능력 등급 */
  readonly potential_option_grade: string;
  /** 에디셔널 잠재능력 등급 */
  readonly additional_potential_option_grade: string;
  /** 천장에 도달해 등급이 확정 상승했는지 여부 */
  readonly upgrade_guarantee: boolean;
  /** 지금까지 쌓은 스택. 천장에 도달하면 등급이 확정 상승한다 */
  readonly upgrade_guarantee_count: number;
  /** 재설정 전 잠재능력 옵션 */
  readonly before_potential_option: readonly PotentialOption[];
  /** 재설정 전 에디셔널 잠재능력 옵션 */
  readonly before_additional_potential_option: readonly PotentialOption[];
  /** 재설정 후 잠재능력 옵션 */
  readonly after_potential_option: readonly PotentialOption[];
  /** 재설정 후 에디셔널 잠재능력 옵션 */
  readonly after_additional_potential_option: readonly PotentialOption[];
}

/** 잠재능력 재설정 기록 한 페이지. `client.maplestory.history.getPotential()` 의 응답이다. */
export interface PotentialHistory {
  /** 조회된 기록 수 */
  readonly count: number;
  /** 다음 페이지를 조회할 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
  /** 잠재능력 재설정 기록 목록 */
  readonly potential_history: readonly PotentialHistoryItem[];
}

// GET /maplestory/v1/history/soul-potential

/** 소울 잠재능력 재설정 기록 한 건 */
export interface SoulPotentialHistoryItem {
  /** 소울 잠재능력 재설정 기록 식별자 */
  readonly id: string;
  /** 재설정한 캐릭터 이름 */
  readonly character_name: string;
  /** 재설정한 일시 (KST, 예: 2024-01-25T17:28:31.000+09:00) */
  readonly date_create: string;
  /** 재설정 결과 */
  readonly item_upgrade_result: string;
  /** 미라클 타임 적용 여부 (boolean이 아니라 문자열) */
  readonly miracle_time_flag: string;
  /** 소울 증폭 단계 */
  readonly soul_potential_amplified_grade: number;
  /** 재설정한 장비 이름 */
  readonly target_item: string;
  /** 소울 잠재능력 등급 */
  readonly soul_potential_grade: string;
  /** 천장에 도달해 등급이 확정 상승했는지 여부 */
  readonly upgrade_guarantee: boolean;
  /** 지금까지 쌓은 스택. 천장에 도달하면 등급이 확정 상승한다 */
  readonly upgrade_guarantee_count: number;
  /** 재설정 전 소울 잠재능력 옵션 */
  readonly before_soul_potential_option: readonly PotentialOption[];
  /** 재설정 후 소울 잠재능력 옵션 */
  readonly after_soul_potential_option: readonly PotentialOption[];
}

/** 소울 잠재능력 재설정 기록 한 페이지. `client.maplestory.history.getSoulPotential()` 의 응답이다. */
export interface SoulPotentialHistory {
  /** 조회된 기록 수 */
  readonly count: number;
  /** 다음 페이지를 조회할 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
  /** 소울 잠재능력 재설정 기록 목록 */
  readonly soul_potential_history: readonly SoulPotentialHistoryItem[];
}

// GET /maplestory/v1/history/cube

/** 큐브 및 특수 재화 사용 기록 한 건 */
export interface CubeHistoryItem {
  /** 큐브 및 특수 재화 사용 기록 식별자 */
  readonly id: string;
  /** 큐브나 특수 재화를 사용한 캐릭터 이름 */
  readonly character_name: string;
  /** 사용한 일시 (KST) */
  readonly date_create: string;
  /** 사용한 큐브 또는 특수 재화 */
  readonly cube_type: string;
  /** 사용 결과 */
  readonly item_upgrade_result: string;
  /** 미라클 타임 적용 여부 (boolean이 아니라 문자열) */
  readonly miracle_time_flag: string;
  /** 장비 분류 */
  readonly item_equipment_part: string;
  /** 장비 레벨 */
  readonly item_level: number;
  /** 큐브나 특수 재화를 사용한 장비 이름 */
  readonly target_item: string;
  /** 잠재능력 등급 */
  readonly potential_option_grade: string;
  /** 에디셔널 잠재능력 등급 */
  readonly additional_potential_option_grade: string;
  /** 천장에 도달해 등급이 확정 상승했는지 여부 */
  readonly upgrade_guarantee: boolean;
  /** 지금까지 쌓은 스택. 천장에 도달하면 등급이 확정 상승한다 */
  readonly upgrade_guarantee_count: number;
  /** 사용 전 잠재능력 옵션 */
  readonly before_potential_option: readonly PotentialOption[];
  /** 사용 전 에디셔널 잠재능력 옵션 */
  readonly before_additional_potential_option: readonly PotentialOption[];
  /** 사용 후 잠재능력 옵션 */
  readonly after_potential_option: readonly PotentialOption[];
  /** 사용 후 에디셔널 잠재능력 옵션 */
  readonly after_additional_potential_option: readonly PotentialOption[];
}

/** 큐브 및 특수 재화 사용 기록 한 페이지. `client.maplestory.history.getCube()` 의 응답이다. */
export interface CubeHistory {
  /** 조회된 기록 수 */
  readonly count: number;
  /** 다음 페이지를 조회할 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
  /** 큐브 및 특수 재화 사용 기록 목록 */
  readonly cube_history: readonly CubeHistoryItem[];
}
