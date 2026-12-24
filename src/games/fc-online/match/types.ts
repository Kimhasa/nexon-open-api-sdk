// GET /fconline/v1/match

/**
 * 모든 구단주의 매치 번호 목록 요청. `client.fcOnline.getAllMatchList()` 에 넣는다.
 *
 * @deprecated 넥슨이 2026년 7월 7일 이 조회의 제공을 종료했다. 개별 계정의 매치 기록은 `getMatchList()` 와 `FcUserMatchRequest` 로 조회한다.
 */
export interface FcMatchListRequest {
  /** 매치 종류 번호 (50: 공식경기, 52: 감독모드 등. `getMatchTypeMeta()` 참고) */
  readonly matchtype: number;
  /** 건너뛸 경기 수 (기본값: 0) */
  readonly offset?: number | undefined;
  /** 가져올 경기 수 (최대 100, 기본값: 100) */
  readonly limit?: number | undefined;
  /** 정렬 순서. `'desc'` 는 최근 경기부터, `'asc'` 는 오래된 경기부터다 (기본값: `'desc'`) */
  readonly orderby?: 'desc' | 'asc' | undefined;
}

// GET /fconline/v1/match-detail

/** 경기 한 판의 상세 기록. `client.fcOnline.getMatchDetail()` 의 응답이다. */
export interface FcMatchDetail {
  /** 매치 번호. 경기마다 부여되는 식별자다 */
  readonly matchId: string;
  /** 경기 일시 (UTC). 포털 예시처럼 끝에 `Z` 가 없으면 `new Date()` 가 현지 시각으로 읽으므로 `Z` 를 붙여 읽는다 */
  readonly matchDate: string;
  /** 매치 종류 번호 (50: 공식경기, 52: 감독모드 등. `getMatchTypeMeta()` 참고) */
  readonly matchType: number;
  /** 구단주별 경기 기록. 매치 통계가 만들어지기 전에 상대가 경기를 종료하면 상대 항목이 없을 수 있다 */
  readonly matchInfo: readonly FcMatchInfo[];
}

/** 경기에 참여한 구단주 한 명의 기록 */
export interface FcMatchInfo {
  /**
   * 계정 식별자. 이 구단주의 정보나 기록을 이어서 조회할 때 `getBasic()`, `getMaxDivision()`, `getMatchList()` 에 넣는다.
   * 타입이 `string` 이므로 TypeScript에서는 `info.ouid as OUID` 로 바꿔 넣는다.
   */
  readonly ouid: string;
  /** 구단주 닉네임 */
  readonly nickname: string;
  /** 경기 당시 등급(디비전) 번호. `getDivisionMeta()` 로 이름을 찾는다. 없을 수 있다 */
  readonly division?: number | undefined;
  /** 경기 결과와 파울, 점유율 같은 경기 전체 기록 */
  readonly matchDetail: FcMatchDetailInfo;
  /** 슛과 골 기록 */
  readonly shoot: FcMatchShoot;
  /** 슛 하나하나의 위치와 결과. 슛 차트를 그릴 때 쓴다 */
  readonly shootDetail: readonly FcMatchShootDetail[];
  /** 패스 기록 */
  readonly pass: FcMatchPass;
  /** 수비 기록 */
  readonly defence: FcMatchDefence;
  /** 출전 선수별 기록 */
  readonly player: readonly FcMatchPlayer[];
}

/** 구단주 한 명의 경기 결과와 경기 전체 기록 */
export interface FcMatchDetailInfo {
  /** 공식경기 시즌 번호 (예: 202606). `getSeasonMeta()` 의 목록에 없는 번호면 EA 리그 경기로 구분할 수 있다 */
  readonly seasonId: number;
  /** 매치 결과 (`"승"` | `"무"` | `"패"`) */
  readonly matchResult: string;
  /** 매치 종료 유형 (0: 정상 종료, 1: 몰수승, 2: 몰수패) */
  readonly matchEndType: number;
  /** 게임 일시정지 수 */
  readonly systemPause: number;
  /** 파울 수 */
  readonly foul: number;
  /** 부상 수 */
  readonly injury: number;
  /** 받은 레드카드 수 */
  readonly redCards: number;
  /** 받은 옐로카드 수 */
  readonly yellowCards: number;
  /** 드리블 거리 (야드) */
  readonly dribble: number;
  /** 코너킥 수 */
  readonly cornerKick: number;
  /** 점유율 */
  readonly possession: number;
  /** 오프사이드 수. 포털 스펙에 적힌 이름이지만 실제 응답에는 없다. 값은 `offsideCount` 로 온다 (2026-11-24 실측) */
  readonly OffsideCount?: number | undefined;
  /** 오프사이드 수. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `OffsideCount` 로 적혀 있다 */
  readonly offsideCount?: number | undefined;
  /** 경기 평점 */
  readonly averageRating: number;
  /** 사용한 컨트롤러. 포털 스펙은 keyboard, pad, etc 중 하나로 적는다 */
  readonly controller: string;
}

/** 구단주 한 명의 슛과 골 기록 */
export interface FcMatchShoot {
  /** 총 슛 수 */
  readonly shootTotal: number;
  /** 총 유효슛 수 */
  readonly effectiveShootTotal: number;
  /** 승부차기 슛 수 */
  readonly shootOutScore: number;
  /** 실제 골 수 (goalInPenalty + goalOutPenalty + goalPenaltyKick). 스코어를 보여 줄 때는 `goalTotalDisplay` 를 쓴다 */
  readonly goalTotal: number;
  /** 경기가 끝난 뒤 구단주에게 표시되는 골 수 */
  readonly goalTotalDisplay: number;
  /** 자책골 수 */
  readonly ownGoal: number;
  /** 헤딩 슛 수 */
  readonly shootHeading: number;
  /** 헤딩 골 수 */
  readonly goalHeading: number;
  /** 프리킥 슛 수 */
  readonly shootFreekick: number;
  /** 프리킥 골 수 */
  readonly goalFreekick: number;
  /** 페널티박스 안에서 찬 슛 수 */
  readonly shootInPenalty: number;
  /** 페널티박스 안에서 넣은 골 수 */
  readonly goalInPenalty: number;
  /** 페널티박스 밖에서 찬 슛 수 */
  readonly shootOutPenalty: number;
  /** 페널티박스 밖에서 넣은 골 수 */
  readonly goalOutPenalty: number;
  /** 페널티킥 슛 수 */
  readonly shootPenaltyKick: number;
  /** 페널티킥 골 수 */
  readonly goalPenaltyKick: number;
}

/**
 * 슛 하나의 시각, 위치, 결과.
 *
 * `goalTime` 은 전반과 후반, 연장을 구분하는 값이 섞여 있어서 아래 규칙으로 풀어야 초 단위 시각이 된다.
 *
 * - `2^24*0 ~ 2^24*1 - 1`: 전반전. 그대로 쓴다
 * - `2^24*1 ~ 2^24*2 - 1`: 후반전. `2^24*1` 을 빼고 `45*60` 을 더한다
 * - `2^24*2 ~ 2^24*3 - 1`: 연장 전반. `2^24*2` 를 빼고 `90*60` 을 더한다
 * - `2^24*3 ~ 2^24*4 - 1`: 연장 후반. `2^24*3` 을 빼고 `105*60` 을 더한다
 * - `2^24*4 ~ 2^24*5 - 1`: 승부차기. `2^24*4` 를 빼고 `120*60` 을 더한다
 */
export interface FcMatchShootDetail {
  /** 슛 시각. 전반과 후반 구분이 섞인 값이므로 {@link FcMatchShootDetail} 의 규칙대로 풀어 쓴다 */
  readonly goalTime: number;
  /** 슛 x좌표 (전체 경기장 기준) */
  readonly x: number;
  /** 슛 y좌표 (전체 경기장 기준) */
  readonly y: number;
  /**
   * 슛 종류.
   * 1: normal, 2: finesse, 3: header, 4: lob(로빙슛), 5: flare(플레어슛), 6: low(낮은 슛),
   * 7: volley(발리), 8: free-kick(프리킥), 9: penalty(페널티킥), 10: knuckle(무회전슛),
   * 11: bicycle(바이시클킥), 12: super(파워샷)
   */
  readonly type: number;
  /** 슛 결과 (1: 유효슛, 2: 빗나감, 3: 골) */
  readonly result: number;
  /** 슛을 찬 선수의 카드 번호 (`getSpidMeta()` 참고) */
  readonly spId: number;
  /** 슛을 찬 선수 카드의 강화 등급 */
  readonly spGrade: number;
  /** 슛을 찬 선수의 레벨 */
  readonly spLevel: number;
  /** 슛을 찬 선수가 임대 선수면 true */
  readonly spIdType: boolean;
  /** 어시스트를 받은 골이면 true */
  readonly assist: boolean;
  /** 어시스트 선수의 카드 번호 (-1이면 없음). 포털 스펙에 적힌 이름이지만 실제 응답에는 없다. 값은 `assistSpId` 로 온다 (2026-11-24 실측) */
  readonly assistSpI?: number | undefined;
  /** 어시스트 선수의 카드 번호 (-1이면 없음). 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `assistSpI` 로 적혀 있다 */
  readonly assistSpId?: number | undefined;
  /** 어시스트 x좌표 */
  readonly assistX: number;
  /** 어시스트 y좌표 */
  readonly assistY: number;
  /** 골포스트를 맞혔으면 true */
  readonly hitPost: boolean;
  /** 페널티박스 안에서 찬 슛이면 true */
  readonly inPenalty: boolean;
}

/** 구단주 한 명의 패스 기록 */
export interface FcMatchPass {
  /** 패스 시도 수 */
  readonly passTry: number;
  /** 패스 성공 수 */
  readonly passSuccess: number;
  /** 숏 패스 시도 수 */
  readonly shortPassTry: number;
  /** 숏 패스 성공 수 */
  readonly shortPassSuccess: number;
  /** 롱 패스 시도 수 */
  readonly longPassTry: number;
  /** 롱 패스 성공 수 */
  readonly longPassSuccess: number;
  /** 바운싱 롭 패스 시도 수 */
  readonly bouncingLobPassTry: number;
  /** 바운싱 롭 패스 성공 수 */
  readonly bouncingLobPassSuccess: number;
  /** 드리븐 땅볼 패스 시도 수 */
  readonly drivenGroundPassTry: number;
  /** 드리븐 땅볼 패스 성공 수 */
  readonly drivenGroundPassSuccess: number;
  /** 스루 패스 시도 수 */
  readonly throughPassTry: number;
  /** 스루 패스 성공 수 */
  readonly throughPassSuccess: number;
  /** 로빙 스루 패스 시도 수 */
  readonly lobbedThroughPassTry: number;
  /** 로빙 스루 패스 성공 수 */
  readonly lobbedThroughPassSuccess: number;
}

/** 구단주 한 명의 수비 기록 */
export interface FcMatchDefence {
  /** 블락 시도 수 */
  readonly blockTry: number;
  /** 블락 성공 수 */
  readonly blockSuccess: number;
  /** 태클 시도 수 */
  readonly tackleTry: number;
  /** 태클 성공 수 */
  readonly tackleSuccess: number;
}

/** 출전 선수 한 명의 경기 기록 */
export interface FcPlayerStatus {
  /** 슛 수 */
  readonly shoot: number;
  /** 유효슛 수 */
  readonly effectiveShoot: number;
  /** 어시스트 수 */
  readonly assist: number;
  /** 득점 수 */
  readonly goal: number;
  /** 드리블 거리 (야드) */
  readonly dribble: number;
  /** 인터셉트 수 */
  readonly intercept: number;
  /** 디펜딩 수 */
  readonly defending: number;
  /** 패스 시도 수 */
  readonly passTry: number;
  /** 패스 성공 수 */
  readonly passSuccess: number;
  /** 드리블 시도 수 */
  readonly dribbleTry: number;
  /** 드리블 성공 수 */
  readonly dribbleSuccess: number;
  /** 볼 소유 시도 수 */
  readonly ballPossesionTry: number;
  /** 볼 소유 성공 수. 포털 스펙에 적힌 이름이지만 실제 응답에는 없다. 값은 `ballPossesionSuccess` 로 온다 (2026-11-24 실측) */
  readonly ballPossesionSuc?: number | undefined;
  /** 볼 소유 성공 수. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `ballPossesionSuc` 로 적혀 있다 */
  readonly ballPossesionSuccess?: number | undefined;
  /** 공중볼 경합 시도 수 */
  readonly aerialTry: number;
  /** 공중볼 경합 성공 수 */
  readonly aerialSuccess: number;
  /** 블락 시도 수 */
  readonly blockTry: number;
  /** 블락 성공 수 */
  readonly block: number;
  /** 태클 시도 수 */
  readonly tackleTry: number;
  /** 태클 성공 수 */
  readonly tackle: number;
  /** 옐로카드 수 */
  readonly yellowCards: number;
  /** 레드카드 수 */
  readonly redCards: number;
  /** 선수 평점 */
  readonly spRating: number;
}

/** 출전 선수 한 명의 카드, 포지션, 경기 기록 */
export interface FcMatchPlayer {
  /** 선수 카드 번호 (`getSpidMeta()` 참고) */
  readonly spId: number;
  /** 선수 포지션 번호 (`getSpPositionMeta()` 참고, 예: 0 = GK) */
  readonly spPosition: number;
  /** 선수 카드의 강화 등급 */
  readonly spGrade: number;
  /** 이 경기에서 남긴 기록 */
  readonly status: FcPlayerStatus;
}
