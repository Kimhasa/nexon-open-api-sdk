/**
 * 여러 페이지로 나뉜 목록의 한 페이지.
 *
 * 모든 페이지를 이어서 받는 메서드(`iterateXxx`, `collectXxx`)용으로 예약해 둔 공통 형태다.
 * 지금은 이 타입을 반환하는 SDK 메서드가 없고, NEXON Open API 응답에도 `items` 라는 키는 없다.
 * 커서 목록 메서드는 게임별 응답을 그대로 돌려주므로 목록은 그 응답 타입의 필드에서 읽는다
 * (예: 메이플스토리 스타포스 강화 결과는 `starforce_history` 와 `next_cursor`,
 * 마비노기 경매장 매물은 `auction_item` 과 `next_cursor`).
 *
 * @template T - 목록 항목의 타입
 */
export interface CursorPage<T> {
  /** 이 페이지의 항목 */
  readonly items: T[];
  /** 다음 페이지를 조회할 때 넣는 커서. `null` 이면 마지막 페이지다. */
  readonly next_cursor: string | null;
  /** 이 페이지의 항목 수 */
  readonly count: number;
}

/** 여러 페이지로 나뉜 목록을 조회할 때 넣는 값. 지금의 커서 목록 메서드는 이 타입 대신 게임별 요청 타입을 받는다. */
export interface CursorPageRequest {
  /** 이전 응답의 `next_cursor` 값. 첫 페이지를 조회할 때는 생략한다. */
  readonly cursor?: string | undefined;
  /**
   * 한 페이지에 받을 최대 항목 수.
   * API마다 제한이 다를 수 있다.
   */
  readonly count?: number | undefined;
}

/** 모든 페이지를 이어서 받을 때의 옵션. 지금은 이 옵션을 받는 메서드가 없다. */
export interface AutoPaginationOptions {
  /**
   * 모을 최대 항목 수 (`collectXxx` 용).
   * 지정하지 않으면 끝까지 모은다.
   */
  readonly limit?: number | undefined;
}
