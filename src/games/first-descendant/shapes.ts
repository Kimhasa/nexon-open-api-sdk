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
 * 퍼스트 디센던트 응답의 최상위 키와 타입.
 *
 * `responseValidation: true` 로 만든 클라이언트가 응답이 이 모양과 다르면 경고를 남긴다.
 *
 * 포털 스펙을 기준으로 만들었고, 응답 타입은 2026-11-24 개발 단계 API Key로 계정 2개의 실제 응답과
 * 대조했다(`yarn test:deep`, `API_METADATA` 참고). 스펙이 null 여부를 밝히지 않고 표본도 적어서
 * null이 올지 단정하기 어려운 부가 필드는, 잘못된 경고를 피하려고 키가 있는지(`'any'`)만 확인한다.
 */

// 계정 정보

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

// 추천 모듈

export const TFD_RECOMMENDATION_MODULE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    descendant: 'object',
    weapon: 'object',
  } satisfies ExpectedKeysOf<TfdRecommendationModule>,
};

// 리더보드

// 보이드 요격전의 leaderboard는 스펙에서 null을 허용하므로 'array' 대신 키가 있는지만 확인한다
export const TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    leaderboard: 'any',
  } satisfies ExpectedKeysOf<TfdLeaderboardVoidInterceptBattle>,
};

// 보이드 침식 정화의 leaderboard는 스펙과 응답 타입 모두 null이 아닌 배열이라 타입까지 확인한다
export const TFD_LEADERBOARD_VOID_EROSION_PURGE_CHALLENGE_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    leaderboard: 'array',
  } satisfies ExpectedKeysOf<TfdLeaderboardVoidErosionPurgeChallenge>,
};
