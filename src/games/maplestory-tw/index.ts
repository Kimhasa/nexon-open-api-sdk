export { MapleStoryTWClient } from './MapleStoryTWClient.js';
export { MapleStoryTWCharacterClient } from './character/MapleStoryTWCharacterClient.js';
export { MapleStoryTWGuildClient } from './guild/MapleStoryTWGuildClient.js';
export { MapleStoryTWUnionClient } from './union/MapleStoryTWUnionClient.js';

// 식별자와 날짜 타입, 공통 요청 타입
export type { OCID, GuildId } from '../_base/maple-base-types.js';
export type { TWDate, TWOcidResponse, TWOcidDateRequest, TWGuildIdDateRequest } from './types.js';
// sub-client를 직접 만들 때 두 번째 인자로 넣는 날짜 변환 함수의 타입
export type { TWFormatQueryDate } from './query-params.js';

// 스킬 차수와 월드 목록. 봇의 선택지처럼 실행 중에도 목록이 필요하므로 값으로 내보낸다
export { TW_SKILL_GRADES } from './character/types.js';
export { TW_WORLD_NAMES } from './guild/types.js';

export type {
  TWCharacterBasic,
  TWCharacterPopularity,
  TWCharacterStat,
  TWStatDetail,
  TWMentorshipStat,
  TWCharacterHyperStat,
  TWHyperStatPreset,
  TWCharacterPropensity,
  TWCharacterAbility,
  TWAbilityInfo,
  TWAbilityPreset,
  TWItemTotalOption,
  TWItemBaseOption,
  TWItemExceptionalStats,
  TWItemExceptionalOption,
  TWItemAddOption,
  TWItemEtcOption,
  TWItemEquipmentDetails,
  TWItemPotentialOptions,
  TWItemEquipment,
  TWPresetItemEquipment,
  TWClassItemEquipment,
  TWTitleInfo,
  TWMedalShape,
  TWCharacterItemEquipment,
  TWCashItemOption,
  TWCashItemColoringPrism,
  TWCashItemSkill,
  TWCashItemEquipmentItem,
  TWCharacterCashItemEquipment,
  TWSymbolInfo,
  TWCharacterSymbolEquipment,
  TWSetEffectInfo,
  TWSetEffectDetail,
  TWCharacterSetEffect,
  TWHairInfo,
  TWFaceInfo,
  TWSkinInfo,
  TWCharacterBeautyEquipment,
  TWAndroidCashItem,
  TWAndroidPreset,
  TWCharacterAndroidEquipment,
  TWPetItemOption,
  TWPetEquipmentInfo,
  TWPetAutoSkill,
  TWPetPotential,
  TWCharacterPetEquipment,
  TWSkillGrade,
  TWSkillRequest,
  TWSkillInfo,
  TWCharacterSkill,
  TWLinkSkillInfo,
  TWLinkSkillPresetInfo,
  TWCharacterLinkSkill,
  TWVCoreInfo,
  TWCharacterVMatrix,
  TWHexaLinkedSkill,
  TWHexaCoreInfo,
  TWCharacterHexaMatrix,
  TWHexaStatCoreInfo,
  TWCharacterHexaMatrixStat,
  TWCharacterDojang,
  TWFamiliarLinkSlot,
  TWFamiliarOption,
  TWFamiliarInfo,
  TWCharacterFamiliar,
} from './character/types.js';

export type {
  TWUnion,
  TWUnionInnerStat,
  TWUnionBlockPosition,
  TWUnionBlock,
  TWUnionRaiderPreset,
  TWUnionRaider,
  TWUnionArtifactEffect,
  TWUnionArtifactCrystal,
  TWUnionArtifact,
  TWUnionChampionBadgeInfo,
  TWUnionChampionInfo,
  TWUnionChampion,
} from './union/types.js';

export type { TWWorldName, TWGuildIdResponse, TWGuildSkill, TWGuildBasic } from './guild/types.js';

// sub-path만으로 클라이언트를 만들 수 있게 HTTP 계층을 함께 내보낸다
export { HttpClient } from '../../core/http/HttpClient.js';
export type { HttpClientConfig } from '../../core/http/http-types.js';
