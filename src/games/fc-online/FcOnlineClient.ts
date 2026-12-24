import {
  assertInteger,
  assertNonEmptyString,
  assertOneOf,
  invalidInput,
} from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { emitDeprecation } from '../../core/deprecation/deprecation.js';
import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { FC_TRADE_TYPES } from './user/types.js';
import type { OUID } from './user/types.js';
import {
  FC_CLASS_META_SHAPE,
  FC_DIVISION_META_SHAPE,
  FC_MATCH_DETAIL_SHAPE,
  FC_MATCH_ID_LIST_SHAPE,
  FC_MATCH_TYPE_META_SHAPE,
  FC_MAX_DIVISION_SHAPE,
  FC_OUID_SHAPE,
  FC_RANKER_STATS_SHAPE,
  FC_SEASON_ID_META_SHAPE,
  FC_SEASON_META_SHAPE,
  FC_SPID_META_SHAPE,
  FC_SP_POSITION_META_SHAPE,
  FC_TRADE_LIST_SHAPE,
  FC_USER_BASIC_SHAPE,
} from './shapes.js';
import type {
  FcUserBasic,
  FcMaxDivision,
  FcUserMatchRequest,
  FcUserTradeRequest,
  FcTradeRecord,
} from './user/types.js';
import type { FcMatchListRequest, FcMatchDetail } from './match/types.js';
import type { FcRankerPlayer, FcRankerStatsRequest, FcRankerStats } from './ranker/types.js';
import { FC_METADATA_ENDPOINTS, FC_IMAGE_ENDPOINTS } from './endpoints.js';
import type {
  FcMatchTypeMeta,
  FcSpidMeta,
  FcSeasonIdMeta,
  FcSeasonMeta,
  FcClassMeta,
  FcSpPositionMeta,
  FcDivisionMeta,
  FcDivisionVoltaMeta,
} from './metadata/types.js';

// 실제 정적 응답은 포털 YAML의 seasonId 정수 대신 seasonid 문자열을 사용한다.
// 어느 키로 오든, 문자열이든 숫자든 받을 수 있게 둘 다 넓게 적는다.
interface FcSeasonMetaWire {
  readonly matchtype: number;
  readonly seasonid?: string | number | null | undefined;
  readonly seasonId?: string | number | null | undefined;
}

// 포털은 players를 "URL 인코딩한 Json Array"로 설명하지만 인코딩은 SDK가 한다.
// JSON 문자열을 그대로 받으면 한 번 더 감싸져 잘못된 값이 나가므로 배열만 받는다.
function assertRankerPlayers(players: unknown): asserts players is readonly FcRankerPlayer[] {
  if (!Array.isArray(players)) {
    invalidInput(
      'players는 { id, po } 배열이어야 합니다.',
      '인코딩은 SDK가 처리하므로 JSON 문자열로 바꾸지 말고 배열을 그대로 넣어 주세요. 예: [{ id: 100167680, po: 18 }]',
    );
  }
  const list: readonly unknown[] = players;
  if (list.length === 0) {
    invalidInput('players가 비어 있습니다.', '조회할 선수와 포지션을 한 쌍 이상 넣어 주세요.');
  }
  for (const [index, player] of list.entries()) {
    if (typeof player !== 'object' || player === null) {
      invalidInput(
        `players[${index}] 항목이 { id, po } 객체가 아닙니다.`,
        '선수 카드 번호(spid)를 id에, 포지션 번호를 po에 넣어 주세요. 예: { id: 100167680, po: 18 }',
      );
    }
    const { id, po } = player as { readonly id?: unknown; readonly po?: unknown };
    assertInteger(id, `players[${index}].id`, {
      hint: '선수 카드 번호(spid)를 숫자로 넣어 주세요. 번호는 getSpidMeta()에서 확인할 수 있습니다.',
    });
    assertInteger(po, `players[${index}].po`, {
      hint: '포지션 번호를 숫자로 넣어 주세요. 번호는 getSpPositionMeta()에서 확인할 수 있습니다 (예: 0은 GK).',
    });
  }
}

/**
 * EA SPORTS FC 온라인의 구단주 정보, 경기 기록, 랭커 기록, 선수 이미지를 조회하는 클라이언트.
 *
 * 구단주 닉네임으로 계정 식별자(ouid)를 먼저 받고, 그 값으로 구단주 정보와 경기 기록을 조회한다.
 * 매치 종류, 등급, 선수, 포지션은 번호로 오므로 `get...Meta()` 로 이름을 찾아 바꾼다.
 * 경기 데이터는 매시 정각에 두 시간 전까지의 내용이 갱신된다. 예를 들어 오후 3시 5분에는 오후 1시까지의 기록이 조회된다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 *
 * const ouid = await client.fcOnline.getOuid('닉네임');
 * const basic = await client.fcOnline.getBasic(ouid);
 * const divisions = await client.fcOnline.getMaxDivision(ouid);
 * ```
 */
export class FcOnlineClient extends AbstractGameClient {
  protected readonly pathPrefix = 'fconline';

  // 계정 정보

  /**
   * 구단주 닉네임으로 계정 식별자(ouid)를 조회한다.
   *
   * 구단주 정보와 경기 기록을 조회할 때 이 값을 넣는다. 게임 콘텐츠 변경으로 ouid가 바뀔 수 있다.
   *
   * @param nickname - 게임에서 쓰는 구단주 닉네임
   * @throws {NexonBadRequestError} 닉네임이 비어 있을 때
   * @throws {NexonNotFoundError} 그런 닉네임의 구단주가 없을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 디스코드 봇의 !전적 닉네임 에 답할 때
   * const ouid = await client.fcOnline.getOuid('닉네임');
   * ```
   */
  async getOuid(nickname: string): Promise<OUID> {
    assertNonEmptyString(nickname, 'nickname', undefined, 'trim-truthy');
    const url = this.buildUrl('id');
    const notFound = {
      message: `'${nickname}' 구단주를 찾을 수 없습니다.`,
      hint: 'EA SPORTS FC 온라인 구단주 닉네임을 확인해 주세요. 닉네임을 바꿨다면 새 닉네임으로 조회해 주세요.',
    };
    const response = await lookupByName(
      () => this.http.get<{ ouid: string }>(url, { nickname }, FC_OUID_SHAPE),
      notFound,
    );
    return response.ouid as OUID;
  }

  /**
   * 구단주 기본 정보(닉네임과 레벨)를 조회한다.
   *
   * @param ouid - 계정 식별자. {@link FcOnlineClient.getOuid} 로 얻는다
   * @throws {NexonBadRequestError} ouid가 비어 있거나 형식이 잘못됐을 때. 빈 값은 요청 전에 막는다
   * @throws {NexonNotFoundError} ouid에 해당하는 계정이 없거나 식별자가 바뀌었을 때 (`OPENAPI00003`). 닉네임으로 {@link FcOnlineClient.getOuid} 를 다시 호출한다
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 전적 검색 사이트의 구단주 프로필을 그릴 때
   * const ouid = await client.fcOnline.getOuid('닉네임');
   * const basic = await client.fcOnline.getBasic(ouid);
   * console.log(`${basic.nickname} (Lv.${basic.level})`);
   * ```
   */
  async getBasic(ouid: OUID): Promise<FcUserBasic> {
    assertNonEmptyString(ouid, 'ouid', undefined, 'trim-truthy');
    const url = this.buildUrl('user/basic');
    return this.http.get<FcUserBasic>(url, { ouid: ouid as string }, FC_USER_BASIC_SHAPE);
  }

  /**
   * 역대 최고 등급(디비전)과 달성 일자를 매치 종류별로 조회한다.
   *
   * 최고 등급은 공식경기, 감독모드, 볼타 공식처럼 매치 종류마다 따로 있어서 항상 배열로 돌려준다.
   * 한 종류만 있어도 길이 1인 배열이다. `matchType` 은 {@link FcOnlineClient.getMatchTypeMeta},
   * `division` 은 {@link FcOnlineClient.getDivisionMeta} (볼타는 {@link FcOnlineClient.getDivisionVoltaMeta}) 로
   * 이름을 찾는다.
   *
   * @param ouid - 계정 식별자. {@link FcOnlineClient.getOuid} 로 얻는다
   * @throws {NexonBadRequestError} ouid가 비어 있거나 형식이 잘못됐을 때. 빈 값은 요청 전에 막는다
   * @throws {NexonNotFoundError} ouid에 해당하는 계정이 없거나 식별자가 바뀌었을 때 (`OPENAPI00003`). 닉네임으로 {@link FcOnlineClient.getOuid} 를 다시 호출한다
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 구단주 프로필에 매치 종류별 최고 등급을 표시할 때
   * const ouid = await client.fcOnline.getOuid('닉네임');
   * const divisions = await client.fcOnline.getMaxDivision(ouid);
   * for (const division of divisions) {
   *   // matchType 50 = 공식경기, 52 = 감독모드. division 은 등급 번호 (예: 800 = 슈퍼 챔피언스)
   *   console.log(`매치 ${division.matchType}: 등급 ${division.division}`);
   * }
   * ```
   */
  async getMaxDivision(ouid: OUID): Promise<readonly FcMaxDivision[]> {
    assertNonEmptyString(ouid, 'ouid', undefined, 'trim-truthy');
    const url = this.buildUrl('user/maxdivision');
    const response = await this.http.get<FcMaxDivision | FcMaxDivision[]>(
      url,
      { ouid },
      FC_MAX_DIVISION_SHAPE,
    );
    return Array.isArray(response) ? response : [response];
  }

  /**
   * 구단주가 치른 경기의 매치 번호 목록을 매치 종류별로 조회한다.
   *
   * 최근 경기부터 온다. 경기 내용은 받은 매치 번호를 {@link FcOnlineClient.getMatchDetail} 에 넣어 조회한다.
   * 더 예전 경기는 `offset` 을 늘려 이어서 조회한다.
   *
   * @param params.ouid - 계정 식별자. {@link FcOnlineClient.getOuid} 로 얻는다
   * @param params.matchtype - 매치 종류 번호 (50: 공식경기, 52: 감독모드, 214: 볼타 공식 등. 전체 목록은 {@link FcOnlineClient.getMatchTypeMeta})
   * @param params.offset - 건너뛸 경기 수 (기본값: 0)
   * @param params.limit - 가져올 경기 수 (최대 100, 기본값: 100)
   * @throws {NexonBadRequestError} ouid가 비어 있거나, ouid 또는 matchtype의 형식이 잘못됐을 때. 빈 ouid는 요청 전에 막는다
   * @throws {NexonNotFoundError} ouid에 해당하는 계정이 없거나 식별자가 바뀌었을 때 (`OPENAPI00003`). 닉네임으로 {@link FcOnlineClient.getOuid} 를 다시 호출한다
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 전적 검색에 공식경기 최근 10경기의 매치 번호를 받을 때
   * const ouid = await client.fcOnline.getOuid('닉네임');
   * const matchIds = await client.fcOnline.getMatchList({
   *   ouid,
   *   matchtype: 50,
   *   limit: 10,
   * });
   * for (const id of matchIds) {
   *   console.log(id);
   * }
   * ```
   */
  async getMatchList(params: FcUserMatchRequest): Promise<string[]> {
    // JavaScript에서 요청 객체를 통째로 빠뜨려도 TypeError 대신 입력 안내를 받도록 `params?.` 로 읽는다.
    assertNonEmptyString(params?.ouid, 'ouid', undefined, 'trim-truthy');
    const url = this.buildUrl('user/match');
    return this.http.get<string[]>(
      url,
      {
        ouid: params.ouid as string,
        matchtype: params.matchtype,
        offset: params.offset,
        limit: params.limit,
      },
      FC_MATCH_ID_LIST_SHAPE,
    );
  }

  /**
   * 내 이적시장 거래 기록(거래한 선수 카드, 강화 등급, 거래 가격)을 조회한다.
   *
   * 최근 거래부터 온다. API Key를 발급한 넥슨 계정 본인의 거래 기록만 조회된다.
   *
   * @param params.tradetype - 거래 종류 (`'buy'`: 구입, `'sell'`: 판매)
   * @param params.offset - 건너뛸 거래 수 (기본값: 0)
   * @param params.limit - 가져올 거래 수 (최대 100, 기본값: 100)
   * @throws {NexonBadRequestError} tradetype이 `'buy'` 나 `'sell'` 이 아닐 때. 요청 전에 막는다
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 이적시장 가계부에 최근 구입 10건을 적을 때
   * const trades = await client.fcOnline.getTradeList({ tradetype: 'buy', limit: 10 });
   * for (const t of trades) {
   *   console.log(`선수 카드 ${t.spid}: ${t.value}BP (${t.tradeDate})`);
   * }
   * ```
   */
  async getTradeList(params: FcUserTradeRequest): Promise<FcTradeRecord[]> {
    // JavaScript에서 요청 객체를 통째로 빠뜨려도 TypeError 대신 입력 안내를 받도록 `params?.` 로 읽는다.
    assertOneOf(params?.tradetype, FC_TRADE_TYPES, 'tradetype');
    const url = this.buildUrl('user/trade');
    return this.http.get<FcTradeRecord[]>(
      url,
      {
        tradetype: params.tradetype,
        offset: params.offset,
        limit: params.limit,
      },
      FC_TRADE_LIST_SHAPE,
    );
  }

  // 매치 정보

  /**
   * 모든 구단주의 매치 번호 목록을 조회한다. 넥슨이 제공을 종료해 더 이상 쓸 수 없다.
   *
   * @deprecated 넥슨이 2026년 7월 7일 제공을 종료했다. 개별 계정의 기록은 {@link FcOnlineClient.getMatchList} 로 조회한다.
   * @see https://openapi.nexon.com/support/notice/3495136/
   *
   * @param params.matchtype - 매치 종류 번호 (50: 공식경기, 52: 감독모드 등)
   * @param params.offset - 건너뛸 경기 수 (기본값: 0)
   * @param params.limit - 가져올 경기 수 (최대 100, 기본값: 100)
   * @param params.orderby - 정렬 순서 (`'desc'` | `'asc'`, 기본값: `'desc'`)
   * @throws {NexonError} 넥슨이 종료된 조회에 HTTP 오류를 돌려줄 때
   *
   * @example
   * ```ts
   * const matchIds = await client.fcOnline.getAllMatchList({ matchtype: 50, limit: 10 });
   * ```
   */
  async getAllMatchList(params: FcMatchListRequest): Promise<string[]> {
    emitDeprecation(
      'FcOnlineClient.getAllMatchList',
      'getAllMatchList()가 조회하는 모든 구단주의 매치 목록은 넥슨이 제공을 끝냈습니다. ' +
        '개별 계정의 매치 기록은 getMatchList()로 조회해 주세요.',
    );
    const url = this.buildUrl('match');
    return this.http.get<string[]>(
      url,
      {
        matchtype: params.matchtype,
        offset: params.offset,
        limit: params.limit,
        orderby: params.orderby,
      },
      FC_MATCH_ID_LIST_SHAPE,
    );
  }

  /**
   * 경기 한 판의 상세 기록(승패, 점유율, 슛과 패스와 수비 통계, 출전 선수별 평점)을 조회한다.
   *
   * 경기에 참여한 구단주마다 `matchInfo` 항목이 하나씩 들어 있다.
   * 매치 통계가 생성되기 전에 상대가 경기를 종료하면 상대 정보가 없을 수 있다.
   *
   * @param matchId - 매치 번호. {@link FcOnlineClient.getMatchList} 로 얻는다
   * @throws {NexonBadRequestError} matchId가 비어 있거나 형식이 잘못됐을 때. 빈 값은 요청 전에 막는다
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(`OPENAPI00003`)로 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 전적 상세 화면에 구단주별 승패를 표시할 때
   * const detail = await client.fcOnline.getMatchDetail('6572d9bbc7331d2a45f3d755');
   * console.log(`${detail.matchDate}, 매치 종류 ${detail.matchType}`);
   * for (const info of detail.matchInfo) {
   *   console.log(`${info.nickname}: ${info.matchDetail.matchResult}`);
   * }
   * ```
   */
  async getMatchDetail(matchId: string): Promise<FcMatchDetail> {
    assertNonEmptyString(matchId, 'matchid', undefined, 'trim-truthy');
    const url = this.buildUrl('match-detail');
    return this.http.get<FcMatchDetail>(url, { matchid: matchId }, FC_MATCH_DETAIL_SHAPE);
  }

  // 랭커 정보

  /**
   * TOP 10,000 랭커가 쓴 선수 카드의 포지션별 20경기 평균 기록(골, 어시스트, 패스, 수비 등)을 조회한다.
   *
   * 선수 카드 번호(spid)와 포지션 번호를 짝지어 넣는다. 한 번에 50명 이내가 적합하며, 너무 많으면
   * 넥슨 서버가 요청을 거절할 수 있다. 목록의 인코딩은 SDK가 처리한다.
   *
   * @param params.matchtype - 매치 종류 번호 (50: 공식경기, 52: 감독모드 등)
   * @param params.players - 조회할 선수 목록. `id` 는 선수 카드 번호(spid), `po` 는 포지션 번호 ({@link FcOnlineClient.getSpPositionMeta} 참고, 예: 0 = GK)
   * @throws {NexonBadRequestError} players가 `{ id, po }` 배열이 아니거나 비어 있을 때(요청 전에 막는다), 또는 matchtype이 유효하지 않을 때
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(`OPENAPI00003`)로 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   * @throws {NexonError} 선수 목록이 너무 길어 넥슨 서버가 HTTP 413으로 거절할 때. 50명 이내로 나눠 조회한다
   *
   * @example
   * ```ts
   * // 내 스쿼드 선수를 랭커 평균과 비교할 때
   * const stats = await client.fcOnline.getRankerStats({
   *   matchtype: 52,
   *   players: [
   *     { id: 100167680, po: 18 },
   *     { id: 277205401, po: 28 },
   *   ],
   * });
   * for (const s of stats) {
   *   console.log(`선수 카드 ${s.spid}: 평균 골 ${s.status.goal}, 패스 성공 ${s.status.passSuccess}`);
   * }
   * ```
   */
  async getRankerStats(params: FcRankerStatsRequest): Promise<FcRankerStats[]> {
    // JavaScript에서 호출하면 params 자체가 빠질 수 있다.
    const players: unknown = (params as FcRankerStatsRequest | undefined)?.players;
    assertRankerPlayers(players);
    const url = this.buildUrl('ranker-stats');
    return this.http.get<FcRankerStats[]>(
      url,
      {
        matchtype: params.matchtype,
        players: JSON.stringify(players),
      },
      FC_RANKER_STATS_SHAPE,
    );
  }

  // 메타데이터. 경기 기록에 번호로 오는 값을 이름으로 바꿀 때 쓴다

  /**
   * 매치 종류 번호와 이름(50 = 공식경기, 52 = 감독모드, 214 = 볼타 공식 등) 목록을 조회한다.
   *
   * API Key 없이도 받을 수 있는 공개 목록이다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * // 전적 검색의 매치 종류 선택 상자를 채울 때
   * const matchTypes = await client.fcOnline.getMatchTypeMeta();
   * for (const mt of matchTypes) {
   *   console.log(`${mt.matchtype}: ${mt.desc}`);
   * }
   * ```
   */
  async getMatchTypeMeta(): Promise<FcMatchTypeMeta[]> {
    return this.http.get<FcMatchTypeMeta[]>(
      FC_METADATA_ENDPOINTS.MATCH_TYPE,
      undefined,
      FC_MATCH_TYPE_META_SHAPE,
    );
  }

  /**
   * 모든 선수 카드의 번호(spid)와 선수 이름 목록을 조회한다.
   *
   * 선수 카드 번호(spid)는 클래스 번호 3자리와 선수 번호(pid) 6자리를 이어 붙인 값이다.
   * 같은 선수라도 클래스(시즌 카드)가 다르면 spid가 다르다. 목록이 크므로 한 번 받아 두고 재사용한다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * // 거래 기록의 선수 카드 번호를 선수 이름으로 바꿀 때
   * const players = await client.fcOnline.getSpidMeta();
   * const nameBySpid = new Map(players.map((p) => [p.id, p.name]));
   * console.log(nameBySpid.get(100167680));
   * ```
   */
  async getSpidMeta(): Promise<FcSpidMeta[]> {
    return this.http.get<FcSpidMeta[]>(FC_METADATA_ENDPOINTS.SPID, undefined, FC_SPID_META_SHAPE);
  }

  /**
   * 선수 클래스(시즌 카드) 번호와 이름 목록을 예전 형식으로 조회한다. 더 이상 권장하지 않는다.
   *
   * 여기서 말하는 시즌 아이디는 공식경기 시즌이 아니라 선수 클래스 번호다.
   *
   * @deprecated 넥슨이 2026년 11월 19일 이후 제공 종료를 안내했고, 2026년 12월에는 포털 문서에서도 이 목록이 빠졌다. 선수 클래스는 {@link FcOnlineClient.getClassMeta}, 공식경기 시즌은 {@link FcOnlineClient.getSeasonMeta} 로 조회한다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * const seasons = await client.fcOnline.getSeasonIdMeta();
   * for (const s of seasons) {
   *   console.log(`${s.seasonId}: ${s.className}`);
   * }
   * ```
   */
  async getSeasonIdMeta(): Promise<FcSeasonIdMeta[]> {
    emitDeprecation(
      'FcOnlineClient.getSeasonIdMeta',
      'getSeasonIdMeta()는 넥슨이 제공 종료를 안내한 목록을 조회합니다. ' +
        '선수 클래스는 getClassMeta()로, 공식경기 시즌은 getSeasonMeta()로 조회해 주세요.',
    );
    return this.http.get<FcSeasonIdMeta[]>(
      FC_METADATA_ENDPOINTS.SEASON_ID,
      undefined,
      FC_SEASON_ID_META_SHAPE,
    );
  }

  /**
   * 포지션 번호와 이름(0 = GK, 1 = SW 등) 목록을 조회한다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * // 출전 선수의 포지션 번호를 이름으로 바꿀 때
   * const positions = await client.fcOnline.getSpPositionMeta();
   * // [{ spposition: 0, desc: "GK" }, { spposition: 1, desc: "SW" }, ...]
   * ```
   */
  async getSpPositionMeta(): Promise<FcSpPositionMeta[]> {
    return this.http.get<FcSpPositionMeta[]>(
      FC_METADATA_ENDPOINTS.SP_POSITION,
      undefined,
      FC_SP_POSITION_META_SHAPE,
    );
  }

  /**
   * 공식경기 등급(디비전) 번호와 이름(800 = 슈퍼 챔피언스, 900 = 챔피언스 등) 목록을 조회한다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * // 구단주의 최고 등급 번호를 이름으로 바꿀 때
   * const divisions = await client.fcOnline.getDivisionMeta();
   * // [{ divisionId: 800, divisionName: "슈퍼 챔피언스" }, ...]
   * ```
   */
  async getDivisionMeta(): Promise<FcDivisionMeta[]> {
    return this.http.get<FcDivisionMeta[]>(
      FC_METADATA_ENDPOINTS.DIVISION,
      undefined,
      FC_DIVISION_META_SHAPE,
    );
  }

  /**
   * 볼타 공식경기 등급 번호와 이름(1100 = 월드 스타 등) 목록을 조회한다.
   *
   * 같은 번호라도 공식경기 등급({@link FcOnlineClient.getDivisionMeta})과 이름이 다르다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * // 볼타 최고 등급 번호를 이름으로 바꿀 때
   * const voltaDivisions = await client.fcOnline.getDivisionVoltaMeta();
   * // [{ divisionId: 1100, divisionName: "월드 스타" }, ...]
   * ```
   */
  async getDivisionVoltaMeta(): Promise<FcDivisionVoltaMeta[]> {
    return this.http.get<FcDivisionVoltaMeta[]>(
      FC_METADATA_ENDPOINTS.DIVISION_VOLTA,
      undefined,
      FC_DIVISION_META_SHAPE,
    );
  }

  /**
   * 공식경기와 감독모드의 현재(최신) 시즌 번호를 조회한다.
   *
   * 경기 기록의 `seasonId` 가 이 목록에 없으면 EA 리그 경기로 구분할 수 있다.
   * 넥슨은 시즌 번호를 문자열로 주지만 SDK는 경기 기록과 바로 비교할 수 있게 숫자(`seasonId`)로 바꿔 돌려준다.
   * 선수 클래스(시즌 카드)는 이 메서드가 아니라 {@link FcOnlineClient.getClassMeta} 로 조회한다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * // 전적 검색에서 이번 시즌 경기만 골라낼 때
   * const seasons = await client.fcOnline.getSeasonMeta();
   * console.log(seasons.find((season) => season.matchtype === 50)?.seasonId);
   * ```
   */
  async getSeasonMeta(): Promise<FcSeasonMeta[]> {
    const response = await this.http.get<FcSeasonMetaWire[]>(
      FC_METADATA_ENDPOINTS.SEASON,
      undefined,
      FC_SEASON_META_SHAPE,
    );
    return response.map((row) => {
      const raw = row.seasonid ?? row.seasonId;
      // 시즌 번호가 아예 없는 행은 숫자를 지어내지 않고 받은 그대로 돌려준다.
      if (raw === undefined || raw === null) return row as FcSeasonMeta;
      // 스펙 형태(seasonId 정수)로 온 행은 다른 필드까지 그대로 둔다.
      if (typeof row.seasonId === 'number') return row as FcSeasonMeta;
      return { matchtype: row.matchtype, seasonId: Number(raw) };
    });
  }

  /**
   * 선수 클래스(ICON TM 같은 시즌 카드 종류)의 번호, 이름, 아이콘 이미지 목록을 조회한다.
   *
   * 클래스 번호는 선수 카드 번호(spid)의 앞 3자리다.
   * 넥슨 공지에 따라 기존 {@link FcOnlineClient.getSeasonIdMeta} 를 대체한다.
   *
   * @throws {NexonError} 메타데이터를 가져오지 못했을 때
   *
   * @example
   * ```ts
   * // 선수 카드 옆에 클래스 아이콘을 붙일 때
   * const classes = await client.fcOnline.getClassMeta();
   * const icon = classes.find((entry) => entry.class === 100);
   * console.log(icon?.classImg);
   * ```
   */
  async getClassMeta(): Promise<FcClassMeta[]> {
    return this.http.get<FcClassMeta[]>(
      FC_METADATA_ENDPOINTS.CLASS,
      undefined,
      FC_CLASS_META_SHAPE,
    );
  }

  // 선수 이미지 주소

  /**
   * 선수 카드 번호(spid) 또는 선수 번호(pid)로 선수 액션샷 이미지 주소를 만든다.
   *
   * 주소만 만들고 서버에 요청하지 않는다. 선수에 따라 이미지가 없는 주소가 있다.
   * spid 주소가 열리지 않으면 pid(spid의 뒤 6자리, 앞쪽 0 제외) 주소로 다시 시도하고,
   * 둘 다 열리지 않으면 기본 이미지를 쓴다.
   *
   * @param spid - 선수 카드 번호(spid, 클래스 3자리 + 선수 번호 6자리) 또는 선수 번호(pid)
   * @throws {NexonBadRequestError} 번호가 양의 정수가 아닐 때
   *
   * @example
   * ```ts
   * // 선수 소개 페이지에 액션샷을 넣을 때
   * const url = client.fcOnline.getActionShotUrl(272167135);
   * // "https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/playersAction/p272167135.png"
   * ```
   */
  getActionShotUrl(spid: number): string {
    assertInteger(spid, 'spid', {
      min: 1,
      safe: true,
      hint: '선수 카드 번호(spid)나 선수 번호(pid)를 숫자로 넣어 주세요. spid는 getSpidMeta()에서 확인할 수 있습니다.',
    });
    return `${FC_IMAGE_ENDPOINTS.ACTION_SHOT}/p${spid}.png`;
  }

  /**
   * 선수 카드 번호(spid) 또는 선수 번호(pid)로 선수 얼굴 이미지 주소를 만든다.
   *
   * 주소만 만들고 서버에 요청하지 않는다. 선수에 따라 이미지가 없는 주소가 있다.
   * spid 주소가 열리지 않으면 pid(spid의 뒤 6자리, 앞쪽 0 제외) 주소로 다시 시도하고,
   * 둘 다 열리지 않으면 기본 이미지를 쓴다.
   *
   * @param spid - 선수 카드 번호(spid, 클래스 3자리 + 선수 번호 6자리) 또는 선수 번호(pid)
   * @throws {NexonBadRequestError} 번호가 양의 정수가 아닐 때
   *
   * @example
   * ```ts
   * // 출전 선수 목록에 얼굴 이미지를 붙일 때
   * const url = client.fcOnline.getPlayerImageUrl(167680);
   * // "https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/players/p167680.png"
   * ```
   */
  getPlayerImageUrl(spid: number): string {
    assertInteger(spid, 'spid', {
      min: 1,
      safe: true,
      hint: '선수 카드 번호(spid)나 선수 번호(pid)를 숫자로 넣어 주세요. spid는 getSpidMeta()에서 확인할 수 있습니다.',
    });
    return `${FC_IMAGE_ENDPOINTS.PLAYER}/p${spid}.png`;
  }
}
