import type { NexonDate, OCID } from '../../_base/maple-base-types.js';

// 요청

/** 스케줄러 조회 요청. `client.maplestory.scheduler.getCharacterState()` 에 넣는다. */
export interface SchedulerCharacterStateRequest {
  /** 캐릭터 식별자(ocid). 내 계정(API Key를 발급받은 계정)의 캐릭터만 조회할 수 있다 */
  readonly ocid: OCID;
  /** 조회 기준일 (KST, YYYY-MM-DD). 14일 전부터 오늘까지 넣을 수 있고, 생략하면 오늘이다 */
  readonly date?: NexonDate | string | undefined;
}

// GET /maplestory/v1/scheduler/character-state

/** 일일 콘텐츠 또는 주간 콘텐츠 한 개의 수행 현황 */
export interface SchedulerContent {
  /** 콘텐츠 또는 퀘스트 이름 */
  readonly content_name: string;
  /** 종류 ("contents": 콘텐츠, "quest": 퀘스트) */
  readonly type: string;
  /** 인게임 스케줄러에 등록했는지 여부. boolean이 아니라 "true" 또는 "false" 문자열 */
  readonly registration_flag: string;
  /** 현재 완료 횟수 또는 점수 */
  readonly now_count: number;
  /** 완료할 수 있는 최대 횟수 또는 점수 */
  readonly max_count: number;
  /** 퀘스트의 진행 상태 ("0": 기타, "1": 진행 중, "2": 완료). 퀘스트가 아니면 null */
  readonly quest_state: string | null;
}

/** 보스 하나의 처치 현황 */
export interface SchedulerBossContent {
  /** 보스 이름 */
  readonly content_name: string;
  /** 보스 난이도 */
  readonly difficulty: string;
  /** 보스 초기화 주기 */
  readonly cycle: string;
  /** 보스 목록에서의 순서 */
  readonly list_order_no: number;
  /** 인게임 스케줄러에 등록했는지 여부. boolean이 아니라 "true" 또는 "false" 문자열 */
  readonly registration_flag: string;
  /** 완료 여부. boolean이 아니라 "true" 또는 "false" 문자열 */
  readonly complete_flag: string;
}

/**
 * 캐릭터 한 명의 스케줄러 수행 현황. `client.maplestory.scheduler.getCharacterState()` 의 응답이다.
 *
 * 캐릭터가 기준일에 접속하지 않았다면 응답 결과가 없을 수 있다.
 */
export interface SchedulerCharacterState {
  /** 조회 기준일 (KST, YYYY-MM-DD). 값이 없으면 null */
  readonly date: string | null;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 일일 콘텐츠 목록 */
  readonly daily_contents: readonly SchedulerContent[];
  /** 주간 콘텐츠 목록 */
  readonly weekly_contents: readonly SchedulerContent[];
  /** 보스 콘텐츠 목록 */
  readonly boss_contents: readonly SchedulerBossContent[];
  /** 주간 보스를 처치한 횟수 */
  readonly weekly_boss_clear_count: number;
  /** 주간 보스를 처치할 수 있는 최대 횟수 */
  readonly weekly_boss_clear_limit_count: number;
}
