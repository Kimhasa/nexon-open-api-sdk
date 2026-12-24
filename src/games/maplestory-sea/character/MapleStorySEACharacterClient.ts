import { UTC_PLUS_8_OFFSET_MINUTES, snapshotDate } from '../../_base/maple-date.js';
import { assertNonEmptyString } from '../../../core/validation/input.js';
import { emitDeprecation } from '../../../core/deprecation/deprecation.js';
import { assertOcid } from '../input.js';
import {
  SEA_CHARACTER_BASIC_SHAPE,
  SEA_CHARACTER_POPULARITY_SHAPE,
  SEA_CHARACTER_STAT_SHAPE,
  SEA_CHARACTER_HYPER_STAT_SHAPE,
  SEA_CHARACTER_PROPENSITY_SHAPE,
  SEA_CHARACTER_ABILITY_SHAPE,
  SEA_CHARACTER_ITEM_EQUIPMENT_SHAPE,
  SEA_CHARACTER_CASHITEM_EQUIPMENT_SHAPE,
  SEA_CHARACTER_SYMBOL_EQUIPMENT_SHAPE,
  SEA_CHARACTER_SET_EFFECT_SHAPE,
  SEA_CHARACTER_BEAUTY_EQUIPMENT_SHAPE,
  SEA_CHARACTER_ANDROID_EQUIPMENT_SHAPE,
  SEA_CHARACTER_PET_EQUIPMENT_SHAPE,
  SEA_CHARACTER_SKILL_SHAPE,
  SEA_CHARACTER_LINK_SKILL_SHAPE,
  SEA_CHARACTER_VMATRIX_SHAPE,
  SEA_CHARACTER_HEXAMATRIX_SHAPE,
  SEA_CHARACTER_HEXAMATRIX_STAT_SHAPE,
  SEA_CHARACTER_DOJANG_SHAPE,
} from '../shapes.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { OcidDateRequest } from '../../_base/maple-base-types.js';
import type {
  SEACharacterBasic,
  SEACharacterPopularity,
  SEACharacterStat,
  SEACharacterHyperStat,
  SEACharacterPropensity,
  SEACharacterAbility,
  SEACharacterItemEquipment,
  SEACharacterCashItemEquipment,
  SEACharacterSymbolEquipment,
  SEACharacterSetEffect,
  SEACharacterBeautyEquipment,
  SEACharacterAndroidEquipment,
  SEACharacterPetEquipment,
  SEACharacterSkill,
  SEACharacterLinkSkill,
  SEACharacterVMatrix,
  SEACharacterHexaMatrix,
  SEACharacterHexaMatrixStat,
  SEACharacterDojang,
  SEASkillRequest,
} from './types.js';

const SNAPSHOT = {
  firstDate: '2025-04-20',
  timezoneOffset: UTC_PLUS_8_OFFSET_MINUTES,
  language: 'en',
  apiLabel: 'Character',
} as const;

/**
 * MapleStorySEA 캐릭터 정보: 스탯, 장비, 심볼, 스킬, 무릉도장(Mu Lung Garden) 등.
 *
 * 캐릭터 식별자(ocid)로 조회한다. 2025년 4월 20일 데이터부터 조회할 수 있고, 날짜는 싱가포르 시간(UTC+8) 기준이다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 *
 * const ocid = await client.maplestorySEA.getOcid('CharacterName');
 * const basic = await client.maplestorySEA.character.getBasic({ ocid });
 * const stat = await client.maplestorySEA.character.getStat({ ocid });
 * ```
 */
export class MapleStorySEACharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorysea/v1';

  constructor(private readonly http: HttpClient) {}

  // GET /maplestorysea/v1/character/basic

  /**
   * 캐릭터 기본 정보(Basic character information)로 레벨, 직업, 월드, 소속 길드, 외형 이미지를 조회한다.
   *
   * 외형 이미지 주소에 쿼리 파라미터를 붙이면 동작과 표정을 바꿀 수 있다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 디스코드 봇의 !정보 캐릭터명 에 답할 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const basic = await client.maplestorySEA.character.getBasic({ ocid });
   * console.log(basic.character_name, basic.character_level);
   * ```
   */
  async getBasic(params: OcidDateRequest): Promise<SEACharacterBasic> {
    assertOcid(params);
    return this.http.get<SEACharacterBasic>(
      `${MapleStorySEACharacterClient.BASE}/character/basic`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_BASIC_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/popularity

  /**
   * 캐릭터 인기도(Popularity)를 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 캐릭터 카드에 인기도를 표시할 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const pop = await client.maplestorySEA.character.getPopularity({ ocid });
   * console.log(`인기도: ${pop.popularity}`);
   * ```
   */
  async getPopularity(params: OcidDateRequest): Promise<SEACharacterPopularity> {
    assertOcid(params);
    return this.http.get<SEACharacterPopularity>(
      `${MapleStorySEACharacterClient.BASE}/character/popularity`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_POPULARITY_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/stat

  /**
   * 캐릭터 정보창의 스탯(종합 능력치, Comprehensive stats)을 조회한다.
   *
   * 스탯 이름과 값의 목록으로 온다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 캐릭터 정보창처럼 스탯 목록을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const stat = await client.maplestorySEA.character.getStat({ ocid });
   * for (const s of stat.final_stat) {
   *   console.log(`${s.stat_name}: ${s.stat_value}`);
   * }
   * ```
   */
  async getStat(params: OcidDateRequest): Promise<SEACharacterStat> {
    assertOcid(params);
    return this.http.get<SEACharacterStat>(
      `${MapleStorySEACharacterClient.BASE}/character/stat`,
      {
        ocid: params.ocid,
        date: snapshotDate(params.date, SNAPSHOT),
      },
      SEA_CHARACTER_STAT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/hyper-stat

  /**
   * 하이퍼 스탯(Hyper Stat)의 프리셋별 레벨과 상승량, 남은 포인트를 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 하이퍼 스탯 프리셋 1번의 투자 내역을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const hyper = await client.maplestorySEA.character.getHyperStat({ ocid });
   * console.log(`사용 프리셋: ${hyper.use_preset_no}`);
   * for (const s of hyper.hyper_stat_preset_1) {
   *   console.log(`${s.stat_type} Lv.${s.stat_level}: ${s.stat_increase}`);
   * }
   * ```
   */
  async getHyperStat(params: OcidDateRequest): Promise<SEACharacterHyperStat> {
    assertOcid(params);
    return this.http.get<SEACharacterHyperStat>(
      `${MapleStorySEACharacterClient.BASE}/character/hyper-stat`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_HYPER_STAT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/propensity

  /**
   * 성향(Traits) 6종의 레벨을 조회한다.
   *
   * 카리스마, 감성, 통찰력, 의지, 손재주, 매력의 레벨이 들어 있다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 캐릭터 카드에 성향 레벨을 표시할 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const prop = await client.maplestorySEA.character.getPropensity({ ocid });
   * console.log(`카리스마: ${prop.charisma_level}, 매력: ${prop.charm_level}`);
   * ```
   */
  async getPropensity(params: OcidDateRequest): Promise<SEACharacterPropensity> {
    assertOcid(params);
    return this.http.get<SEACharacterPropensity>(
      `${MapleStorySEACharacterClient.BASE}/character/propensity`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_PROPENSITY_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/ability

  /**
   * 어빌리티(Ability)의 등급과 옵션, 프리셋, 보유 명성치를 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 적용 중인 어빌리티 옵션을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const ability = await client.maplestorySEA.character.getAbility({ ocid });
   * console.log(`등급: ${ability.ability_grade}`);
   * for (const a of ability.ability_info) {
   *   console.log(`${a.ability_value} (${a.ability_grade})`);
   * }
   * ```
   */
  async getAbility(params: OcidDateRequest): Promise<SEACharacterAbility> {
    assertOcid(params);
    return this.http.get<SEACharacterAbility>(
      `${MapleStorySEACharacterClient.BASE}/character/ability`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_ABILITY_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/item-equipment

  /**
   * 장비창에 장착한 장비(Equipped equipment)와 장비 프리셋, 칭호를 조회한다.
   *
   * 장비마다 스타포스, 잠재능력, 에디셔널 잠재능력, 추가 옵션이 함께 온다.
   * 캐시 장비는 빠져 있으므로 `getCashItemEquipment()` 로 따로 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 장착 장비와 스타포스 단계를 목록으로 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const equip = await client.maplestorySEA.character.getItemEquipment({ ocid });
   * for (const item of equip.item_equipment) {
   *   console.log(`[${item.item_equipment_part}] ${item.item_name} ★${item.starforce}`);
   * }
   * ```
   */
  async getItemEquipment(params: OcidDateRequest): Promise<SEACharacterItemEquipment> {
    assertOcid(params);
    const response = await this.http.get<SEACharacterItemEquipment>(
      `${MapleStorySEACharacterClient.BASE}/character/item-equipment`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_ITEM_EQUIPMENT_SHAPE,
    );
    const equipment = [response?.dragon_equipment, response?.mechanic_equipment];
    if (equipment.some((items) => hasEquipmentField(items, CLASS_EQUIPMENT_POTENTIAL_FIELDS))) {
      emitDeprecation(
        'SEAClassItemEquipment.potentialOptions',
        'MapleStorySEA 포털 스펙에는 드래곤 장비와 메카닉 장비의 잠재능력이 없습니다. 이 필드는 값이 있는지 확인한 뒤 사용해 주세요.',
      );
    }
    return response;
  }

  // GET /maplestorysea/v1/character/cashitem-equipment

  /**
   * 코디에 쓰는 캐시 장비(Equipped cash items)와 캐시 장비 프리셋을 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 캐릭터의 코디를 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const cash = await client.maplestorySEA.character.getCashItemEquipment({ ocid });
   * for (const item of cash.cash_item_equipment_base) {
   *   console.log(`[${item.cash_item_equipment_part}] ${item.cash_item_name}`);
   * }
   * ```
   */
  async getCashItemEquipment(params: OcidDateRequest): Promise<SEACharacterCashItemEquipment> {
    assertOcid(params);
    return this.http.get<SEACharacterCashItemEquipment>(
      `${MapleStorySEACharacterClient.BASE}/character/cashitem-equipment`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_CASHITEM_EQUIPMENT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/symbol-equipment

  /**
   * 장착한 심볼(Equipped symbols)의 레벨과 성장치, 증가 스탯을 조회한다.
   *
   * 아케인심볼과 어센틱심볼이 함께 온다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 심볼 레벨표를 만들 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const symbols = await client.maplestorySEA.character.getSymbolEquipment({ ocid });
   * for (const s of symbols.symbol) {
   *   console.log(`${s.symbol_name} Lv.${s.symbol_level} (${s.symbol_force})`);
   * }
   * ```
   */
  async getSymbolEquipment(params: OcidDateRequest): Promise<SEACharacterSymbolEquipment> {
    assertOcid(params);
    return this.http.get<SEACharacterSymbolEquipment>(
      `${MapleStorySEACharacterClient.BASE}/character/symbol-equipment`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_SYMBOL_EQUIPMENT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/set-effect

  /**
   * 적용 중인 세트 효과(Set item effects)를 조회한다.
   *
   * 세트 이름, 착용한 세트 장비 수, 세트 효과 옵션이 온다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 적용 중인 세트 효과를 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const effect = await client.maplestorySEA.character.getSetEffect({ ocid });
   * for (const set of effect.set_effect) {
   *   console.log(`${set.set_name} (${set.total_set_count}세트)`);
   * }
   * ```
   */
  async getSetEffect(params: OcidDateRequest): Promise<SEACharacterSetEffect> {
    assertOcid(params);
    return this.http.get<SEACharacterSetEffect>(
      `${MapleStorySEACharacterClient.BASE}/character/set-effect`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_SET_EFFECT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/beauty-equipment

  /**
   * 헤어, 성형, 피부(Hair, face, and skin)를 조회한다.
   *
   * 믹스염색과 믹스 컬러렌즈 정보도 온다. 제로의 베타 모드와 엔젤릭버스터의 드레스업 모드 외형은
   * `additional_character_` 로 시작하는 필드에 따로 온다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 코디 카드에 헤어와 성형 이름을 표시할 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const beauty = await client.maplestorySEA.character.getBeautyEquipment({ ocid });
   * console.log(`헤어: ${beauty.character_hair.hair_name}`);
   * console.log(`성형: ${beauty.character_face.face_name}`);
   * ```
   */
  async getBeautyEquipment(params: OcidDateRequest): Promise<SEACharacterBeautyEquipment> {
    assertOcid(params);
    return this.http.get<SEACharacterBeautyEquipment>(
      `${MapleStorySEACharacterClient.BASE}/character/beauty-equipment`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_BEAUTY_EQUIPMENT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/android-equipment

  /**
   * 장착 안드로이드(Android)의 외형과 캐시 장비, 프리셋을 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 장착한 안드로이드의 이름과 등급을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const android = await client.maplestorySEA.character.getAndroidEquipment({ ocid });
   * console.log(`안드로이드: ${android.android_name} (${android.android_grade})`);
   * ```
   */
  async getAndroidEquipment(params: OcidDateRequest): Promise<SEACharacterAndroidEquipment> {
    assertOcid(params);
    return this.http.get<SEACharacterAndroidEquipment>(
      `${MapleStorySEACharacterClient.BASE}/character/android-equipment`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_ANDROID_EQUIPMENT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/pet-equipment

  /**
   * 장착 펫(Pets)과 펫 장비, 펫 스킬을 조회한다.
   *
   * 펫은 3마리까지 오고, 필드 이름이 `pet_1_`, `pet_2_`, `pet_3_` 으로 시작한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 첫 번째 펫의 이름을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const pet = await client.maplestorySEA.character.getPetEquipment({ ocid });
   * console.log(`펫1: ${pet.pet_1_name} (${pet.pet_1_nickname})`);
   * ```
   */
  async getPetEquipment(params: OcidDateRequest): Promise<SEACharacterPetEquipment> {
    assertOcid(params);
    return this.http.get<SEACharacterPetEquipment>(
      `${MapleStorySEACharacterClient.BASE}/character/pet-equipment`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_PET_EQUIPMENT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/skill

  /**
   * 전직 차수별 스킬(Skills)이나 하이퍼 스킬(Hyper Skills)의 레벨과 효과를 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   * @param params.character_skill_grade - 전직 차수 ("0"~"6", "1.5", "2.5") 또는 하이퍼 스킬 ("hyperpassive", "hyperactive")
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 전직 차수가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 4차 스킬 레벨을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const skill = await client.maplestorySEA.character.getSkill({
   *   ocid,
   *   character_skill_grade: '4',
   * });
   * for (const s of skill.character_skill) {
   *   console.log(`${s.skill_name} Lv.${s.skill_level}`);
   * }
   * ```
   */
  async getSkill(params: SEASkillRequest): Promise<SEACharacterSkill> {
    assertOcid(params);
    assertNonEmptyString(
      params.character_skill_grade,
      'character_skill_grade',
      "전직 차수('0'~'6', '1.5', '2.5')나 하이퍼 스킬('hyperpassive', 'hyperactive')을 문자열로 넣어 주세요.",
      'trim-truthy',
    );
    return this.http.get<SEACharacterSkill>(
      `${MapleStorySEACharacterClient.BASE}/character/skill`,
      {
        ocid: params.ocid,
        date: snapshotDate(params.date, SNAPSHOT),
        character_skill_grade: params.character_skill_grade,
      },
      SEA_CHARACTER_SKILL_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/link-skill

  /**
   * 장착한 링크 스킬(Link Skills)과 링크 스킬 프리셋, 내 링크 스킬을 조회한다.
   *
   * 내 링크 스킬(`character_owned_link_skill`)은 이 캐릭터가 주는 링크 스킬이다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 장착한 링크 스킬을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const link = await client.maplestorySEA.character.getLinkSkill({ ocid });
   * for (const s of link.character_link_skill) {
   *   console.log(`${s.skill_name} Lv.${s.skill_level}`);
   * }
   * ```
   */
  async getLinkSkill(params: OcidDateRequest): Promise<SEACharacterLinkSkill> {
    assertOcid(params);
    return this.http.get<SEACharacterLinkSkill>(
      `${MapleStorySEACharacterClient.BASE}/character/link-skill`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_LINK_SKILL_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/vmatrix

  /**
   * 5차 V매트릭스(V Matrix)에 장착한 V코어(Nodes)와 슬롯 정보를 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // V코어 강화 현황을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const vm = await client.maplestorySEA.character.getVMatrix({ ocid });
   * for (const core of vm.character_v_core_equipment) {
   *   console.log(`${core.v_core_name} Lv.${core.v_core_level} (${core.v_core_type})`);
   * }
   * ```
   */
  async getVMatrix(params: OcidDateRequest): Promise<SEACharacterVMatrix> {
    assertOcid(params);
    return this.http.get<SEACharacterVMatrix>(
      `${MapleStorySEACharacterClient.BASE}/character/vmatrix`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_VMATRIX_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/hexamatrix

  /**
   * 6차 HEXA 매트릭스에 장착한 HEXA 코어(HEXA Nodes)의 이름, 레벨, 종류를 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // HEXA 코어 강화 현황을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const hexa = await client.maplestorySEA.character.getHexaMatrix({ ocid });
   * for (const core of hexa.character_hexa_core_equipment ?? []) {
   *   console.log(`${core.hexa_core_name} Lv.${core.hexa_core_level} (${core.hexa_core_type})`);
   * }
   * ```
   */
  async getHexaMatrix(params: OcidDateRequest): Promise<SEACharacterHexaMatrix> {
    assertOcid(params);
    return this.http.get<SEACharacterHexaMatrix>(
      `${MapleStorySEACharacterClient.BASE}/character/hexamatrix`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_HEXAMATRIX_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/hexamatrix-stat

  /**
   * HEXA 매트릭스에 설정한 HEXA 스탯(HEXA Stats)의 메인 스탯과 서브 스탯을 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // HEXA 스탯 코어 I의 메인 스탯 레벨을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const stat = await client.maplestorySEA.character.getHexaMatrixStat({ ocid });
   * for (const core of stat.character_hexa_stat_core) {
   *   console.log(`${core.main_stat_name} Lv.${core.main_stat_level}`);
   * }
   * ```
   */
  async getHexaMatrixStat(params: OcidDateRequest): Promise<SEACharacterHexaMatrixStat> {
    assertOcid(params);
    return this.http.get<SEACharacterHexaMatrixStat>(
      `${MapleStorySEACharacterClient.BASE}/character/hexamatrix-stat`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_HEXAMATRIX_STAT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/character/dojang

  /**
   * 무릉도장(Mu Lung Garden) 최고 기록의 층수와 클리어 시간을 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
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
   * // 무릉도장 최고 기록을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const dojang = await client.maplestorySEA.character.getDojang({ ocid });
   * console.log(`최고 기록: ${dojang.dojang_best_floor}층 (${dojang.dojang_best_time}초)`);
   * ```
   */
  async getDojang(params: OcidDateRequest): Promise<SEACharacterDojang> {
    assertOcid(params);
    return this.http.get<SEACharacterDojang>(
      `${MapleStorySEACharacterClient.BASE}/character/dojang`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      SEA_CHARACTER_DOJANG_SHAPE,
    );
  }
}

const CLASS_EQUIPMENT_POTENTIAL_FIELDS = [
  'potential_option_grade',
  'additional_potential_option_grade',
  'potential_option_1',
  'potential_option_2',
  'potential_option_3',
  'additional_potential_option_1',
  'additional_potential_option_2',
  'additional_potential_option_3',
];

function hasEquipmentField(items: unknown, fields: readonly string[]): boolean {
  return (
    Array.isArray(items) &&
    items.some(
      (item: unknown) =>
        typeof item === 'object' &&
        item !== null &&
        fields.some((field) => Object.hasOwn(item, field)),
    )
  );
}
