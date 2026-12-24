import { arrayOf } from '../../core/validation/response-shape.js';
import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type { FcMatchDetail } from './match/types.js';
import type {
  FcClassMeta,
  FcDivisionMeta,
  FcMatchTypeMeta,
  FcSeasonIdMeta,
  FcSpPositionMeta,
  FcSpidMeta,
} from './metadata/types.js';
import type { FcRankerStats } from './ranker/types.js';
import type { FcMaxDivision, FcTradeRecord, FcUserBasic } from './user/types.js';

/**
 * EA SPORTS FC 온라인 응답의 최상위 키와 타입.
 *
 * `responseValidation: true` 로 만든 클라이언트가 응답이 이 모양과 다르면 경고를 남긴다.
 */

// 계정

export const FC_OUID_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
  },
};

export const FC_USER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid: 'string',
    nickname: 'string',
    level: 'number',
  } satisfies ExpectedKeysOf<FcUserBasic>,
};

export const FC_MAX_DIVISION_SHAPE = arrayOf(
  {
    expectedKeys: {
      matchType: 'number',
      division: 'number',
      achievementDate: 'string',
    } satisfies ExpectedKeysOf<FcMaxDivision>,
  },
  { allowSingleObject: true },
);

export const FC_TRADE_LIST_SHAPE = arrayOf({
  expectedKeys: {
    tradeDate: 'string',
    saleSn: 'string',
    spid: 'number',
    grade: 'number',
    value: 'number',
  } satisfies ExpectedKeysOf<FcTradeRecord>,
});

// 매치

export const FC_MATCH_ID_LIST_SHAPE = arrayOf('string');

export const FC_MATCH_DETAIL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    matchId: 'string',
    matchDate: 'string',
    matchType: 'number',
    matchInfo: 'array',
  } satisfies ExpectedKeysOf<FcMatchDetail>,
};

// 랭커

export const FC_RANKER_STATS_SHAPE = arrayOf({
  expectedKeys: {
    spId: 'optional',
    spid: 'optional',
    spPosition: 'number',
    status: 'object',
    createDate: 'string',
  } satisfies ExpectedKeysOf<FcRankerStats>,
});

// 메타데이터

export const FC_MATCH_TYPE_META_SHAPE = arrayOf({
  expectedKeys: { matchtype: 'number', desc: 'string' } satisfies ExpectedKeysOf<FcMatchTypeMeta>,
});

export const FC_SPID_META_SHAPE = arrayOf({
  expectedKeys: { id: 'number', name: 'string' } satisfies ExpectedKeysOf<FcSpidMeta>,
});

export const FC_SEASON_ID_META_SHAPE = arrayOf({
  expectedKeys: {
    seasonId: 'number',
    className: 'string',
    seasonImg: 'string',
  } satisfies ExpectedKeysOf<FcSeasonIdMeta>,
});

export const FC_SP_POSITION_META_SHAPE = arrayOf({
  expectedKeys: { spposition: 'number', desc: 'string' } satisfies ExpectedKeysOf<FcSpPositionMeta>,
});

export const FC_DIVISION_META_SHAPE = arrayOf({
  expectedKeys: {
    divisionId: 'number',
    divisionName: 'string',
  } satisfies ExpectedKeysOf<FcDivisionMeta>,
});

export const FC_SEASON_META_SHAPE = arrayOf({
  // 포털 스펙은 seasonId 정수, 실제 정적 응답은 seasonid 문자열이라 어느 쪽이 와도 경고하지 않는다.
  expectedKeys: { matchtype: 'number', seasonId: 'optional', seasonid: 'optional' },
});

export const FC_CLASS_META_SHAPE = arrayOf({
  expectedKeys: {
    class: 'number',
    className: 'string',
    classImg: 'string',
  } satisfies ExpectedKeysOf<FcClassMeta>,
});
