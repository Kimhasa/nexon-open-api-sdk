import { assertInteger } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import {
  M_NOTICE_LIST_SHAPE,
  M_NOTICE_DETAIL_SHAPE,
  M_PATCH_NOTICE_LIST_SHAPE,
  M_EVENT_NOTICE_LIST_SHAPE,
} from '../shapes.js';
import type {
  MNoticeList,
  MNoticeDetail,
  MPatchNoticeList,
  MEventNoticeList,
  MEventNoticeDetail,
} from './types.js';

/**
 * 메이플스토리M 공지. 공지사항, 패치노트, 진행 중 이벤트를 조회한다.
 *
 * 목록에는 최근 등록된 게시글 20개가 온다. 등록된 글이 수정될 수 있으므로,
 * 넥슨은 필요할 때마다 다시 조회하거나 하루에 한 번 이상 갱신하는 것을 권장한다.
 *
 * @example
 * ```ts
 * const notices = await client.maplestorym.notice.getList();
 * const events = await client.maplestorym.notice.getEventList();
 * ```
 */
export class MapleStoryMNoticeClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorym/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 공지사항에 최근 등록된 게시글 20개를 조회한다.
   *
   * @throws {NexonError} NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 공지 알림 봇이 새 공지를 확인할 때
   * const list = await client.maplestorym.notice.getList();
   * for (const n of list.notice) {
   *   console.log(`[${n.date}] ${n.title}`);
   * }
   * ```
   */
  async getList(): Promise<MNoticeList> {
    return this.http.get<MNoticeList>(
      `${MapleStoryMNoticeClient.BASE}/notice`,
      undefined,
      M_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 공지사항 한 건의 본문을 조회한다.
   *
   * @param noticeId - 공지 식별자. `getList()` 응답의 `notice_id` 를 넣는다
   * @throws {NexonBadRequestError} 공지 식별자가 정수가 아닐 때
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 공지 목록 맨 위 글의 본문을 보여 줄 때
   * const list = await client.maplestorym.notice.getList();
   * const first = list.notice[0];
   * if (first) {
   *   const detail = await client.maplestorym.notice.getDetail(first.notice_id);
   *   console.log(detail.title, detail.contents);
   * }
   * ```
   */
  async getDetail(noticeId: number): Promise<MNoticeDetail> {
    assertInteger(noticeId, 'noticeId', { hint: '해당 공지 목록에서 notice_id를 확인해 주세요.' });
    return this.http.get<MNoticeDetail>(
      `${MapleStoryMNoticeClient.BASE}/notice/detail`,
      { notice_id: noticeId },
      M_NOTICE_DETAIL_SHAPE,
    );
  }

  /**
   * 패치노트에 최근 등록된 게시글 20개를 조회한다.
   *
   * @throws {NexonError} NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 패치노트 알림 봇이 새 글을 확인할 때
   * const list = await client.maplestorym.notice.getPatchList();
   * for (const n of list.patch_notice) {
   *   console.log(`[${n.date}] ${n.title}`);
   * }
   * ```
   */
  async getPatchList(): Promise<MPatchNoticeList> {
    return this.http.get<MPatchNoticeList>(
      `${MapleStoryMNoticeClient.BASE}/notice-patch`,
      undefined,
      M_PATCH_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 패치노트 한 건의 본문을 조회한다.
   *
   * @param noticeId - 공지 식별자. `getPatchList()` 응답의 `notice_id` 를 넣는다
   * @throws {NexonBadRequestError} 공지 식별자가 정수가 아닐 때
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 패치노트 목록 맨 위 글의 본문을 보여 줄 때
   * const list = await client.maplestorym.notice.getPatchList();
   * const first = list.patch_notice[0];
   * if (first) {
   *   const detail = await client.maplestorym.notice.getPatchDetail(first.notice_id);
   *   console.log(detail.title, detail.contents);
   * }
   * ```
   */
  async getPatchDetail(noticeId: number): Promise<MNoticeDetail> {
    assertInteger(noticeId, 'noticeId', { hint: '해당 공지 목록에서 notice_id를 확인해 주세요.' });
    return this.http.get<MNoticeDetail>(
      `${MapleStoryMNoticeClient.BASE}/notice-patch/detail`,
      { notice_id: noticeId },
      M_NOTICE_DETAIL_SHAPE,
    );
  }

  /**
   * 진행 중 이벤트에 최근 등록된 게시글 20개를 조회한다.
   *
   * @throws {NexonError} NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 진행 중인 이벤트 목록을 보여 줄 때
   * const list = await client.maplestorym.notice.getEventList();
   * for (const e of list.event_notice) {
   *   console.log(`[${e.date}] ${e.title}`);
   * }
   * ```
   */
  async getEventList(): Promise<MEventNoticeList> {
    return this.http.get<MEventNoticeList>(
      `${MapleStoryMNoticeClient.BASE}/notice-event`,
      undefined,
      M_EVENT_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 진행 중 이벤트 한 건의 본문을 조회한다.
   *
   * @param noticeId - 공지 식별자. `getEventList()` 응답의 `notice_id` 를 넣는다
   * @throws {NexonBadRequestError} 공지 식별자가 정수가 아닐 때
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 이벤트 목록 맨 위 글의 본문을 보여 줄 때
   * const list = await client.maplestorym.notice.getEventList();
   * const first = list.event_notice[0];
   * if (first) {
   *   const detail = await client.maplestorym.notice.getEventDetail(first.notice_id);
   *   console.log(detail.title, detail.contents);
   * }
   * ```
   */
  async getEventDetail(noticeId: number): Promise<MEventNoticeDetail> {
    assertInteger(noticeId, 'noticeId', { hint: '해당 공지 목록에서 notice_id를 확인해 주세요.' });
    return this.http.get<MEventNoticeDetail>(
      `${MapleStoryMNoticeClient.BASE}/notice-event/detail`,
      { notice_id: noticeId },
      M_NOTICE_DETAIL_SHAPE,
    );
  }
}
