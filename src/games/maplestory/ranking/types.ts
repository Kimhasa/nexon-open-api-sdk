import type { OCID, NexonDate } from '../../_base/maple-base-types.js';
import type { WorldName } from '../guild/types.js';

// 공통 요청

/**
 * 종합 랭킹과 무릉도장 랭킹에서 고를 수 있는 직업과 전직. '직업-전직' 형식이다.
 *
 * 새 직업이 나왔을 때 이 목록에 없어도 바로 쓸 수 있도록 요청 필드는 다른 문자열도 받는다.
 */
export type RankingClass =
  | '초보자-전체 전직'
  | '전사-전체 전직'
  | '전사-검사'
  | '전사-파이터'
  | '전사-페이지'
  | '전사-스피어맨'
  | '전사-크루세이더'
  | '전사-나이트'
  | '전사-버서커'
  | '전사-히어로'
  | '전사-팔라딘'
  | '전사-다크나이트'
  | '마법사-전체 전직'
  | '마법사-매지션'
  | '마법사-위자드(불,독)'
  | '마법사-위자드(썬,콜)'
  | '마법사-클레릭'
  | '마법사-메이지(불,독)'
  | '마법사-메이지(썬,콜)'
  | '마법사-프리스트'
  | '마법사-아크메이지(불,독)'
  | '마법사-아크메이지(썬,콜)'
  | '마법사-비숍'
  | '궁수-전체 전직'
  | '궁수-아처'
  | '궁수-헌터'
  | '궁수-사수'
  | '궁수-레인저'
  | '궁수-저격수'
  | '궁수-보우마스터'
  | '궁수-신궁'
  | '궁수-아처(패스파인더)'
  | '궁수-에인션트아처'
  | '궁수-체이서'
  | '궁수-패스파인더'
  | '도적-전체 전직'
  | '도적-로그'
  | '도적-어쌔신'
  | '도적-시프'
  | '도적-허밋'
  | '도적-시프마스터'
  | '도적-나이트로드'
  | '도적-섀도어'
  | '도적-세미듀어러'
  | '도적-듀어러'
  | '도적-듀얼마스터'
  | '도적-슬래셔'
  | '도적-듀얼블레이더'
  | '해적-전체 전직'
  | '해적-해적'
  | '해적-인파이터'
  | '해적-건슬링거'
  | '해적-캐논슈터'
  | '해적-버커니어'
  | '해적-발키리'
  | '해적-캐논블래스터'
  | '해적-바이퍼'
  | '해적-캡틴'
  | '해적-캐논마스터'
  | '기사단-전체 전직'
  | '기사단-노블레스'
  | '기사단-소울마스터'
  | '기사단-플레임위자드'
  | '기사단-윈드브레이커'
  | '기사단-나이트워커'
  | '기사단-스트라이커'
  | '기사단-미하일'
  | '아란-전체 전직'
  | '에반-전체 전직'
  | '레지스탕스-전체 전직'
  | '레지스탕스-시티즌'
  | '레지스탕스-배틀메이지'
  | '레지스탕스-와일드헌터'
  | '레지스탕스-메카닉'
  | '레지스탕스-데몬슬레이어'
  | '레지스탕스-데몬어벤져'
  | '레지스탕스-제논'
  | '레지스탕스-블래스터'
  | '메르세데스-전체 전직'
  | '팬텀-전체 전직'
  | '루미너스-전체 전직'
  | '카이저-전체 전직'
  | '엔젤릭버스터-전체 전직'
  | '초월자-전체 전직'
  | '초월자-제로'
  | '은월-전체 전직'
  | '프렌즈 월드-전체 전직'
  | '프렌즈 월드-키네시스'
  | '카데나-전체 전직'
  | '일리움-전체 전직'
  | '아크-전체 전직'
  | '호영-전체 전직'
  | '아델-전체 전직'
  | '카인-전체 전직'
  | '라라-전체 전직'
  | '칼리-전체 전직'
  | '렌-전체 전직'
  | '레테-전체 전직';

/** 모든 랭킹 조회가 함께 쓰는 요청. 업적 랭킹 `client.maplestory.ranking.getAchievement()` 에는 이 값만 넣는다. */
export interface RankingBaseRequest {
  /** 랭킹 기준일 (필수, KST, YYYY-MM-DD). 2023-12-22부터 오늘까지의 날짜 중 최근 2년 이내 */
  readonly date: NexonDate | string;
  /** 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자(ocid) */
  readonly ocid?: OCID | undefined;
  /** 페이지 번호 */
  readonly page?: number | undefined;
}

/** 종합 랭킹 조회 요청. `client.maplestory.ranking.getOverall()` 에 넣는다. */
export interface OverallRankingRequest extends RankingBaseRequest {
  /** 특정 월드의 순위만 볼 때 넣는 월드 이름 (예: '스카니아') */
  readonly world_name?: WorldName | (string & {}) | undefined;
  /** 월드 종류 (0: 일반 월드, 1: 에오스와 핼리오스). 생략하면 일반 월드의 순위만 오고, `world_name` 을 넣으면 무시된다 */
  readonly world_type?: 0 | 1 | undefined;
  /** 직업과 전직 (예: '전사-히어로'). '전사-전체 전직' 처럼 직업 전체를 고를 수도 있다 */
  readonly class?: RankingClass | (string & {}) | undefined;
}

/** 유니온 랭킹 조회 요청. `client.maplestory.ranking.getUnion()` 에 넣는다. */
export interface UnionRankingRequest extends RankingBaseRequest {
  /** 특정 월드의 순위만 볼 때 넣는 월드 이름 (예: '스카니아'). 포털 스펙의 유니온 랭킹 월드 목록에는 챌린저스, 챌린저스2, 챌린저스3, 챌린저스4가 없다 */
  readonly world_name?: WorldName | (string & {}) | undefined;
}

/** 길드 랭킹 조회 요청. `client.maplestory.ranking.getGuild()` 에 넣는다. */
export interface GuildRankingRequest extends RankingBaseRequest {
  /** 특정 월드의 순위만 볼 때 넣는 월드 이름 (예: '스카니아') */
  readonly world_name?: WorldName | (string & {}) | undefined;
  /** 길드 랭킹 종류 (0: 주간 명성치, 1: 플래그 레이스, 2: 지하 수로) */
  readonly ranking_type: 0 | 1 | 2;
  /** 특정 길드의 순위만 볼 때 넣는 길드 이름 */
  readonly guild_name?: string | undefined;
  /**
   * 캐릭터 식별자(ocid)
   * @deprecated 넥슨이 길드 랭킹의 ocid 지원을 끝냈다. 넣으면 경고만 출력하고 무시한다. 특정 길드는 `guild_name` 으로 조회한다. 다음 MAJOR에서 삭제한다.
   */
  readonly ocid?: OCID | undefined;
}

/** 무릉도장 랭킹 조회 요청. `client.maplestory.ranking.getDojang()` 에 넣는다. */
export interface DojangRankingRequest extends RankingBaseRequest {
  /** 특정 월드의 순위만 볼 때 넣는 월드 이름 (예: '스카니아') */
  readonly world_name?: WorldName | (string & {}) | undefined;
  /** 무릉도장 구간 (0: 일반, 1: 통달) */
  readonly difficulty: 0 | 1;
  /** 직업과 전직 (예: '전사-히어로'). '전사-전체 전직' 처럼 직업 전체를 고를 수도 있다 */
  readonly class?: RankingClass | (string & {}) | undefined;
}

/** 더 시드 랭킹 조회 요청. `client.maplestory.ranking.getTheSeed()` 에 넣는다. */
export interface TheSeedRankingRequest extends RankingBaseRequest {
  /** 특정 월드의 순위만 볼 때 넣는 월드 이름 (예: '스카니아') */
  readonly world_name?: WorldName | (string & {}) | undefined;
}

// GET /maplestory/v1/ranking/overall

/** 종합 랭킹 순위표의 한 줄 */
export interface OverallRankingItem {
  /** 랭킹 업데이트 일자 (KST, YYYY-MM-DD) */
  readonly date: string;
  /** 종합 랭킹 순위 */
  readonly ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly class_name: string;
  /** 전직 이름 */
  readonly sub_class_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 캐릭터 경험치 */
  readonly character_exp: number;
  /** 캐릭터 인기도 */
  readonly character_popularity: number;
  /** 소속 길드 이름. 길드에 가입하지 않았으면 null */
  readonly character_guildname: string | null;
}

/** 종합 랭킹 순위표. `client.maplestory.ranking.getOverall()` 의 응답이다. */
export interface OverallRanking {
  /** 종합 랭킹 순위 목록 */
  readonly ranking: readonly OverallRankingItem[];
}

// GET /maplestory/v1/ranking/union

/** 유니온 랭킹 순위표의 한 줄 */
export interface UnionRankingItem {
  /** 랭킹 업데이트 일자 (KST, YYYY-MM-DD) */
  readonly date: string;
  /** 유니온 랭킹 순위 */
  readonly ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly class_name: string;
  /** 전직 이름 */
  readonly sub_class_name: string;
  /** 유니온 레벨 */
  readonly union_level: number;
  /** 유니온 파워 */
  readonly union_power: number;
}

/** 유니온 랭킹 순위표. `client.maplestory.ranking.getUnion()` 의 응답이다. */
export interface UnionRanking {
  /** 유니온 랭킹 순위 목록 */
  readonly ranking: readonly UnionRankingItem[];
}

// GET /maplestory/v1/ranking/guild

/** 길드 랭킹 순위표의 한 줄 */
export interface GuildRankingItem {
  /** 랭킹 업데이트 일자 (KST, YYYY-MM-DD) */
  readonly date: string;
  /** 길드 랭킹 순위 */
  readonly ranking: number;
  /** 길드 이름 */
  readonly guild_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 길드 레벨 */
  readonly guild_level: number;
  /** 길드 마스터의 캐릭터 이름 */
  readonly guild_master_name: string;
  /** 길드 마크 */
  readonly guild_mark: string;
  /** 길드 포인트 */
  readonly guild_point: number;
}

/** 길드 랭킹 순위표. `client.maplestory.ranking.getGuild()` 의 응답이다. */
export interface GuildRanking {
  /** 길드 랭킹 순위 목록 */
  readonly ranking: readonly GuildRankingItem[];
}

// GET /maplestory/v1/ranking/dojang

/** 무릉도장 랭킹 순위표의 한 줄 */
export interface DojangRankingItem {
  /** 랭킹 업데이트 일자 (KST, YYYY-MM-DD) */
  readonly date: string;
  /** 무릉도장 랭킹 순위 */
  readonly ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly class_name: string;
  /** 전직 이름 */
  readonly sub_class_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 무릉도장 최고 기록 층수. 포털 스펙에는 "무릉도장 구간"으로 적혀 있지만, 일반과 통달을 나누는 값은 요청의 `difficulty` 다 */
  readonly dojang_floor: number;
  /** 무릉도장 클리어 시간 (초) */
  readonly dojang_time_record: number;
}

/** 무릉도장 랭킹 순위표. `client.maplestory.ranking.getDojang()` 의 응답이다. */
export interface DojangRanking {
  /** 무릉도장 랭킹 순위 목록 */
  readonly ranking: readonly DojangRankingItem[];
}

// GET /maplestory/v1/ranking/theseed

/** 더 시드 랭킹 순위표의 한 줄 */
export interface TheSeedRankingItem {
  /** 랭킹 업데이트 일자 (KST, YYYY-MM-DD) */
  readonly date: string;
  /** 더 시드 랭킹 순위 */
  readonly ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly class_name: string;
  /** 전직 이름 */
  readonly sub_class_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 더 시드에서 도달한 층 */
  readonly theseed_floor: number;
  /** 더 시드 클리어 시간 (초) */
  readonly theseed_time_record: number;
}

/** 더 시드 랭킹 순위표. `client.maplestory.ranking.getTheSeed()` 의 응답이다. */
export interface TheSeedRanking {
  /** 더 시드 랭킹 순위 목록 */
  readonly ranking: readonly TheSeedRankingItem[];
}

// GET /maplestory/v1/ranking/achievement

/** 업적 랭킹 순위표의 한 줄 */
export interface AchievementRankingItem {
  /** 랭킹 업데이트 일자 (KST, YYYY-MM-DD) */
  readonly date: string;
  /** 업적 랭킹 순위 */
  readonly ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 직업 이름 */
  readonly class_name: string;
  /** 전직 이름 */
  readonly sub_class_name: string;
  /** 업적 등급 */
  readonly trophy_grade: string;
  /** 업적 점수 */
  readonly trophy_score: number;
}

/** 업적 랭킹 순위표. `client.maplestory.ranking.getAchievement()` 의 응답이다. */
export interface AchievementRanking {
  /** 업적 랭킹 순위 목록 */
  readonly ranking: readonly AchievementRankingItem[];
}
