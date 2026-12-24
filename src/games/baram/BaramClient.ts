import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { BaramCharacterClient } from './character/BaramCharacterClient.js';
import { BARAM_OCID_SHAPE } from './shapes.js';
import type { BaramOCID, BaramServerName } from './types.js';

/**
 * 바람의나라 클라이언트. `client.baram` 으로 쓴다.
 *
 * - 게임 데이터는 평균 10분 후 확인할 수 있다.
 * - 2022년 1월 1일 이후 데이터를 조회할 수 있다. 2022년 1월 이전에 발생한 데이터는 응답 결과에 포함되지 않을 수 있다.
 *
 * 포털 문서: https://openapi.nexon.com/ko/game/baram/ (스펙 원문: `specs/openapi/baram/`)
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 문파 디스코드 봇의 !정보 캐릭터명 에 답할 때
 * const ocid = await client.baram.getOcid('캐릭터명', '연');
 * const basic = await client.baram.character.getBasic({ ocid });
 * console.log(`${basic.character_name} Lv.${basic.character_level}`);
 * ```
 */
export class BaramClient extends AbstractGameClient {
  protected readonly pathPrefix = 'baram';

  private _character: BaramCharacterClient | undefined;

  /** 캐릭터의 프로필, 칭호, 장비, 능력치, 문파를 조회하는 메서드 모음. */
  get character(): BaramCharacterClient {
    this._character ??= new BaramCharacterClient(this.http);
    return this._character;
  }

  /**
   * 서버 이름과 캐릭터 이름으로 캐릭터 식별자(ocid)를 조회한다.
   *
   * 게임 콘텐츠 변경으로 ocid가 바뀔 수 있으므로, 저장해 둔 값으로 조회가 실패하면 이름과 서버로 다시 조회한다.
   *
   * @param characterName - 조회할 캐릭터 이름
   * @param serverName - 캐릭터가 속한 서버 이름 (`'연'`, `'무휼'`, `'유리'`, `'진'`, `'하자'`, `'호동'`)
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
   * const ocid = await client.baram.getOcid('캐릭터명', '연');
   * console.log(ocid);
   * ```
   */
  async getOcid(characterName: string, serverName: BaramServerName): Promise<BaramOCID> {
    assertNonEmptyString(
      characterName,
      'characterName',
      "client.baram.getOcid('캐릭터명', '연') 처럼 조회할 캐릭터 이름을 넣어 주세요.",
    );
    assertNonEmptyString(
      serverName,
      'serverName',
      "두 번째 인자로 서버 이름('연', '무휼', '유리', '진', '하자', '호동')을 넣어 주세요.",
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
          BARAM_OCID_SHAPE,
        ),
      notFound,
    );
    return response.ocid as BaramOCID;
  }
}
