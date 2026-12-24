import { assertOneOf } from '../../../core/validation/input.js';
import { MABINOGI_SERVERS } from '../types.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { MABINOGI_HORN_BUGLE_WORLD_HISTORY_SHAPE } from '../shapes.js';
import type { MabinogiServerName } from '../types.js';
import type { MabinogiHornBugleWorldHistory } from './types.js';

/**
 * 마비노기 거대한 외침의 뿔피리 클라이언트. `client.mabinogi.hornBugleWorld` 로 쓴다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 하프 서버의 뿔피리 메시지에서 파티 모집 글만 골라 알릴 때
 * const { horn_bugle_world_history } = await client.mabinogi.hornBugleWorld.getHistory('하프');
 * const recruits = horn_bugle_world_history.filter((entry) => entry.message.includes('모집'));
 * console.log(recruits);
 * ```
 */
export class MabinogiHornBugleWorldClient {
  private static readonly BASE = 'https://open.api.nexon.com/mabinogi/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 서버의 모든 채널에 보낸 거대한 외침의 뿔피리 메시지를 조회한다.
   *
   * 조회 시점부터 최근 1시간 동안의 메시지를 최대 1,000개까지 돌려준다.
   *
   * @param serverName - 조회할 서버 이름 (`'류트'`, `'만돌린'`, `'하프'`, `'울프'`)
   * @throws {NexonBadRequestError} `serverName` 이 서버 목록에 없는 값일 때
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
   * // 류트 서버 소식판에 뿔피리 메시지를 표시할 때
   * const result = await client.mabinogi.hornBugleWorld.getHistory('류트');
   * console.log(result.horn_bugle_world_history);
   * ```
   */
  async getHistory(serverName: MabinogiServerName): Promise<MabinogiHornBugleWorldHistory> {
    assertOneOf(serverName, MABINOGI_SERVERS, 'server_name');
    return this.http.get(
      `${MabinogiHornBugleWorldClient.BASE}/horn-bugle-world/history`,
      { server_name: serverName },
      MABINOGI_HORN_BUGLE_WORLD_HISTORY_SHAPE,
    );
  }
}
