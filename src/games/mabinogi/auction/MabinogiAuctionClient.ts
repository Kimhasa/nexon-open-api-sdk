import { assertOneOf, invalidInput } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { MABINOGI_AUCTION_LIST_SHAPE, MABINOGI_AUCTION_HISTORY_SHAPE } from '../shapes.js';
import { MABINOGI_AUCTION_ITEM_CATEGORIES } from './types.js';
import type {
  MabinogiAuctionItemCategory,
  MabinogiAuctionList,
  MabinogiAuctionHistory,
  MabinogiAuctionFilters,
  MabinogiAuctionKeywordSearchRequest,
} from './types.js';

/**
 * 마비노기 경매장 클라이언트. `client.mabinogi.auction` 으로 쓴다.
 *
 * 모든 메서드가 한 페이지에 최대 500개를 돌려준다. 다음 페이지가 필요하면 같은 검색 조건에
 * 응답의 `next_cursor` 를 `cursor` 로 넣어 다시 조회한다. `next_cursor` 가 null이면 마지막 페이지다.
 *
 * 반짝이는 색상의 코드 정보는 제공되지 않는다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 시세 도구에서 같은 검색의 다음 페이지까지 읽을 때
 * const filters = { auction_item_category: '검', item_name: '숏 소드' } as const;
 * const first = await client.mabinogi.auction.listItems(filters);
 * if (first.next_cursor !== null) {
 *   const second = await client.mabinogi.auction.listItems({ ...filters, cursor: first.next_cursor });
 *   console.log(first.auction_item.length + second.auction_item.length);
 * }
 * ```
 */
export class MabinogiAuctionClient {
  private static readonly BASE = 'https://open.api.nexon.com/mabinogi/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 경매장에서 판매 중인 매물을 한 페이지 조회한다.
   *
   * @param params - 찾을 아이템 분류와 이름. 다음 페이지를 열 때는 같은 조건에 `cursor` 를 더해 넣는다
   * @throws {NexonBadRequestError} `auction_item_category` 가 경매장 분류 목록에 없는 값일 때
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
   * // 경매장 시세표에 검 매물을 보여 줄 때
   * const page = await client.mabinogi.auction.listItems({ auction_item_category: '검' });
   * console.log(page.auction_item);
   * ```
   */
  async listItems({
    auction_item_category,
    item_name,
    cursor,
  }: MabinogiAuctionFilters = {}): Promise<MabinogiAuctionList> {
    validateCategory(auction_item_category);
    return this.http.get(
      `${MabinogiAuctionClient.BASE}/auction/list`,
      { auction_item_category, item_name, cursor },
      MABINOGI_AUCTION_LIST_SHAPE,
    );
  }

  /**
   * 경매장에서 최근 1시간 동안 거래된 내역을 한 페이지 조회한다.
   *
   * @param params - 찾을 아이템 분류와 이름. 다음 페이지를 열 때는 같은 조건에 `cursor` 를 더해 넣는다
   * @throws {NexonBadRequestError} `auction_item_category` 가 경매장 분류 목록에 없는 값일 때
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
   * // 시세 조사에서 최근 거래가를 모을 때
   * const page = await client.mabinogi.auction.listHistory({ auction_item_category: '검' });
   * console.log(page.auction_history);
   * ```
   */
  async listHistory({
    auction_item_category,
    item_name,
    cursor,
  }: MabinogiAuctionFilters = {}): Promise<MabinogiAuctionHistory> {
    validateCategory(auction_item_category);
    return this.http.get(
      `${MabinogiAuctionClient.BASE}/auction/history`,
      { auction_item_category, item_name, cursor },
      MABINOGI_AUCTION_HISTORY_SHAPE,
    );
  }

  /**
   * 경매장에서 아이템 이름에 검색어가 모두 들어 있는 매물을 한 페이지 조회한다.
   *
   * 검색어는 이름 속 단어와 정확히 일치해야 한다. `'숏,소드'` 로 찾으면 "배틀 숏 소드"는 나오지만,
   * `'모험가,소드'` 로는 "모험가의 플루트 숏 소드"가 나오지 않는다.
   *
   * @param params - `keyword` 에는 한글, 영문, 숫자로 된 검색어를 쉼표로 구분해 1~10개 넣는다. 다음 페이지를 열 때는 같은 검색어에 `cursor` 를 더해 넣는다
   * @throws {NexonBadRequestError} 검색어 개수가 1~10개 범위를 벗어날 때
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
   * // 상세 검색에서 이름에 두 단어가 모두 들어 있는 매물을 보여 줄 때
   * const page = await client.mabinogi.auction.listByKeyword({ keyword: '숏,소드' });
   * console.log(page.auction_item);
   * ```
   */
  async listByKeyword(params: MabinogiAuctionKeywordSearchRequest): Promise<MabinogiAuctionList> {
    // 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 아래 검증이 입력을 안내하도록,
    // 매개변수 자리가 아니라 본문에서 나눈다.
    const { keyword, cursor } = params ?? {};
    // 서버는 공백과 특수 문자도 쉼표로 바꿔 검색어를 나누므로, 같은 기준으로 개수를 센다.
    const keywordCount =
      typeof keyword === 'string'
        ? (keyword.match(/[\p{Script=Hangul}a-zA-Z0-9]+/gu)?.length ?? 0)
        : 0;
    if (keywordCount < 1 || keywordCount > 10) {
      invalidInput(
        'keyword 검색어 개수가 허용 범위를 벗어났습니다.',
        '한글, 영문 또는 숫자로 된 검색어를 쉼표로 구분해 1~10개 넣어 주세요.',
      );
    }

    return this.http.get(
      `${MabinogiAuctionClient.BASE}/auction/keyword-search`,
      { keyword, cursor },
      MABINOGI_AUCTION_LIST_SHAPE,
    );
  }
}

function validateCategory(category: MabinogiAuctionItemCategory | undefined): void {
  if (category !== undefined) {
    assertOneOf(
      category,
      MABINOGI_AUCTION_ITEM_CATEGORIES,
      'auction_item_category',
      "예를 들어 '검'을 넣어 주세요.",
    );
  }
}
