import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import {
  BARAM_YEON_CHARACTER_BASIC_SHAPE,
  BARAM_YEON_CHARACTER_TITLE_EQUIPMENT_SHAPE,
  BARAM_YEON_CHARACTER_TITLE_SHAPE,
} from '../shapes.js';
import type { BaramYeonOcidRequest } from '../types.js';
import type {
  BaramYeonCharacterBasic,
  BaramYeonCharacterTitle,
  BaramYeonCharacterTitleEquipment,
} from './types.js';

// 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 TypeError 가 아니라
// 입력 안내(NexonBadRequestError)를 받도록 검증에서는 `params?.` 로 읽는다.
const OCID_HINT =
  'client.baramYeon.getOcid(characterName, serverName) 로 얻은 값을 { ocid } 로 넣어 주세요.';

/**
 * 바람의나라: 연 캐릭터 클라이언트. `client.baramYeon.character` 로 쓴다.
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
 * // 캐릭터 카드에 프로필과 보유 칭호를 함께 표시할 때
 * const ocid = await client.baramYeon.getOcid('캐릭터명', '연');
 * const basic = await client.baramYeon.character.getBasic({ ocid });
 * const title = await client.baramYeon.character.getTitle({ ocid });
 * ```
 */
export class BaramYeonCharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/baramy/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 캐릭터 프로필의 서버, 직업군, 국적, 경험치, 레벨을 조회한다.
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
   * // 서버별 프로필 카드에 직업과 레벨을 표시할 때
   * const ocid = await client.baramYeon.getOcid('캐릭터명', '연');
   * const basic = await client.baramYeon.character.getBasic({ ocid });
   * console.log(`[${basic.server_name}] ${basic.character_name} Lv.${basic.character_level}`);
   * ```
   */
  async getBasic(params: BaramYeonOcidRequest): Promise<BaramYeonCharacterBasic> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<BaramYeonCharacterBasic>(
      `${BaramYeonCharacterClient.BASE}/character/basic`,
      { ocid: params.ocid },
      BARAM_YEON_CHARACTER_BASIC_SHAPE,
    );
  }

  /**
   * 캐릭터가 보유한 칭호와 칭호 타입을 조회한다.
   *
   * 칭호 타입(`title_type_name`)은 2022년 3월 18일 이후 획득한 칭호만 조회할 수 있다.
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
   * // 칭호 모음에서 캐릭터가 보유한 칭호를 표시할 때
   * const ocid = await client.baramYeon.getOcid('캐릭터명', '연');
   * const { title } = await client.baramYeon.character.getTitle({ ocid });
   * for (const t of title) {
   *   console.log(t.title_type_name ?? '(타입 없음)', t.title_name);
   * }
   * ```
   */
  async getTitle(params: BaramYeonOcidRequest): Promise<BaramYeonCharacterTitle> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<BaramYeonCharacterTitle>(
      `${BaramYeonCharacterClient.BASE}/character/title`,
      { ocid: params.ocid },
      BARAM_YEON_CHARACTER_TITLE_SHAPE,
    );
  }

  /**
   * 캐릭터가 장착한 칭호와 표시 중인 칭호를 조회한다.
   *
   * 장착 칭호인지 표시 칭호인지는 `title_equipment_type` 으로 구분한다 (문자열 `"1"`: 장착 칭호, `"2"`: 표시 칭호).
   * 칭호 타입(`title_type_name`)은 2022년 3월 18일 이후 장착한 칭호만 조회할 수 있다.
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
   * // 프로필 카드에 장착 칭호와 표시 칭호를 함께 표시할 때
   * const ocid = await client.baramYeon.getOcid('캐릭터명', '연');
   * const { title_equipment } = await client.baramYeon.character.getTitleEquipment({ ocid });
   * const equipped = title_equipment.find((t) => t.title_equipment_type === '1');
   * console.log(equipped?.title_name);
   * ```
   */
  async getTitleEquipment(params: BaramYeonOcidRequest): Promise<BaramYeonCharacterTitleEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<BaramYeonCharacterTitleEquipment>(
      `${BaramYeonCharacterClient.BASE}/character/title-equipment`,
      { ocid: params.ocid },
      BARAM_YEON_CHARACTER_TITLE_EQUIPMENT_SHAPE,
    );
  }
}
