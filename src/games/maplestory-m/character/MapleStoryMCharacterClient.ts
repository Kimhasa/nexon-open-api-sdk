import { assertNonEmptyString } from '../../../core/validation/input.js';
import { emitDeprecation } from '../../../core/deprecation/deprecation.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { MOcidRequest } from '../types.js';
import {
  M_CHARACTER_BASIC_SHAPE,
  M_CHARACTER_STAT_SHAPE,
  M_CHARACTER_HYPER_STAT_SHAPE,
  M_CHARACTER_GUILD_SHAPE,
  M_CHARACTER_ITEM_EQUIPMENT_SHAPE,
  M_CHARACTER_CASHITEM_EQUIPMENT_SHAPE,
  M_CHARACTER_SYMBOL_SHAPE,
  M_CHARACTER_SET_EFFECT_SHAPE,
  M_CHARACTER_ANDROID_EQUIPMENT_SHAPE,
  M_CHARACTER_JEWEL_SHAPE,
  M_CHARACTER_BEAUTY_EQUIPMENT_SHAPE,
  M_CHARACTER_PET_EQUIPMENT_SHAPE,
  M_CHARACTER_SKILL_EQUIPMENT_SHAPE,
  M_CHARACTER_LINK_SKILL_SHAPE,
  M_CHARACTER_VMATRIX_SHAPE,
  M_CHARACTER_HEXAMATRIX_SKILL_SHAPE,
  M_CHARACTER_HEXAMATRIX_STAT_SHAPE,
} from '../shapes.js';
import type {
  MCharacterBasic,
  MCharacterStat,
  MCharacterHyperStat,
  MCharacterGuild,
  MCharacterItemEquipment,
  MCharacterCashItemEquipment,
  MCharacterSymbolEquipment,
  MCharacterSetEffect,
  MCharacterAndroidEquipment,
  MCharacterJewel,
  MCharacterBeautyEquipment,
  MCharacterPetEquipment,
  MCharacterSkillEquipment,
  MCharacterLinkSkill,
  MCharacterVMatrix,
  MCharacterHexaMatrixSkill,
  MCharacterHexaMatrixStat,
} from './types.js';

// 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 TypeError 가 아니라
// 입력 안내(NexonBadRequestError)를 받도록 검증에서는 `params?.` 로 읽는다.
const OCID_HINT = 'maplestorym.getOcid()로 캐릭터 식별자를 조회해 주세요.';

/**
 * 메이플스토리M 캐릭터 정보. 스탯, 장비, 심볼, 쥬얼, 스킬, V매트릭스, HEXA매트릭스 등을 조회한다.
 *
 * 날짜를 넣지 않고 현재 데이터를 조회한다. 게임에서 바뀐 내용은 평균 10분 뒤에 조회된다.
 * 값이 게임과 다르면 게임에 다시 접속한 뒤 조회한다.
 *
 * @example
 * ```ts
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
 *
 * const basic = await client.maplestorym.character.getBasic({ ocid });
 * const stat = await client.maplestorym.character.getStat({ ocid });
 * ```
 */
export class MapleStoryMCharacterClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorym/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 캐릭터 기본 정보(레벨, 직업, 월드, 최근 접속 일시, 외형 이미지)를 조회한다.
   *
   * 버프나 아이템 사용으로 적용된 효과 때문에 경험치나 레벨이 게임 화면과 다를 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 캐릭터 검색 사이트의 프로필 카드를 만들 때
   * const basic = await client.maplestorym.character.getBasic({ ocid });
   * console.log(basic.character_name, basic.character_level);
   * ```
   */
  async getBasic(params: MOcidRequest): Promise<MCharacterBasic> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterBasic>(
      `${MapleStoryMCharacterClient.BASE}/character/basic`,
      { ocid: params.ocid },
      M_CHARACTER_BASIC_SHAPE,
    );
  }

  /**
   * 캐릭터 스탯(스탯 이름과 값 목록)을 조회한다.
   *
   * 아이템 착용, 강화, 버프로 적용된 효과 때문에 스탯 값이 게임 화면과 다를 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 스탯 이름과 값을 표로 보여 줄 때
   * const stat = await client.maplestorym.character.getStat({ ocid });
   * for (const s of stat.stat) {
   *   console.log(`${s.stat_name}: ${s.stat_value}`);
   * }
   * ```
   */
  async getStat(params: MOcidRequest): Promise<MCharacterStat> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterStat>(
      `${MapleStoryMCharacterClient.BASE}/character/stat`,
      { ocid: params.ocid },
      M_CHARACTER_STAT_SHAPE,
    );
  }

  /**
   * 하이퍼 스탯(프리셋별 스탯 레벨과 상승량)을 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 지금 쓰는 하이퍼 스탯 프리셋을 보여 줄 때
   * const hyperStat = await client.maplestorym.character.getHyperStat({ ocid });
   * console.log(`프리셋 ${hyperStat.use_preset_no} 사용 중`);
   * ```
   */
  async getHyperStat(params: MOcidRequest): Promise<MCharacterHyperStat> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterHyperStat>(
      `${MapleStoryMCharacterClient.BASE}/character/hyper-stat`,
      { ocid: params.ocid },
      M_CHARACTER_HYPER_STAT_SHAPE,
    );
  }

  /**
   * 캐릭터가 가입한 길드 이름을 조회한다.
   *
   * 길드 레벨이나 길드원은 `guild.getId()` 로 길드 식별자를 얻은 뒤 `guild.getBasic()` 으로 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 프로필 카드에 가입한 길드를 함께 적을 때
   * const guild = await client.maplestorym.character.getGuild({ ocid });
   * console.log(`길드: ${guild.guild_name || '없음'}`);
   * ```
   */
  async getGuild(params: MOcidRequest): Promise<MCharacterGuild> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterGuild>(
      `${MapleStoryMCharacterClient.BASE}/character/guild`,
      { ocid: params.ocid },
      M_CHARACTER_GUILD_SHAPE,
    );
  }

  /**
   * 장착 장비(프리셋 포함, 캐시 아이템 제외)를 조회한다.
   *
   * 장비마다 스타포스, 잠재능력, 에디셔널 잠재능력, 소울, 마스터리가 함께 온다.
   * 프리셋 정보가 비어 있으면 게임에서 그 프리셋을 선택했다가 다른 프리셋으로 바꾼 뒤 다시 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 부위별 장착 장비 목록을 보여 줄 때
   * const equip = await client.maplestorym.character.getItemEquipment({ ocid });
   * for (const item of equip.item_equipment) {
   *   console.log(`${item.item_equipment_slot_name}: ${item.item_name}`);
   * }
   * ```
   */
  async getItemEquipment(params: MOcidRequest): Promise<MCharacterItemEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterItemEquipment>(
      `${MapleStoryMCharacterClient.BASE}/character/item-equipment`,
      { ocid: params.ocid },
      M_CHARACTER_ITEM_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착 중인 캐시 아이템(코디, 프리셋 포함)을 조회한다.
   *
   * 엔젤릭버스터는 드레스 업 모드의 코디도 함께 온다.
   * 프리셋 정보가 비어 있으면 게임에서 그 프리셋을 선택했다가 다른 프리셋으로 바꾼 뒤 다시 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 코디 공유 사이트에 부위별 코디를 적을 때
   * const cash = await client.maplestorym.character.getCashItemEquipment({ ocid });
   * for (const item of cash.cash_item_equipment) {
   *   console.log(`${item.cash_item_equipment_slot_name}: ${item.cash_item_name}`);
   * }
   * ```
   */
  async getCashItemEquipment(params: MOcidRequest): Promise<MCharacterCashItemEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterCashItemEquipment>(
      `${MapleStoryMCharacterClient.BASE}/character/cashitem-equipment`,
      { ocid: params.ocid },
      M_CHARACTER_CASHITEM_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착한 심볼(아케인심볼, 어센틱심볼)의 레벨, 성장치, 옵션을 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 심볼 성장 현황을 한눈에 보여 줄 때
   * const symbol = await client.maplestorym.character.getSymbol({ ocid });
   * for (const s of [...symbol.arcane_symbol, ...symbol.authentic_symbol]) {
   *   console.log(`${s.symbol_name} Lv.${s.symbol_level}`);
   * }
   * ```
   */
  async getSymbol(params: MOcidRequest): Promise<MCharacterSymbolEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterSymbolEquipment>(
      `${MapleStoryMCharacterClient.BASE}/character/symbol`,
      { ocid: params.ocid },
      M_CHARACTER_SYMBOL_SHAPE,
    );
  }

  /**
   * 적용 중인 세트 효과를 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 착용 중인 세트와 세트 아이템 수를 보여 줄 때
   * const setEffect = await client.maplestorym.character.getSetEffect({ ocid });
   * for (const s of setEffect.set_info) {
   *   console.log(`${s.set_name} (${s.set_count}세트)`);
   * }
   * ```
   */
  async getSetEffect(params: MOcidRequest): Promise<MCharacterSetEffect> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterSetEffect>(
      `${MapleStoryMCharacterClient.BASE}/character/set-effect`,
      { ocid: params.ocid },
      M_CHARACTER_SET_EFFECT_SHAPE,
    );
  }

  /**
   * 장착한 안드로이드와 기계 심장(프리셋 포함)을 조회한다.
   *
   * 프리셋 정보가 비어 있으면 게임에서 그 프리셋을 선택했다가 다른 프리셋으로 바꾼 뒤 다시 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 장착한 안드로이드의 이름과 등급을 보여 줄 때
   * const android = await client.maplestorym.character.getAndroidEquipment({ ocid });
   * console.log(`${android.android_equipment.android_name} (${android.android_equipment.android_grade})`);
   * ```
   */
  async getAndroidEquipment(params: MOcidRequest): Promise<MCharacterAndroidEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterAndroidEquipment>(
      `${MapleStoryMCharacterClient.BASE}/character/android-equipment`,
      { ocid: params.ocid },
      M_CHARACTER_ANDROID_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착한 쥬얼(페이지별 쥬얼과 쥬얼 세트 옵션)을 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 모든 페이지의 쥬얼을 등급, 옵션과 함께 나열할 때
   * const jewel = await client.maplestorym.character.getJewel({ ocid });
   * for (const j of jewel.jewel_equipment.flatMap((page) => page.jewel_info)) {
   *   console.log(`${j.jewel_name} (${j.jewel_grade}): ${j.jewel_option}`);
   * }
   * ```
   */
  async getJewel(params: MOcidRequest): Promise<MCharacterJewel> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterJewel>(
      `${MapleStoryMCharacterClient.BASE}/character/jewel`,
      { ocid: params.ocid },
      M_CHARACTER_JEWEL_SHAPE,
    );
  }

  /**
   * 캐릭터의 헤어, 성형, 피부를 조회한다.
   *
   * 엔젤릭버스터는 드레스 업 모드의 헤어, 성형, 피부도 함께 온다.
   * 2024년 5월 2일 이후 데이터를 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 코디 공유 사이트에 헤어 이름을 적을 때
   * const beauty = await client.maplestorym.character.getBeautyEquipment({ ocid });
   * console.log(`헤어: ${beauty.character_hair.hair_name}`);
   * ```
   */
  async getBeautyEquipment(params: MOcidRequest): Promise<MCharacterBeautyEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterBeautyEquipment>(
      `${MapleStoryMCharacterClient.BASE}/character/beauty-equipment`,
      { ocid: params.ocid },
      M_CHARACTER_BEAUTY_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착한 펫(최대 3마리)의 이름, 원더 펫 종류, 마법의 시간과 창작 펫 세트 정보를 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 첫 번째 펫의 이름과 원더 펫 종류를 보여 줄 때
   * const pet = await client.maplestorym.character.getPetEquipment({ ocid });
   * console.log(`펫1: ${pet.pet_1_name} (${pet.pet_1_pet_type})`);
   * ```
   */
  async getPetEquipment(params: MOcidRequest): Promise<MCharacterPetEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterPetEquipment>(
      `${MapleStoryMCharacterClient.BASE}/character/pet-equipment`,
      { ocid: params.ocid },
      M_CHARACTER_PET_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 캐릭터가 장착 중인 스킬과 스킬 프리셋을 조회한다.
   *
   * 팬텀의 탤런트 오브 팬텀시프 스킬과 시아의 스텔라 메모라이즈 스킬도 함께 온다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 장착한 스킬 이름을 나열할 때
   * const skill = await client.maplestorym.character.getSkillEquipment({ ocid });
   * for (const s of skill.skill.equipment_skill) {
   *   console.log(s.skill_name);
   * }
   * ```
   */
  async getSkillEquipment(params: MOcidRequest): Promise<MCharacterSkillEquipment> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterSkillEquipment>(
      `${MapleStoryMCharacterClient.BASE}/character/skill-equipment`,
      { ocid: params.ocid },
      M_CHARACTER_SKILL_EQUIPMENT_SHAPE,
    );
  }

  /**
   * 장착한 링크 스킬(프리셋별)을 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 모든 프리셋의 링크 스킬을 나열할 때
   * const link = await client.maplestorym.character.getLinkSkill({ ocid });
   * for (const s of link.link_skill.flatMap((preset) => preset.link_skill_info)) {
   *   console.log(s.skill_name);
   * }
   * ```
   */
  async getLinkSkill(params: MOcidRequest): Promise<MCharacterLinkSkill> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterLinkSkill>(
      `${MapleStoryMCharacterClient.BASE}/character/link-skill`,
      { ocid: params.ocid },
      M_CHARACTER_LINK_SKILL_SHAPE,
    );
  }

  /**
   * V매트릭스의 V코어(코어 레벨, 스킬, 코어 점수)를 조회한다.
   *
   * 2026년 7월 9일 이후 데이터를 조회할 수 있다. 값이 올바르지 않으면 게임에 접속한 뒤 다시 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // V코어 강화 현황을 보여 줄 때
   * const vmatrix = await client.maplestorym.character.getVMatrix({ ocid });
   * for (const core of vmatrix.character_v_core_equipment) {
   *   console.log(`${core.vcore_type} Lv.${core.vcore_level}`);
   * }
   * ```
   */
  async getVMatrix(params: MOcidRequest): Promise<MCharacterVMatrix> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    const response = await this.http.get<MCharacterVMatrix>(
      `${MapleStoryMCharacterClient.BASE}/character/vmatrix`,
      { ocid: params.ocid },
      M_CHARACTER_VMATRIX_SHAPE,
    );

    const cores = response?.character_v_core_equipment;
    const legacyFields = [
      'slot_id',
      'slot_level',
      'vcore_name',
      'vcore_skill_name_1',
      'vcore_skill_name_2',
      'vcore_skill_name_3',
    ];
    if (
      Array.isArray(cores) &&
      cores.some((core) => core && legacyFields.some((field) => Object.hasOwn(core, field)))
    ) {
      emitDeprecation(
        'MVCoreEquipment.legacyFields',
        'V코어의 슬롯과 코어 이름 필드는 현재 포털 스펙에서 제거되었습니다. 스킬 이름은 vcore_skill_name1~4를 사용해 주세요.',
      );
    }
    return response;
  }

  /**
   * HEXA매트릭스 스킬(슬롯 레벨, 스킬 타입)을 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // HEXA매트릭스 스킬의 강화 현황을 보여 줄 때
   * const hexa = await client.maplestorym.character.getHexaMatrixSkill({ ocid });
   * for (const core of hexa.hexamatrix_skill) {
   *   console.log(`${core.skill_name} Lv.${core.slot_level}`);
   * }
   * ```
   */
  async getHexaMatrixSkill(params: MOcidRequest): Promise<MCharacterHexaMatrixSkill> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterHexaMatrixSkill>(
      `${MapleStoryMCharacterClient.BASE}/character/hexamatrix-skill`,
      { ocid: params.ocid },
      M_CHARACTER_HEXAMATRIX_SKILL_SHAPE,
    );
  }

  /**
   * HEXA매트릭스의 HEXA 스탯(메인 스탯과 서브 스탯의 강화 레벨)을 조회한다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // HEXA 스탯의 메인 스탯 레벨을 보여 줄 때
   * const hexaStat = await client.maplestorym.character.getHexaMatrixStat({ ocid });
   * for (const core of hexaStat.hexamatrix_stat.flatMap((slot) => slot.stat_info)) {
   *   console.log(`${core.main_stat} Lv.${core.main_stat_level}`);
   * }
   * ```
   */
  async getHexaMatrixStat(params: MOcidRequest): Promise<MCharacterHexaMatrixStat> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MCharacterHexaMatrixStat>(
      `${MapleStoryMCharacterClient.BASE}/character/hexamatrix-stat`,
      { ocid: params.ocid },
      M_CHARACTER_HEXAMATRIX_STAT_SHAPE,
    );
  }
}
