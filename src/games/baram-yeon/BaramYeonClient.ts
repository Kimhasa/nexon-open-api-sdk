import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { BaramYeonCharacterClient } from './character/BaramYeonCharacterClient.js';
import { BARAM_YEON_OCID_SHAPE } from './shapes.js';
import type { BaramYeonOCID, BaramYeonServerName } from './types.js';

/**
 * 바람의나라: 연 클라이언트. `client.baramYeon` 으로 쓴다.
 *
 * - 게임 데이터는 평균 10분 후 확인할 수 있다.
 * - 2022년 1월 1일 이후 데이터를 조회할 수 있다. 2022년 1월 이전에 발생한 데이터는 응답 결과에 포함되지 않을 수 있다.
 *
 * 포털 문서: https://openapi.nexon.com/ko/game/baramy/ (스펙 원문: `specs/openapi/baramy/`)
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 디스코드 봇의 !정보 캐릭터명 에 답할 때
 * const ocid = await client.baramYeon.getOcid('캐릭터명', '연');
 * const basic = await client.baramYeon.character.getBasic({ ocid });
 * console.log(`${basic.character_name} Lv.${basic.character_level}`);
 * ```
 */
export class BaramYeonClient extends AbstractGameClient {
  protected readonly pathPrefix = 'baramy';

  private _character: BaramYeonCharacterClient | undefined;

  /** 캐릭터의 프로필, 보유 칭호, 장착 칭호를 조회하는 메서드 모음. */
  get character(): BaramYeonCharacterClient {
    this._character ??= new BaramYeonCharacterClient(this.http);
    return this._character;
  }

  /**
   * 서버 이름과 캐릭터 이름으로 캐릭터 식별자(ocid)를 조회한다.
   *
   * 게임 콘텐츠 변경으로 ocid가 바뀔 수 있으므로, 저장해 둔 값으로 조회가 실패하면 이름과 서버로 다시 조회한다.
   *
   * @param characterName - 조회할 캐릭터 이름
   * @param serverName - 캐릭터가 속한 서버 이름 (`'연'`, `'무휼'`, `'세류'`, `'해명'`, `'낙랑'`, `'하백'`, `'비류'`, `'온조'`)
   * @throws {NexonBadRequestError} `characterName` 이나 `serverName` 이 비어 있을 때
   * @throws {NexonNotFoundError} 그 서버에 그런 이름의 캐릭터가 없을 때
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
   * // 서버별 캐릭터 검색에서 식별자를 얻을 때
   * const ocid = await client.baramYeon.getOcid('캐릭터명', '연');
   * console.log(ocid);
   * ```
   */
  async getOcid(characterName: string, serverName: BaramYeonServerName): Promise<BaramYeonOCID> {
    assertNonEmptyString(
      characterName,
      'characterName',
      "client.baramYeon.getOcid('캐릭터명', '연') 처럼 조회할 캐릭터 이름을 넣어 주세요.",
    );
    assertNonEmptyString(
      serverName,
      'serverName',
      "두 번째 인자로 서버 이름('연', '무휼', '세류', '해명', '낙랑', '하백', '비류', '온조')을 넣어 주세요.",
    );
    const notFound = {
      message: `${serverName} 서버에서 '${characterName}' 캐릭터를 찾을 수 없습니다.`,
      hint: '캐릭터 이름과 서버 이름을 확인해 주세요.',
    };
    const response = await lookupByName(
      () =>
        this.http.get<{ ocid: string }>(
          this.buildUrl('id'),
          { character_name: characterName, server_name: serverName },
          BARAM_YEON_OCID_SHAPE,
        ),
      notFound,
    );
    return response.ocid as BaramYeonOCID;
  }
}
