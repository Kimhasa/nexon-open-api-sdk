import type { MabinogiItemOption } from '../types.js';

/** 경매장을 조회할 때 고를 수 있는 아이템 분류. 봇의 선택지처럼 목록이 필요할 때 그대로 쓸 수 있다. */
export const MABINOGI_AUCTION_ITEM_CATEGORIES = [
  '개조석',
  '검',
  '경갑옷',
  '기타',
  '기타 소모품',
  '기타 스크롤',
  '기타 장비',
  '기타 재료',
  '꼬리',
  '날개',
  '낭만농장/달빛섬',
  '너클',
  '던전 통행증',
  '도끼',
  '도면',
  '둔기',
  '듀얼건',
  '랜스',
  '로브',
  '마기그래프',
  '마기그래프 도안',
  '마도서',
  '마리오네트',
  '마법가루',
  '마비노벨',
  '마족 스크롤',
  '말풍선 스티커',
  '매직 크래프트',
  '모자/가발',
  '방패',
  '변신 메달',
  '보석',
  '분양 메달',
  '불타래',
  '뷰티 쿠폰',
  '생활 도구',
  '석궁',
  '수리검',
  '스케치',
  '스태프',
  '신발',
  '실린더',
  '아틀라틀',
  '악기',
  '알반 훈련석',
  '액세서리',
  '양손 장비',
  '얼굴 장식',
  '에이도스',
  '에코스톤',
  '염색 앰플',
  '오브',
  '옷본',
  '원거리 소모품',
  '원드',
  '음식',
  '의자/사물',
  '인챈트 스크롤',
  '장갑',
  '제련/블랙스미스',
  '제스처',
  '주머니',
  '중갑옷',
  '책',
  '천옷',
  '천옷/방직',
  '체인 블레이드',
  '토템',
  '팔리아스 유물',
  '퍼퓸',
  '페이지',
  '포션',
  '피니 펫',
  '핀즈비즈',
  '한손 장비',
  '핸들',
  '허브',
  '활',
  '힐웬 공학',
] as const;

/** 경매장 아이템 분류 이름. `MABINOGI_AUCTION_ITEM_CATEGORIES` 중 하나다. */
export type MabinogiAuctionItemCategory = (typeof MABINOGI_AUCTION_ITEM_CATEGORIES)[number];

/** 매물이나 거래 내역을 찾는 조건. `client.mabinogi.auction` 의 `listItems()` 와 `listHistory()` 에 넣는다. */
export interface MabinogiAuctionFilters {
  /** 경매장 아이템 분류 */
  readonly auction_item_category?: MabinogiAuctionItemCategory | undefined;
  /** 아이템 이름 */
  readonly item_name?: string | undefined;
  /** 다음 페이지를 열 때 넣는 값. 첫 페이지에서는 빼고, 그다음부터는 같은 검색의 응답에 있는 `next_cursor` 를 넣는다. */
  readonly cursor?: string | undefined;
}

// GET /mabinogi/v1/auction/keyword-search

/** 검색어로 매물을 찾는 요청. `client.mabinogi.auction.listByKeyword()` 에 넣는다. */
export interface MabinogiAuctionKeywordSearchRequest {
  /** 쉼표로 구분한 검색어 1~10개. 아이템 이름 속 단어와 정확히 일치해야 한다. */
  readonly keyword: string;
  /** 다음 페이지를 열 때 넣는 값. 첫 페이지에서는 빼고, 그다음부터는 같은 검색의 응답에 있는 `next_cursor` 를 넣는다. */
  readonly cursor?: string | undefined;
}

// GET /mabinogi/v1/auction/list

/** 경매장에서 판매 중인 매물 한 건 */
export interface MabinogiAuctionItem {
  /** 아이템 이름 */
  readonly item_name: string;
  /** 아이템 전체 이름 */
  readonly item_display_name: string;
  /** 판매 수량 */
  readonly item_count: number;
  /** 경매장 아이템 분류 */
  readonly auction_item_category: string;
  /** 개당 판매 가격 */
  readonly auction_price_per_unit: number;
  /** 판매가 끝나는 시각 (UTC) */
  readonly date_auction_expire: string;
  /** 아이템 옵션 목록. 옵션이 없는 매물이면 null */
  readonly item_option: readonly MabinogiItemOption[] | null;
}

/** 판매 중인 매물 한 페이지. `client.mabinogi.auction` 의 `listItems()` 와 `listByKeyword()` 응답이다. */
export interface MabinogiAuctionList {
  /** 판매 중인 매물 목록. 한 페이지에 최대 500개다. */
  readonly auction_item: readonly MabinogiAuctionItem[];
  /** 같은 검색의 다음 페이지를 열 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
}

// GET /mabinogi/v1/auction/history

/** 경매장에서 거래된 내역 한 건 */
export interface MabinogiAuctionTransaction {
  /** 아이템 이름 */
  readonly item_name: string;
  /** 아이템 전체 이름 */
  readonly item_display_name: string;
  /** 거래 수량 */
  readonly item_count: number;
  /** 경매장 아이템 분류 */
  readonly auction_item_category: string;
  /** 개당 판매 가격 */
  readonly auction_price_per_unit: number;
  /** 거래된 시각 (UTC) */
  readonly date_auction_buy: string;
  /** 거래 식별 정보 */
  readonly auction_buy_id: string;
  /** 거래된 아이템의 옵션 목록 */
  readonly item_option: readonly MabinogiItemOption[];
}

/** 최근 1시간 동안의 거래 내역 한 페이지. `client.mabinogi.auction.listHistory()` 의 응답이다. */
export interface MabinogiAuctionHistory {
  /** 거래 내역 목록. 한 페이지에 최대 500개다. */
  readonly auction_history: readonly MabinogiAuctionTransaction[];
  /** 같은 검색의 다음 페이지를 열 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
}
