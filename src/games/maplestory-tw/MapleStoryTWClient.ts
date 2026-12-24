import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractMapleBaseClient } from '../_base/AbstractMapleStoryBaseClient.js';
import { UTC_PLUS_8_OFFSET_MINUTES } from '../_base/maple-date.js';
import type { OCID } from '../_base/maple-base-types.js';
import { MapleStoryTWCharacterClient } from './character/MapleStoryTWCharacterClient.js';
import { MapleStoryTWGuildClient } from './guild/MapleStoryTWGuildClient.js';
import { TW_OCID_SHAPE } from './shapes.js';
import type { TWOcidResponse } from './types.js';
import { MapleStoryTWUnionClient } from './union/MapleStoryTWUnionClient.js';

/**
 * MapleStoryTaiwan(대만 서버, 楓之谷) 클라이언트: 캐릭터, 유니온, 길드.
 *
 * 사용법은 한국 메이플스토리와 같고, 날짜 기준과 월드 이름이 다르다. 패밀리어(萌獸) 조회가 더 있다.
 *
 * - 날짜 기준은 대만 시간(TST, UTC+8)이다. `'YYYY-MM-DD'` 문자열이나 `Date` 로 넣고, 최신 데이터는 날짜를 생략한다.
 * - 캐릭터와 길드는 2025년 10월 15일, 유니온은 2025년 10월 14일 데이터부터 조회할 수 있다. 유니온 챔피언은 2025년 12월 18일부터다.
 * - 게임에서 바뀐 내용은 평균 15분 뒤 반영된다.
 * - 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다. 날짜를 넣으면 그날 0시부터 24시까지의 데이터가 온다.
 * - 게임 콘텐츠가 바뀌면 캐릭터 식별자(ocid)도 바뀔 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 * const ocid = await client.maplestoryTW.getOcid('CharacterName');
 * const basic = await client.maplestoryTW.character.getBasic({ ocid });
 * ```
 */
export class MapleStoryTWClient extends AbstractMapleBaseClient {
  protected readonly pathPrefix = 'maplestorytw';
  protected readonly timezoneOffset = UTC_PLUS_8_OFFSET_MINUTES; // UTC+8 (TST)

  private _character: MapleStoryTWCharacterClient | undefined;
  private _union: MapleStoryTWUnionClient | undefined;
  private _guild: MapleStoryTWGuildClient | undefined;

  /** 캐릭터 정보: 스탯, 장비, 심볼, 스킬, 무릉도장(武陵道場), 패밀리어(萌獸) 등 (20개) */
  get character(): MapleStoryTWCharacterClient {
    return (this._character ??= new MapleStoryTWCharacterClient(this.http));
  }

  /** 유니온(戰地): 레벨과 등급, 공격대 배치, 아티팩트, 챔피언 (4개) */
  get union(): MapleStoryTWUnionClient {
    return (this._union ??= new MapleStoryTWUnionClient(this.http));
  }

  /** 길드(公會): 길드 식별자와 길드 기본 정보 (2개) */
  get guild(): MapleStoryTWGuildClient {
    return (this._guild ??= new MapleStoryTWGuildClient(this.http));
  }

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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * ```
   */
  async getOcid(characterName: string): Promise<OCID> {
    assertNonEmptyString(
      characterName,
      'characterName',
      'MapleStoryTaiwan 캐릭터 이름을 입력해 주세요.',
    );
    const notFound = {
      message: `'${characterName}' 캐릭터를 찾을 수 없습니다.`,
      hint: 'MapleStoryTaiwan 캐릭터 이름을 확인해 주세요.',
    };
    const response = await lookupByName(
      () =>
        this.http.get<TWOcidResponse>(
          this.buildUrl('id'),
          { character_name: characterName },
          TW_OCID_SHAPE,
        ),
      notFound,
    );
    return response.ocid;
  }
}
