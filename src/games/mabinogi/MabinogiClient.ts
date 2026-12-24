import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { MabinogiNpcShopClient } from './npc-shop/MabinogiNpcShopClient.js';
import { MabinogiAuctionClient } from './auction/MabinogiAuctionClient.js';
import { MabinogiHornBugleWorldClient } from './horn-bugle-world/MabinogiHornBugleWorldClient.js';
import { MabinogiCharacterClient } from './character/MabinogiCharacterClient.js';
import { MabinogiDungeonClient } from './dungeon/MabinogiDungeonClient.js';

/**
 * 마비노기 클라이언트. `client.mabinogi` 로 쓴다.
 *
 * - 게임 데이터는 평균 10분 후 확인할 수 있다.
 * - 캐릭터 목록과 던전 보상은 API Key를 발급한 넥슨 계정의 캐릭터만 조회할 수 있다.
 *
 * 포털 문서: https://openapi.nexon.com/ko/game/mabinogi/ (스펙 원문: `specs/openapi/mabinogi/`)
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 디스코드 봇의 !시세 아이템이름 에 답할 때
 * const page = await client.mabinogi.auction.listItems({ item_name: '숏 소드' });
 * for (const item of page.auction_item) {
 *   console.log(item.item_display_name, item.item_count, item.auction_price_per_unit);
 * }
 * ```
 */
export class MabinogiClient extends AbstractGameClient {
  protected readonly pathPrefix = 'mabinogi';

  private _npcShop: MabinogiNpcShopClient | undefined;
  private _auction: MabinogiAuctionClient | undefined;
  private _hornBugleWorld: MabinogiHornBugleWorldClient | undefined;
  private _character: MabinogiCharacterClient | undefined;
  private _dungeon: MabinogiDungeonClient | undefined;

  /** 내 넥슨 계정에 연결된 캐릭터를 조회하는 메서드 모음. */
  get character(): MabinogiCharacterClient {
    return (this._character ??= new MabinogiCharacterClient(this.http));
  }

  /** 던전 개인 보상과 공용 상자 분배 보상의 획득 내역을 조회하는 메서드 모음. */
  get dungeon(): MabinogiDungeonClient {
    return (this._dungeon ??= new MabinogiDungeonClient(this.http));
  }

  /** 서버와 채널별 NPC 상점의 판매 목록을 조회하는 메서드 모음. */
  get npcShop(): MabinogiNpcShopClient {
    return (this._npcShop ??= new MabinogiNpcShopClient(this.http));
  }

  /** 경매장에서 판매 중인 매물과 거래 내역을 조회하는 메서드 모음. */
  get auction(): MabinogiAuctionClient {
    return (this._auction ??= new MabinogiAuctionClient(this.http));
  }

  /** 거대한 외침의 뿔피리로 보낸 메시지를 서버별로 조회하는 메서드 모음. */
  get hornBugleWorld(): MabinogiHornBugleWorldClient {
    return (this._hornBugleWorld ??= new MabinogiHornBugleWorldClient(this.http));
  }
}
