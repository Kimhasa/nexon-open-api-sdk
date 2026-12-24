// GET /maplestorym/v1/notice

/** 게시글 목록의 항목 하나. 공지사항, 패치노트, 진행 중 이벤트 목록에 함께 쓴다. */
export interface MNoticeItem {
  /** 제목 */
  readonly title: string;
  /** 게시글 주소 */
  readonly url: string;
  /** 공지 식별자. 본문을 조회할 때 넣는다 */
  readonly notice_id: number;
  /** 등록 일시 (UTC) */
  readonly date: string;
}

/** 공지사항 목록. `client.maplestorym.notice.getList()` 의 응답이다. */
export interface MNoticeList {
  /** 최근 등록된 공지사항 20개 */
  readonly notice: MNoticeItem[];
}

// GET /maplestorym/v1/notice/detail

/** 게시글 한 건의 본문. `client.maplestorym.notice` 의 `getDetail()` 과 `getPatchDetail()` 의 응답이다. */
export interface MNoticeDetail {
  /** 제목 */
  readonly title: string;
  /** 게시글 주소 */
  readonly url: string;
  /** 본문 */
  readonly contents: string;
  /** 등록 일시 (UTC) */
  readonly date: string;
}

// GET /maplestorym/v1/notice-patch

/** 패치노트 목록. `client.maplestorym.notice.getPatchList()` 의 응답이다. */
export interface MPatchNoticeList {
  /** 최근 등록된 패치노트 20개 */
  readonly patch_notice: MNoticeItem[];
}

// GET /maplestorym/v1/notice-event

/** 진행 중 이벤트 목록. `client.maplestorym.notice.getEventList()` 의 응답이다. */
export interface MEventNoticeList {
  /** 최근 등록된 진행 중 이벤트 20개 */
  readonly event_notice: MNoticeItem[];
}

// GET /maplestorym/v1/notice-event/detail

/** 진행 중 이벤트 한 건의 본문. `client.maplestorym.notice.getEventDetail()` 의 응답이며 공지사항 본문과 모양이 같다. */
export type MEventNoticeDetail = MNoticeDetail;
