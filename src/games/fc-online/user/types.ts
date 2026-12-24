import type { Brand } from '../../../core/types/branded.js';

/**
 * EA SPORTS FC 온라인 계정 식별자(ouid).
 *
 * `client.fcOnline.getOuid()` 에 구단주 닉네임을 넣어 받아 두고, 구단주 정보와 경기 기록을 조회할 때 넣는다.
 * 게임 콘텐츠 변경으로 바뀔 수 있으므로 저장한 값으로 조회가 실패하면 닉네임으로 다시 받는다.
 */
export type OUID = Brand<string, 'OUID'>;

// GET /fconline/v1/user/basic

/** 구단주 기본 정보. `client.fcOnline.getBasic()` 의 응답이다. */
export interface FcUserBasic {
  /** 계정 식별자 */
  readonly ouid: OUID;
  /** 구단주 닉네임 */
  readonly nickname: string;
  /** 구단주 레벨 */
  readonly level: number;
}

// GET /fconline/v1/user/maxdivision

/** 매치 종류 하나의 역대 최고 등급(디비전). `client.fcOnline.getMaxDivision()` 응답 배열의 항목이다. */
export interface FcMaxDivision {
  /** 매치 종류 번호 (50: 공식경기, 52: 감독모드 등. `getMatchTypeMeta()` 참고) */
  readonly matchType: number;
  /** 등급(디비전) 번호 (예: 800 = 슈퍼 챔피언스). 공식경기는 `getDivisionMeta()`, 볼타는 `getDivisionVoltaMeta()` 로 이름을 찾는다 */
  readonly division: number;
  /** 최고 등급을 달성한 일시 (UTC, ISO 8601). 포털 예시처럼 끝에 `Z` 가 없으면 `new Date()` 가 현지 시각으로 읽으므로 `Z` 를 붙여 읽는다 */
  readonly achievementDate: string;
}

// GET /fconline/v1/user/match

/** 구단주의 매치 번호 목록 요청. `client.fcOnline.getMatchList()` 에 넣는다. */
export interface FcUserMatchRequest {
  /** 계정 식별자 */
  readonly ouid: OUID;
  /** 매치 종류 번호 (50: 공식경기, 52: 감독모드 등. `getMatchTypeMeta()` 참고) */
  readonly matchtype: number;
  /** 건너뛸 경기 수 (기본값: 0) */
  readonly offset?: number | undefined;
  /** 가져올 경기 수 (최대 100, 기본값: 100) */
  readonly limit?: number | undefined;
}

// GET /fconline/v1/user/trade

/** 이적시장 거래 종류 목록 (buy: 구입, sell: 판매) */
export const FC_TRADE_TYPES = ['buy', 'sell'] as const;

/** 이적시장 거래 종류 (`'buy'`: 구입, `'sell'`: 판매) */
export type FcTradeType = (typeof FC_TRADE_TYPES)[number];

/** 이적시장 거래 기록 요청. `client.fcOnline.getTradeList()` 에 넣는다. */
export interface FcUserTradeRequest {
  /** 거래 종류 (`'buy'`: 구입, `'sell'`: 판매) */
  readonly tradetype: FcTradeType;
  /** 건너뛸 거래 수 (기본값: 0) */
  readonly offset?: number | undefined;
  /** 가져올 거래 수 (최대 100, 기본값: 100) */
  readonly limit?: number | undefined;
}

/** 이적시장 거래 한 건. `client.fcOnline.getTradeList()` 응답 배열의 항목이다. */
export interface FcTradeRecord {
  /**
   * 거래 일시 (UTC). 구입은 등록한 시점, 판매는 완료된 시점이다.
   * 포털 예시처럼 끝에 `Z` 가 없으면 `new Date()` 가 현지 시각으로 읽으므로 `Z` 를 붙여 읽는다.
   */
  readonly tradeDate: string;
  /** 거래마다 부여되는 식별자. 저장한 거래의 중복을 거를 때 쓴다 */
  readonly saleSn: string;
  /** 거래한 선수 카드 번호 (`getSpidMeta()` 참고) */
  readonly spid: number;
  /** 거래한 선수 카드의 강화 등급 */
  readonly grade: number;
  /** 거래 가격 (BP) */
  readonly value: number;
}
