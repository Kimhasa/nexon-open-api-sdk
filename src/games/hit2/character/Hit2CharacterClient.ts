import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { HIT2_CHARACTER_BASIC_SHAPE } from '../shapes.js';
import type { Hit2OcidRequest } from '../types.js';
import type { Hit2CharacterBasic } from './types.js';

/**
 * 히트2 캐릭터 클라이언트. `client.hit2.character` 로 쓴다.
 *
 * 메서드는 캐릭터 식별자(`ocid`)만 받는다. 날짜를 골라 조회할 수는 없고, 게임 데이터는 평균 10분 후 확인할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 캐릭터 이름으로 식별자를 찾아 프로필을 조회할 때
 * const ocid = await client.hit2.getOcid('캐릭터명');
 * const basic = await client.hit2.character.getBasic({ ocid });
 * ```
 */
export class Hit2CharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/hit2/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 캐릭터 프로필의 서버, 직업군, 레벨과 접속 시각을 조회한다.
   *
   * 캐릭터 생성일(`character_date_create`)은 날짜 단위라 시, 분, 초가 항상 0이다.
   * 마지막 접속과 접속 종료 시각은 `character_date_last_login` 과 `character_date_last_logout` 으로 온다 (포털 스펙에는 `date_` 없이 적혀 있다).
   *
   * @param params - `ocid` 에는 `getOcid()` 로 찾은 캐릭터 식별자를 넣는다
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ocid가 바뀌었을 수 있으니 `getOcid()` 로 다시 조회한다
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
   * // 커뮤니티 프로필에 서버와 직업, 레벨을 표시할 때
   * const ocid = await client.hit2.getOcid('캐릭터명');
   * const basic = await client.hit2.character.getBasic({ ocid });
   * console.log(`[${basic.server_name}] ${basic.character_name} Lv.${basic.character_level}`);
   * ```
   */
  async getBasic(params: Hit2OcidRequest): Promise<Hit2CharacterBasic> {
    // 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 TypeError 가 아니라
    // 입력 안내(NexonBadRequestError)를 받도록 `params?.` 로 읽는다.
    assertNonEmptyString(
      params?.ocid,
      'ocid',
      'client.hit2.getOcid(characterName) 로 얻은 값을 { ocid } 로 넣어 주세요.',
    );
    return this.http.get<Hit2CharacterBasic>(
      `${Hit2CharacterClient.BASE}/character/basic`,
      { ocid: params.ocid },
      HIT2_CHARACTER_BASIC_SHAPE,
    );
  }
}
