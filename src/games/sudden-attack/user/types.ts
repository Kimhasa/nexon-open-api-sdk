// GET /suddenattack/v1/user/basic

/** 유저 프로필. `client.suddenAttack.user.getBasic()` 의 응답이다. */
export interface SuddenAttackUserBasic {
  /** 닉네임 */
  readonly user_name: string;
  /** 계정 생성 시각 (UTC) */
  readonly user_date_create: string;
  /** 장착 칭호 이름 */
  readonly title_name: string;
  /** 소속 클랜 이름 */
  readonly clan_name: string;
  /** 매너 등급 */
  readonly manner_grade: string;
}

// GET /suddenattack/v1/user/rank

/**
 * 유저의 통합 계급과 시즌 계급. `client.suddenAttack.user.getRank()` 의 응답이다.
 *
 * 게임 접속을 종료할 때 갱신된다.
 */
export interface SuddenAttackUserRank {
  /** 닉네임 */
  readonly user_name: string;
  /** 통합 계급 */
  readonly grade: string;
  /** 통합 계급 경험치 */
  readonly grade_exp: number;
  /** 통합 계급 순위 */
  readonly grade_ranking: number;
  /** 시즌 계급 */
  readonly season_grade: string;
  /** 시즌 계급 경험치 */
  readonly season_grade_exp: number;
  /** 시즌 계급 순위 */
  readonly season_grade_ranking: number;
}

// GET /suddenattack/v1/user/tier

/**
 * 유저의 솔로 랭크전과 파티 랭크전 티어. `client.suddenAttack.user.getTier()` 의 응답이다.
 *
 * 게임 접속을 종료할 때 갱신된다.
 */
export interface SuddenAttackUserTier {
  /** 닉네임 */
  readonly user_name: string;
  /** 솔로 랭크전 티어. 포털 스펙에는 숫자로 적혀 있지만 실제 응답은 문자열이다 (2026-11-24 실측). */
  readonly solo_rank_match_tier: string;
  /** 솔로 랭크전 점수 */
  readonly solo_rank_match_score: number;
  /** 파티 랭크전 티어. 포털 스펙에는 숫자로 적혀 있지만 실제 응답은 문자열이다 (2026-11-24 실측). */
  readonly party_rank_match_tier: string;
  /** 파티 랭크전 점수 */
  readonly party_rank_match_score: number;
}

// GET /suddenattack/v1/user/recent-info

/**
 * 유저의 최근 승률과 무기별 킬데스. `client.suddenAttack.user.getRecentInfo()` 의 응답이다.
 *
 * 매치가 끝날 때 갱신된다.
 */
export interface SuddenAttackUserRecentInfo {
  /** 닉네임 */
  readonly user_name: string;
  /** 최근 승률 */
  readonly recent_win_rate: number;
  /** 최근 킬데스 */
  readonly recent_kill_death_rate: number;
  /** 최근 돌격소총 킬데스 */
  readonly recent_assault_rate: number;
  /** 최근 저격소총 킬데스 */
  readonly recent_sniper_rate: number;
  /** 최근 특수총 킬데스 */
  readonly recent_special_rate: number;
}
