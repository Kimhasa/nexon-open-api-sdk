import { assertOneOf } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { formatTaiwanDate, ocidDateParams } from '../query-params.js';
import type { TWFormatQueryDate } from '../query-params.js';
import {
  TW_CHARACTER_BASIC_SHAPE,
  TW_CHARACTER_POPULARITY_SHAPE,
  TW_CHARACTER_STAT_SHAPE,
  TW_CHARACTER_HYPER_STAT_SHAPE,
  TW_CHARACTER_PROPENSITY_SHAPE,
  TW_CHARACTER_ABILITY_SHAPE,
  TW_CHARACTER_ITEM_EQUIPMENT_SHAPE,
  TW_CHARACTER_CASHITEM_EQUIPMENT_SHAPE,
  TW_CHARACTER_SYMBOL_EQUIPMENT_SHAPE,
  TW_CHARACTER_SET_EFFECT_SHAPE,
  TW_CHARACTER_BEAUTY_EQUIPMENT_SHAPE,
  TW_CHARACTER_ANDROID_EQUIPMENT_SHAPE,
  TW_CHARACTER_PET_EQUIPMENT_SHAPE,
  TW_CHARACTER_SKILL_SHAPE,
  TW_CHARACTER_LINK_SKILL_SHAPE,
  TW_CHARACTER_VMATRIX_SHAPE,
  TW_CHARACTER_HEXAMATRIX_SHAPE,
  TW_CHARACTER_HEXAMATRIX_STAT_SHAPE,
  TW_CHARACTER_DOJANG_SHAPE,
  TW_CHARACTER_FAMILIAR_SHAPE,
} from '../shapes.js';
import type { TWOcidDateRequest } from '../types.js';
import { TW_SKILL_GRADES } from './types.js';
import type {
  TWCharacterBasic,
  TWCharacterPopularity,
  TWCharacterStat,
  TWCharacterHyperStat,
  TWCharacterPropensity,
  TWCharacterAbility,
  TWCharacterItemEquipment,
  TWCharacterCashItemEquipment,
  TWCharacterSymbolEquipment,
  TWCharacterSetEffect,
  TWCharacterBeautyEquipment,
  TWCharacterAndroidEquipment,
  TWCharacterPetEquipment,
  TWCharacterSkill,
  TWCharacterLinkSkill,
  TWCharacterVMatrix,
  TWCharacterHexaMatrix,
  TWCharacterHexaMatrixStat,
  TWCharacterDojang,
  TWCharacterFamiliar,
  TWSkillRequest,
} from './types.js';

const FIRST_SNAPSHOT_DATE = '2025-10-15';

/**
 * MapleStoryTaiwan 캐릭터 정보: 스탯, 장비, 심볼, 스킬, 무릉도장(武陵道場), 패밀리어(萌獸) 등.
 *
 * 캐릭터 식별자(ocid)로 조회한다. 2025년 10월 15일 데이터부터 조회할 수 있고, 날짜는 대만 시간(UTC+8) 기준이다.
 */
export class MapleStoryTWCharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorytw/v1';

  constructor(
    private readonly http: HttpClient,
    // 0.2.0 에서 필수였던 인자다. 두 인자로 만든 기존 코드가 계속 동작하도록 선택 인자로 남긴다
    private readonly formatDate: TWFormatQueryDate = formatTaiwanDate,
  ) {}

  /**
   * 캐릭터 기본 정보(基本資訊)로 레벨, 직업, 월드, 소속 길드, 외형 이미지를 조회한다.
   *
   * 외형 이미지 주소에 쿼리 파라미터를 붙이면 동작과 표정을 바꿀 수 있다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const basic = await client.maplestoryTW.character.getBasic({ ocid });
   * console.log(basic.character_name, basic.character_level);
   * ```
   */
  async getBasic(params: TWOcidDateRequest): Promise<TWCharacterBasic> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterBasic>(
      `${MapleStoryTWCharacterClient.BASE}/character/basic`,
      query,
      TW_CHARACTER_BASIC_SHAPE,
    );
  }

  /**
   * 캐릭터 인기도(名聲)를 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const pop = await client.maplestoryTW.character.getPopularity({ ocid });
   * console.log(`인기도: ${pop.popularity}`);
   * ```
   */
  async getPopularity(params: TWOcidDateRequest): Promise<TWCharacterPopularity> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterPopularity>(
      `${MapleStoryTWCharacterClient.BASE}/character/popularity`,
      query,
      TW_CHARACTER_POPULARITY_SHAPE,
    );
  }

  /**
   * 캐릭터 정보창의 스탯(종합 능력치, 綜合能力值)을 조회한다.
   *
   * 스탯 이름과 값의 목록으로 온다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const stat = await client.maplestoryTW.character.getStat({ ocid });
   * for (const s of stat.final_stat) {
   *   console.log(`${s.stat_name}: ${s.stat_value}`);
   * }
   * ```
   */
  async getStat(params: TWOcidDateRequest): Promise<TWCharacterStat> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterStat>(
      `${MapleStoryTWCharacterClient.BASE}/character/stat`,
      query,
      TW_CHARACTER_STAT_SHAPE,
    );
  }

  /**
   * 하이퍼 스탯(極限屬性)의 프리셋별 레벨과 상승량, 남은 포인트를 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const hyper = await client.maplestoryTW.character.getHyperStat({ ocid });
   * console.log(`사용 프리셋: ${hyper.use_preset_no}`);
   * for (const s of hyper.hyper_stat_preset_1) {
   *   console.log(`${s.stat_type} Lv.${s.stat_level}: ${s.stat_increase}`);
   * }
   * ```
   */
  async getHyperStat(params: TWOcidDateRequest): Promise<TWCharacterHyperStat> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterHyperStat>(
      `${MapleStoryTWCharacterClient.BASE}/character/hyper-stat`,
      query,
      TW_CHARACTER_HYPER_STAT_SHAPE,
    );
  }

  /**
   * 성향(性向) 6종의 레벨을 조회한다.
   *
   * 카리스마, 감성, 통찰력, 의지, 손재주, 매력의 레벨이 들어 있다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const prop = await client.maplestoryTW.character.getPropensity({ ocid });
   * console.log(`카리스마: ${prop.charisma_level}, 매력: ${prop.charm_level}`);
   * ```
   */
  async getPropensity(params: TWOcidDateRequest): Promise<TWCharacterPropensity> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterPropensity>(
      `${MapleStoryTWCharacterClient.BASE}/character/propensity`,
      query,
      TW_CHARACTER_PROPENSITY_SHAPE,
    );
  }

  /**
   * 어빌리티(能力)의 등급과 옵션, 프리셋, 보유 명성치를 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const ability = await client.maplestoryTW.character.getAbility({ ocid });
   * console.log(`등급: ${ability.ability_grade}`);
   * for (const a of ability.ability_info) {
   *   console.log(`${a.ability_value} (${a.ability_grade})`);
   * }
   * ```
   */
  async getAbility(params: TWOcidDateRequest): Promise<TWCharacterAbility> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterAbility>(
      `${MapleStoryTWCharacterClient.BASE}/character/ability`,
      query,
      TW_CHARACTER_ABILITY_SHAPE,
    );
  }

  /**
   * 장비창에 장착한 장비(已裝備道具)와 장비 프리셋, 칭호를 조회한다.
   *
   * 장비마다 스타포스, 잠재능력, 에디셔널 잠재능력, 추가 옵션이 함께 온다.
   * 캐시 장비는 빠져 있으므로 `getCashItemEquipment()` 로 따로 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const equip = await client.maplestoryTW.character.getItemEquipment({ ocid });
   * for (const item of equip.item_equipment) {
   *   console.log(`[${item.item_equipment_part}] ${item.item_name} ★${item.starforce}`);
   * }
   * ```
   */
  async getItemEquipment(params: TWOcidDateRequest): Promise<TWCharacterItemEquipment> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterItemEquipment>(
      `${MapleStoryTWCharacterClient.BASE}/character/item-equipment`,
      query,
      TW_CHARACTER_ITEM_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 코디에 쓰는 캐시 장비(已裝備現金道具)와 캐시 장비 프리셋을 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const cash = await client.maplestoryTW.character.getCashItemEquipment({ ocid });
   * for (const item of cash.cash_item_equipment_base) {
   *   console.log(`[${item.cash_item_equipment_part}] ${item.cash_item_name}`);
   * }
   * ```
   */
  async getCashItemEquipment(params: TWOcidDateRequest): Promise<TWCharacterCashItemEquipment> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterCashItemEquipment>(
      `${MapleStoryTWCharacterClient.BASE}/character/cashitem-equipment`,
      query,
      TW_CHARACTER_CASHITEM_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착한 심볼(符文)의 레벨과 성장치, 증가 스탯을 조회한다.
   *
   * 아케인심볼과 어센틱심볼이 함께 온다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const symbols = await client.maplestoryTW.character.getSymbolEquipment({ ocid });
   * for (const s of symbols.symbol) {
   *   console.log(`${s.symbol_name} Lv.${s.symbol_level} (${s.symbol_force})`);
   * }
   * ```
   */
  async getSymbolEquipment(params: TWOcidDateRequest): Promise<TWCharacterSymbolEquipment> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterSymbolEquipment>(
      `${MapleStoryTWCharacterClient.BASE}/character/symbol-equipment`,
      query,
      TW_CHARACTER_SYMBOL_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 적용 중인 세트 효과(套裝效果)를 조회한다.
   *
   * 세트 이름, 착용한 세트 장비 수, 세트 효과 옵션이 온다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const effect = await client.maplestoryTW.character.getSetEffect({ ocid });
   * for (const set of effect.set_effect) {
   *   console.log(`${set.set_name} (${set.total_set_count}세트)`);
   * }
   * ```
   */
  async getSetEffect(params: TWOcidDateRequest): Promise<TWCharacterSetEffect> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterSetEffect>(
      `${MapleStoryTWCharacterClient.BASE}/character/set-effect`,
      query,
      TW_CHARACTER_SET_EFFECT_SHAPE,
    );
  }

  /**
   * 헤어, 성형, 피부(髮型、臉型與膚色)를 조회한다.
   *
   * 믹스염색과 믹스 컬러렌즈 정보도 온다. 제로의 베타 모드와 엔젤릭버스터의 드레스업 모드 외형은
   * `additional_character_` 로 시작하는 필드에 따로 온다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const beauty = await client.maplestoryTW.character.getBeautyEquipment({ ocid });
   * console.log(`헤어: ${beauty.character_hair.hair_name}`);
   * console.log(`성형: ${beauty.character_face.face_name}`);
   * ```
   */
  async getBeautyEquipment(params: TWOcidDateRequest): Promise<TWCharacterBeautyEquipment> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterBeautyEquipment>(
      `${MapleStoryTWCharacterClient.BASE}/character/beauty-equipment`,
      query,
      TW_CHARACTER_BEAUTY_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착 안드로이드(機器人)의 외형과 캐시 장비, 프리셋을 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const android = await client.maplestoryTW.character.getAndroidEquipment({ ocid });
   * console.log(`안드로이드: ${android.android_name} (${android.android_grade})`);
   * ```
   */
  async getAndroidEquipment(params: TWOcidDateRequest): Promise<TWCharacterAndroidEquipment> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterAndroidEquipment>(
      `${MapleStoryTWCharacterClient.BASE}/character/android-equipment`,
      query,
      TW_CHARACTER_ANDROID_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착 펫(寵物)과 펫 장비, 펫 스킬, 펫 잠재능력을 조회한다.
   *
   * 펫은 3마리까지 오고, 필드 이름이 `pet_1_`, `pet_2_`, `pet_3_` 으로 시작한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const pet = await client.maplestoryTW.character.getPetEquipment({ ocid });
   * console.log(`펫1: ${pet.pet_1_name} (${pet.pet_1_nickname})`);
   * ```
   */
  async getPetEquipment(params: TWOcidDateRequest): Promise<TWCharacterPetEquipment> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterPetEquipment>(
      `${MapleStoryTWCharacterClient.BASE}/character/pet-equipment`,
      query,
      TW_CHARACTER_PET_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 전직 차수별 스킬(技能)이나 하이퍼 스킬(超技能)의 레벨과 효과를 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   * @param params.character_skill_grade - 전직 차수 ("0"~"6", "1.5", "2.5") 또는 하이퍼 스킬 ("hyperpassive", "hyperactive")
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 전직 차수가 목록에 없는 값일 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const skill = await client.maplestoryTW.character.getSkill({
   *   ocid,
   *   character_skill_grade: '4',
   * });
   * for (const s of skill.character_skill) {
   *   console.log(`${s.skill_name} Lv.${s.skill_level}`);
   * }
   * ```
   */
  async getSkill(params: TWSkillRequest): Promise<TWCharacterSkill> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    assertOneOf(params.character_skill_grade, TW_SKILL_GRADES, 'character_skill_grade');
    return this.http.get<TWCharacterSkill>(
      `${MapleStoryTWCharacterClient.BASE}/character/skill`,
      { ...query, character_skill_grade: params.character_skill_grade },
      TW_CHARACTER_SKILL_SHAPE,
    );
  }

  /**
   * 장착한 링크 스킬(連結技能)과 링크 스킬 프리셋, 내 링크 스킬을 조회한다.
   *
   * 내 링크 스킬(`character_owned_link_skill`)은 이 캐릭터가 주는 링크 스킬이다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const link = await client.maplestoryTW.character.getLinkSkill({ ocid });
   * for (const s of link.character_link_skill) {
   *   console.log(`${s.skill_name} Lv.${s.skill_level}`);
   * }
   * ```
   */
  async getLinkSkill(params: TWOcidDateRequest): Promise<TWCharacterLinkSkill> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterLinkSkill>(
      `${MapleStoryTWCharacterClient.BASE}/character/link-skill`,
      query,
      TW_CHARACTER_LINK_SKILL_SHAPE,
    );
  }

  /**
   * 5차 V매트릭스(V 矩陣)에 장착한 V코어(V 核心)와 슬롯 정보를 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const vm = await client.maplestoryTW.character.getVMatrix({ ocid });
   * for (const core of vm.character_v_core_equipment) {
   *   console.log(`${core.v_core_name} Lv.${core.v_core_level} (${core.v_core_type})`);
   * }
   * ```
   */
  async getVMatrix(params: TWOcidDateRequest): Promise<TWCharacterVMatrix> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterVMatrix>(
      `${MapleStoryTWCharacterClient.BASE}/character/vmatrix`,
      query,
      TW_CHARACTER_VMATRIX_SHAPE,
    );
  }

  /**
   * 6차 HEXA 매트릭스에 장착한 HEXA 코어(HEXA 核心)의 이름, 레벨, 종류를 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const hexa = await client.maplestoryTW.character.getHexaMatrix({ ocid });
   * for (const core of hexa.character_hexa_core_equipment ?? []) {
   *   console.log(`${core.hexa_core_name} Lv.${core.hexa_core_level} (${core.hexa_core_type})`);
   * }
   * ```
   */
  async getHexaMatrix(params: TWOcidDateRequest): Promise<TWCharacterHexaMatrix> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterHexaMatrix>(
      `${MapleStoryTWCharacterClient.BASE}/character/hexamatrix`,
      query,
      TW_CHARACTER_HEXAMATRIX_SHAPE,
    );
  }

  /**
   * HEXA 매트릭스에 설정한 HEXA 스탯(HEXA 屬性)의 메인 스탯과 서브 스탯을 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const stat = await client.maplestoryTW.character.getHexaMatrixStat({ ocid });
   * for (const core of stat.character_hexa_stat_core) {
   *   console.log(`${core.main_stat_name} Lv.${core.main_stat_level}`);
   * }
   * ```
   */
  async getHexaMatrixStat(params: TWOcidDateRequest): Promise<TWCharacterHexaMatrixStat> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterHexaMatrixStat>(
      `${MapleStoryTWCharacterClient.BASE}/character/hexamatrix-stat`,
      query,
      TW_CHARACTER_HEXAMATRIX_STAT_SHAPE,
    );
  }

  /**
   * 무릉도장(武陵道場) 최고 기록의 층수와 클리어 시간을 조회한다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const dojang = await client.maplestoryTW.character.getDojang({ ocid });
   * console.log(`최고 기록: ${dojang.dojang_best_floor}층 (${dojang.dojang_best_time}초)`);
   * ```
   */
  async getDojang(params: TWOcidDateRequest): Promise<TWCharacterDojang> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterDojang>(
      `${MapleStoryTWCharacterClient.BASE}/character/dojang`,
      query,
      TW_CHARACTER_DOJANG_SHAPE,
    );
  }

  /**
   * 패밀리어(萌獸)와 패밀리어 연결 슬롯을 조회한다.
   *
   * 대만 서버에만 있는 조회다.
   *
   * 2025년 10월 15일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-15부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-15부터 어제까지의 범위를 벗어났을 때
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
   * // 패밀리어 정보를 보여 줄 때
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const result = await client.maplestoryTW.character.getFamiliar({ ocid });
   * ```
   */
  async getFamiliar(params: TWOcidDateRequest): Promise<TWCharacterFamiliar> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWCharacterFamiliar>(
      `${MapleStoryTWCharacterClient.BASE}/character/familiar`,
      query,
      TW_CHARACTER_FAMILIAR_SHAPE,
    );
  }
}
