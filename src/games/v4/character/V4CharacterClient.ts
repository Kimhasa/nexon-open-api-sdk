import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import {
  V4_CHARACTER_BASIC_SHAPE,
  V4_CHARACTER_HONOR_EQUIPMENT_SHAPE,
  V4_CHARACTER_HONOR_SHAPE,
} from '../shapes.js';
import type { V4OcidRequest } from '../types.js';
import type { V4CharacterBasic, V4CharacterHonor, V4CharacterHonorEquipment } from './types.js';

// 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 TypeError 가 아니라
// 입력 안내(NexonBadRequestError)를 받도록 검증에서는 `params?.` 로 읽는다.
const OCID_HINT = 'client.v4.getOcid(characterName) 로 얻은 값을 { ocid } 로 넣어 주세요.';

/**
 * V4 캐릭터 클라이언트. `client.v4.character` 로 쓴다.
 *
 * 모든 메서드가 캐릭터 식별자(`ocid`)만 받는다. 날짜를 골라 조회할 수는 없고, 게임 데이터는 평균 10분 후 확인할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 캐릭터 카드에 프로필과 보유 명예를 함께 표시할 때
 * const ocid = await client.v4.getOcid('캐릭터명');
 * const basic = await client.v4.character.getBasic({ ocid });
 * const honor = await client.v4.character.getHonor({ ocid });
 * ```
 */
export class V4CharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/v4/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 캐릭터 프로필의 서버, 직업, 레벨과 접속 시각을 조회한다.
   *
   * 캐릭터 생성일(`character_date_create`)은 날짜 단위라 시, 분, 초가 항상 0이다.
   * 일반 캐릭터인지 점핑 캐릭터인지는 `character_create_type` 으로 구분한다 (문자열 `"0"`: 일반, `"1"`: 점핑). 값이 없으면 null이다.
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
   * // 캐릭터 카드에 서버와 직업을 표시할 때
   * const ocid = await client.v4.getOcid('캐릭터명');
   * const basic = await client.v4.character.getBasic({ ocid });
   * console.log(`[${basic.server_name}] ${basic.character_name} Lv.${basic.character_level}`);
   * ```
   */
  async getBasic(params: V4OcidRequest): Promise<V4CharacterBasic> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<V4CharacterBasic>(
      `${V4CharacterClient.BASE}/character/basic`,
      { ocid: params.ocid },
      V4_CHARACTER_BASIC_SHAPE,
    );
  }

  /**
   * 캐릭터가 보유한 명예와 만료 시각을 조회한다.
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
   * // 명예 보관함에 보유한 명예와 만료 시각을 표시할 때
   * const ocid = await client.v4.getOcid('캐릭터명');
   * const { honor } = await client.v4.character.getHonor({ ocid });
   * for (const h of honor) {
   *   console.log(h.honor_type_name, h.honor_name, h.date_expire ?? '만료 없음');
   * }
   * ```
   */
  async getHonor(params: V4OcidRequest): Promise<V4CharacterHonor> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<V4CharacterHonor>(
      `${V4CharacterClient.BASE}/character/honor`,
      { ocid: params.ocid },
      V4_CHARACTER_HONOR_SHAPE,
    );
  }

  /**
   * 캐릭터가 장착한 명예와 만료 시각을 조회한다.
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
   * // 프로필 카드에 장착 명예를 표시할 때
   * const ocid = await client.v4.getOcid('캐릭터명');
   * const { honor_equipment } = await client.v4.character.getHonorEquipment({ ocid });
   * console.log(honor_equipment.map((h) => h.honor_name));
   * ```
   */
  async getHonorEquipment(params: V4OcidRequest): Promise<V4CharacterHonorEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<V4CharacterHonorEquipment>(
      `${V4CharacterClient.BASE}/character/honor-equipment`,
      { ocid: params.ocid },
      V4_CHARACTER_HONOR_EQUIPMENT_SHAPE,
    );
  }
}
