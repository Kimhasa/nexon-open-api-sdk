import type { TfdPlatformType } from '../types.js';

// 요청 타입

/** 리더보드 유형 목록 (솔로, 스쿼드) */
export const TFD_LEADERBOARD_TYPES = ['Solo', 'Squad'] as const;

/** 리더보드 유형 (`'Solo'`: 솔로, `'Squad'`: 스쿼드) */
export type TfdLeaderboardType = (typeof TFD_LEADERBOARD_TYPES)[number];

/** 스쿼드 리더보드에서 고를 수 있는 인원수 목록 */
export const TFD_LEADERBOARD_SQUAD_USER_COUNTS = [2, 3, 4] as const;

/** 스쿼드 인원수 */
export type TfdLeaderboardSquadUserCount = (typeof TFD_LEADERBOARD_SQUAD_USER_COUNTS)[number];

/** 솔로 리더보드 조건 */
export interface TfdLeaderboardSoloFilter {
  /** 리더보드 유형 */
  readonly leaderboard_type: 'Solo';
  /**
   * 계승자 번호. 계승자 도감 `meta.getDescendant()` 의 `descendant_id` 를 넣는다.
   * 솔로 리더보드는 계승자별 기록이라 반드시 넣는다. 빼면 서버가 요청을 거절한다 (2026-11-24 실측).
   */
  readonly descendant_id: string;
  /** 솔로 리더보드에는 쓸 수 없다 */
  readonly squad_user_count?: undefined;
}

/** 스쿼드 리더보드 조건 */
export interface TfdLeaderboardSquadFilter {
  /** 리더보드 유형 */
  readonly leaderboard_type: 'Squad';
  /**
   * 스쿼드 인원수 (2, 3, 4명 중 하나).
   * 스쿼드 리더보드는 인원수별 기록이라 반드시 넣는다. 빼면 서버가 요청을 거절한다 (2026-11-24 실측).
   */
  readonly squad_user_count: TfdLeaderboardSquadUserCount;
  /** 스쿼드 리더보드에는 쓸 수 없다 */
  readonly descendant_id?: undefined;
}

/** 리더보드의 플랫폼 조건 */
export interface TfdLeaderboardPlatformFilter {
  /** 플랫폼 (기본값: `'All'`) */
  readonly platform_type?: TfdPlatformType | undefined;
}

/** 보이드 요격전 리더보드에서 고를 수 있는 콘텐츠 타입 목록 */
export const TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_CONTENTS_TYPES = ['RiskMode'] as const;

/** 보이드 요격전 리더보드의 콘텐츠 타입. 현재 `'RiskMode'` 하나뿐이다 */
export type TfdLeaderboardVoidInterceptBattleContentsType =
  (typeof TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_CONTENTS_TYPES)[number];

/**
 * 보이드 요격전 리더보드 요청. `client.firstDescendant.leaderboard.getVoidInterceptBattle()` 에 넣는다.
 *
 * `leaderboard_type` 이 `'Solo'` 면 `descendant_id`, `'Squad'` 면 `squad_user_count` 를 반드시 함께 넣는다.
 */
export type TfdLeaderboardVoidInterceptBattleRequest = (
  | TfdLeaderboardSoloFilter
  | TfdLeaderboardSquadFilter
) &
  TfdLeaderboardPlatformFilter & {
    /** 콘텐츠 타입 (기본값: `'RiskMode'`) */
    readonly contents_type?: TfdLeaderboardVoidInterceptBattleContentsType | undefined;
  };

/**
 * 보이드 침식 정화(도전) 리더보드 요청. `client.firstDescendant.leaderboard.getVoidErosionPurgeChallenge()` 에 넣는다.
 *
 * `leaderboard_type` 이 `'Solo'` 면 `descendant_id`, `'Squad'` 면 `squad_user_count` 를 반드시 함께 넣는다.
 */
export type TfdLeaderboardVoidErosionPurgeChallengeRequest = (
  | TfdLeaderboardSoloFilter
  | TfdLeaderboardSquadFilter
) &
  TfdLeaderboardPlatformFilter;

// 두 리더보드가 함께 쓰는 응답 타입

/** 리더보드 기록의 참가 멤버. 두 리더보드 모두 각 값이 null일 수 있다 */
export interface TfdLeaderboardMember {
  /** 닉네임 */
  readonly user_name: string | null;
  /** 마스터리 랭크 */
  readonly mastery_rank_level: number | null;
  /** 사용한 계승자 번호 (`meta.getDescendant()` 참고) */
  readonly descendant_id: string | null;
  /** 플랫폼 */
  readonly platform_type: string | null;
}

// GET /tfd/v1/leaderboard/void-intercept-battle

/** 보이드 요격전 리더보드의 기록 한 건 */
export interface TfdLeaderboardVoidInterceptBattleEntry {
  /** 순위 */
  readonly ranking: number | null;
  /** 클리어 타임. 문자열로 온다 */
  readonly score: string | null;
  /** 참가 멤버 목록 */
  readonly member: readonly TfdLeaderboardMember[];
}

/** 보이드 요격전 리더보드. `client.firstDescendant.leaderboard.getVoidInterceptBattle()` 의 응답이다. */
export interface TfdLeaderboardVoidInterceptBattle {
  /** 순위 기록 목록. 기록이 없으면 null일 수 있다 */
  readonly leaderboard: readonly TfdLeaderboardVoidInterceptBattleEntry[] | null;
}

// GET /tfd/v1/leaderboard/void-erosion-purge-challenge

/** 보이드 침식 정화(도전) 리더보드의 기록 한 건 */
export interface TfdLeaderboardVoidErosionPurgeChallengeEntry {
  /** 순위 */
  readonly ranking: number;
  /** 클리어 타임. 문자열로 온다 */
  readonly score: string;
  /** 도전 단계. 문자열로 온다 */
  readonly stage: string;
  /** 참가 멤버 목록 */
  readonly member: readonly TfdLeaderboardMember[];
}

/** 보이드 침식 정화(도전) 리더보드. `client.firstDescendant.leaderboard.getVoidErosionPurgeChallenge()` 의 응답이다. */
export interface TfdLeaderboardVoidErosionPurgeChallenge {
  /** 순위 기록 목록 */
  readonly leaderboard: readonly TfdLeaderboardVoidErosionPurgeChallengeEntry[];
}
