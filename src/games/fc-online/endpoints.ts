/**
 * EA SPORTS FC 온라인의 정적 메타데이터와 선수 이미지 주소.
 *
 * 계정, 매치, 랭커 조회(`/fconline/v1/...`)는 `FcOnlineClient` 가 `buildUrl()` 로 조립한다.
 * 여기에는 경로 형식이 다른 정적 메타데이터와 호스트가 다른 선수 이미지 주소만 둔다.
 * 같은 경로를 두 곳에 적으면 한쪽만 고쳐도 요청에 반영되지 않기 때문이다.
 *
 * @see https://openapi.nexon.com/game/fconline/
 */

const STATIC = 'https://open.api.nexon.com/static/fconline/meta';
const CDN = 'https://fco.dn.nexoncdn.co.kr/live/externalAssets/common';

/** 번호를 이름으로 바꾸는 정적 메타데이터 주소. API Key 없이 받을 수 있다. */
export const FC_METADATA_ENDPOINTS = {
  /** 매치 종류의 번호와 이름 */
  MATCH_TYPE: `${STATIC}/matchtype.json`,
  /** 선수 카드 번호(spid)와 선수 이름 */
  SPID: `${STATIC}/spid.json`,
  /** 예전 형식의 선수 클래스. 넥슨이 제공 종료를 안내했고 포털 문서에서도 빠졌다 */
  SEASON_ID: `${STATIC}/seasonid.json`,
  /** 매치 종류별 최신 공식경기 시즌 */
  SEASON: `${STATIC}/season.json`,
  /** 선수 클래스(시즌 카드 종류) */
  CLASS: `${STATIC}/class.json`,
  /** 포지션의 번호와 이름 */
  SP_POSITION: `${STATIC}/spposition.json`,
  /** 공식경기 등급의 번호와 이름 */
  DIVISION: `${STATIC}/division.json`,
  /** 볼타 공식경기 등급의 번호와 이름 */
  DIVISION_VOLTA: `${STATIC}/division-volta.json`,
} as const;

/** 선수 이미지 주소의 앞부분. 뒤에 `/p{spid 또는 pid}.png` 를 붙인다. */
export const FC_IMAGE_ENDPOINTS = {
  /** 선수 액션샷 */
  ACTION_SHOT: `${CDN}/playersAction`,
  /** 선수 얼굴 */
  PLAYER: `${CDN}/players`,
} as const;
