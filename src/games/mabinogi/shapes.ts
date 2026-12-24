import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type { MabinogiAuctionHistory, MabinogiAuctionList } from './auction/types.js';
import type { MabinogiCharacterList } from './character/types.js';
import type { MabinogiDungeonReward, MabinogiDungeonSharedReward } from './dungeon/types.js';
import type { MabinogiHornBugleWorldHistory } from './horn-bugle-world/types.js';
import type { MabinogiNpcShopList } from './npc-shop/types.js';

/**
 * 마비노기 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 * 검사기는 `'object'` 로 적은 키에만 null을 허용하므로, null이 올 수 있는 `next_cursor` 는 `'any'` 로 둔다.
 */

// NPC 상점

export const MABINOGI_NPC_SHOP_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    shop_tab_count: 'number',
    shop: 'array',
    date_inquire: 'string',
    date_shop_next_update: 'string',
  } satisfies ExpectedKeysOf<MabinogiNpcShopList>,
};

// 경매장

export const MABINOGI_AUCTION_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    auction_item: 'array',
    next_cursor: 'any',
  } satisfies ExpectedKeysOf<MabinogiAuctionList>,
};

export const MABINOGI_AUCTION_HISTORY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    auction_history: 'array',
    next_cursor: 'any',
  } satisfies ExpectedKeysOf<MabinogiAuctionHistory>,
};

// 캐릭터

export const MABINOGI_CHARACTER_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: { account_list: 'array' } satisfies ExpectedKeysOf<MabinogiCharacterList>,
};

// 던전 보상

export const MABINOGI_DUNGEON_REWARD_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    count: 'number',
    next_cursor: 'any',
    dungeon_reward_history: 'array',
  } satisfies ExpectedKeysOf<MabinogiDungeonReward>,
};

export const MABINOGI_DUNGEON_SHARED_REWARD_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    count: 'number',
    next_cursor: 'any',
    dungeon_shared_reward_history: 'array',
  } satisfies ExpectedKeysOf<MabinogiDungeonSharedReward>,
};

// 거대한 외침의 뿔피리

export const MABINOGI_HORN_BUGLE_WORLD_HISTORY_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    horn_bugle_world_history: 'array',
  } satisfies ExpectedKeysOf<MabinogiHornBugleWorldHistory>,
};
