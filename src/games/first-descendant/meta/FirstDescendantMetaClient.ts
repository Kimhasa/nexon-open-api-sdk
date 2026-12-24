import { assertOneOf } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { TFD_LANGUAGE_CODES } from '../types.js';
import type { TfdLanguageCode } from '../types.js';
import type {
  TfdAcquisitionDetailMeta,
  TfdAdaptLevelMeta,
  TfdAmorphousRewardMeta,
  TfdArcheTuningBoardGroupMeta,
  TfdArcheTuningBoardMeta,
  TfdArcheTuningNodeMeta,
  TfdCollectibleItemMeta,
  TfdConsumableMaterialMeta,
  TfdCoreSlotMeta,
  TfdCoreTypeMeta,
  TfdCustomizingItemMeta,
  TfdDescendantGroupMeta,
  TfdDescendantLevelDetailMeta,
  TfdDescendantMeta,
  TfdExternalComponentMeta,
  TfdFellowLevelDetailMeta,
  TfdFellowMeta,
  TfdMasteryRankLevelDetailMeta,
  TfdMedalMeta,
  TfdModuleMeta,
  TfdNodeItemMeta,
  TfdNodeSocketTypeMeta,
  TfdReactorMeta,
  TfdResearchMeta,
  TfdRewardMeta,
  TfdStatMeta,
  TfdTierMeta,
  TfdTitleMeta,
  TfdVehicleMeta,
  TfdVoidBattleMeta,
  TfdWeaponMeta,
  TfdWeaponTypeMeta,
} from './types.js';
import {
  TFD_ACQUISITION_DETAIL_META_SHAPE,
  TFD_ARCHE_TUNING_NODE_META_SHAPE,
  TFD_COLLECTIBLE_ITEM_META_SHAPE,
  TFD_CONSUMABLE_MATERIAL_META_SHAPE,
  TFD_CORE_TYPE_META_SHAPE,
  TFD_CUSTOMIZING_ITEM_META_SHAPE,
  TFD_DESCENDANT_META_SHAPE,
  TFD_DESCENDANT_GROUP_META_SHAPE,
  TFD_EXTERNAL_COMPONENT_META_SHAPE,
  TFD_FELLOW_META_SHAPE,
  TFD_MEDAL_META_SHAPE,
  TFD_MODULE_META_SHAPE,
  TFD_NODE_ITEM_META_SHAPE,
  TFD_NODE_SOCKET_TYPE_META_SHAPE,
  TFD_REACTOR_META_SHAPE,
  TFD_RESEARCH_META_SHAPE,
  TFD_REWARD_META_SHAPE,
  TFD_STAT_META_SHAPE,
  TFD_TIER_META_SHAPE,
  TFD_TITLE_META_SHAPE,
  TFD_VEHICLE_META_SHAPE,
  TFD_VOID_BATTLE_META_SHAPE,
  TFD_WEAPON_META_SHAPE,
  TFD_WEAPON_TYPE_META_SHAPE,
  TFD_ADAPT_LEVEL_META_SHAPE,
  TFD_AMORPHOUS_REWARD_META_SHAPE,
  TFD_ARCHE_TUNING_BOARD_META_SHAPE,
  TFD_ARCHE_TUNING_BOARD_GROUP_META_SHAPE,
  TFD_CORE_SLOT_META_SHAPE,
  TFD_DESCENDANT_LEVEL_DETAIL_META_SHAPE,
  TFD_FELLOW_LEVEL_DETAIL_META_SHAPE,
  TFD_MASTERY_RANK_LEVEL_DETAIL_META_SHAPE,
} from './shapes.js';

const LANGUAGE_CODE_HINT = '언어 코드는 대소문자를 구분합니다.';

/**
 * 계승자, 무기, 모듈 같은 게임 도감의 이름, 이미지, 능력치를 조회하는 클라이언트.
 *
 * 장착 정보와 리더보드에는 계승자와 장비가 번호로 오므로, 도감에서 같은 번호를 찾아 이름과 이미지로 바꾼다.
 * 모든 도감은 항목 전체를 담은 배열로 온다. 2 MB가 넘는 파일도 있으므로 받은 결과를 캐시해 두고 다시 쓴다.
 * 언어를 고를 수 있는 도감은 언어를 생략하면 한국어(`ko`)로 온다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * const descendants = await client.firstDescendant.meta.getDescendant('en');
 * const byId = new Map(descendants.map((d) => [d.descendant_id, d]));
 * ```
 */
export class FirstDescendantMetaClient {
  private static readonly BASE = 'https://open.api.nexon.com/static/tfd/meta';

  constructor(private readonly http: HttpClient) {}

  // 언어를 고르는 도감 (/static/tfd/meta/{language_code}/...)

  /**
   * 소비 아이템 획득처의 번호와 이름을 조회한다.
   *
   * 소비 아이템 도감의 `acquisition_detail` 에 담긴 번호를 이름으로 바꿀 때 쓴다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 재료 검색기에서 재료를 얻는 곳을 이름으로 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getAcquisitionDetail('ko');
   * if (entry) console.log(entry.acquisition_detail_id, entry.acquisition_detail_name);
   * ```
   */
  async getAcquisitionDetail(
    languageCode: TfdLanguageCode = 'ko',
  ): Promise<TfdAcquisitionDetailMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdAcquisitionDetailMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/acquisition-detail.json`,
      undefined,
      TFD_ACQUISITION_DETAIL_META_SHAPE,
    );
  }

  /**
   * 아르케 조율 노드의 이름, 등급, 필요 포인트, 효과를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 아르케 조율 계산기에서 노드 효과를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getArcheTuningNode('ko');
   * if (entry) console.log(entry.node_name, entry.node_effect);
   * ```
   */
  async getArcheTuningNode(
    languageCode: TfdLanguageCode = 'ko',
  ): Promise<TfdArcheTuningNodeMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdArcheTuningNodeMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/arche-tuning-node.json`,
      undefined,
      TFD_ARCHE_TUNING_NODE_META_SHAPE,
    );
  }

  /**
   * 수집형 아이템의 이름, 스토리, 등급, 분해 보상을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 수집 현황 페이지에 아이템 이름과 설명을 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getCollectibleItem('ko');
   * if (entry) console.log(entry.collectible_item_name, entry.collectible_item_description);
   * ```
   */
  async getCollectibleItem(
    languageCode: TfdLanguageCode = 'ko',
  ): Promise<TfdCollectibleItemMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdCollectibleItemMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/collectible-item.json`,
      undefined,
      TFD_COLLECTIBLE_ITEM_META_SHAPE,
    );
  }

  /**
   * 소비 아이템과 연구 재료의 이름, 획득처, 비정형 물질 보상을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 연구 재료 검색기에서 재료 번호를 이름으로 바꿀 때
   * const [entry] = await client.firstDescendant.meta.getConsumableMaterial('ko');
   * if (entry) console.log(entry.consumable_material_id, entry.consumable_material_name);
   * ```
   */
  async getConsumableMaterial(
    languageCode: TfdLanguageCode = 'ko',
  ): Promise<TfdConsumableMaterialMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdConsumableMaterialMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/consumable-material.json`,
      undefined,
      TFD_CONSUMABLE_MATERIAL_META_SHAPE,
    );
  }

  /**
   * 코어 타입별로 붙을 수 있는 옵션과 필요한 코어 아이템을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 코어 계산기에서 코어 타입별 옵션 후보를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getCoreType('ko');
   * if (entry) console.log(entry.core_type_id, entry.core_option);
   * ```
   */
  async getCoreType(languageCode: TfdLanguageCode = 'ko'): Promise<TfdCoreTypeMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdCoreTypeMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/core-type.json`,
      undefined,
      TFD_CORE_TYPE_META_SHAPE,
    );
  }

  /**
   * 스킨과 염색 같은 커스터마이징 아이템의 이름, 등급, 이미지를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 외형 공유 페이지에서 커스터마이징 아이템 번호를 이름으로 바꿀 때
   * const [entry] = await client.firstDescendant.meta.getCustomizingItem('ko');
   * if (entry) console.log(entry.customizing_item_id, entry.customizing_item_name);
   * ```
   */
  async getCustomizingItem(
    languageCode: TfdLanguageCode = 'ko',
  ): Promise<TfdCustomizingItemMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdCustomizingItemMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/customizing-item.json`,
      undefined,
      TFD_CUSTOMIZING_ITEM_META_SHAPE,
    );
  }

  /**
   * 계승자의 이름, 이미지, 레벨별 능력치, 스킬을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 빌드 카드에서 계승자 번호를 게임 속 이름으로 바꿀 때
   * const [entry] = await client.firstDescendant.meta.getDescendant('ko');
   * if (entry) console.log(entry.descendant_id, entry.descendant_name);
   * ```
   */
  async getDescendant(languageCode: TfdLanguageCode = 'ko'): Promise<TfdDescendantMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdDescendantMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/descendant.json`,
      undefined,
      TFD_DESCENDANT_META_SHAPE,
    );
  }

  /**
   * 계승자 그룹의 번호와 이름을 조회한다.
   *
   * 얼티밋 계승자는 원래 계승자와 같은 그룹이다. 그룹 번호는 `user.getArcheTuning()` 에 넣는다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 아르케 조율 페이지에서 계승자 그룹을 이름으로 고르게 할 때
   * const [entry] = await client.firstDescendant.meta.getDescendantGroup('ko');
   * if (entry) console.log(entry.descendant_group_id, entry.descendant_group_name);
   * ```
   */
  async getDescendantGroup(
    languageCode: TfdLanguageCode = 'ko',
  ): Promise<TfdDescendantGroupMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdDescendantGroupMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/descendant-group.json`,
      undefined,
      TFD_DESCENDANT_GROUP_META_SHAPE,
    );
  }

  /**
   * 외장 부품의 착용 부위, 등급, 레벨별 기본 효과, 세트 효과를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 장비 검색기에서 외장 부품의 세트 효과를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getExternalComponent('ko');
   * if (entry) console.log(entry.external_component_name, entry.set_option_detail);
   * ```
   */
  async getExternalComponent(
    languageCode: TfdLanguageCode = 'ko',
  ): Promise<TfdExternalComponentMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdExternalComponentMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/external-component.json`,
      undefined,
      TFD_EXTERNAL_COMPONENT_META_SHAPE,
    );
  }

  /**
   * 조력자의 이름, 등급, 레벨별 부가 효과를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 조력자 도감 페이지에 이름을 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getFellow('ko');
   * if (entry) console.log(entry.fellow_id, entry.fellow_name);
   * ```
   */
  async getFellow(languageCode: TfdLanguageCode = 'ko'): Promise<TfdFellowMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdFellowMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/fellow.json`,
      undefined,
      TFD_FELLOW_META_SHAPE,
    );
  }

  /**
   * 훈장의 단계별 이름, 등급, 이미지를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 유저 프로필에 훈장 이름과 이미지를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getMedal('ko');
   * if (entry) console.log(entry.medal_id, entry.medal_detail);
   * ```
   */
  async getMedal(languageCode: TfdLanguageCode = 'ko'): Promise<TfdMedalMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdMedalMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/medal.json`,
      undefined,
      TFD_MEDAL_META_SHAPE,
    );
  }

  /**
   * 모듈의 이름, 장착 조건, 강화 단계별 효과를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 빌드 카드에서 장착 모듈 번호를 이름으로 바꿀 때
   * const [entry] = await client.firstDescendant.meta.getModule('ko');
   * if (entry) console.log(entry.module_id, entry.module_name);
   * ```
   */
  async getModule(languageCode: TfdLanguageCode = 'ko'): Promise<TfdModuleMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdModuleMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/module.json`,
      undefined,
      TFD_MODULE_META_SHAPE,
    );
  }

  /**
   * 아르케 조율에 쓰는 변이 세포의 이름, 소켓 타입, 장착 효과를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 아르케 조율 페이지에 변이 세포 이름을 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getNodeItem('ko');
   * if (entry) console.log(entry.node_item_id, entry.node_item_name);
   * ```
   */
  async getNodeItem(languageCode: TfdLanguageCode = 'ko'): Promise<TfdNodeItemMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdNodeItemMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/node-item.json`,
      undefined,
      TFD_NODE_ITEM_META_SHAPE,
    );
  }

  /**
   * 변이 세포 소켓 타입의 이름과 이미지를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 변이 세포 도감 페이지에서 소켓 타입을 이름으로 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getNodeSocketType('ko');
   * if (entry) console.log(entry.node_item_socket_type, entry.node_item_socket_name);
   * ```
   */
  async getNodeSocketType(languageCode: TfdLanguageCode = 'ko'): Promise<TfdNodeSocketTypeMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdNodeSocketTypeMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/node-socket-type.json`,
      undefined,
      TFD_NODE_SOCKET_TYPE_META_SHAPE,
    );
  }

  /**
   * 반응로의 이름, 등급, 레벨별 스킬 위력, 강화 효과를 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 반응로 검색기에서 이름과 스킬 위력을 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getReactor('ko');
   * if (entry) console.log(entry.reactor_name, entry.reactor_skill_power);
   * ```
   */
  async getReactor(languageCode: TfdLanguageCode = 'ko'): Promise<TfdReactorMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdReactorMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/reactor.json`,
      undefined,
      TFD_REACTOR_META_SHAPE,
    );
  }

  /**
   * 연구의 비용, 걸리는 시간, 재료, 결과 아이템을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 연구 계획표에 필요한 재료를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getResearch('ko');
   * if (entry) console.log(entry.research_name, entry.research_material);
   * ```
   */
  async getResearch(languageCode: TfdLanguageCode = 'ko'): Promise<TfdResearchMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdResearchMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/research.json`,
      undefined,
      TFD_RESEARCH_META_SHAPE,
    );
  }

  /**
   * 지역과 전장마다 정해진 회차별 난이도 보상을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 파밍 안내 봇이 지역과 전장별 난이도 보상을 알려 줄 때
   * const [entry] = await client.firstDescendant.meta.getReward('ko');
   * if (entry) console.log(entry.map_name, entry.battle_zone);
   * ```
   */
  async getReward(languageCode: TfdLanguageCode = 'ko'): Promise<TfdRewardMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdRewardMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/reward.json`,
      undefined,
      TFD_REWARD_META_SHAPE,
    );
  }

  /**
   * 스탯의 번호와 이름을 조회한다.
   *
   * 다른 도감에는 스탯이 번호(`stat_id`)로만 오므로 이 도감에서 이름을 찾는다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 빌드 계산기에서 스탯 번호를 이름으로 바꿀 때
   * const [entry] = await client.firstDescendant.meta.getStat('ko');
   * if (entry) console.log(entry.stat_id, entry.stat_name);
   * ```
   */
  async getStat(languageCode: TfdLanguageCode = 'ko'): Promise<TfdStatMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdStatMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/stat.json`,
      undefined,
      TFD_STAT_META_SHAPE,
    );
  }

  /**
   * 장비와 모듈 등에 붙는 등급의 번호와 이름을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 장비 검색기의 등급 필터를 만들 때
   * const [entry] = await client.firstDescendant.meta.getTier('ko');
   * if (entry) console.log(entry.tier_id, entry.tier_name);
   * ```
   */
  async getTier(languageCode: TfdLanguageCode = 'ko'): Promise<TfdTierMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdTierMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/tier.json`,
      undefined,
      TFD_TIER_META_SHAPE,
    );
  }

  /**
   * 프로필에 다는 타이틀의 번호와 이름을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 유저 프로필의 타이틀 번호를 이름으로 바꿀 때
   * const [entry] = await client.firstDescendant.meta.getTitle('ko');
   * if (entry) console.log(entry.title_id, entry.title_name);
   * ```
   */
  async getTitle(languageCode: TfdLanguageCode = 'ko'): Promise<TfdTitleMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdTitleMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/title.json`,
      undefined,
      TFD_TITLE_META_SHAPE,
    );
  }

  /**
   * 탈것의 이름, 등급, 레벨별 성능을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 탈것 도감 페이지에 이름을 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getVehicle('ko');
   * if (entry) console.log(entry.vehicle_id, entry.vehicle_name);
   * ```
   */
  async getVehicle(languageCode: TfdLanguageCode = 'ko'): Promise<TfdVehicleMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdVehicleMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/vehicle.json`,
      undefined,
      TFD_VEHICLE_META_SHAPE,
    );
  }

  /**
   * 보이드 요격전의 번호와 이름을 조회한다.
   *
   * 추천 모듈을 조회할 때 넣는 `void_battle_id` 를 여기서 찾는다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 공략 사이트에서 보이드 요격전을 이름으로 고르게 할 때
   * const [entry] = await client.firstDescendant.meta.getVoidBattle('ko');
   * if (entry) console.log(entry.void_battle_id, entry.void_battle_name);
   * ```
   */
  async getVoidBattle(languageCode: TfdLanguageCode = 'ko'): Promise<TfdVoidBattleMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdVoidBattleMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/void-battle.json`,
      undefined,
      TFD_VOID_BATTLE_META_SHAPE,
    );
  }

  /**
   * 무기의 이름, 등급, 기본 제원, 레벨별 공격력, 고유 능력을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 빌드 카드에서 장착 무기 번호를 이름으로 바꿀 때
   * const [entry] = await client.firstDescendant.meta.getWeapon('ko');
   * if (entry) console.log(entry.weapon_id, entry.weapon_name);
   * ```
   */
  async getWeapon(languageCode: TfdLanguageCode = 'ko'): Promise<TfdWeaponMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdWeaponMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/weapon.json`,
      undefined,
      TFD_WEAPON_META_SHAPE,
    );
  }

  /**
   * 권총, 돌격소총 같은 무기 유형의 코드값과 이름을 조회한다.
   *
   * @param languageCode - 도감의 이름과 설명을 받을 언어 (기본값: `'ko'`)
   * @throws {NexonBadRequestError} languageCode가 지원 목록에 없을 때. 요청 전에 막는다
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 무기 검색기의 무기 유형 필터를 만들 때
   * const [entry] = await client.firstDescendant.meta.getWeaponType('ko');
   * if (entry) console.log(entry.weapon_type, entry.weapon_type_name);
   * ```
   */
  async getWeaponType(languageCode: TfdLanguageCode = 'ko'): Promise<TfdWeaponTypeMeta[]> {
    assertOneOf(languageCode, TFD_LANGUAGE_CODES, 'languageCode', LANGUAGE_CODE_HINT);
    return this.http.get<TfdWeaponTypeMeta[]>(
      `${FirstDescendantMetaClient.BASE}/${languageCode}/weapon-type.json`,
      undefined,
      TFD_WEAPON_TYPE_META_SHAPE,
    );
  }

  // 언어와 상관없는 도감 (/static/tfd/meta/...)

  /**
   * 적응도 레벨별 필요 경험치를 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 성장 계산기에서 적응도 레벨별 경험치를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getAdaptLevel();
   * if (entry) console.log(entry.level, entry.exp_per_level);
   * ```
   */
  async getAdaptLevel(): Promise<TfdAdaptLevelMeta[]> {
    return this.http.get<TfdAdaptLevelMeta[]>(
      `${FirstDescendantMetaClient.BASE}/adapt-level.json`,
      undefined,
      TFD_ADAPT_LEVEL_META_SHAPE,
    );
  }

  /**
   * 비정형 물질을 열었을 때 나올 수 있는 아이템과 확률을 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 비정형 물질 보상표에 나올 수 있는 아이템을 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getAmorphousReward();
   * if (entry) console.log(entry.amorphous_reward_id, entry.open_reward);
   * ```
   */
  async getAmorphousReward(): Promise<TfdAmorphousRewardMeta[]> {
    return this.http.get<TfdAmorphousRewardMeta[]>(
      `${FirstDescendantMetaClient.BASE}/amorphous-reward.json`,
      undefined,
      TFD_AMORPHOUS_REWARD_META_SHAPE,
    );
  }

  /**
   * 아르케 조율 보드의 크기와 노드 배치를 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 아르케 조율 보드의 모양과 노드 배치를 그릴 때
   * const [entry] = await client.firstDescendant.meta.getArcheTuningBoard();
   * if (entry) console.log(entry.row_size, entry.column_size, entry.node);
   * ```
   */
  async getArcheTuningBoard(): Promise<TfdArcheTuningBoardMeta[]> {
    return this.http.get<TfdArcheTuningBoardMeta[]>(
      `${FirstDescendantMetaClient.BASE}/arche-tuning-board.json`,
      undefined,
      TFD_ARCHE_TUNING_BOARD_META_SHAPE,
    );
  }

  /**
   * 계승자 그룹마다 쓰는 아르케 조율 보드의 번호를 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 계승자 그룹에 맞는 아르케 조율 보드를 찾을 때
   * const [entry] = await client.firstDescendant.meta.getArcheTuningBoardGroup();
   * if (entry) console.log(entry.descendant_group_id, entry.arche_tuning_board_id);
   * ```
   */
  async getArcheTuningBoardGroup(): Promise<TfdArcheTuningBoardGroupMeta[]> {
    return this.http.get<TfdArcheTuningBoardGroupMeta[]>(
      `${FirstDescendantMetaClient.BASE}/arche-tuning-board-group.json`,
      undefined,
      TFD_ARCHE_TUNING_BOARD_GROUP_META_SHAPE,
    );
  }

  /**
   * 코어 슬롯별로 열 수 있는 장비와 지정된 코어 타입을 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 코어 계산기에서 코어 슬롯에 지정된 코어 타입을 찾을 때
   * const [entry] = await client.firstDescendant.meta.getCoreSlot();
   * if (entry) console.log(entry.core_slot_id, entry.available_core_type_id);
   * ```
   */
  async getCoreSlot(): Promise<TfdCoreSlotMeta[]> {
    return this.http.get<TfdCoreSlotMeta[]>(
      `${FirstDescendantMetaClient.BASE}/core-slot.json`,
      undefined,
      TFD_CORE_SLOT_META_SHAPE,
    );
  }

  /**
   * 계승자 레벨별 필요 경험치를 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 성장 계산기에서 계승자 레벨별 경험치를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getDescendantLevelDetail();
   * if (entry) console.log(entry.descendant_level, entry.exp_per_level);
   * ```
   */
  async getDescendantLevelDetail(): Promise<TfdDescendantLevelDetailMeta[]> {
    return this.http.get<TfdDescendantLevelDetailMeta[]>(
      `${FirstDescendantMetaClient.BASE}/descendant-level-detail.json`,
      undefined,
      TFD_DESCENDANT_LEVEL_DETAIL_META_SHAPE,
    );
  }

  /**
   * 조력자 레벨별 필요 경험치를 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 성장 계산기에서 조력자 레벨별 경험치를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getFellowLevelDetail();
   * if (entry) console.log(entry.fellow_level, entry.exp_per_level);
   * ```
   */
  async getFellowLevelDetail(): Promise<TfdFellowLevelDetailMeta[]> {
    return this.http.get<TfdFellowLevelDetailMeta[]>(
      `${FirstDescendantMetaClient.BASE}/fellow-level-detail.json`,
      undefined,
      TFD_FELLOW_LEVEL_DETAIL_META_SHAPE,
    );
  }

  /**
   * 마스터리 랭크별 필요 경험치를 조회한다.
   *
   * @throws {NexonServerError} 넥슨 서버 오류일 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 성장 계산기에서 마스터리 랭크별 경험치를 보여 줄 때
   * const [entry] = await client.firstDescendant.meta.getMasteryRankLevelDetail();
   * if (entry) console.log(entry.mastery_level, entry.exp_per_level);
   * ```
   */
  async getMasteryRankLevelDetail(): Promise<TfdMasteryRankLevelDetailMeta[]> {
    return this.http.get<TfdMasteryRankLevelDetailMeta[]>(
      `${FirstDescendantMetaClient.BASE}/mastery-rank-level-detail.json`,
      undefined,
      TFD_MASTERY_RANK_LEVEL_DETAIL_META_SHAPE,
    );
  }
}
