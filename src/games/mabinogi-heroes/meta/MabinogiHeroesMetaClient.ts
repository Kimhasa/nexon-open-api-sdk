import { assertNonEmptyString, assertOneOf } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { HEROES_ENCHANT_META_SHAPE } from '../shapes.js';
import type { HeroesEnchantMeta, HeroesEnchantMetaRequest } from './types.js';

/**
 * 마비노기 영웅전 인챈트 클라이언트. `client.mabinogiHeroes.meta` 로 쓴다.
 *
 * 이름은 `meta` 지만 정적 파일(`/static/...`)이 아니라 API Key가 필요한 API를 부른다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 인챈트 사전에 접두 인챈트의 등급과 능력치를 표시할 때
 * const enchant = await client.mabinogiHeroes.meta.getEnchant({
 *   enchant_type: '0',
 *   enchant_name: '용맹한',
 * });
 * ```
 */
export class MabinogiHeroesMetaClient {
  private static readonly BASE = 'https://open.api.nexon.com/heroes/v2';

  constructor(private readonly http: HttpClient) {}

  /**
   * 인챈트 이름으로 등급, 적용 부위, 능력치를 조회한다.
   *
   * 캐릭터가 장착한 아이템의 인챈트 이름은 `character.getItemEquipment()` 응답의 `item_option.prefix_enchant_preset_1` 같은 필드에서 얻는다.
   *
   * @param params.enchant_type - 접두 인챈트면 `'0'`, 접미 인챈트면 `'1'` (숫자가 아닌 문자열)
   * @param params.enchant_name - 장비나 스크롤에 표시되는 인챈트 이름
   * @throws {NexonBadRequestError} `enchant_type` 이 `'0'` 이나 `'1'` 이 아니거나, `enchant_name` 이 비어 있을 때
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
   * // 장비 계산기에서 선택한 인챈트 효과를 확인할 때
   * const enchant = await client.mabinogiHeroes.meta.getEnchant({
   *   enchant_type: '0',
   *   enchant_name: '용맹한',
   * });
   * console.log(`${enchant.enchant_grade}등급`, enchant.enchant_available_slot_name);
   * for (const stat of enchant.enchant_stat) {
   *   console.log(stat);
   * }
   * ```
   */
  async getEnchant(params: HeroesEnchantMetaRequest): Promise<HeroesEnchantMeta> {
    const request = params as HeroesEnchantMetaRequest | undefined;
    assertOneOf(
      request?.enchant_type,
      ['0', '1'],
      'enchant_type',
      "'0' 은 접두 인챈트, '1' 은 접미 인챈트입니다.",
    );
    assertNonEmptyString(
      request?.enchant_name,
      'enchant_name',
      "{ enchant_type: '0', enchant_name: '용맹한' } 처럼 조회할 인챈트 이름을 넣어 주세요.",
    );
    return this.http.get<HeroesEnchantMeta>(
      `${MabinogiHeroesMetaClient.BASE}/meta/enchant`,
      { enchant_type: params.enchant_type, enchant_name: params.enchant_name },
      HEROES_ENCHANT_META_SHAPE,
    );
  }
}
