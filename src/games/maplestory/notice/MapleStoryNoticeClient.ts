import type { HttpClient } from '../../../core/http/HttpClient.js';
import { assertNoticeId } from '../input.js';
import {
  NOTICE_LIST_SHAPE,
  NOTICE_DETAIL_SHAPE,
  UPDATE_NOTICE_LIST_SHAPE,
  EVENT_NOTICE_LIST_SHAPE,
  EVENT_NOTICE_DETAIL_SHAPE,
  CASHSHOP_NOTICE_LIST_SHAPE,
  CASHSHOP_NOTICE_DETAIL_SHAPE,
} from '../shapes.js';
import type {
  CashshopNoticeDetail,
  CashshopNoticeList,
  EventNoticeDetail,
  EventNoticeList,
  NoticeDetail,
  NoticeList,
  UpdateNoticeList,
} from './types.js';

/**
 * 메이플스토리 홈페이지 공지: 공지사항, 업데이트, 진행 중 이벤트, 캐시샵 공지.
 *
 * 목록은 최근 등록된 게시글 20개까지 조회한다. 본문은 목록의 `notice_id` 로 한 건씩 조회한다.
 *
 * @example
 * ```ts
 * const notices = await client.maplestory.notice.getList();
 * const events = await client.maplestory.notice.getEventList();
 * ```
 */
export class MapleStoryNoticeClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestory/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 메이플스토리 홈페이지의 공지사항 목록(최근 20개)을 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 디스코드 봇에서 최근 공지를 알릴 때
   * const list = await client.maplestory.notice.getList();
   * for (const n of list.notice) {
   *   console.log(`[${n.date}] ${n.title}`);
   * }
   * ```
   */
  async getList(): Promise<NoticeList> {
    return this.http.get<NoticeList>(
      `${MapleStoryNoticeClient.BASE}/notice`,
      undefined,
      NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 공지사항 한 건의 본문을 조회한다.
   *
   * @param noticeId - 공지 식별자. 목록 응답의 `notice_id`
   *
   * @throws {NexonBadRequestError} noticeId가 정수가 아닐 때
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(OPENAPI00003)라고 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 공지 본문을 보여 줄 때. 12345 자리에 목록에서 받은 notice_id 를 넣는다
   * const detail = await client.maplestory.notice.getDetail(12345);
   * console.log(detail.title, detail.contents);
   * ```
   */
  async getDetail(noticeId: number): Promise<NoticeDetail> {
    assertNoticeId(noticeId);
    return this.http.get<NoticeDetail>(
      `${MapleStoryNoticeClient.BASE}/notice/detail`,
      { notice_id: noticeId },
      NOTICE_DETAIL_SHAPE,
    );
  }

  /**
   * 업데이트 게시글 목록(최근 20개)을 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 최근 업데이트 소식을 모아 보여 줄 때
   * const list = await client.maplestory.notice.getUpdateList();
   * for (const n of list.update_notice) {
   *   console.log(`[${n.date}] ${n.title}`);
   * }
   * ```
   */
  async getUpdateList(): Promise<UpdateNoticeList> {
    return this.http.get<UpdateNoticeList>(
      `${MapleStoryNoticeClient.BASE}/notice-update`,
      undefined,
      UPDATE_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 업데이트 게시글 한 건의 본문을 조회한다.
   *
   * @param noticeId - 공지 식별자. 목록 응답의 `notice_id`
   *
   * @throws {NexonBadRequestError} noticeId가 정수가 아닐 때
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(OPENAPI00003)라고 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 업데이트 본문을 보여 줄 때. 12345 자리에 목록에서 받은 notice_id 를 넣는다
   * const detail = await client.maplestory.notice.getUpdateDetail(12345);
   * console.log(detail.title, detail.contents);
   * ```
   */
  async getUpdateDetail(noticeId: number): Promise<NoticeDetail> {
    assertNoticeId(noticeId);
    return this.http.get<NoticeDetail>(
      `${MapleStoryNoticeClient.BASE}/notice-update/detail`,
      { notice_id: noticeId },
      NOTICE_DETAIL_SHAPE,
    );
  }

  /**
   * 진행 중 이벤트 목록(최근 20개, 이벤트 시작 일시와 종료 일시 포함)을 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 진행 중 이벤트 일정표를 만들 때
   * const list = await client.maplestory.notice.getEventList();
   * for (const e of list.event_notice) {
   *   console.log(`${e.title} (${e.date_event_start} ~ ${e.date_event_end})`);
   * }
   * ```
   */
  async getEventList(): Promise<EventNoticeList> {
    return this.http.get<EventNoticeList>(
      `${MapleStoryNoticeClient.BASE}/notice-event`,
      undefined,
      EVENT_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 진행 중 이벤트 한 건의 본문과 기간을 조회한다.
   *
   * @param noticeId - 공지 식별자. 목록 응답의 `notice_id`
   *
   * @throws {NexonBadRequestError} noticeId가 정수가 아닐 때
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(OPENAPI00003)라고 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 이벤트 기간을 보여 줄 때. 12345 자리에 목록에서 받은 notice_id 를 넣는다
   * const detail = await client.maplestory.notice.getEventDetail(12345);
   * console.log(detail.title, detail.date_event_start, detail.date_event_end);
   * ```
   */
  async getEventDetail(noticeId: number): Promise<EventNoticeDetail> {
    assertNoticeId(noticeId);
    return this.http.get<EventNoticeDetail>(
      `${MapleStoryNoticeClient.BASE}/notice-event/detail`,
      { notice_id: noticeId },
      EVENT_NOTICE_DETAIL_SHAPE,
    );
  }

  /**
   * 캐시샵 공지 목록(최근 20개, 판매 시작 일시와 종료 일시 포함)을 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 캐시샵 판매 일정을 보여 줄 때
   * const list = await client.maplestory.notice.getCashshopList();
   * for (const c of list.cashshop_notice) {
   *   // 상시 판매 공지는 판매 시작일과 종료일이 null이다
   *   const period =
   *     c.ongoing_flag === 'true' ? '상시 판매' : `${c.date_sale_start} ~ ${c.date_sale_end}`;
   *   console.log(`${c.title} (${period})`);
   * }
   * ```
   */
  async getCashshopList(): Promise<CashshopNoticeList> {
    return this.http.get<CashshopNoticeList>(
      `${MapleStoryNoticeClient.BASE}/notice-cashshop`,
      undefined,
      CASHSHOP_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 캐시샵 공지 한 건의 본문과 판매 기간을 조회한다.
   *
   * @param noticeId - 공지 식별자. 목록 응답의 `notice_id`
   *
   * @throws {NexonBadRequestError} noticeId가 정수가 아닐 때
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(OPENAPI00003)라고 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 상시 판매인지 확인할 때. 12345 자리에 목록에서 받은 notice_id 를 넣는다
   * const detail = await client.maplestory.notice.getCashshopDetail(12345);
   * console.log(detail.title, detail.ongoing_flag);
   * ```
   */
  async getCashshopDetail(noticeId: number): Promise<CashshopNoticeDetail> {
    assertNoticeId(noticeId);
    return this.http.get<CashshopNoticeDetail>(
      `${MapleStoryNoticeClient.BASE}/notice-cashshop/detail`,
      { notice_id: noticeId },
      CASHSHOP_NOTICE_DETAIL_SHAPE,
    );
  }
}
