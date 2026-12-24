// ─── 공통 공지 항목 ─────────────────────────────────────────────────────────

/** 공지 목록 항목 (공지사항 / 업데이트 공유) */
export interface NoticeItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 식별자 */
  readonly notice_id: number;
  /** 공지 등록일(시) (KST) */
  readonly date: string;
}

/** 공지 상세 (공지사항 / 업데이트 공유) */
export interface NoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 본문 */
  readonly contents: string;
  /** 공지 등록일(시) (KST) */
  readonly date: string;
}

// ─── GET /maplestory/v1/notice ───────────────────────────────────────────────

/** 공지사항 목록 응답 */
export interface NoticeList {
  /** 공지 목록 */
  readonly notice: readonly NoticeItem[];
}

// ─── GET /maplestory/v1/notice-update ────────────────────────────────────────

/** 업데이트 목록 응답 */
export interface UpdateNoticeList {
  /** 공지 목록 */
  readonly update_notice: readonly NoticeItem[];
}

// ─── GET /maplestory/v1/notice-event ─────────────────────────────────────────

/** 이벤트 공지 항목 */
export interface EventNoticeItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 식별자 */
  readonly notice_id: number;
  /** 공지 등록일(시) (KST) */
  readonly date: string;
  /** 이벤트 시작일(시) (KST) */
  readonly date_event_start: string;
  /** 이벤트 종료일(시) (KST) */
  readonly date_event_end: string;
  /** 공지 목록에 보이는 썸네일 이미지 URL. 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측) */
  readonly thumbnail_url?: string | undefined;
}

/** 이벤트 공지 목록 응답 */
export interface EventNoticeList {
  /** 공지 목록 */
  readonly event_notice: readonly EventNoticeItem[];
}

/** 이벤트 공지 상세 */
export interface EventNoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 본문 */
  readonly contents: string;
  /** 공지 등록일(시) (KST) */
  readonly date: string;
  /** 이벤트 시작일(시) (KST) */
  readonly date_event_start: string;
  /** 이벤트 종료일(시) (KST) */
  readonly date_event_end: string;
}

// ─── GET /maplestory/v1/notice-cashshop ──────────────────────────────────────

/** 캐시샵 공지 항목 */
export interface CashshopNoticeItem {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 식별자 */
  readonly notice_id: number;
  /** 공지 등록일(시) (KST) */
  readonly date: string;
  /** 판매 시작일(시) (KST) (상시 판매면 null) */
  readonly date_sale_start: string | null;
  /** 판매 종료일(시) (KST) (상시 판매면 null) */
  readonly date_sale_end: string | null;
  /** 상시 판매 여부 ("true": 상시) */
  readonly ongoing_flag: string;
  /** 공지 목록에 보이는 썸네일 이미지 URL. 포털 스펙에는 없고 실제 응답에 있는 필드 (2026-11-24 실측) */
  readonly thumbnail_url?: string | undefined;
}

/** 캐시샵 공지 목록 응답 */
export interface CashshopNoticeList {
  /** 공지 목록 */
  readonly cashshop_notice: readonly CashshopNoticeItem[];
}

/** 캐시샵 공지 상세 */
export interface CashshopNoticeDetail {
  /** 공지 제목 */
  readonly title: string;
  /** 공지 링크 */
  readonly url: string;
  /** 공지 본문 */
  readonly contents: string;
  /** 공지 등록일(시) (KST) */
  readonly date: string;
  /** 판매 시작일(시) (KST). 상시 판매면 null 일 수 있다 (목록 응답은 2026-11-24 실측, 상세 응답은 실 API 확인 전) */
  readonly date_sale_start: string | null;
  /** 판매 종료일(시) (KST). 상시 판매면 null 일 수 있다 (목록 응답은 2026-11-24 실측, 상세 응답은 실 API 확인 전) */
  readonly date_sale_end: string | null;
  /** 상시 판매 여부 ("true": 상시) */
  readonly ongoing_flag: string;
}
