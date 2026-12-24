// 공지사항과 업데이트가 함께 쓰는 타입

/** 공지사항 목록과 업데이트 목록에 담기는 게시글 한 건 */
export interface NoticeItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 페이지 주소 */
  readonly url: string;
  /** 공지 식별자. 본문을 조회할 때 넣는다 */
  readonly notice_id: number;
  /** 공지 등록 일시 (KST) */
  readonly date: string;
}

/** 게시글 한 건의 본문. `client.maplestory.notice.getDetail()` 과 `getUpdateDetail()` 의 응답이다. */
export interface NoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 페이지 주소 */
  readonly url: string;
  /** 공지 본문 */
  readonly contents: string;
  /** 공지 등록 일시 (KST) */
  readonly date: string;
}

// GET /maplestory/v1/notice

/** 최근 공지사항 목록. `client.maplestory.notice.getList()` 의 응답이다. */
export interface NoticeList {
  /** 공지사항 목록 */
  readonly notice: readonly NoticeItem[];
}

// GET /maplestory/v1/notice-update

/** 최근 업데이트 목록. `client.maplestory.notice.getUpdateList()` 의 응답이다. */
export interface UpdateNoticeList {
  /** 업데이트 게시글 목록 */
  readonly update_notice: readonly NoticeItem[];
}

// GET /maplestory/v1/notice-event

/** 진행 중 이벤트 목록에 담기는 공지 한 건 */
export interface EventNoticeItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 페이지 주소 */
  readonly url: string;
  /** 공지 식별자. 본문을 조회할 때 넣는다 */
  readonly notice_id: number;
  /** 공지 등록 일시 (KST) */
  readonly date: string;
  /** 이벤트 시작 일시 (KST) */
  readonly date_event_start: string;
  /** 이벤트 종료 일시 (KST) */
  readonly date_event_end: string;
  /** 공지 목록에 보이는 썸네일 이미지 URL. 포털 스펙에는 없지만 실제 응답에는 온다 (2026-11-24 실측) */
  readonly thumbnail_url?: string | undefined;
}

/** 진행 중 이벤트 목록. `client.maplestory.notice.getEventList()` 의 응답이다. */
export interface EventNoticeList {
  /** 진행 중 이벤트 공지 목록 */
  readonly event_notice: readonly EventNoticeItem[];
}

/** 진행 중 이벤트 한 건의 본문과 기간. `client.maplestory.notice.getEventDetail()` 의 응답이다. */
export interface EventNoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 페이지 주소 */
  readonly url: string;
  /** 공지 본문 */
  readonly contents: string;
  /** 공지 등록 일시 (KST) */
  readonly date: string;
  /** 이벤트 시작 일시 (KST) */
  readonly date_event_start: string;
  /** 이벤트 종료 일시 (KST) */
  readonly date_event_end: string;
}

// GET /maplestory/v1/notice-cashshop

/** 캐시샵 공지 목록에 담기는 공지 한 건 */
export interface CashshopNoticeItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 페이지 주소 */
  readonly url: string;
  /** 공지 식별자. 본문을 조회할 때 넣는다 */
  readonly notice_id: number;
  /** 공지 등록 일시 (KST) */
  readonly date: string;
  /** 판매 시작 일시 (KST). 상시 판매면 null */
  readonly date_sale_start: string | null;
  /** 판매 종료 일시 (KST). 상시 판매면 null */
  readonly date_sale_end: string | null;
  /** 상시 판매 여부. boolean이 아니라 문자열이며 "true" 면 상시 판매 */
  readonly ongoing_flag: string;
  /** 공지 목록에 보이는 썸네일 이미지 URL. 포털 스펙에는 없지만 실제 응답에는 온다 (2026-11-24 실측) */
  readonly thumbnail_url?: string | undefined;
}

/** 최근 캐시샵 공지 목록. `client.maplestory.notice.getCashshopList()` 의 응답이다. */
export interface CashshopNoticeList {
  /** 캐시샵 공지 목록 */
  readonly cashshop_notice: readonly CashshopNoticeItem[];
}

/** 캐시샵 공지 한 건의 본문과 판매 기간. `client.maplestory.notice.getCashshopDetail()` 의 응답이다. */
export interface CashshopNoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 페이지 주소 */
  readonly url: string;
  /** 공지 본문 */
  readonly contents: string;
  /** 공지 등록 일시 (KST) */
  readonly date: string;
  /** 판매 시작 일시 (KST). 상시 판매면 null일 수 있다 (목록 응답은 2026-11-24 실측, 상세 응답은 실 API 확인 전) */
  readonly date_sale_start: string | null;
  /** 판매 종료 일시 (KST). 상시 판매면 null일 수 있다 (목록 응답은 2026-11-24 실측, 상세 응답은 실 API 확인 전) */
  readonly date_sale_end: string | null;
  /** 상시 판매 여부. boolean이 아니라 문자열이며 "true" 면 상시 판매 */
  readonly ongoing_flag: string;
}
