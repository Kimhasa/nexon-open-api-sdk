import { assertNonEmptyString, assertOneOf, invalidInput } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import {
  TFD_LEADERBOARD_VOID_EROSION_PURGE_CHALLENGE_SHAPE,
  TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_SHAPE,
} from '../shapes.js';
import { TFD_PLATFORM_TYPES } from '../types.js';
import type { TfdPlatformType } from '../types.js';
import {
  TFD_LEADERBOARD_SQUAD_USER_COUNTS,
  TFD_LEADERBOARD_TYPES,
  TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_CONTENTS_TYPES,
} from './types.js';
import type {
  TfdLeaderboardSquadUserCount,
  TfdLeaderboardType,
  TfdLeaderboardVoidErosionPurgeChallenge,
  TfdLeaderboardVoidErosionPurgeChallengeRequest,
  TfdLeaderboardVoidInterceptBattle,
  TfdLeaderboardVoidInterceptBattleRequest,
} from './types.js';

interface LeaderboardFilterQuery {
  readonly leaderboard_type: TfdLeaderboardType;
  readonly descendant_id: string | undefined;
  readonly squad_user_count: TfdLeaderboardSquadUserCount | undefined;
  readonly platform_type: TfdPlatformType;
}

/**
 * 리더보드 공통 조건을 검증하고 쿼리로 바꾼다.
 *
 * 잘못된 조합과 누락은 타입이 이미 막지만, JavaScript 호출이나 `as` 캐스팅으로 들어올 수 있다.
 * 그럴 때 넥슨 서버의 뭉뚱그린 400 메시지 대신 여기서 무엇이 틀렸는지 알려 준다.
 */
function toFilterQuery(params: {
  readonly leaderboard_type: TfdLeaderboardType;
  readonly descendant_id?: string | undefined;
  readonly squad_user_count?: TfdLeaderboardSquadUserCount | undefined;
  readonly platform_type?: TfdPlatformType | undefined;
}): LeaderboardFilterQuery {
  // JavaScript에서 조건을 통째로 빠뜨리면 아래 leaderboard_type 검사가 알려 준다.
  const { leaderboard_type, descendant_id, squad_user_count } = params ?? {};
  const platform_type = params?.platform_type ?? 'All';

  assertOneOf(leaderboard_type, TFD_LEADERBOARD_TYPES, 'leaderboard_type');
  assertOneOf(platform_type, TFD_PLATFORM_TYPES, 'platform_type', "생략하면 'All'입니다.");
  if (leaderboard_type === 'Solo' && squad_user_count !== undefined) {
    invalidInput(
      "leaderboard_type이 'Solo' 인데 squad_user_count가 들어왔습니다.",
      "squad_user_count를 빼거나 leaderboard_type을 'Squad' 로 바꿔 주세요. 솔로는 descendant_id로 거릅니다.",
    );
  }
  if (leaderboard_type === 'Squad' && descendant_id !== undefined) {
    invalidInput(
      "leaderboard_type이 'Squad' 인데 descendant_id가 들어왔습니다.",
      "descendant_id를 빼거나 leaderboard_type을 'Solo' 로 바꿔 주세요. 스쿼드는 squad_user_count로 거릅니다.",
    );
  }
  // 스펙은 두 값을 선택으로 적었지만, 유형에 맞는 값이 없으면 서버가 400을 돌려준다 (2026-11-24 실측).
  if (leaderboard_type === 'Solo') {
    if (descendant_id === undefined) {
      invalidInput(
        "leaderboard_type이 'Solo' 인데 descendant_id가 없습니다. 솔로 리더보드는 계승자별로 조회합니다.",
        '계승자 도감 `meta.getDescendant()` 의 `descendant_id` 를 넣어 주세요.',
      );
    }
    assertNonEmptyString(
      descendant_id,
      'descendant_id',
      '계승자 도감 `meta.getDescendant()` 의 `descendant_id` 를 넣어 주세요.',
      'trim-not-empty',
    );
  } else {
    if (squad_user_count === undefined) {
      invalidInput(
        "leaderboard_type이 'Squad' 인데 squad_user_count가 없습니다. 스쿼드 리더보드는 인원수별로 조회합니다.",
        '스쿼드 인원 2, 3, 4 중 하나를 squad_user_count에 넣어 주세요.',
      );
    }
    assertOneOf(squad_user_count, TFD_LEADERBOARD_SQUAD_USER_COUNTS, 'squad_user_count');
  }

  return { leaderboard_type, descendant_id, squad_user_count, platform_type };
}

/**
 * 보이드 요격전과 보이드 침식 정화(도전)의 리더보드를 조회하는 클라이언트.
 *
 * 리더보드는 평균 1시간 단위로 갱신된다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * const solo = await client.firstDescendant.leaderboard.getVoidInterceptBattle({
 *   leaderboard_type: 'Solo',
 *   descendant_id: '101000001',
 * });
 * const squad = await client.firstDescendant.leaderboard.getVoidErosionPurgeChallenge({
 *   leaderboard_type: 'Squad',
 *   squad_user_count: 4,
 *   platform_type: 'Pc',
 * });
 * ```
 */
export class FirstDescendantLeaderboardClient {
  private static readonly BASE = 'https://open.api.nexon.com/tfd/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 보이드 요격전 리더보드의 순위, 클리어 타임, 참가 멤버를 조회한다.
   *
   * 포털 스펙이 안내하는 현재 콘텐츠는 임계점 돌파 라바 시타델이다 (2026-12-24 확인).
   * 어떤 요격전의 기록인지 고르는 조건은 없고, 대상 콘텐츠는 넥슨이 바꿀 수 있다.
   *
   * @param params - 리더보드 유형 `leaderboard_type` 이 `'Solo'` 면 도감의 계승자 번호 `descendant_id` 를,
   *   `'Squad'` 면 인원수 `squad_user_count` (2, 3, 4명)를 반드시 함께 넣는다.
   *   플랫폼 `platform_type` 은 생략하면 `'All'`, 콘텐츠 `contents_type` 은 생략하면 `'RiskMode'` 다
   * @throws {NexonBadRequestError} 솔로에 `descendant_id` 가 없거나 스쿼드에 `squad_user_count` 가 없거나 조건의 조합이나 값이 올바르지 않을 때(요청 전에 막는다), 또는 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(`OPENAPI00003`)로 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 공략 페이지에 계승자별 솔로 기록을 표시할 때
   * const result = await client.firstDescendant.leaderboard.getVoidInterceptBattle({
   *   leaderboard_type: 'Solo',
   *   descendant_id: '101000001',
   *   platform_type: 'All',
   * });
   * for (const entry of result.leaderboard ?? []) {
   *   console.log(entry.ranking, entry.score, entry.member[0]?.user_name);
   * }
   * ```
   */
  async getVoidInterceptBattle(
    params: TfdLeaderboardVoidInterceptBattleRequest,
  ): Promise<TfdLeaderboardVoidInterceptBattle> {
    const filter = toFilterQuery(params);
    const contentsType = params.contents_type ?? 'RiskMode';
    assertOneOf(
      contentsType,
      TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_CONTENTS_TYPES,
      'contents_type',
      "생략하면 'RiskMode'입니다.",
    );
    return this.http.get<TfdLeaderboardVoidInterceptBattle>(
      `${FirstDescendantLeaderboardClient.BASE}/leaderboard/void-intercept-battle`,
      {
        leaderboard_type: filter.leaderboard_type,
        descendant_id: filter.descendant_id,
        squad_user_count: filter.squad_user_count,
        contents_type: contentsType,
        platform_type: filter.platform_type,
      },
      TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_SHAPE,
    );
  }

  /**
   * 보이드 침식 정화(도전) 리더보드의 순위, 단계, 클리어 타임, 참가 멤버를 조회한다.
   *
   * @param params - 리더보드 유형 `leaderboard_type` 이 `'Solo'` 면 도감의 계승자 번호 `descendant_id` 를,
   *   `'Squad'` 면 인원수 `squad_user_count` (2, 3, 4명)를 반드시 함께 넣는다.
   *   플랫폼 `platform_type` 은 생략하면 `'All'` 이다
   * @throws {NexonBadRequestError} 솔로에 `descendant_id` 가 없거나 스쿼드에 `squad_user_count` 가 없거나 조건의 조합이나 값이 올바르지 않을 때(요청 전에 막는다), 또는 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 넥슨이 유효하지 않은 식별자(`OPENAPI00003`)로 응답했을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 4인 파티 디스코드에 도전 기록을 표시할 때
   * const result = await client.firstDescendant.leaderboard.getVoidErosionPurgeChallenge({
   *   leaderboard_type: 'Squad',
   *   squad_user_count: 4,
   * });
   * for (const entry of result.leaderboard) {
   *   console.log(entry.ranking, entry.stage, entry.score);
   * }
   * ```
   */
  async getVoidErosionPurgeChallenge(
    params: TfdLeaderboardVoidErosionPurgeChallengeRequest,
  ): Promise<TfdLeaderboardVoidErosionPurgeChallenge> {
    const filter = toFilterQuery(params);
    return this.http.get<TfdLeaderboardVoidErosionPurgeChallenge>(
      `${FirstDescendantLeaderboardClient.BASE}/leaderboard/void-erosion-purge-challenge`,
      {
        leaderboard_type: filter.leaderboard_type,
        descendant_id: filter.descendant_id,
        squad_user_count: filter.squad_user_count,
        platform_type: filter.platform_type,
      },
      TFD_LEADERBOARD_VOID_EROSION_PURGE_CHALLENGE_SHAPE,
    );
  }
}
