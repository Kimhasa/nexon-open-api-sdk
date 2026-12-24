/** 순위 기준. 숫자가 아닌 문자열이다 (`'0'`: 공격력, `'1'`: 마법 공격력). */
export type HeroesRankingType = '0' | '1';

// GET /heroes/v2/ranking/hall-of-honor

/** 명예의 전당에서 볼 순위를 고르는 요청. `client.mabinogiHeroes.ranking.getHallOfHonor()` 에 넣는다. */
export interface HeroesHallOfHonorRankingRequest {
  /** 순위 기준 (`'0'`: 공격력 200위까지, `'1'`: 마법 공격력 100위까지) */
  readonly ranking_type: HeroesRankingType;
}

// GET /heroes/v2/ranking/real-time

/** 실시간 랭킹에서 볼 순위와 페이지를 고르는 요청. `client.mabinogiHeroes.ranking.getRealTime()` 에 넣는다. */
export interface HeroesRealTimeRankingRequest {
  /** 순위 기준 (`'0'`: 공격력 4,000위까지, `'1'`: 마법 공격력 2,000위까지) */
  readonly ranking_type: HeroesRankingType;
  /** 페이지 번호. 1부터 시작하고, 한 페이지에 최대 500명이 나온다. */
  readonly page_no: number;
}

/** 순위 한 줄. `client.mabinogiHeroes.ranking` 의 두 메서드가 이 배열을 돌려준다. */
export interface HeroesRankingEntry {
  /** 순위 기준 (`"0"`: 공격력, `"1"`: 마법 공격력) */
  readonly ranking_type: string;
  /** 순위 */
  readonly ranking: number;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 점수. 요청한 순위 기준에 따라 공격력 또는 마법 공격력이다. */
  readonly score: number;
}
