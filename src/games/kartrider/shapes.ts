import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type {
  KartriderEventNoticeList,
  KartriderNoticeDetail,
  KartriderNoticeList,
  KartriderSeasonNoticeList,
} from './notice/types.js';
import type {
  KartriderOuidLookup,
  KartriderUserBasic,
  KartriderUserTitleEquipment,
} from './user/types.js';

/**
 * 카트라이더 러쉬플러스 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 * 검사기는 `'object'` 로 적은 키에만 null을 허용하므로, null이 올 수 있는 배열 키는 `'any'` 로 둔다.
 */

// 라이더 계정

export const KARTRIDER_OUID_LOOKUP_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    ouid_info: 'array',
  } satisfies ExpectedKeysOf<KartriderOuidLookup>,
};

export const KARTRIDER_USER_BASIC_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    racer_name: 'string',
    racer_date_create: 'string',
    racer_date_last_login: 'string',
    racer_date_last_logout: 'string',
    racer_level: 'number',
  } satisfies ExpectedKeysOf<KartriderUserBasic>,
};

export const KARTRIDER_USER_TITLE_EQUIPMENT_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title_equipment: 'array',
  } satisfies ExpectedKeysOf<KartriderUserTitleEquipment>,
};

// 공지

export const KARTRIDER_NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    notice: 'array',
  } satisfies ExpectedKeysOf<KartriderNoticeList>,
};

export const KARTRIDER_SEASON_NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    season_notice: 'array',
  } satisfies ExpectedKeysOf<KartriderSeasonNoticeList>,
};

export const KARTRIDER_EVENT_NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    event_notice: 'array',
  } satisfies ExpectedKeysOf<KartriderEventNoticeList>,
};

export const KARTRIDER_NOTICE_DETAIL_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    title: 'string',
    url: 'string',
    contents: 'string',
    date: 'string',
    notice_tag: 'any',
  } satisfies ExpectedKeysOf<KartriderNoticeDetail>,
};
