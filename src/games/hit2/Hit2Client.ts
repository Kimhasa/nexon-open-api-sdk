import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { Hit2CharacterClient } from './character/Hit2CharacterClient.js';
import { HIT2_OCID_SHAPE } from './shapes.js';
import type { Hit2OCID } from './types.js';

/**
 * 히트2 클라이언트. `client.hit2` 로 쓴다.
 *
 * - 게임 데이터는 평균 10분 후 확인할 수 있다.
 * - 2022년 8월 25일 이후 데이터를 조회할 수 있다.
 *
 * 포털 문서: https://openapi.nexon.com/ko/game/hit2/ (스펙 원문: `specs/openapi/hit2/`)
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
 * const ocid = await client.hit2.getOcid('캐릭터명');
 * const basic = await client.hit2.character.getBasic({ ocid });
 * console.log(`${basic.character_name} Lv.${basic.character_level}`);
 * ```
 */
export class Hit2Client extends AbstractGameClient {
  protected readonly pathPrefix = 'hit2';

  private _character: Hit2CharacterClient | undefined;

  /** 캐릭터의 서버, 직업, 레벨과 접속 시각을 조회하는 메서드 모음. */
  get character(): Hit2CharacterClient {
    this._character ??= new Hit2CharacterClient(this.http);
    return this._character;
  }

  /**
   * 캐릭터 이름으로 캐릭터 식별자(ocid)를 조회한다.
   *
   * 서버를 고르지 않고 이름만으로 찾는다.
   * 게임 콘텐츠 변경으로 ocid가 바뀔 수 있으므로, 저장해 둔 값으로 조회가 실패하면 이름으로 다시 조회한다.
   *
   * @param characterName - 조회할 캐릭터 이름
   * @throws {NexonBadRequestError} `characterName` 이 비어 있을 때
   * @throws {NexonNotFoundError} 그런 이름의 캐릭터가 없을 때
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
   * // 캐릭터 검색에서 이름을 식별자로 바꿀 때
   * const ocid = await client.hit2.getOcid('캐릭터명');
   * console.log(ocid);
   * ```
   */
  async getOcid(characterName: string): Promise<Hit2OCID> {
    assertNonEmptyString(
      characterName,
      'characterName',
      "client.hit2.getOcid('캐릭터명') 처럼 조회할 캐릭터 이름을 넣어 주세요.",
    );
    const notFound = {
      message: `'${characterName}' 캐릭터를 찾을 수 없습니다.`,
      hint: '히트2 캐릭터 이름을 확인해 주세요.',
    };
    const response = await lookupByName(
      () =>
        this.http.get<{ ocid: string }>(
          this.buildUrl('id'),
          { character_name: characterName },
          HIT2_OCID_SHAPE,
        ),
      notFound,
    );
    return response.ocid as Hit2OCID;
  }
}
