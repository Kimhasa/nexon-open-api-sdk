/** 공지 목록의 글 한 개. 공지사항과 패치노트 목록이 같은 형태를 쓴다. */
export interface HeroesNoticeListItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 게시글 번호. 본문을 조회할 때 쓴다. */
  readonly notice_id: number;
  /** 공지 등록 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly date: string;
}

// GET /heroes/v1/notice

/** 공지사항 목록. `client.mabinogiHeroes.notice.getList()` 의 응답이다. */
export interface HeroesNoticeList {
  /** 최근 등록된 공지사항 20개 */
  readonly notice: readonly HeroesNoticeListItem[];
}

// GET /heroes/v1/notice-patch

/** 패치노트 목록. `client.mabinogiHeroes.notice.getPatchList()` 의 응답이다. */
export interface HeroesPatchNoticeList {
  /** 최근 등록된 패치노트 20개 */
  readonly patch_notice: readonly HeroesNoticeListItem[];
}

// GET /heroes/v1/notice/detail

/** 공지사항 글 하나의 본문. `client.mabinogiHeroes.notice.getDetail()` 의 응답이다. */
export interface HeroesNoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 본문 (HTML) */
  readonly contents: string;
  /** 공지 등록 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly date: string;
}

// GET /heroes/v1/notice-patch/detail

/** 패치노트 글 하나의 본문. `client.mabinogiHeroes.notice.getPatchDetail()` 의 응답이며 공지사항 본문과 형태가 같다. */
export type HeroesPatchNoticeDetail = HeroesNoticeDetail;

// GET /heroes/v1/notice-event

/** 이벤트&샵 목록의 글 한 개 */
export interface HeroesEventNoticeListItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 게시글 번호. 본문을 조회할 때 쓴다. */
  readonly notice_id: number;
  /** 이벤트 시작 시각 (UTC). 상시 판매처럼 기간이 없으면 null일 수 있다. */
  readonly date_event_start: string | null;
  /** 이벤트 종료 시각 (UTC). 상시 판매처럼 기간이 없으면 null일 수 있다. */
  readonly date_event_end: string | null;
  /** 상시 판매 여부. boolean이 아닌 문자열이고 상시 판매면 `"true"` 다. 값이 없는 글은 null일 수 있다. */
  readonly ongoing_flag: string | null;
}

/** 이벤트&샵 목록. `client.mabinogiHeroes.notice.getEventList()` 의 응답이다. */
export interface HeroesEventNoticeList {
  /** 최근 등록된 이벤트&샵 글 20개 */
  readonly event_notice: readonly HeroesEventNoticeListItem[];
}

// GET /heroes/v1/notice-event/detail

/** 이벤트&샵 글 하나의 본문과 이벤트 기간. `client.mabinogiHeroes.notice.getEventDetail()` 의 응답이다. */
export interface HeroesEventNoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 본문 (HTML) */
  readonly contents: string;
  /** 이벤트 시작 시각 (UTC). 상시 판매처럼 기간이 없으면 null일 수 있다. */
  readonly date_event_start: string | null;
  /** 이벤트 종료 시각 (UTC). 상시 판매처럼 기간이 없으면 null일 수 있다. */
  readonly date_event_end: string | null;
  /** 상시 판매 여부. boolean이 아닌 문자열이고 상시 판매면 `"true"` 다. 값이 없는 글은 null일 수 있다. */
  readonly ongoing_flag: string | null;
}
