import { assertInteger, assertOneOf } from '../../../core/validation/input.js';
import { MABINOGI_SERVERS } from '../types.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { MABINOGI_NPC_SHOP_LIST_SHAPE } from '../shapes.js';
import { MABINOGI_NPC_NAMES } from './types.js';
import type { MabinogiNpcShopListRequest, MabinogiNpcShopList } from './types.js';

/**
 * 마비노기 NPC 상점 클라이언트. `client.mabinogi.npcShop` 으로 쓴다.
 *
 * 상점 정보는 36분마다 바뀐다. 지금은 일부 NPC의 상점만 공개되며, 조회할 수 있는 NPC가 늘어날 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 상점이 바뀌는 시각에 맞춰 판매 목록을 새로 가져올 때
 * const result = await client.mabinogi.npcShop.getList({ npc_name: '델', server_name: '류트', channel: 1 });
 * console.log(result.shop_tab_count, result.date_shop_next_update);
 * ```
 */
export class MabinogiNpcShopClient {
  private static readonly BASE = 'https://open.api.nexon.com/mabinogi/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 고른 서버와 채널에서 NPC가 파는 아이템을 상점 탭별로 조회한다.
   *
   * @param params - 상점을 열 NPC 이름, 서버 이름, 채널 번호
   * @throws {NexonBadRequestError} `npc_name` 이나 `server_name` 이 목록에 없는 값이거나, `channel` 이 1 이상의 정수가 아닐 때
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
   * // 류트 1채널의 델 상점 목록을 알림으로 보여 줄 때
   * const result = await client.mabinogi.npcShop.getList({ npc_name: '델', server_name: '류트', channel: 1 });
   * console.log(result.shop);
   * ```
   */
  async getList(params: MabinogiNpcShopListRequest): Promise<MabinogiNpcShopList> {
    // 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 아래 검증이 입력을 안내하도록,
    // 매개변수 자리가 아니라 본문에서 나눈다.
    const { npc_name, server_name, channel } = params ?? {};
    assertOneOf(server_name, MABINOGI_SERVERS, 'server_name');
    assertOneOf(npc_name, MABINOGI_NPC_NAMES, 'npc_name', "예를 들어 '델'을 넣어 주세요.");
    assertInteger(channel, 'channel', { min: 1, safe: true });

    return this.http.get(
      `${MabinogiNpcShopClient.BASE}/npcshop/list`,
      { npc_name, server_name, channel },
      MABINOGI_NPC_SHOP_LIST_SHAPE,
    );
  }
}
