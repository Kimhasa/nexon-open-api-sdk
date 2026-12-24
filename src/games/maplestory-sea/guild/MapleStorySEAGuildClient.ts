import { UTC_PLUS_8_OFFSET_MINUTES, snapshotDate } from '../../_base/maple-date.js';
import { assertNonEmptyString } from '../../../core/validation/input.js';
import { assertGuildId } from '../input.js';
import { lookupByName, requireFoundId } from '../../../core/errors/name-lookup.js';
import { SEA_GUILD_ID_SHAPE, SEA_GUILD_BASIC_SHAPE } from '../shapes.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { GuildId } from '../../_base/maple-base-types.js';
import type { GuildIdDateRequest } from '../../_base/maple-base-types.js';
import type { SEAGuildBasic, SEAGuildIdResponse, SEAWorldName } from './types.js';

const SNAPSHOT = {
  firstDate: '2025-04-20',
  timezoneOffset: UTC_PLUS_8_OFFSET_MINUTES,
  language: 'en',
  apiLabel: 'Guild',
} as const;

/**
 * MapleStorySEA 길드(Guild): 길드 식별자와 길드 기본 정보.
 *
 * 길드 이름과 월드 이름으로 길드 식별자(oguild_id)를 먼저 조회한 뒤, 그 식별자로 길드 정보를 조회한다.
 * 2025년 4월 20일 데이터부터 조회할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 *
 * const guildId = await client.maplestorySEA.guild.getId('GuildName', 'Aquila');
 * const basic = await client.maplestorySEA.guild.getBasic({ oguild_id: guildId });
 * ```
 */
export class MapleStorySEAGuildClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorysea/v1';

  constructor(private readonly http: HttpClient) {}

  // GET /maplestorysea/v1/guild/id

  /**
   * 길드 이름과 월드 이름으로 길드 식별자(oguild_id)를 조회한다.
   *
   * 받은 식별자는 `client.maplestorySEA.guild.getBasic()` 에 넣는다.
   *
   * @param guildName - 길드 이름
   * @param worldName - 길드가 있는 월드 이름 ('Aquila', 'Bootes', 'Cassiopeia', 'Draco', 'Burning')
   *
   * @throws {NexonBadRequestError} 길드 이름이나 월드 이름이 비어 있을 때
   * @throws {NexonNotFoundError} 그 월드에 그런 이름의 길드가 없을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 길드 이름을 입력받아 길드를 찾을 때
   * const guildId = await client.maplestorySEA.guild.getId('GuildName', 'Aquila');
   * ```
   */
  async getId(guildName: string, worldName: SEAWorldName | (string & {})): Promise<GuildId> {
    assertNonEmptyString(guildName, 'guildName', undefined, 'trim-truthy');
    assertNonEmptyString(worldName, 'worldName', undefined, 'trim-truthy');
    const notFound = {
      message: `${worldName} 월드에서 '${guildName}' 길드를 찾을 수 없습니다.`,
      hint: '길드 이름과 월드 이름(Aquila 등)을 확인해 주세요.',
    };
    const response = await lookupByName(
      () =>
        this.http.get<SEAGuildIdResponse>(
          `${MapleStorySEAGuildClient.BASE}/guild/id`,
          { guild_name: guildName, world_name: worldName },
          SEA_GUILD_ID_SHAPE,
        ),
      notFound,
    );
    return requireFoundId(response.oguild_id, notFound);
  }

  // GET /maplestorysea/v1/guild/basic

  /**
   * 길드 기본 정보(Guild basic information)로 레벨, 길드 마스터, 길드원 목록, 길드 스킬을 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.oguild_id - 길드 식별자. `client.maplestorySEA.guild.getId()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} oguild_id가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 길드 소개 페이지를 만들 때
   * const guildId = await client.maplestorySEA.guild.getId('GuildName', 'Aquila');
   * const result = await client.maplestorySEA.guild.getBasic({ oguild_id: guildId });
   * ```
   */
  async getBasic(params: GuildIdDateRequest): Promise<SEAGuildBasic> {
    assertGuildId(params);
    return this.http.get<SEAGuildBasic>(
      `${MapleStorySEAGuildClient.BASE}/guild/basic`,
      {
        oguild_id: params.oguild_id,
        date: snapshotDate(params.date, SNAPSHOT),
      },
      SEA_GUILD_BASIC_SHAPE,
    );
  }
}
