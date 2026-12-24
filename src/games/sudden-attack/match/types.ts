import type { SuddenAttackOuid } from '../types.js';

/** 매치 목록을 조회할 때 고를 수 있는 게임 모드. 봇의 선택지처럼 목록이 필요할 때 그대로 쓸 수 있다. */
export const SUDDEN_ATTACK_MATCH_MODES = [
  '개인전',
  '데스매치',
  '폭파미션',
  '진짜를 모아라',
] as const;

/** 게임 모드 이름. `SUDDEN_ATTACK_MATCH_MODES` 중 하나다. */
export type SuddenAttackMatchMode = (typeof SUDDEN_ATTACK_MATCH_MODES)[number];

/** 매치 목록을 조회할 때 고를 수 있는 매치 유형. 봇의 선택지처럼 목록이 필요할 때 그대로 쓸 수 있다. */
export const SUDDEN_ATTACK_MATCH_TYPES = [
  '일반전',
  '클랜전',
  '퀵매치 클랜전',
  '클랜 랭크전',
  '랭크전 솔로',
  '랭크전 파티',
  '토너먼트',
] as const;

/** 매치 유형 이름. `SUDDEN_ATTACK_MATCH_TYPES` 중 하나다. */
export type SuddenAttackMatchType = (typeof SUDDEN_ATTACK_MATCH_TYPES)[number];

// GET /suddenattack/v1/match

/** 매치 목록을 고르는 요청. `client.suddenAttack.match.getList()` 에 넣는다. */
export interface SuddenAttackMatchListRequest {
  /** `client.suddenAttack.getOuid()` 로 얻은 계정 식별자 */
  readonly ouid: SuddenAttackOuid;
  /** 게임 모드 */
  readonly match_mode: SuddenAttackMatchMode;
  /** 매치 유형. 넣지 않으면 유형으로 거르지 않는다. */
  readonly match_type?: SuddenAttackMatchType | undefined;
}

/** 매치 목록의 매치 한 판과 조회한 유저의 킬, 데스, 어시스트 */
export interface SuddenAttackMatchSummary {
  /** 매치 식별자. `client.suddenAttack.match.getDetail()` 로 상세 전적을 조회할 때 넣는다. */
  readonly match_id: string;
  /** 매치 유형 */
  readonly match_type: string;
  /** 게임 모드 */
  readonly match_mode: string;
  /** 매치 생성 시각 (UTC) */
  readonly date_match: string;
  /**
   * 매치 결과. 문자열 `"1"` 은 승리, `"2"` 는 패배, `"3"` 은 무승부다.
   *
   * - 진짜를 모아라 모드는 승패가 기록되지 않는다.
   * - 개인전과 진짜를 모아라 모드는 킬 수가 많은 순으로 순위를 정하고, 킬 수가 같으면 데스 수가 적은 쪽이 앞선다.
   */
  readonly match_result: string;
  /** 킬 기록 */
  readonly kill: number;
  /** 데스 기록 */
  readonly death: number;
  /** 어시스트 기록 */
  readonly assist: number;
}

/** 유저의 최근 매치 목록. `client.suddenAttack.match.getList()` 의 응답이다. */
export interface SuddenAttackMatchList {
  /** 매치 목록. 최대 1,000개다. */
  readonly match: readonly SuddenAttackMatchSummary[];
}

// GET /suddenattack/v1/match-detail

/** 매치에 참가한 유저 한 명의 팀, 계급, 전적 */
export interface SuddenAttackMatchParticipant {
  /** 팀 정보 */
  readonly team_id: string;
  /**
   * 매치 결과. 문자열 `"1"` 은 승리, `"2"` 는 패배, `"3"` 은 무승부다.
   *
   * - 진짜를 모아라 모드는 승패가 기록되지 않는다.
   * - 개인전과 진짜를 모아라 모드는 킬 수가 많은 순으로 순위를 정하고, 킬 수가 같으면 데스 수가 적은 쪽이 앞선다.
   */
  readonly match_result: string;
  /** 닉네임 */
  readonly user_name: string;
  /** 시즌 계급 */
  readonly season_grade: string;
  /** 클랜 이름. 클랜전, 퀵매치 클랜전, 클랜 랭크전에서만 온다. */
  readonly clan_name?: string | undefined;
  /**
   * 길드 이름. 포털 스펙에는 없지만 실제 응답에 있는 필드다 (2026-11-24 실측).
   * 실측에서는 모든 참가자가 null이었다. 클랜 이름은 `clan_name` 에서 확인한다.
   */
  readonly guild_name?: string | null | undefined;
  /** 킬 기록 */
  readonly kill: number;
  /** 데스 기록 */
  readonly death: number;
  /** 헤드샷 기록 */
  readonly headshot: number;
  /** 데미지 기록 */
  readonly damage: number;
  /** 어시스트 기록 */
  readonly assist: number;
}

/** 매치 한 판의 맵, 유형과 참가자별 전적. `client.suddenAttack.match.getDetail()` 의 응답이다. */
export interface SuddenAttackMatchDetail {
  /** 매치 식별자 */
  readonly match_id: string;
  /** 매치 유형 */
  readonly match_type: string;
  /** 게임 모드 */
  readonly match_mode: string;
  /** 매치 생성 시각 (UTC) */
  readonly date_match: string;
  /** 맵 이름 */
  readonly match_map: string;
  /** 참가자별 전적 */
  readonly match_detail: readonly SuddenAttackMatchParticipant[];
}
