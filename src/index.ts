// Main entry point
export { NexonClient } from './NexonClient.js';
export type { NexonClientOptions } from './NexonClient.js';

// Errors
export {
  NexonError,
  NexonRateLimitError,
  NexonAuthError,
  NexonNotFoundError,
  NexonBadRequestError,
  NexonDataNotReadyError,
  NexonServerError,
  NexonMaintenanceError,
  NEXON_ERROR_CODES,
  classifyError,
} from './core/errors/index.js';
export type { NexonErrorCode, NexonErrorPayload } from './core/errors/index.js';
export { maskIdentifier, maskIdentifiers } from './core/http/mask.js';

// Types
export { toNexonDate } from './games/_base/maple-date.js';
export type { DateRange } from './games/_base/maple-date.js';
export type { CursorPage, CursorPageRequest, AutoPaginationOptions } from './core/types/index.js';

// 게임 (sub-path로도 가져올 수 있다)
//
// 공개할 Client와 타입은 각 게임의 src/games/{dir}/index.ts 가 관리한다. 여기서 이름을 따로 나열하면 새 타입이
// 루트에서만 빠지기 쉬우므로 게임 진입점을 그대로 다시 내보낸다. 이름이 겹치지 않게 공개 이름에는 게임 prefix를
// 붙인다 (메이플스토리와 EA SPORTS FC 온라인의 OUID 는 예외).

// 메이플스토리
export * from './games/maplestory/index.js';

// 메이플스토리M
export * from './games/maplestory-m/index.js';

// MapleStorySEA
export * from './games/maplestory-sea/index.js';

// MapleStoryTaiwan
export * from './games/maplestory-tw/index.js';

// EA SPORTS FC 온라인
export * from './games/fc-online/index.js';

// 퍼스트 디센던트 (The First Descendant)
export * from './games/first-descendant/index.js';

// 마비노기 영웅전
export * from './games/mabinogi-heroes/index.js';

// 서든어택
export * from './games/sudden-attack/index.js';

// 카트라이더 러쉬플러스
export * from './games/kartrider/index.js';

// 바람의나라
export * from './games/baram/index.js';

// 마비노기
export * from './games/mabinogi/index.js';

// 바람의나라: 연
export * from './games/baram-yeon/index.js';

// V4
export * from './games/v4/index.js';

// 히트2
export * from './games/hit2/index.js';

// NEXON Open API 공지
export * from './games/platform/index.js';

// HttpClient (for advanced usage)
export { HttpClient } from './core/http/HttpClient.js';
export type {
  HttpClientConfig,
  HttpRequestOptions,
  HttpRequestInfo,
  HttpResponseInfo,
  HttpRetryInfo,
  RequestInterceptor,
  ResponseInterceptor,
  RetryInterceptor,
  HttpLogger,
} from './core/http/http-types.js';

// Metadata
export { API_METADATA, getApiMetadata } from './core/metadata/api-metadata.js';
export type { GameApiMetadata } from './core/metadata/api-metadata.js';

// Validation (advanced)
export type {
  ShapeDescriptor,
  ShapeMismatch,
  ExpectedType,
} from './core/validation/response-shape.js';

// Deprecation
export { emitDeprecation } from './core/deprecation/deprecation.js';
