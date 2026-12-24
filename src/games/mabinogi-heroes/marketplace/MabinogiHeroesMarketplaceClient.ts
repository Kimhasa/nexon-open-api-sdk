import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import {
  HEROES_GOLD_MARKET_BUY_TOP_30_SHAPE,
  HEROES_GOLD_MARKET_SELL_TOP_30_SHAPE,
  HEROES_MARKET_HISTORY_SHAPE,
} from '../shapes.js';
import type {
  HeroesGoldMarketBuyTop30,
  HeroesGoldMarketSellTop30,
  HeroesMarketHistory,
  HeroesMarketHistoryRequest,
} from './types.js';

/**
 * 마비노기 영웅전 거래소 클라이언트. `client.mabinogiHeroes.marketplace` 로 쓴다.
 *
 * 최근 1주 데이터만 조회할 수 있고, 게임 데이터는 평균 10분 후 확인할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 거래소 주간 리포트에 시세와 골드 구매 상위권을 함께 표시할 때
 * const history = await client.mabinogiHeroes.marketplace.listHistory({ item_name: '인챈트 스크롤' });
 * const buyers = await client.mabinogiHeroes.marketplace.getGoldBuyTop30();
 * ```
 */
export class MabinogiHeroesMarketplaceClient {
  private static readonly BASE = 'https://open.api.nexon.com/heroes/v2';

  constructor(private readonly http: HttpClient) {}

  /**
   * 거래소에서 아이템 하나의 최근 1주 거래 기록을 한 페이지 조회한다.
   *
   * - 최근 24시간 안에 10건 이상 거래된 아이템만 조회할 수 있다.
   * - 현재 평균가는 마지막으로 갱신된 기록의 `average_price` 다.
   * - 골드 거래소의 거래 내역도 들어 있고, 100만 골드당 가격으로 나온다.
   * - 한 페이지에 최대 500개를 돌려준다. 다음 페이지가 필요하면 같은 아이템 이름에 응답의 `next_cursor` 를 `cursor` 로 넣어 다시 조회한다.
   *
   * @param params.item_name - 거래소에서 찾을 아이템 이름. 인챈트 스크롤은 `'인챈트 스크롤'` 이나 `'인챈트 스크롤 (무기한)'` 으로 찾는다
   * @param params.cursor - 다음 페이지를 열 때 넣는 값. 첫 페이지에서는 빼고, 그다음부터는 이전 응답의 `next_cursor` 를 넣는다
   * @throws {NexonBadRequestError} `item_name` 이 비어 있거나, `cursor` 가 잘못됐을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 거래소 시세 차트에 가격 기록을 가져올 때
   * const first = await client.mabinogiHeroes.marketplace.listHistory({ item_name: '인챈트 스크롤' });
   * for (const record of first.item) {
   *   console.log(record.date_update, record.average_price, record.item_option?.prefix_enchant_preset_1);
   * }
   *
   * // 기록이 더 있으면 다음 페이지까지 이어서 가져올 때
   * if (first.next_cursor) {
   *   const next = await client.mabinogiHeroes.marketplace.listHistory({
   *     item_name: '인챈트 스크롤',
   *     cursor: first.next_cursor,
   *   });
   *   console.log(next.item.length);
   * }
   * ```
   */
  async listHistory(params: HeroesMarketHistoryRequest): Promise<HeroesMarketHistory> {
    assertNonEmptyString(
      (params as HeroesMarketHistoryRequest | undefined)?.item_name,
      'item_name',
      "{ item_name: '인챈트 스크롤' } 처럼 조회할 아이템 이름을 넣어 주세요.",
    );
    return this.http.get<HeroesMarketHistory>(
      `${MabinogiHeroesMarketplaceClient.BASE}/marketplace/market-history`,
      { item_name: params.item_name, cursor: params.cursor },
      HEROES_MARKET_HISTORY_SHAPE,
    );
  }

  /**
   * 골드 거래소에서 최근 1주 동안 골드를 가장 많이 구매한 30명을 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 골드 거래소 주간 리포트에 구매 상위권을 표시할 때
   * const { buy_gold } = await client.mabinogiHeroes.marketplace.getGoldBuyTop30();
   * for (const [index, buyer] of buy_gold.entries()) {
   *   console.log(`${index + 1}. ${buyer.cairde_name}: ${buyer.buy_gold ?? buyer.total_buy_gold}`);
   * }
   * ```
   */
  async getGoldBuyTop30(): Promise<HeroesGoldMarketBuyTop30> {
    return this.http.get<HeroesGoldMarketBuyTop30>(
      `${MabinogiHeroesMarketplaceClient.BASE}/marketplace/gold-market-buy-top-30`,
      undefined,
      HEROES_GOLD_MARKET_BUY_TOP_30_SHAPE,
    );
  }

  /**
   * 골드 거래소에서 최근 1주 동안 골드를 가장 많이 판매한 30명을 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 골드 거래소 주간 리포트에 판매 상위권을 표시할 때
   * const { sell_gold } = await client.mabinogiHeroes.marketplace.getGoldSellTop30();
   * for (const [index, seller] of sell_gold.entries()) {
   *   console.log(`${index + 1}. ${seller.cairde_name}: ${seller.sell_gold ?? seller.total_sell_gold}`);
   * }
   * ```
   */
  async getGoldSellTop30(): Promise<HeroesGoldMarketSellTop30> {
    return this.http.get<HeroesGoldMarketSellTop30>(
      `${MabinogiHeroesMarketplaceClient.BASE}/marketplace/gold-market-sell-top-30`,
      undefined,
      HEROES_GOLD_MARKET_SELL_TOP_30_SHAPE,
    );
  }
}
