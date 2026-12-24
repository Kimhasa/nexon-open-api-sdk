export { FirstDescendantClient } from './FirstDescendantClient.js';
export { FirstDescendantLeaderboardClient } from './leaderboard/FirstDescendantLeaderboardClient.js';
export { FirstDescendantMetaClient } from './meta/FirstDescendantMetaClient.js';
export { FirstDescendantRecommendationClient } from './recommendation/FirstDescendantRecommendationClient.js';
export { FirstDescendantUserClient } from './user/FirstDescendantUserClient.js';

// Common types
export { TFD_LANGUAGE_CODES, TFD_PLATFORM_TYPES } from './types.js';
export type { TfdOuid, TfdLanguageCode, TfdPlatformType } from './types.js';

// User types
export type {
  TfdUserRequest,
  TfdUserLocalizedRequest,
  TfdUserArcheTuningRequest,
  TfdUserModule,
  TfdUserAdditionalStat,
  TfdUserCore,
  TfdUserBasic,
  TfdUserCustomizingPaint,
  TfdUserCustomizing,
  TfdUserDescendant,
  TfdUserWeaponItem,
  TfdUserWeapon,
  TfdUserReactor,
  TfdUserExternalComponentItem,
  TfdUserExternalComponent,
  TfdUserArcheTuningNode,
  TfdUserArcheTuningBoard,
  TfdUserArcheTuningSlot,
  TfdUserArcheTuning,
} from './user/types.js';

// Recommendation types
export { TFD_RECOMMENDATION_PERIODS } from './recommendation/types.js';
export type {
  TfdRecommendationPeriod,
  TfdRecommendationModuleRequest,
  TfdRecommendationModuleItem,
  TfdRecommendationModuleDescendant,
  TfdRecommendationModuleWeapon,
  TfdRecommendationModule,
} from './recommendation/types.js';

// Leaderboard types
export {
  TFD_LEADERBOARD_TYPES,
  TFD_LEADERBOARD_SQUAD_USER_COUNTS,
  TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_CONTENTS_TYPES,
} from './leaderboard/types.js';
export type {
  TfdLeaderboardType,
  TfdLeaderboardSquadUserCount,
  TfdLeaderboardSoloFilter,
  TfdLeaderboardSquadFilter,
  TfdLeaderboardPlatformFilter,
  TfdLeaderboardVoidInterceptBattleContentsType,
  TfdLeaderboardVoidInterceptBattleRequest,
  TfdLeaderboardVoidErosionPurgeChallengeRequest,
  TfdLeaderboardMember,
  TfdLeaderboardVoidInterceptBattleEntry,
  TfdLeaderboardVoidInterceptBattle,
  TfdLeaderboardVoidErosionPurgeChallengeEntry,
  TfdLeaderboardVoidErosionPurgeChallenge,
} from './leaderboard/types.js';

// Meta types — 메타데이터 타입은 70개 가까이 되고 전부 공개 대상이라 파일 단위로 내보낸다
export type * from './meta/types.js';

// sub-path만으로 클라이언트를 만들 수 있게 HTTP 계층을 함께 내보낸다
export { HttpClient } from '../../core/http/HttpClient.js';
export type { HttpClientConfig } from '../../core/http/http-types.js';
