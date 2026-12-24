/**
 * 커서 기반 페이지네이션 응답.
 *
 * 자동 페이지네이션(`iterateXxx`, `collectXxx`)용으로 예약해 둔 공통 형태다.
 * 지금은 이 타입을 반환하는 SDK 메서드가 없고, NEXON Open API 응답에도 `items` 라는 키는 없다.
 * 커서 목록 메서드는 게임별 응답을 그대로 돌려주므로 목록은 그 응답 타입의 필드에서 읽는다
 * (예: 메이플스토리 스타포스 강화 결과는 `starforce_history` 와 `next_cursor`,
 * 마비노기 경매장 매물은 `auction_item` 과 `next_cursor`).
 *
 * @template T - 목록 아이템 타입
 */
export interface CursorPage<T> {
  /** 현재 페이지 아이템 목록 */
  readonly items: T[];
  /** 다음 페이지 커서. `null`이면 마지막 페이지입니다. */
  readonly next_cursor: string | null;
  /** 현재 페이지 아이템 수 */
  readonly count: number;
}

/**
 * 커서 기반 페이지네이션 요청 파라미터.
 */
export interface CursorPageRequest {
  /** 이전 응답의 `next_cursor` 값. 최초 요청 시 생략합니다. */
  readonly cursor?: string | undefined;
  /**
   * 페이지당 반환할 최대 아이템 수.
   * API마다 제한이 다를 수 있습니다.
   */
  readonly count?: number | undefined;
}

/**
 * 커서 기반 자동 페이지네이션 옵션.
 */
export interface AutoPaginationOptions {
  /**
   * 최대 수집 아이템 수 (`collectXxx` 사용 시).
   * 지정하지 않으면 전체 수집합니다.
   */
  readonly limit?: number | undefined;
}
