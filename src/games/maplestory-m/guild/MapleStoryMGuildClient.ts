import { assertNonEmptyString } from '../../../core/validation/input.js';
import { lookupByName, requireFoundId } from '../../../core/errors/name-lookup.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { MGuildIdRequest } from '../types.js';
import { M_GUILD_ID_SHAPE, M_GUILD_BASIC_SHAPE } from '../shapes.js';
import type { GuildId } from '../../_base/maple-base-types.js';
import type { MGuildIdResponse, MGuildBasic, MWorldName } from './types.js';

/**
 * 메이플스토리M 길드. 월드 이름과 길드 이름으로 길드 식별자를 얻고, 그 식별자로 길드 정보를 조회한다.
 *
 * @example
 * ```ts
 * const guildId = await client.maplestorym.guild.getId('스카니아', '길드명');
 * const basic = await client.maplestorym.guild.getBasic({ oguild_id: guildId });
 * ```
 */
export class MapleStoryMGuildClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorym/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 월드 이름과 길드 이름으로 길드 식별자(oguild_id)를 조회한다.
   *
   * @param worldName - 길드가 있는 월드 이름 (예: '스카니아')
   * @param guildName - 길드 이름
   * @throws {NexonBadRequestError} 월드 이름이나 길드 이름이 비어 있을 때
   * @throws {NexonNotFoundError} 그 월드에 그런 이름의 길드가 없을 때 (월드 이름이 틀린 경우 포함)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 길드 검색창에 입력한 월드와 길드 이름으로 길드를 찾을 때
   * const guildId = await client.maplestorym.guild.getId('스카니아', '길드명');
   * ```
   */
  async getId(worldName: MWorldName, guildName: string): Promise<GuildId> {
    assertNonEmptyString(worldName, 'worldName', '스카니아 등 길드가 속한 월드명을 입력해 주세요.');
    assertNonEmptyString(guildName, 'guildName', '조회할 길드명을 입력해 주세요.');
    const notFound = {
      message: `${worldName} 월드에서 '${guildName}' 길드를 찾을 수 없습니다.`,
      hint: "월드 이름과 길드 이름을 확인해 주세요. 월드를 먼저 넣습니다: guild.getId('스카니아', '길드명')",
    };
    const response = await lookupByName(
      () =>
        this.http.get<MGuildIdResponse>(
          `${MapleStoryMGuildClient.BASE}/guild/id`,
          { world_name: worldName, guild_name: guildName },
          M_GUILD_ID_SHAPE,
        ),
      notFound,
    );
    return requireFoundId(response.oguild_id, notFound);
  }

  /**
   * 길드 기본 정보(레벨, 길드 마스터, 길드원별 레벨과 활동량, 길드 스킬, 시설물)를 조회한다.
   *
   * 게임에서 바뀐 길드 정보는 평균 15분 뒤에 조회된다.
   *
   * @param params.oguild_id - 길드 식별자. `client.maplestorym.guild.getId()` 로 얻는다
   * @throws {NexonBadRequestError} 길드 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `guild.getId()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const guildId = await client.maplestorym.guild.getId('스카니아', '길드명');
   *
   * // 길드 소개 페이지에 레벨과 길드원 수를 적을 때
   * const basic = await client.maplestorym.guild.getBasic({ oguild_id: guildId });
   * console.log(`${basic.guild_name} Lv.${basic.guild_level} (${basic.guild_member_count}명)`);
   * ```
   */
  async getBasic(params: MGuildIdRequest): Promise<MGuildBasic> {
    // 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 입력 안내를 받도록 `params?.` 로 읽는다.
    assertNonEmptyString(
      params?.oguild_id,
      'oguild_id',
      'guild.getId()로 길드 식별자를 조회해 주세요.',
    );
    return this.http.get<MGuildBasic>(
      `${MapleStoryMGuildClient.BASE}/guild/basic`,
      { oguild_id: params.oguild_id },
      M_GUILD_BASIC_SHAPE,
    );
  }
}
