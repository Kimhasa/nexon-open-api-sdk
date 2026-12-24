/**
 * EA SPORTS FC 온라인 API 엔드포인트 상수.
 *
 * 계정, 매치, 랭커 조회(`/fconline/v1/...`)는 `FcOnlineClient` 가 `buildUrl()` 로 조립한다.
 * 여기에는 경로 꼴이 다른 정적 메타데이터와 호스트가 다른 선수 이미지 주소만 둔다.
 * 같은 경로를 두 곳에 적으면 한쪽만 고쳐도 요청에 반영되지 않기 때문이다.
 *
 * @see https://openapi.nexon.com/game/fconline/
 */

const STATIC = 'https://open.api.nexon.com/static/fconline/meta';
const CDN = 'https://fco.dn.nexoncdn.co.kr/live/externalAssets/common';

// ─── MetaData (메타데이터 정보 조회) ───────────────────────────────
export const FC_METADATA_ENDPOINTS = {
  /** 매치 종류(matchtype) 메타데이터 */
  MATCH_TYPE: `${STATIC}/matchtype.json`,
  /** 선수 식별자(spid) 메타데이터 */
  SPID: `${STATIC}/spid.json`,
  /** 예전 형식의 선수 클래스 메타데이터. 넥슨이 제공 종료를 안내했고 포털 문서에서 빠졌다 */
  SEASON_ID: `${STATIC}/seasonid.json`,
  /** 공식경기 시즌 메타데이터 */
  SEASON: `${STATIC}/season.json`,
  /** 선수 클래스 메타데이터 */
  CLASS: `${STATIC}/class.json`,
  /** 선수 포지션(spposition) 메타데이터 */
  SP_POSITION: `${STATIC}/spposition.json`,
  /** 등급 식별자(division) 메타데이터 */
  DIVISION: `${STATIC}/division.json`,
  /** 볼타 공식경기 등급 식별자 메타데이터 */
  DIVISION_VOLTA: `${STATIC}/division-volta.json`,
} as const;

// ─── Image (이미지 정보 조회) ──────────────────────────────────────
export const FC_IMAGE_ENDPOINTS = {
  /** 선수 액션샷 이미지 base URL (`/p{spid 또는 pid}.png` 붙여서 사용) */
  ACTION_SHOT: `${CDN}/playersAction`,
  /** 선수 이미지 base URL (`/p{spid 또는 pid}.png` 붙여서 사용) */
  PLAYER: `${CDN}/players`,
} as const;
