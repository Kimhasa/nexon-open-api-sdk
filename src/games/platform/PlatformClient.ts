import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { PLATFORM_NOTICE_LIST_SHAPE } from './shapes.js';
import type { PlatformNoticeList, PlatformNoticeRequest } from './notice/types.js';

/**
 * NEXON Open API 공지 클라이언트. `client.platform` 으로 쓴다.
 *
 * 게임 데이터가 아니라 NEXON Open API 자체의 공지(점검, API 변경 안내 등)를 조회한다.
 *
 * 포털 문서: https://openapi.nexon.com/ko/game/platform/ (스펙 원문: `specs/openapi/platform/`)
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 디스코드 봇에서 최근 공지의 게임과 제목을 보여 줄 때
 * const { notice } = await client.platform.getNoticeList();
 * for (const n of notice) {
 *   console.log(`[${n.game_name}] ${n.title} (${n.date})`);
 * }
 * ```
 */
export class PlatformClient extends AbstractGameClient {
  protected readonly pathPrefix = 'platform';

  /**
   * NEXON Open API의 최근 공지 10개와 본문을 조회한다.
   *
   * 게임별 공지 조회와 달리 상세 조회가 따로 없고, 목록의 공지마다 본문(`contents`)이 들어 있다.
   *
   * @param params - `game_name` 에는 공지를 볼 게임 이름을 넣는다. 생략하거나 빈 문자열이면 전체 공지를 조회한다
   * @throws {NexonBadRequestError} `game_name` 이 공지 대상 게임 이름이 아닐 때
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
   * // 서비스 상태 페이지에 전체 공지와 특정 게임 공지를 표시할 때
   * const all = await client.platform.getNoticeList();
   * const maple = await client.platform.getNoticeList({ game_name: '메이플스토리' });
   * console.log(all.notice.length, maple.notice[0]?.title);
   * ```
   */
  async getNoticeList(params: PlatformNoticeRequest = {}): Promise<PlatformNoticeList> {
    return this.http.get<PlatformNoticeList>(
      // 경로가 `/platform/openapi/v1/notice` 라서 version 자리에 `openapi/v1` 을 넣는다
      this.buildUrl('notice', 'openapi/v1'),
      // 포털 스펙은 빈 값을 전체 공지로 본다. 빈 문자열은 쿼리에서 빼서 생략했을 때와 같게 만든다
      { game_name: params.game_name === '' ? undefined : params.game_name },
      PLATFORM_NOTICE_LIST_SHAPE,
    );
  }
}
