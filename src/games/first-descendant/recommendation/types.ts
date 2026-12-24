// GET /tfd/v1/recommendation/module

/** 추천 모듈의 바탕이 되는 성공 기록의 기간 목록. 코드값의 뜻은 `TfdRecommendationPeriod` 에 있다 */
export const TFD_RECOMMENDATION_PERIODS = ['0', '1', '2'] as const;

/**
 * 추천 모듈의 바탕이 되는 성공 기록의 기간.
 *
 * - `'0'`: 최근 7일
 * - `'1'`: 최근 30일
 * - `'2'`: 전체
 */
export type TfdRecommendationPeriod = (typeof TFD_RECOMMENDATION_PERIODS)[number];

/** 추천 모듈 요청. `client.firstDescendant.recommendation.getModule()` 에 넣는다. */
export interface TfdRecommendationModuleRequest {
  /** 계승자 번호 (`meta.getDescendant()` 에서 찾는다) */
  readonly descendant_id: string;
  /** 무기 번호 (`meta.getWeapon()` 에서 찾는다) */
  readonly weapon_id: string;
  /** 보이드 요격전 번호 (`meta.getVoidBattle()` 에서 찾는다) */
  readonly void_battle_id: string;
  /** 기간 (`'0'`: 최근 7일, `'1'`: 최근 30일, `'2'`: 전체) */
  readonly period: TfdRecommendationPeriod;
}

/** 추천 모듈 한 개 */
export interface TfdRecommendationModuleItem {
  /** 추천 모듈 번호. `meta.getModule()` 에서 같은 번호의 이름과 효과를 찾는다 */
  readonly module_id: string;
}

/** 계승자에게 장착할 추천 모듈 */
export interface TfdRecommendationModuleDescendant {
  /** 계승자 번호 (`meta.getDescendant()` 참고) */
  readonly descendant_id: string;
  /** 추천 모듈 목록. 조건에 맞는 성공 기록이 부족하면 비어 있을 수 있다 */
  readonly recommendation: readonly TfdRecommendationModuleItem[];
}

/** 무기에 장착할 추천 모듈 */
export interface TfdRecommendationModuleWeapon {
  /** 무기 번호 (`meta.getWeapon()` 참고) */
  readonly weapon_id: string;
  /** 추천 모듈 목록. 조건에 맞는 성공 기록이 부족하면 비어 있을 수 있다 */
  readonly recommendation: readonly TfdRecommendationModuleItem[];
}

/**
 * 계승자와 무기의 추천 모듈. `client.firstDescendant.recommendation.getModule()` 의 응답이다.
 *
 * 보이드 요격전 성공 기록을 바탕으로 만들어진다. 조건에 맞는 기록이 부족하면 빈 값으로 올 수 있는데,
 * 스펙은 그때의 정확한 모양을 밝히지 않는다. `recommendation` 이 빈 배열인 경우를 항상 처리한다.
 */
export interface TfdRecommendationModule {
  /** 계승자 추천 모듈 */
  readonly descendant: TfdRecommendationModuleDescendant;
  /** 무기 추천 모듈 */
  readonly weapon: TfdRecommendationModuleWeapon;
}
