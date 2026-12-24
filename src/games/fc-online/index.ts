export { FcOnlineClient } from './FcOnlineClient.js';

// 카테고리별 요청/응답 타입 (계정 식별자 OUID 포함)
export { FC_TRADE_TYPES } from './user/types.js';
export type * from './user/types.js';
export type * from './match/types.js';
export type * from './ranker/types.js';
export type * from './metadata/types.js';

// sub-path만으로 클라이언트를 만들 수 있게 HTTP 계층을 함께 내보낸다
export { HttpClient } from '../../core/http/HttpClient.js';
export type { HttpClientConfig } from '../../core/http/http-types.js';
