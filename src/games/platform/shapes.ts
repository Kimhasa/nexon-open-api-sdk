import type { ExpectedKeysOf, ShapeDescriptor } from '../../core/validation/response-shape.js';
import type { PlatformNoticeList } from './notice/types.js';

/**
 * NEXON Open API 공지 응답의 최상위 키와 값의 종류.
 *
 * `responseValidation: true` 로 켜는 응답 검사가 실제 응답과 비교할 기준으로 쓴다.
 */

// 공지

export const PLATFORM_NOTICE_LIST_SHAPE: ShapeDescriptor = {
  expectedKeys: {
    notice: 'array',
  } satisfies ExpectedKeysOf<PlatformNoticeList>,
};
