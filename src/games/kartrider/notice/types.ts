/** 공지 목록의 글 한 개. 공지사항, 시즌 알림판, 이벤트&대회 목록이 같은 형태를 쓴다. */
export interface KartriderNoticeItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 게시글 번호. 본문을 조회할 때 쓴다. */
  readonly notice_id: number;
  /** 공지 등록 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly date: string;
  /** 공지에 설정된 태그 목록. 태그가 없으면 null */
  readonly notice_tag: readonly string[] | null;
}

/**
 * 공지 글 하나의 본문. 공지사항, 시즌 알림판, 이벤트&대회 상세가 같은 형태를 쓴다.
 *
 * `client.kartrider.notice` 의 `getDetail()`, `getSeasonDetail()`, `getEventDetail()` 응답이다.
 */
export interface KartriderNoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 본문 */
  readonly contents: string;
  /** 공지 등록 시각 (UTC) */
  readonly date: string;
  /** 공지에 설정된 태그 목록. 태그가 없으면 null */
  readonly notice_tag: readonly string[] | null;
}

// GET /kartrush/v1/notice

/** 공지사항 목록. `client.kartrider.notice.getList()` 의 응답이다. */
export interface KartriderNoticeList {
  /** 최근 등록된 공지사항 20개 */
  readonly notice: readonly KartriderNoticeItem[];
}

// GET /kartrush/v1/notice-season

/** 시즌 알림판 목록. `client.kartrider.notice.getSeasonList()` 의 응답이다. */
export interface KartriderSeasonNoticeList {
  /** 최근 등록된 시즌 알림판 글 20개 */
  readonly season_notice: readonly KartriderNoticeItem[];
}

// GET /kartrush/v1/notice-event

/** 이벤트&대회 목록. `client.kartrider.notice.getEventList()` 의 응답이다. */
export interface KartriderEventNoticeList {
  /** 최근 등록된 이벤트&대회 글 20개 */
  readonly event_notice: readonly KartriderNoticeItem[];
}
