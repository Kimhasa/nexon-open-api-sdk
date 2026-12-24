import type { OCID, NexonDate } from '../../_base/maple-base-types.js';
import type { MWorldName } from '../guild/types.js';

// 공통 요청 파라미터

/** 랭킹 조회 요청. 랭킹 9종이 모두 같은 값을 받는다. */
export interface MRankingBaseRequest {
  /** 랭킹 기준일 (필수, KST, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내만 조회할 수 있다 */
  readonly date: NexonDate | string;
  /** 월드 이름. 넣으면 그 월드의 랭킹만 조회한다. `ocid` 와 함께 넣을 수 없다 */
  readonly world_name?: MWorldName | undefined;
  /** 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자. 샤레니안 랭킹에는 길드 마스터의 캐릭터 식별자를 넣는다. `world_name` 과 함께 넣을 수 없다 */
  readonly ocid?: OCID | undefined;
  /** 페이지 번호. 한 페이지에 200개씩 온다 */
  readonly page?: number | undefined;
}

/** 레벨 랭킹 요청. `client.maplestorym.ranking.getLevel()` 에 넣는다. */
export type MLevelRankingRequest = MRankingBaseRequest;

/** 무릉도장 랭킹 요청. `client.maplestorym.ranking.getDojang()` 에 넣는다. */
export type MDojangRankingRequest = MRankingBaseRequest;

/** 시간의 근원 랭킹 요청. `client.maplestorym.ranking.getRootOfTime()` 에 넣는다. */
export type MRootOfTimeRankingRequest = MRankingBaseRequest;

/** 유니온 랭킹 요청. `client.maplestorym.ranking.getUnion()` 에 넣는다. */
export type MUnionRankingRequest = MRankingBaseRequest;

/** 전투력 랭킹 요청. `client.maplestorym.ranking.getCombatPower()` 에 넣는다. */
export type MCombatPowerRankingRequest = MRankingBaseRequest;

/** 커닝M타워 랭킹 요청. `client.maplestorym.ranking.getKerningMTower()` 에 넣는다. */
export type MKerningMTowerRankingRequest = MRankingBaseRequest;

/** 업적 랭킹 요청. `client.maplestorym.ranking.getAchievement()` 에 넣는다. */
export type MAchievementRankingRequest = MRankingBaseRequest;

/** 샤레니안의 전장 랭킹 항목 하나. 시즌 점수가 문자열이다. */
export type MSharenianBattlefieldRankingItem = MSharenianRankingItem<string>;

/** 샤레니안의 지하수로 랭킹 항목 하나. 시즌 점수가 숫자다. */
export type MSharenianWaterwayRankingItem = MSharenianRankingItem<number>;

/** 샤레니안의 전장 길드 랭킹 요청. `client.maplestorym.ranking.getSharenianBattlefield()` 에 넣는다. */
export type MSharenianBattlefieldRankingRequest = MRankingBaseRequest;

/** 샤레니안의 지하수로 길드 랭킹 요청. `client.maplestorym.ranking.getSharenianWaterway()` 에 넣는다. */
export type MSharenianWaterwayRankingRequest = MRankingBaseRequest;

// 랭킹 응답

/** 레벨 랭킹 항목 하나. `MLevelRanking.ranking` 에 담긴다. */
export interface MLevelRankingItem {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 길드 이름. 길드에 가입하지 않은 캐릭터는 null (2026-11-25 실측) */
  readonly guild_name: string | null;
  /** 길드 마크 아이콘 주소 */
  readonly guild_mark_icon: string;
}

/** 레벨 랭킹. `client.maplestorym.ranking.getLevel()` 의 응답이다. */
export interface MLevelRanking {
  /** 순위별 항목 목록 */
  readonly ranking: MLevelRankingItem[];
}

/** 무릉도장 랭킹 항목 하나. `MDojangRanking.ranking` 에 담긴다. */
export interface MDojangRankingItem {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 클리어한 최고 층수 */
  readonly dojang_floor: number;
  /** 길드 이름. 길드에 가입하지 않은 캐릭터는 null */
  readonly guild_name: string | null;
}

/** 무릉도장 랭킹. `client.maplestorym.ranking.getDojang()` 의 응답이다. */
export interface MDojangRanking {
  /** 순위별 항목 목록 */
  readonly ranking: MDojangRankingItem[];
}

/** 시간의 근원 랭킹 항목 하나. `MRootOfTimeRanking.ranking` 에 담긴다. */
export interface MRootOfTimeRankingItem {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 최고 데미지 */
  readonly max_damage: number;
  /** 길드 이름. 길드에 가입하지 않은 캐릭터는 null */
  readonly guild_name: string | null;
}

/** 시간의 근원 랭킹. `client.maplestorym.ranking.getRootOfTime()` 의 응답이다. */
export interface MRootOfTimeRanking {
  /** 순위별 항목 목록 */
  readonly ranking: MRootOfTimeRankingItem[];
}

/** 유니온 랭킹 항목 하나. `MUnionRanking.ranking` 에 담긴다. */
export interface MUnionRankingItem {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 유니온 등급 */
  readonly union_grade: string;
  /** 유니온 등급 아이콘 주소 */
  readonly union_grade_icon: string;
  /** 유니온 레벨 총합 */
  readonly union_level: number;
  /** 길드 이름. 길드에 가입하지 않은 캐릭터는 null */
  readonly guild_name: string | null;
}

/** 유니온 랭킹. `client.maplestorym.ranking.getUnion()` 의 응답이다. */
export interface MUnionRanking {
  /** 순위별 항목 목록 */
  readonly ranking: MUnionRankingItem[];
}

/** 전투력 랭킹 항목 하나. `MCombatPowerRanking.ranking` 에 담긴다. */
export interface MCombatPowerRankingItem {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 캐릭터 전투력 */
  readonly character_combat_power: number;
  /** 길드 이름. 길드에 가입하지 않은 캐릭터는 null */
  readonly guild_name: string | null;
}

/** 전투력 랭킹. `client.maplestorym.ranking.getCombatPower()` 의 응답이다. */
export interface MCombatPowerRanking {
  /** 순위별 항목 목록 */
  readonly ranking: MCombatPowerRankingItem[];
}

/** 커닝M타워 랭킹 항목 하나. `MKerningMTowerRanking.ranking` 에 담긴다. */
export interface MKerningMTowerRankingItem {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 최고 도달 층 */
  readonly tower_floor: number;
  /** 길드 이름. 길드에 가입하지 않은 캐릭터는 null */
  readonly guild_name: string | null;
}

/** 커닝M타워 랭킹. `client.maplestorym.ranking.getKerningMTower()` 의 응답이다. */
export interface MKerningMTowerRanking {
  /** 순위별 항목 목록 */
  readonly ranking: MKerningMTowerRankingItem[];
}

/** 대표 명예 배지 하나. `MAchievementRankingItem.main_honor_badge` 에 담긴다. */
export interface MHonorBadge {
  /** 명예 배지 번호 */
  readonly badge_no: number;
  /** 명예 배지 이름 */
  readonly badge_name: string;
  /** 명예 배지 착용 옵션 */
  readonly badge_option: string;
  /** 명예 배지 아이콘 주소 */
  readonly badge_icon: string;
}

/** 업적 랭킹 항목 하나. `MAchievementRanking.ranking` 에 담긴다. */
export interface MAchievementRankingItem {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 업적 점수 */
  readonly achievement_score: number;
  /** 업적 등급 이름 */
  readonly achievement_grade_name: string;
  /** 업적 등급 아이콘 주소 */
  readonly achievement_grade_icon: string;
  /** 대표 명예 배지 목록 */
  readonly main_honor_badge: MHonorBadge[];
}

/** 업적 랭킹. `client.maplestorym.ranking.getAchievement()` 의 응답이다. */
export interface MAchievementRanking {
  /** 순위별 항목 목록 */
  readonly ranking: MAchievementRankingItem[];
}

/** 샤레니안 길드 랭킹 항목 하나. 샤레니안의 전장과 지하수로가 시즌 점수의 타입만 다르고 나머지는 같다. */
export interface MSharenianRankingItem<Score extends string | number = string> {
  /** 랭킹이 업데이트된 날짜 (KST) */
  readonly date: string;
  /** 전체 월드 순위 */
  readonly ranking: number;
  /** 소속 월드 안의 순위 */
  readonly world_ranking: number;
  /** 길드 이름 */
  readonly guild_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 길드 마스터의 캐릭터 이름 */
  readonly guild_master_name: string;
  /** 길드 아이콘 주소 */
  readonly guild_mark_icon: string;
  /** 시즌 점수. 전장은 문자열로 온다. 지하수로는 포털 스펙에 문자열로 적혀 있지만 실제 응답은 숫자다 (2026-11-24 실측) */
  readonly season_score: Score;
  /** 등급 아이콘 주소 */
  readonly grade_icon: string;
}

/** 샤레니안의 전장 랭킹. `client.maplestorym.ranking.getSharenianBattlefield()` 의 응답이다. */
export interface MSharenianBattlefieldRanking {
  /** 순위별 길드 목록 */
  readonly ranking: MSharenianBattlefieldRankingItem[];
}

/** 샤레니안의 지하수로 랭킹. `client.maplestorym.ranking.getSharenianWaterway()` 의 응답이다. */
export interface MSharenianWaterwayRanking {
  /** 순위별 길드 목록 */
  readonly ranking: MSharenianWaterwayRankingItem[];
}
