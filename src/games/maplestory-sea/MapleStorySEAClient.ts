import { UTC_PLUS_8_OFFSET_MINUTES } from '../_base/maple-date.js';
import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { SEA_OCID_SHAPE } from './shapes.js';
import { AbstractMapleBaseClient } from '../_base/AbstractMapleStoryBaseClient.js';
import type { OCID } from '../_base/maple-base-types.js';
import { MapleStorySEACharacterClient } from './character/MapleStorySEACharacterClient.js';
import { MapleStorySEAUnionClient } from './union/MapleStorySEAUnionClient.js';
import { MapleStorySEAGuildClient } from './guild/MapleStorySEAGuildClient.js';

/**
 * MapleStorySEA(동남아 서버) 클라이언트: 캐릭터, 유니온, 길드.
 *
 * 사용법은 한국 메이플스토리와 같고, 날짜 기준과 월드 이름이 다르다.
 *
 * - 날짜 기준은 싱가포르 시간(SGT, UTC+8)이다.
 * - 2025년 4월 20일 데이터부터 조회할 수 있다. 유니온 챔피언은 2025년 12월 18일부터다.
 * - 게임에서 바뀐 내용은 약 15분 뒤 반영된다.
 * - 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
 * - 게임 콘텐츠가 바뀌면 캐릭터 식별자(ocid)도 바뀔 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 *
 * const ocid = await client.maplestorySEA.getOcid('CharacterName');
 * const basic = await client.maplestorySEA.character.getBasic({ ocid });
 * const union = await client.maplestorySEA.union.getUnion({ ocid });
 * ```
 */
export class MapleStorySEAClient extends AbstractMapleBaseClient {
  protected readonly pathPrefix = 'maplestorysea';
  protected readonly timezoneOffset = UTC_PLUS_8_OFFSET_MINUTES; // UTC+8 (SGT)

  private _character: MapleStorySEACharacterClient | undefined;
  private _union: MapleStorySEAUnionClient | undefined;
  private _guild: MapleStorySEAGuildClient | undefined;

  // 카테고리별 클라이언트

  /** 캐릭터 정보: 스탯, 장비, 심볼, 스킬, 무릉도장(Mu Lung Garden) 등 (19개) */
  get character(): MapleStorySEACharacterClient {
    this._character ??= new MapleStorySEACharacterClient(this.http);
    return this._character;
  }

  /** 유니온(Union): 레벨과 등급, 공격대 배치, 아티팩트, 챔피언 (4개) */
  get union(): MapleStorySEAUnionClient {
    this._union ??= new MapleStorySEAUnionClient(this.http);
    return this._union;
  }

  /** 길드(Guild): 길드 식별자와 길드 기본 정보 (2개) */
  get guild(): MapleStorySEAGuildClient {
    this._guild ??= new MapleStorySEAGuildClient(this.http);
    return this._guild;
  }

  // GET /maplestorysea/v1/id

  /**
   * 캐릭터 이름으로 캐릭터 식별자(ocid)를 조회한다.
   *
   * 캐릭터와 유니온을 조회하는 메서드에 이 값을 넣는다. 게임 콘텐츠가 바뀌면 식별자도 바뀔 수 있다.
   *
   * @param characterName - 게임에서 쓰는 캐릭터 이름
   *
   * @throws {NexonBadRequestError} 캐릭터 이름이 비어 있을 때
   * @throws {NexonNotFoundError} 그런 이름의 캐릭터가 없을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 이름으로 캐릭터를 검색할 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * ```
   */
  async getOcid(characterName: string): Promise<OCID> {
    assertNonEmptyString(characterName, 'characterName', undefined, 'trim-truthy');
    const url = this.buildUrl('id');
    const notFound = {
      message: `'${characterName}' 캐릭터를 찾을 수 없습니다.`,
      hint: 'MapleStorySEA 캐릭터 이름(대소문자)을 확인해 주세요.',
    };
    const response = await lookupByName(
      () =>
        this.http.get<{ ocid: string }>(
          url,
          {
            character_name: characterName,
          },
          SEA_OCID_SHAPE,
        ),
      notFound,
    );
    return response.ocid as OCID;
  }
}
