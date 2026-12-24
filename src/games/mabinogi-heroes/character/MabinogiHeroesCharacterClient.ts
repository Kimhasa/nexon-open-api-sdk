import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { HeroesOcidRequest } from '../types.js';
import {
  HEROES_CHARACTER_BASIC_SHAPE,
  HEROES_CHARACTER_GUILD_SHAPE,
  HEROES_CHARACTER_ITEM_EQUIPMENT_SHAPE,
  HEROES_CHARACTER_STAT_SHAPE,
  HEROES_CHARACTER_TITLE_EQUIPMENT_SHAPE,
  HEROES_CHARACTER_TITLE_SHAPE,
} from '../shapes.js';
import type {
  HeroesCharacterBasic,
  HeroesCharacterGuild,
  HeroesCharacterItemEquipment,
  HeroesCharacterStat,
  HeroesCharacterTitle,
  HeroesCharacterTitleEquipment,
} from './types.js';

/**
 * 마비노기 영웅전 캐릭터 클라이언트. `client.mabinogiHeroes.character` 로 쓴다.
 *
 * 모든 메서드가 캐릭터 식별자(`ocid`)만 받는다. 날짜를 골라 조회할 수는 없고, 게임 데이터는 평균 10분 후 확인할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 캐릭터 카드에 프로필과 능력치를 함께 표시할 때
 * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
 * const basic = await client.mabinogiHeroes.character.getBasic({ ocid });
 * const stat = await client.mabinogiHeroes.character.getStat({ ocid });
 * ```
 */
export class MabinogiHeroesCharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/heroes/v2';

  constructor(private readonly http: HttpClient) {}

  /**
   * 캐릭터 프로필의 직업, 레벨, 타이틀 능력치, 스킬 각성을 조회한다.
   *
   * 버프나 아이템 사용 등으로 적용된 효과 때문에 경험치나 레벨이 게임 내 데이터와 다를 수 있다.
   *
   * @param params.ocid - `getOcid()` 로 찾은 캐릭터 식별자
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ocid가 바뀌었을 수 있으니 `getOcid()` 로 다시 조회한다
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
   * // 길드 모집 게시판에 직업과 레벨을 표시할 때
   * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
   * const basic = await client.mabinogiHeroes.character.getBasic({ ocid });
   * console.log(`${basic.character_name} Lv.${basic.character_level} (${basic.character_class_name})`);
   * ```
   */
  async getBasic(params: HeroesOcidRequest): Promise<HeroesCharacterBasic> {
    return this.http.get<HeroesCharacterBasic>(
      `${MabinogiHeroesCharacterClient.BASE}/character/basic`,
      { ocid: requireOcid(params) },
      HEROES_CHARACTER_BASIC_SHAPE,
    );
  }

  /**
   * 캐릭터가 보유한 타이틀과 문양을 조회한다.
   *
   * 타이틀인지 문양인지 알려 주는 `title_type` 은 2023년 11월 23일 이후 획득한 것만 조회할 수 있다.
   *
   * @param params.ocid - `getOcid()` 로 찾은 캐릭터 식별자
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ocid가 바뀌었을 수 있으니 `getOcid()` 로 다시 조회한다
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
   * // 타이틀 수집 페이지에 보유 타이틀을 표시할 때
   * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
   * const { title } = await client.mabinogiHeroes.character.getTitle({ ocid });
   * for (const t of title) {
   *   console.log(t.title_type, t.title_name);
   * }
   * ```
   */
  async getTitle(params: HeroesOcidRequest): Promise<HeroesCharacterTitle> {
    return this.http.get<HeroesCharacterTitle>(
      `${MabinogiHeroesCharacterClient.BASE}/character/title`,
      { ocid: requireOcid(params) },
      HEROES_CHARACTER_TITLE_SHAPE,
    );
  }

  /**
   * 캐릭터가 장착한 타이틀과 문양을 조회한다.
   *
   * 타이틀인지 문양인지 알려 주는 `title_type` 은 2023년 11월 23일 이후 장착한 것만 조회할 수 있다.
   *
   * @param params.ocid - `getOcid()` 로 찾은 캐릭터 식별자
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ocid가 바뀌었을 수 있으니 `getOcid()` 로 다시 조회한다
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
   * // 프로필 카드에 현재 장착한 타이틀을 붙일 때
   * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
   * const { title_equipment } = await client.mabinogiHeroes.character.getTitleEquipment({ ocid });
   * for (const t of title_equipment) {
   *   console.log(`${t.title_equipment_type_name}: ${t.title_name}`);
   * }
   * ```
   */
  async getTitleEquipment(params: HeroesOcidRequest): Promise<HeroesCharacterTitleEquipment> {
    return this.http.get<HeroesCharacterTitleEquipment>(
      `${MabinogiHeroesCharacterClient.BASE}/character/title-equipment`,
      { ocid: requireOcid(params) },
      HEROES_CHARACTER_TITLE_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착소지품과 캐시소지품에 장착한 아이템을 강화, 인챈트, 색상 프리셋과 함께 조회한다.
   *
   * 인챈트의 등급과 능력치는 응답에 없다. 접두인지 접미인지와 인챈트 이름을 `client.mabinogiHeroes.meta.getEnchant()` 에 넣어 조회한다.
   *
   * @param params.ocid - `getOcid()` 로 찾은 캐릭터 식별자
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ocid가 바뀌었을 수 있으니 `getOcid()` 로 다시 조회한다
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
   * // 장비 검색에서 인챈트와 강화 단계를 표시할 때
   * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
   * const { item_equipment } = await client.mabinogiHeroes.character.getItemEquipment({ ocid });
   * for (const item of item_equipment) {
   *   console.log(
   *     `[${item.item_equipment_slot_name}] ${item.item_name} +${item.item_option?.enhancement_level ?? 0}`,
   *   );
   * }
   * ```
   */
  async getItemEquipment(params: HeroesOcidRequest): Promise<HeroesCharacterItemEquipment> {
    return this.http.get<HeroesCharacterItemEquipment>(
      `${MabinogiHeroesCharacterClient.BASE}/character/item-equipment`,
      { ocid: requireOcid(params) },
      HEROES_CHARACTER_ITEM_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 캐릭터 능력치의 이름과 값을 조회한다.
   *
   * @param params.ocid - `getOcid()` 로 찾은 캐릭터 식별자
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ocid가 바뀌었을 수 있으니 `getOcid()` 로 다시 조회한다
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
   * // 캐릭터 검색 페이지에 능력치를 표시할 때
   * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
   * const { stat } = await client.mabinogiHeroes.character.getStat({ ocid });
   * for (const s of stat) {
   *   console.log(`${s.stat_name}: ${s.stat_value}`);
   * }
   * ```
   */
  async getStat(params: HeroesOcidRequest): Promise<HeroesCharacterStat> {
    return this.http.get<HeroesCharacterStat>(
      `${MabinogiHeroesCharacterClient.BASE}/character/stat`,
      { ocid: requireOcid(params) },
      HEROES_CHARACTER_STAT_SHAPE,
    );
  }

  /**
   * 캐릭터가 가입했거나 가입 신청한 길드를 조회한다.
   *
   * @param params.ocid - `getOcid()` 로 찾은 캐릭터 식별자
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ocid가 바뀌었을 수 있으니 `getOcid()` 로 다시 조회한다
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
   * // 길드 디스코드의 프로필 카드에 길드를 표시할 때
   * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
   * const guild = await client.mabinogiHeroes.character.getGuild({ ocid });
   * console.log(guild.guild_name ?? '길드 없음');
   * ```
   */
  async getGuild(params: HeroesOcidRequest): Promise<HeroesCharacterGuild> {
    return this.http.get<HeroesCharacterGuild>(
      `${MabinogiHeroesCharacterClient.BASE}/character/guild`,
      { ocid: requireOcid(params) },
      HEROES_CHARACTER_GUILD_SHAPE,
    );
  }
}

function requireOcid(params: HeroesOcidRequest): string {
  // 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 TypeError 가 아니라
  // 입력 안내(NexonBadRequestError)를 받도록 `?.` 로 읽는다.
  const ocid: unknown = (params as HeroesOcidRequest | undefined)?.ocid;
  assertNonEmptyString(
    ocid,
    'ocid',
    "client.mabinogiHeroes.getOcid('캐릭터명') 으로 얻은 값을 { ocid } 로 넣어 주세요.",
  );
  return ocid as string;
}
