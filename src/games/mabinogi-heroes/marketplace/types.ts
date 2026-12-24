import type { HeroesStatValue } from '../types.js';

// GET /heroes/v2/marketplace/market-history

/** 거래 기록을 찾을 아이템을 고르는 요청. `client.mabinogiHeroes.marketplace.listHistory()` 에 넣는다. */
export interface HeroesMarketHistoryRequest {
  /**
   * 거래소에서 찾을 아이템 이름
   *
   * 인챈트 스크롤은 `"인챈트 스크롤"` 이나 `"인챈트 스크롤 (무기한)"` 으로 찾은 뒤, 응답의 `item_option` 에 있는
   * `prefix_enchant_preset_1` 이나 `suffix_enchant_preset_1` 로 어떤 인챈트인지 구분한다.
   */
  readonly item_name: string;
  /** 다음 페이지를 열 때 넣는 값. 첫 페이지에서는 빼고, 그다음부터는 이전 응답의 `next_cursor` 를 넣는다. */
  readonly cursor?: string | undefined;
}

/** 팔찌에 장착한 보석 한 개 */
export interface HeroesBraceletGem {
  /** 장착 보석 이름 */
  readonly item_name: string;
  /** 보석으로 오른 능력치 */
  readonly stat: readonly HeroesStatValue[];
}

/**
 * 거래된 아이템의 옵션.
 *
 * 아이템에 해당하는 옵션만 오고, 해당하지 않는 옵션은 필드 자체가 없다.
 * 예를 들어 인챈트 스크롤 거래 기록에는 접두나 접미 인챈트 이름 하나만 온다 (2026-11-24 실측).
 * 값이 null일 수도 있다. 포털 스펙에는 null 표기가 없다.
 */
export interface HeroesMarketItemOption {
  /** 강화 단계 */
  readonly enhancement_level?: number | null | undefined;
  /** 연마로 오른 능력치 */
  readonly tuning_stat?: readonly HeroesStatValue[] | null | undefined;
  /** 장비에 부여된 어빌리티 이름 */
  readonly ability_name?: string | null | undefined;
  /** 1번 프리셋의 접두 인챈트 이름 */
  readonly prefix_enchant_preset_1?: string | null | undefined;
  /** 1번 프리셋의 접미 인챈트 이름 */
  readonly suffix_enchant_preset_1?: string | null | undefined;
  /** 2번 프리셋의 접두 인챈트 이름 */
  readonly prefix_enchant_preset_2?: string | null | undefined;
  /** 2번 프리셋의 접미 인챈트 이름 */
  readonly suffix_enchant_preset_2?: string | null | undefined;
  /**
   * 1번 프리셋의 정령합성 능력치
   *
   * 포털 스펙을 따라 배열로 두었지만 실제 거래 기록으로는 확인하지 못했다 (2026-11-24 실측은 인챈트 스크롤만 다뤘다).
   * 장착 아이템(`character.getItemEquipment()`)의 같은 필드는 실측에서 배열이 아니라 객체 하나였다.
   */
  readonly power_infusion_preset_1?: readonly HeroesStatValue[] | null | undefined;
  /**
   * 2번 프리셋의 정령합성 능력치
   *
   * 포털 스펙을 따라 배열로 두었지만 실제 거래 기록으로는 확인하지 못했다 (2026-11-24 실측은 인챈트 스크롤만 다뤘다).
   * 장착 아이템(`character.getItemEquipment()`)의 같은 필드는 실측에서 배열이 아니라 객체 하나였다.
   */
  readonly power_infusion_preset_2?: readonly HeroesStatValue[] | null | undefined;
  /**
   * 아이템 귀속 해제 제한 횟수. 숫자가 아닌 문자열이다.
   *
   * 포털 스펙의 예시가 횟수가 아니라 날짜(`"2023-12-14T08:28:35Z"`)로 적혀 있어 실제로 어떤 값이 오는지는 확인하지 못했다.
   */
  readonly bind_release_limit?: string | null | undefined;
  /** 매혹의 룬으로 바꾼 외형의 아이템 이름 */
  readonly item_shape_name?: string | null | undefined;
  /** 아이템 품질 */
  readonly item_quality?: string | null | undefined;
  /** 팔찌에 장착한 보석 목록 */
  readonly bracelet_gem_composite?: readonly HeroesBraceletGem[] | null | undefined;
  /** 기타 아이템 속성 */
  readonly value?: string | null | undefined;
}

/** 갱신 시점마다 집계한 거래 기록 한 건 */
export interface HeroesMarketHistoryItem {
  /** 갱신 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly date_update: string;
  /** 아이템 이름 */
  readonly item_name: string;
  /** 평균 거래가. 골드 거래소 내역이면 100만 골드당 가격이다. */
  readonly average_price: number;
  /** 최저 거래가 */
  readonly min_price: number;
  /** 최고 거래가 */
  readonly max_price: number;
  /** 아이템 옵션. 값이 없으면 null */
  readonly item_option: HeroesMarketItemOption | null;
}

/**
 * 아이템의 최근 1주 거래 기록 한 페이지. `client.mabinogiHeroes.marketplace.listHistory()` 의 응답이다.
 *
 * 최근 24시간 안에 10건 이상 거래된 아이템만 조회할 수 있다.
 * 현재 평균가는 마지막으로 갱신된 기록의 `average_price` 로 확인한다.
 */
export interface HeroesMarketHistory {
  /** 같은 아이템의 다음 페이지를 열 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
  /** 거래 기록 목록. 한 페이지에 최대 500개다. */
  readonly item: readonly HeroesMarketHistoryItem[];
}

// GET /heroes/v2/marketplace/gold-market-buy-top-30

/** 골드 구매 상위 30명 중 한 명 */
export interface HeroesGoldBuyer {
  /** 카르제 이름 */
  readonly cairde_name: string;
  /** 최근 1주 동안 구매한 골드 총량. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `total_buy_gold` 로 적혀 있다. */
  readonly buy_gold?: number | undefined;
  /** 포털 스펙에 적힌 이름. 실제 응답에는 없고 `buy_gold` 로 온다 (2026-11-24 실측). */
  readonly total_buy_gold?: number | undefined;
}

/** 최근 1주 골드 구매 상위 30명. `client.mabinogiHeroes.marketplace.getGoldBuyTop30()` 의 응답이다. */
export interface HeroesGoldMarketBuyTop30 {
  /** 구매 상위 30명과 각자의 구매량 */
  readonly buy_gold: readonly HeroesGoldBuyer[];
}

// GET /heroes/v2/marketplace/gold-market-sell-top-30

/** 골드 판매 상위 30명 중 한 명 */
export interface HeroesGoldSeller {
  /** 카르제 이름 */
  readonly cairde_name: string;
  /** 최근 1주 동안 판매한 골드 총량. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `total_sell_gold` 로 적혀 있다. */
  readonly sell_gold?: number | undefined;
  /** 포털 스펙에 적힌 이름. 실제 응답에는 없고 `sell_gold` 로 온다 (2026-11-24 실측). */
  readonly total_sell_gold?: number | undefined;
}

/** 최근 1주 골드 판매 상위 30명. `client.mabinogiHeroes.marketplace.getGoldSellTop30()` 의 응답이다. */
export interface HeroesGoldMarketSellTop30 {
  /** 판매 상위 30명과 각자의 판매량 */
  readonly sell_gold: readonly HeroesGoldSeller[];
}
