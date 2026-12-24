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
 * MapleStoryTaiwan(대만 서버, 楓之谷) 클라이언트.
 *
 * 사용법은 한국 메이플스토리와 같고, 날짜 기준과 월드 이름이 다르며 패밀리어(萌獸) 조회가 더 있습니다.
 * 지난 날짜는 대만 시간(UTC+8) 기준 어제까지 `'YYYY-MM-DD'` 문자열이나 `Date`로 지정하고, 최신 데이터는 날짜를 생략합니다.
 *
 * - Dates use Taiwan Standard Time (UTC+8).
 * - Character and guild data starts on October 15, 2025. Union data starts on
 *   October 14, 2025, and Union Champion data starts on December 18, 2025.
 * - Game data becomes available after 15 minutes on average.
 * - Historical data covers a local calendar day and is available after 2 AM
 *   the following day (TST).
 * - Character identifiers (OCIDs) can change when game content changes.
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

  /** 캐릭터 정보: 스탯·장비·스킬·심볼·무릉도장(武陵道場)·패밀리어(萌獸) 등 (20개) */
  get character(): MapleStoryTWCharacterClient {
    return (this._character ??= new MapleStoryTWCharacterClient(this.http));
  }

  /** 유니온(戰地): 레벨·등급, 공격대 배치, 아티팩트, 챔피언 (4개) */
  get union(): MapleStoryTWUnionClient {
    return (this._union ??= new MapleStoryTWUnionClient(this.http));
  }

  /** 길드(公會): 길드 식별자와 길드 기본 정보 (2개) */
  get guild(): MapleStoryTWGuildClient {
    return (this._guild ??= new MapleStoryTWGuildClient(this.http));
  }

  /**
   * 캐릭터 이름으로 캐릭터 식별자(ocid)를 받아 온다. 캐릭터 정보를 조회하는 메서드에 이 값을 넣는다.
   *
   * @param characterName - 게임에서 쓰는 캐릭터 이름
   * @throws {NexonBadRequestError} The character name is blank.
   * @throws {NexonNotFoundError} The character was not found.
   * @throws {NexonAuthError} The API key is invalid.
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * ```
   */
  async getOcid(characterName: string): Promise<OCID> {
    assertNonEmptyString(
      characterName,
      'characterName',
      'MapleStoryTaiwan 캐릭터 이름을 입력하세요.',
    );
    const notFound = {
      message: `'${characterName}' 캐릭터를 찾을 수 없습니다.`,
      hint: 'MapleStoryTaiwan 캐릭터 이름을 확인하세요.',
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
