// GET /fconline/v1/ranker-stats

/** 평균 기록을 볼 선수 카드와 포지션 한 쌍 */
export interface FcRankerPlayer {
  /** 선수 카드 번호 (`getSpidMeta()` 참고) */
  readonly id: number;
  /** 선수 포지션 번호 (`getSpPositionMeta()` 참고, 예: 0 = GK) */
  readonly po: number;
}

/** TOP 10,000 랭커의 선수 평균 기록 요청. `client.fcOnline.getRankerStats()` 에 넣는다. */
export interface FcRankerStatsRequest {
  /** 매치 종류 번호 (50: 공식경기, 52: 감독모드 등. `getMatchTypeMeta()` 참고) */
  readonly matchtype: number;
  /** 조회할 선수 목록. 한 번에 50명 이내가 적합하다. 너무 많으면 넥슨 서버가 HTTP 413으로 거절할 수 있다 */
  readonly players: readonly FcRankerPlayer[];
}

/** 랭커가 이 선수 카드를 이 포지션에 썼을 때의 20경기 평균 기록 */
export interface FcRankerPlayerStatus {
  /** 평균 슛 수 */
  readonly shoot: number;
  /** 평균 유효슛 수 */
  readonly effectiveShoot: number;
  /** 평균 어시스트 수 */
  readonly assist: number;
  /** 평균 득점 수 */
  readonly goal: number;
  /** 평균 드리블 거리 (야드) */
  readonly dribble: number;
  /** 평균 드리블 시도 수 */
  readonly dribbleTry: number;
  /** 평균 드리블 성공 수 */
  readonly dribbleSuccess: number;
  /** 평균 패스 시도 수 */
  readonly passTry: number;
  /** 평균 패스 성공 수 */
  readonly passSuccess: number;
  /** 평균 블락 성공 수 */
  readonly block: number;
  /** 평균 태클 성공 수 */
  readonly tackle: number;
  /** 이 포지션으로 경기에 참여한 횟수. 다른 필드와 달리 평균이 아니다 */
  readonly matchCount: number;
}

/** TOP 10,000 랭커가 쓴 선수 카드의 포지션별 평균 기록. `client.fcOnline.getRankerStats()` 응답 배열의 항목이다. */
export interface FcRankerStats {
  /** 선수 카드 번호 (`getSpidMeta()` 참고). 포털 스펙에 적힌 이름이지만 실제 응답에는 없다. 값은 `spid` 로 온다 (2026-11-24 실측) */
  readonly spId?: number | undefined;
  /** 선수 카드 번호 (`getSpidMeta()` 참고). 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `spId` 로 적혀 있다 */
  readonly spid?: number | undefined;
  /** 선수 포지션 번호 (`getSpPositionMeta()` 참고, 예: 0 = GK) */
  readonly spPosition: number;
  /** 20경기 평균 기록 */
  readonly status: FcRankerPlayerStatus;
  /** 기록이 집계된 시각 (UTC). 포털 예시처럼 끝에 `Z` 가 없으면 `new Date()` 가 현지 시각으로 읽으므로 `Z` 를 붙여 읽는다 */
  readonly createDate: string;
}
