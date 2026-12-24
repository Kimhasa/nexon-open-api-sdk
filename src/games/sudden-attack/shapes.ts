import { arrayOf } from '../../core/validation/response-shape.js';
import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type { SuddenAttackMatchDetail, SuddenAttackMatchList } from './match/types.js';
import type {
  SuddenAttackGradeMeta,
  SuddenAttackLogo,
  SuddenAttackSeasonGradeMeta,
  SuddenAttackTierMeta,
} from './metadata/types.js';
import type { SuddenAttackOuidResponse } from './types.js';
import type {
  SuddenAttackUserBasic,
  SuddenAttackUserRank,
  SuddenAttackUserRecentInfo,
  SuddenAttackUserTier,
} from './user/types.js';

/**
 * 서든어택 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 */

// 계정 식별자

export const SUDDEN_ATTACK_OUID_SHAPE: ShapeDescriptor = {
  expectedKeys: { ouid: 'string' } satisfies ExpectedKeysOf<SuddenAttackOuidResponse>,
};

// 계정 정보

export const SUDDEN_ATTACK_USER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    user_name: 'string',
    user_date_create: 'string',
    title_name: 'string',
    clan_name: 'string',
    manner_grade: 'string',
  } satisfies ExpectedKeysOf<SuddenAttackUserBasic>,
};

export const SUDDEN_ATTACK_USER_RANK_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    user_name: 'string',
    grade: 'string',
    grade_exp: 'number',
    grade_ranking: 'number',
    season_grade: 'string',
    season_grade_exp: 'number',
    season_grade_ranking: 'number',
  } satisfies ExpectedKeysOf<SuddenAttackUserRank>,
};

export const SUDDEN_ATTACK_USER_TIER_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    user_name: 'string',
    solo_rank_match_tier: 'string',
    solo_rank_match_score: 'number',
    party_rank_match_tier: 'string',
    party_rank_match_score: 'number',
  } satisfies ExpectedKeysOf<SuddenAttackUserTier>,
};

export const SUDDEN_ATTACK_USER_RECENT_INFO_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    user_name: 'string',
    recent_win_rate: 'number',
    recent_kill_death_rate: 'number',
    recent_assault_rate: 'number',
    recent_sniper_rate: 'number',
    recent_special_rate: 'number',
  } satisfies ExpectedKeysOf<SuddenAttackUserRecentInfo>,
};

// 매치

export const SUDDEN_ATTACK_MATCH_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: { match: 'array' } satisfies ExpectedKeysOf<SuddenAttackMatchList>,
};

export const SUDDEN_ATTACK_MATCH_DETAIL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    match_id: 'string',
    match_type: 'string',
    match_mode: 'string',
    date_match: 'string',
    match_map: 'string',
    match_detail: 'array',
  } satisfies ExpectedKeysOf<SuddenAttackMatchDetail>,
};

// 로고와 배지 이미지

export const SUDDEN_ATTACK_LOGO_SHAPE: ShapeDescriptor = {
  expectedKeys: { logo_image: 'string' } satisfies ExpectedKeysOf<SuddenAttackLogo>,
};

export const SUDDEN_ATTACK_GRADE_SHAPE = arrayOf({
  expectedKeys: {
    grade: 'string',
    grade_image: 'string',
  } satisfies ExpectedKeysOf<SuddenAttackGradeMeta>,
});

export const SUDDEN_ATTACK_SEASON_GRADE_SHAPE = arrayOf({
  expectedKeys: {
    season_grade: 'string',
    season_grade_image: 'string',
  } satisfies ExpectedKeysOf<SuddenAttackSeasonGradeMeta>,
});

export const SUDDEN_ATTACK_TIER_SHAPE = arrayOf({
  expectedKeys: {
    tier: 'string',
    tier_image: 'string',
  } satisfies ExpectedKeysOf<SuddenAttackTierMeta>,
});
