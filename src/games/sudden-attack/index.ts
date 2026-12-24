export { SuddenAttackClient } from './SuddenAttackClient.js';
export { SuddenAttackMatchClient } from './match/SuddenAttackMatchClient.js';
export { SuddenAttackMetadataClient } from './metadata/SuddenAttackMetadataClient.js';
export { SuddenAttackUserClient } from './user/SuddenAttackUserClient.js';

// 게임 모드와 매치 유형 목록. 봇의 선택지처럼 실행 중에도 목록이 필요하므로 값으로 내보낸다
export { SUDDEN_ATTACK_MATCH_MODES, SUDDEN_ATTACK_MATCH_TYPES } from './match/types.js';

export type { SuddenAttackOuid, SuddenAttackOuidResponse } from './types.js';
export type {
  SuddenAttackUserBasic,
  SuddenAttackUserRank,
  SuddenAttackUserTier,
  SuddenAttackUserRecentInfo,
} from './user/types.js';
export type {
  SuddenAttackMatchMode,
  SuddenAttackMatchType,
  SuddenAttackMatchListRequest,
  SuddenAttackMatchSummary,
  SuddenAttackMatchList,
  SuddenAttackMatchParticipant,
  SuddenAttackMatchDetail,
} from './match/types.js';
export type {
  SuddenAttackLogo,
  SuddenAttackGradeMeta,
  SuddenAttackSeasonGradeMeta,
  SuddenAttackTierMeta,
} from './metadata/types.js';

// sub-path만으로 클라이언트를 만들 수 있게 HTTP 계층을 함께 내보낸다
export { HttpClient } from '../../core/http/HttpClient.js';
export type { HttpClientConfig } from '../../core/http/http-types.js';
