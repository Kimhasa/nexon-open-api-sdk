import { assertInteger } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import {
  HEROES_EVENT_NOTICE_DETAIL_SHAPE,
  HEROES_EVENT_NOTICE_LIST_SHAPE,
  HEROES_NOTICE_DETAIL_SHAPE,
  HEROES_NOTICE_LIST_SHAPE,
  HEROES_PATCH_NOTICE_LIST_SHAPE,
} from '../shapes.js';
import type {
  HeroesEventNoticeDetail,
  HeroesEventNoticeList,
  HeroesNoticeDetail,
  HeroesNoticeList,
  HeroesPatchNoticeDetail,
  HeroesPatchNoticeList,
} from './types.js';

/**
 * 마비노기 영웅전 공지 클라이언트. `client.mabinogiHeroes.notice` 로 쓴다.
 *
 * 공지사항, 패치노트, 이벤트&샵 게시판마다 최근 등록된 글 20개와 글 본문을 조회할 수 있다.
 * 등록된 글도 수정될 수 있으므로, 실시간으로 조회하거나 저장해 둔 글을 하루에 한 번 이상 갱신하는 것이 좋다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 팬사이트 첫 화면에 최신 공지사항과 이벤트를 표시할 때
 * const notices = await client.mabinogiHeroes.notice.getList();
 * const events = await client.mabinogiHeroes.notice.getEventList();
 * ```
 */
export class MabinogiHeroesNoticeClient {
  private static readonly BASE = 'https://open.api.nexon.com/heroes/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 공지사항에 최근 등록된 글 20개를 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 디스코드 알림에서 공지사항의 새 글을 찾을 때
   * const list = await client.mabinogiHeroes.notice.getList();
   * for (const n of list.notice) {
   *   console.log(`[${n.date}] ${n.title} (${n.notice_id})`);
   * }
   * ```
   */
  async getList(): Promise<HeroesNoticeList> {
    return this.http.get<HeroesNoticeList>(
      `${MabinogiHeroesNoticeClient.BASE}/notice`,
      undefined,
      HEROES_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 공지사항에서 고른 글의 본문을 조회한다.
   *
   * @param noticeId - 게시글 번호 (`getList()` 응답의 `notice[].notice_id`)
   * @throws {NexonBadRequestError} `noticeId` 가 1 이상의 정수가 아닐 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 공지사항 위젯에서 선택한 글의 본문을 표시할 때
   * const list = await client.mabinogiHeroes.notice.getList();
   * const first = list.notice[0];
   * if (first) {
   *   const detail = await client.mabinogiHeroes.notice.getDetail(first.notice_id);
   *   console.log(detail.title, detail.contents);
   * }
   * ```
   */
  async getDetail(noticeId: number): Promise<HeroesNoticeDetail> {
    assertNoticeId(noticeId, 'getList()', 'notice');
    return this.http.get<HeroesNoticeDetail>(
      `${MabinogiHeroesNoticeClient.BASE}/notice/detail`,
      { notice_id: noticeId },
      HEROES_NOTICE_DETAIL_SHAPE,
    );
  }

  /**
   * 패치노트에 최근 등록된 글 20개를 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 디스코드 알림에서 패치노트의 새 글을 찾을 때
   * const list = await client.mabinogiHeroes.notice.getPatchList();
   * for (const n of list.patch_notice) {
   *   console.log(`[${n.date}] ${n.title} (${n.notice_id})`);
   * }
   * ```
   */
  async getPatchList(): Promise<HeroesPatchNoticeList> {
    return this.http.get<HeroesPatchNoticeList>(
      `${MabinogiHeroesNoticeClient.BASE}/notice-patch`,
      undefined,
      HEROES_PATCH_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 패치노트에서 고른 글의 본문을 조회한다.
   *
   * @param noticeId - 게시글 번호 (`getPatchList()` 응답의 `patch_notice[].notice_id`)
   * @throws {NexonBadRequestError} `noticeId` 가 1 이상의 정수가 아닐 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 패치노트 위젯에서 선택한 글의 본문을 표시할 때
   * const list = await client.mabinogiHeroes.notice.getPatchList();
   * const first = list.patch_notice[0];
   * if (first) {
   *   const detail = await client.mabinogiHeroes.notice.getPatchDetail(first.notice_id);
   *   console.log(detail.title, detail.contents);
   * }
   * ```
   */
  async getPatchDetail(noticeId: number): Promise<HeroesPatchNoticeDetail> {
    assertNoticeId(noticeId, 'getPatchList()', 'patch_notice');
    return this.http.get<HeroesPatchNoticeDetail>(
      `${MabinogiHeroesNoticeClient.BASE}/notice-patch/detail`,
      { notice_id: noticeId },
      HEROES_NOTICE_DETAIL_SHAPE,
    );
  }

  /**
   * 이벤트&샵에 최근 등록된 글 20개를 조회한다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 디스코드 알림에서 이벤트&샵의 새 글을 찾을 때
   * const list = await client.mabinogiHeroes.notice.getEventList();
   * for (const e of list.event_notice) {
   *   const period = e.ongoing_flag === 'true' ? '상시' : `${e.date_event_start} ~ ${e.date_event_end}`;
   *   console.log(`${e.title} (${period})`);
   * }
   * ```
   */
  async getEventList(): Promise<HeroesEventNoticeList> {
    return this.http.get<HeroesEventNoticeList>(
      `${MabinogiHeroesNoticeClient.BASE}/notice-event`,
      undefined,
      HEROES_EVENT_NOTICE_LIST_SHAPE,
    );
  }

  /**
   * 이벤트&샵에서 고른 글의 본문과 이벤트 기간을 조회한다.
   *
   * @param noticeId - 게시글 번호 (`getEventList()` 응답의 `event_notice[].notice_id`)
   * @throws {NexonBadRequestError} `noticeId` 가 1 이상의 정수가 아닐 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 이벤트&샵 위젯에서 선택한 글의 본문을 표시할 때
   * const list = await client.mabinogiHeroes.notice.getEventList();
   * const first = list.event_notice[0];
   * if (first) {
   *   const detail = await client.mabinogiHeroes.notice.getEventDetail(first.notice_id);
   *   console.log(detail.title, detail.date_event_start, detail.date_event_end);
   * }
   * ```
   */
  async getEventDetail(noticeId: number): Promise<HeroesEventNoticeDetail> {
    assertNoticeId(noticeId, 'getEventList()', 'event_notice');
    return this.http.get<HeroesEventNoticeDetail>(
      `${MabinogiHeroesNoticeClient.BASE}/notice-event/detail`,
      { notice_id: noticeId },
      HEROES_EVENT_NOTICE_DETAIL_SHAPE,
    );
  }
}

function assertNoticeId(noticeId: unknown, listMethod: string, listKey: string): void {
  assertInteger(noticeId, 'noticeId', {
    min: 1,
    hint: `client.mabinogiHeroes.notice.${listMethod} 응답의 ${listKey}[].notice_id 를 넣어 주세요.`,
  });
}
