import { assertNonEmptyString, assertOneOf } from '../../../core/validation/input.js';
import { lookupByName, requireFoundId } from '../../../core/errors/name-lookup.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { GuildId } from '../../_base/maple-base-types.js';
import { assertGuildId } from '../input.js';
import { formatTaiwanDate } from '../query-params.js';
import type { TWFormatQueryDate } from '../query-params.js';
import { TW_GUILD_ID_SHAPE, TW_GUILD_BASIC_SHAPE } from '../shapes.js';
import type { TWGuildIdDateRequest } from '../types.js';
import { TW_WORLD_NAMES } from './types.js';
import type { TWGuildIdResponse, TWGuildBasic, TWWorldName } from './types.js';

/**
 * MapleStoryTaiwan 길드(公會): 길드 식별자와 길드 기본 정보.
 *
 * 길드 이름과 월드 이름으로 길드 식별자(oguild_id)를 먼저 조회한 뒤, 그 식별자로 길드 정보를 조회한다.
 * 2025년 10월 15일 데이터부터 조회할 수 있다.
 */
export class MapleStoryTWGuildClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorytw/v1';

  constructor(
    private readonly http: HttpClient,
    // 0.2.0 에서 필수였던 인자다. 두 인자로 만든 기존 코드가 계속 동작하도록 선택 인자로 남긴다
    private readonly formatDate: TWFormatQueryDate = formatTaiwanDate,
  ) {}

  /**
   * 길드 이름과 월드 이름으로 길드 식별자(oguild_id)를 조회한다.
   *
   * 받은 식별자는 `client.maplestoryTW.guild.getBasic()` 에 넣는다.
   *
   * @param guildName - 길드 이름
   * @param worldName - 길드가 있는 월드 이름 (예: '艾麗亞'). 포털 스펙에 있는 이름만 받는다
   *
   * @throws {NexonBadRequestError} 길드 이름이 비어 있을 때, 월드 이름이 포털 스펙에 없는 이름일 때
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
   * const guildId = await client.maplestoryTW.guild.getId('GuildName', '艾麗亞');
   * ```
   */
  async getId(guildName: string, worldName: TWWorldName): Promise<GuildId> {
    assertNonEmptyString(guildName, 'guildName', 'MapleStoryTaiwan 길드 이름을 입력해 주세요.');
    assertOneOf(worldName, TW_WORLD_NAMES, 'worldName');
    const notFound = {
      message: `${worldName} 월드에서 '${guildName}' 길드를 찾을 수 없습니다.`,
      hint: '길드 이름과 월드 이름(艾麗亞 등)을 확인해 주세요.',
    };
    const response = await lookupByName(
      () =>
        this.http.get<TWGuildIdResponse>(
          `${MapleStoryTWGuildClient.BASE}/guild/id`,
          { guild_name: guildName, world_name: worldName },
          TW_GUILD_ID_SHAPE,
        ),
      notFound,
    );
    return requireFoundId(response.oguild_id, notFound);
  }

  /**
   * 길드 기본 정보(公會基本資訊)의 레벨, 길드 마스터, 길드원 목록, 길드 스킬을 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.oguild_id - 길드 식별자. `client.maplestoryTW.guild.getId()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} oguild_id가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const guildId = await client.maplestoryTW.guild.getId('GuildName', '艾麗亞');
   * const result = await client.maplestoryTW.guild.getBasic({ oguild_id: guildId });
   * ```
   */
  async getBasic(params: TWGuildIdDateRequest): Promise<TWGuildBasic> {
    assertGuildId(params);
    const query = { oguild_id: params.oguild_id, date: this.formatDate(params.date, '2025-10-15') };
    return this.http.get<TWGuildBasic>(
      `${MapleStoryTWGuildClient.BASE}/guild/basic`,
      query,
      TW_GUILD_BASIC_SHAPE,
    );
  }
}
