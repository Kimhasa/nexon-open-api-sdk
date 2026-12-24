import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { SUDDEN_ATTACK_ENDPOINTS } from '../endpoints.js';
import {
  SUDDEN_ATTACK_USER_BASIC_SHAPE,
  SUDDEN_ATTACK_USER_RANK_SHAPE,
  SUDDEN_ATTACK_USER_TIER_SHAPE,
  SUDDEN_ATTACK_USER_RECENT_INFO_SHAPE,
} from '../shapes.js';
import type { SuddenAttackOuid } from '../types.js';
import type {
  SuddenAttackUserBasic,
  SuddenAttackUserRank,
  SuddenAttackUserTier,
  SuddenAttackUserRecentInfo,
} from './types.js';

/**
 * 서든어택 계정 정보 클라이언트. `client.suddenAttack.user` 로 쓴다.
 *
 * 모든 메서드가 계정 식별자(`ouid`)만 받는다. 날짜를 골라 조회할 수는 없고, 게임 데이터는 평균 10분 후 확인할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 클랜원 카드에 프로필과 랭크전 티어를 함께 표시할 때
 * const ouid = await client.suddenAttack.getOuid('닉네임');
 * const basic = await client.suddenAttack.user.getBasic(ouid);
 * const tier = await client.suddenAttack.user.getTier(ouid);
 * console.log(basic.user_name, tier.solo_rank_match_tier);
 * ```
 */
export class SuddenAttackUserClient {
  constructor(private readonly http: HttpClient) {}

  /**
   * 유저 프로필의 장착 칭호, 소속 클랜, 매너 등급을 조회한다.
   *
   * @param ouid - `getOuid()` 로 찾은 계정 식별자
   * @throws {NexonBadRequestError} `ouid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ouid가 바뀌었을 수 있으니 `getOuid()` 로 다시 조회한다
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
   * // 클랜 모집 게시판에 유저 프로필을 표시할 때
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * const result = await client.suddenAttack.user.getBasic(ouid);
   * console.log(result);
   * ```
   */
  async getBasic(ouid: SuddenAttackOuid): Promise<SuddenAttackUserBasic> {
    assertNonEmptyString(
      ouid,
      'ouid',
      'client.suddenAttack.getOuid(닉네임)으로 얻은 계정 식별자를 넣어 주세요.',
    );
    return this.http.get(
      SUDDEN_ATTACK_ENDPOINTS.USER_BASIC,
      { ouid },
      SUDDEN_ATTACK_USER_BASIC_SHAPE,
    );
  }

  /**
   * 유저의 통합 계급과 시즌 계급, 계급별 경험치와 순위를 조회한다.
   *
   * 계급 정보는 게임 접속을 종료할 때 갱신된다.
   *
   * @param ouid - `getOuid()` 로 찾은 계정 식별자
   * @throws {NexonBadRequestError} `ouid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ouid가 바뀌었을 수 있으니 `getOuid()` 로 다시 조회한다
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
   * // 클랜원 카드에 통합 계급과 시즌 계급을 표시할 때
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * const result = await client.suddenAttack.user.getRank(ouid);
   * console.log(result);
   * ```
   */
  async getRank(ouid: SuddenAttackOuid): Promise<SuddenAttackUserRank> {
    assertNonEmptyString(
      ouid,
      'ouid',
      'client.suddenAttack.getOuid(닉네임)으로 얻은 계정 식별자를 넣어 주세요.',
    );
    return this.http.get(
      SUDDEN_ATTACK_ENDPOINTS.USER_RANK,
      { ouid },
      SUDDEN_ATTACK_USER_RANK_SHAPE,
    );
  }

  /**
   * 유저의 솔로 랭크전과 파티 랭크전 티어, 점수를 조회한다.
   *
   * 티어 정보는 게임 접속을 종료할 때 갱신된다.
   *
   * @param ouid - `getOuid()` 로 찾은 계정 식별자
   * @throws {NexonBadRequestError} `ouid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ouid가 바뀌었을 수 있으니 `getOuid()` 로 다시 조회한다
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
   * // 파티 모집 카드에 랭크전 티어를 표시할 때
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * const result = await client.suddenAttack.user.getTier(ouid);
   * console.log(result);
   * ```
   */
  async getTier(ouid: SuddenAttackOuid): Promise<SuddenAttackUserTier> {
    assertNonEmptyString(
      ouid,
      'ouid',
      'client.suddenAttack.getOuid(닉네임)으로 얻은 계정 식별자를 넣어 주세요.',
    );
    return this.http.get(
      SUDDEN_ATTACK_ENDPOINTS.USER_TIER,
      { ouid },
      SUDDEN_ATTACK_USER_TIER_SHAPE,
    );
  }

  /**
   * 유저의 최근 승률과 무기별 킬데스를 조회한다.
   *
   * 최근 동향 정보는 매치가 끝날 때 갱신된다.
   *
   * @param ouid - `getOuid()` 로 찾은 계정 식별자
   * @throws {NexonBadRequestError} `ouid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ouid가 바뀌었을 수 있으니 `getOuid()` 로 다시 조회한다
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
   * // 클랜 디스코드에서 최근 매치 동향을 표시할 때
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * const result = await client.suddenAttack.user.getRecentInfo(ouid);
   * console.log(result);
   * ```
   */
  async getRecentInfo(ouid: SuddenAttackOuid): Promise<SuddenAttackUserRecentInfo> {
    assertNonEmptyString(
      ouid,
      'ouid',
      'client.suddenAttack.getOuid(닉네임)으로 얻은 계정 식별자를 넣어 주세요.',
    );
    return this.http.get(
      SUDDEN_ATTACK_ENDPOINTS.USER_RECENT_INFO,
      { ouid },
      SUDDEN_ATTACK_USER_RECENT_INFO_SHAPE,
    );
  }
}
