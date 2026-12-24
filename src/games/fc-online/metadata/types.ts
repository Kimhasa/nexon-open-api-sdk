// GET /static/fconline/meta/matchtype.json

/** 매치 종류의 번호와 이름. `client.fcOnline.getMatchTypeMeta()` 응답 배열의 항목이다. */
export interface FcMatchTypeMeta {
  /** 매치 종류 번호 (예: 50) */
  readonly matchtype: number;
  /** 매치 종류 이름 (예: "공식경기", "감독모드", "볼타 공식") */
  readonly desc: string;
}

// GET /static/fconline/meta/spid.json

/** 선수 카드 번호와 선수 이름. `client.fcOnline.getSpidMeta()` 응답 배열의 항목이다. */
export interface FcSpidMeta {
  /** 선수 카드 번호(spid). 클래스 번호 3자리와 선수 번호(pid) 6자리를 이어 붙인 값이다 */
  readonly id: number;
  /** 선수 이름 */
  readonly name: string;
}

// GET /static/fconline/meta/seasonid.json

/**
 * 예전 형식의 선수 클래스. `client.fcOnline.getSeasonIdMeta()` 응답 배열의 항목이다.
 *
 * @deprecated 넥슨이 2026년 11월 19일 이후 제공 종료를 안내했고, 2026년 12월에는 포털 문서에서도 이 목록이 빠졌다. 선수 클래스는 {@link FcClassMeta} 로 조회한다.
 */
export interface FcSeasonIdMeta {
  /** 선수 클래스 번호. 이름과 달리 공식경기 시즌 번호가 아니다 */
  readonly seasonId: number;
  /** 선수 클래스 이름 */
  readonly className: string;
  /** 선수 클래스 이미지 주소 */
  readonly seasonImg: string;
}

// GET /static/fconline/meta/spposition.json

/** 포지션의 번호와 이름. `client.fcOnline.getSpPositionMeta()` 응답 배열의 항목이다. */
export interface FcSpPositionMeta {
  /** 포지션 번호 (예: 0) */
  readonly spposition: number;
  /** 포지션 이름 (예: `"GK"`, `"CB"`, `"ST"`) */
  readonly desc: string;
}

// GET /static/fconline/meta/division.json

/** 공식경기 등급(디비전)의 번호와 이름. `client.fcOnline.getDivisionMeta()` 응답 배열의 항목이다. */
export interface FcDivisionMeta {
  /** 등급 번호 (예: 800) */
  readonly divisionId: number;
  /** 등급 이름 (예: "슈퍼 챔피언스") */
  readonly divisionName: string;
}

// GET /static/fconline/meta/division-volta.json

/** 볼타 공식경기 등급의 번호와 이름. `client.fcOnline.getDivisionVoltaMeta()` 응답 배열의 항목이다. */
export interface FcDivisionVoltaMeta {
  /** 볼타 등급 번호 (예: 1100). 같은 번호라도 공식경기 등급과 이름이 다르다 */
  readonly divisionId: number;
  /** 볼타 등급 이름 (예: "월드 스타") */
  readonly divisionName: string;
}

// GET /static/fconline/meta/season.json

/** 매치 종류별 최신 공식경기 시즌. `client.fcOnline.getSeasonMeta()` 응답 배열의 항목이다. */
export interface FcSeasonMeta {
  /** 매치 종류 번호 (50: 공식경기, 52: 감독모드) */
  readonly matchtype: number;
  /** 최신 시즌 번호 (예: 202606) */
  readonly seasonId: number;
}

// GET /static/fconline/meta/class.json

/** 선수 클래스(시즌 카드 종류). `client.fcOnline.getClassMeta()` 응답 배열의 항목이다. */
export interface FcClassMeta {
  /** 클래스 번호. 선수 카드 번호(spid)의 앞 3자리와 같다 (예: 100) */
  readonly class: number;
  /** 클래스 이름 (예: "ICON TM (ICON The Moment)") */
  readonly className: string;
  /** 클래스 아이콘 이미지 주소 */
  readonly classImg: string;
}
