import type { MabinogiItemOption, MabinogiServerName } from '../types.js';

/** 상점을 조회할 수 있는 NPC. 봇의 선택지처럼 목록이 필요할 때 그대로 쓸 수 있다. */
export const MABINOGI_NPC_NAMES = [
  '델',
  '델렌',
  '상인 라누',
  '상인 피루',
  '모락',
  '상인 아루',
  '리나',
  '상인 누누',
  '상인 메루',
  '켄',
  '귀넥',
  '얼리',
  '데위',
  '테일로',
  '상인 세누',
  '상인 베루',
  '상인 에루',
  '상인 네루',
  '카디',
  '인장 상인',
  '피오나트',
] as const;

/** 상점을 조회할 NPC 이름. `MABINOGI_NPC_NAMES` 중 하나다. */
export type MabinogiNpcName = (typeof MABINOGI_NPC_NAMES)[number];

// GET /mabinogi/v1/npcshop/list

/** 상점을 열 NPC, 서버, 채널을 고르는 요청. `client.mabinogi.npcShop.getList()` 에 넣는다. */
export interface MabinogiNpcShopListRequest {
  /** NPC 이름 */
  readonly npc_name: MabinogiNpcName;
  /** 서버 이름 */
  readonly server_name: MabinogiServerName;
  /** 채널 번호. 1 이상의 정수다. */
  readonly channel: number;
}

/** 상점 아이템의 판매 가격 한 건. 화폐 종류와 수량을 담는다. */
export interface MabinogiNpcShopPrice {
  /** 화폐 종류 */
  readonly price_type: string;
  /** 화폐 수량 */
  readonly price_value: number;
}

/** 상점에서 파는 아이템 한 개 */
export interface MabinogiNpcShopItem {
  /** 아이템 이름 */
  readonly item_display_name: string;
  /** 아이템 수량 */
  readonly item_count: number;
  /** 아이템 옵션 목록 */
  readonly item_option: readonly MabinogiItemOption[];
  /** 판매 가격 */
  readonly price: readonly MabinogiNpcShopPrice[];
  /** 판매 제한 종류 (주간, 월간, 이벤트 등). 판매 제한이 없으면 null */
  readonly limit_type: string | null;
  /** 판매 제한 수량. 판매 제한이 없으면 null */
  readonly limit_value: number | null;
  /** 아이템 이미지 주소 */
  readonly image_url: string;
}

/** 상점 탭 하나와 그 탭에서 파는 아이템 */
export interface MabinogiNpcShopTab {
  /** 상점 탭 이름 */
  readonly tab_name: string;
  /** 이 탭에서 파는 아이템 목록 */
  readonly item: readonly MabinogiNpcShopItem[];
}

/** NPC 상점의 판매 목록과 다음 갱신 시각. `client.mabinogi.npcShop.getList()` 의 응답이다. */
export interface MabinogiNpcShopList {
  /** 상점 탭 개수 */
  readonly shop_tab_count: number;
  /** 상점 탭별 판매 목록 */
  readonly shop: readonly MabinogiNpcShopTab[];
  /** 데이터를 조회한 시각 (UTC) */
  readonly date_inquire: string;
  /** 상점 정보가 다음에 갱신될 시각 (UTC). 36분마다 바뀐다. */
  readonly date_shop_next_update: string;
}
