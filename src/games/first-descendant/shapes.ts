import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type {
  TfdLeaderboardVoidErosionPurgeChallenge,
  TfdLeaderboardVoidInterceptBattle,
} from './leaderboard/types.js';
import type { TfdRecommendationModule } from './recommendation/types.js';
import type {
  TfdUserArcheTuning,
  TfdUserBasic,
  TfdUserDescendant,
  TfdUserExternalComponent,
  TfdUserReactor,
  TfdUserWeapon,
} from './user/types.js';

/**
 * 퍼스트 디센던트 응답 shape descriptors.
 *
 * 각 엔드포인트의 top-level 키와 타입을 정의합니다.
 * `responseValidation: true` 시 런타임에서 응답 shape drift를 감지하는 데 사용됩니다.
 *
 * shape은 포털 스펙을 기준으로 만들었다. 응답 타입은 2026-11-24 개발 단계 API Key로 계정 2개의
 * 실응답과 대조했다(`yarn test:deep`, `API_METADATA` 참고). 스펙이 nullable 여부를 밝히지 않고
 * 표본도 적어 null 여부를 단정하기 어려운 부가 필드는 오탐을 피하려고 타입 대신
 * 존재 여부(`'any'`)만 확인한다.
 */

// ─── User / ID ──────────────────────────────────────────────────────────────

export const TFD_OUID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
  },
};

export const TFD_USER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
    user_name: 'string',
    platform_type: 'string',
    mastery_rank_level: 'number',
    mastery_rank_exp: 'number',
    title_prefix_id: 'any',
    title_suffix_id: 'any',
    os_language: 'any',
    game_language: 'any',
    medal_id: 'any',
    medal_level: 'any',
  } satisfies ExpectedKeysOf<TfdUserBasic>,
};

export const TFD_USER_DESCENDANT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
    user_name: 'string',
    descendant_id: 'string',
    descendant_slot_id: 'any',
    descendant_level: 'number',
    module_max_capacity: 'number',
    module_capacity: 'number',
    energy_activator_use_count: 'any',
    module: 'array',
    customizing: 'any',
  } satisfies ExpectedKeysOf<TfdUserDescendant>,
};

export const TFD_USER_WEAPON_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
    user_name: 'string',
    weapon: 'array',
  } satisfies ExpectedKeysOf<TfdUserWeapon>,
};

export const TFD_USER_REACTOR_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
    user_name: 'string',
    reactor_id: 'string',
    reactor_slot_id: 'any',
    reactor_level: 'number',
    reactor_additional_stat: 'array',
    reactor_enchant_level: 'any',
  } satisfies ExpectedKeysOf<TfdUserReactor>,
};

export const TFD_USER_EXTERNAL_COMPONENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
    user_name: 'string',
    external_component: 'array',
  } satisfies ExpectedKeysOf<TfdUserExternalComponent>,
};

export const TFD_USER_ARCHE_TUNING_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
    descendant_group_id: 'string',
    arche_tuning_board_group_id: 'any',
    arche_tuning: 'array',
  } satisfies ExpectedKeysOf<TfdUserArcheTuning>,
};

// ─── Recommendation ─────────────────────────────────────────────────────────

export const TFD_RECOMMENDATION_MODULE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    descendant: 'object',
    weapon: 'object',
  } satisfies ExpectedKeysOf<TfdRecommendationModule>,
};

// ─── Leaderboard ────────────────────────────────────────────────────────────

// 보이드 요격전의 leaderboard는 스펙상 nullable이라 'array' 대신 존재 여부만 확인한다
export const TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    leaderboard: 'any',
  } satisfies ExpectedKeysOf<TfdLeaderboardVoidInterceptBattle>,
};

// 이 리더보드의 leaderboard는 스펙과 응답 타입 모두 null이 아닌 배열이라 타입까지 확인한다
export const TFD_LEADERBOARD_VOID_EROSION_PURGE_CHALLENGE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    leaderboard: 'array',
  } satisfies ExpectedKeysOf<TfdLeaderboardVoidErosionPurgeChallenge>,
};
