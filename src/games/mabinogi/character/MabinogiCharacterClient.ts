import type { HttpClient } from '../../../core/http/HttpClient.js';
import { MABINOGI_CHARACTER_LIST_SHAPE } from '../shapes.js';
import type { MabinogiCharacterList } from './types.js';

/** 마비노기 캐릭터 API. */
export class MabinogiCharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/mabinogi/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 내 넥슨 계정에 연결된 마비노기 계정별 캐릭터 목록을 조회한다.
   *
   * API Key를 발급한 넥슨 계정의 캐릭터만 조회됩니다.
   * 캐릭터가 보이지 않으면 해당 캐릭터로 게임에 접속한 뒤 다시 조회해 주세요.
   * 여기서 얻은 식별자(`ocid`)는 던전 보상 조회의 요청 값으로 씁니다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정하세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 던전 보상 기록 봇에서 캐릭터를 고르게 할 때
   * const { account_list } = await client.mabinogi.character.getList();
   * for (const account of account_list) {
   *   for (const c of account.character_list) console.log(`${c.world_name} ${c.character_name}`);
   * }
   * ```
   */
  async getList(): Promise<MabinogiCharacterList> {
    return this.http.get(
      `${MabinogiCharacterClient.BASE}/character/list`,
      undefined,
      MABINOGI_CHARACTER_LIST_SHAPE,
    );
  }
}
