import type { HttpClient } from '../../../core/http/HttpClient.js';
import { SUDDEN_ATTACK_ENDPOINTS } from '../endpoints.js';
import {
  SUDDEN_ATTACK_GRADE_SHAPE,
  SUDDEN_ATTACK_LOGO_SHAPE,
  SUDDEN_ATTACK_SEASON_GRADE_SHAPE,
  SUDDEN_ATTACK_TIER_SHAPE,
} from '../shapes.js';
import type {
  SuddenAttackLogo,
  SuddenAttackGradeMeta,
  SuddenAttackSeasonGradeMeta,
  SuddenAttackTierMeta,
} from './types.js';

/**
 * 서든어택 이미지 클라이언트. `client.suddenAttack.metadata` 로 쓴다.
 *
 * 로고와 계급, 랭크전 티어 배지의 이미지 주소를 조회할 수 있다. 조회 조건은 받지 않는다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 유저의 시즌 계급 이름으로 배지 이미지를 찾을 때
 * const ouid = await client.suddenAttack.getOuid('닉네임');
 * const rank = await client.suddenAttack.user.getRank(ouid);
 * const badges = await client.suddenAttack.metadata.getSeasonGrade();
 * const badge = badges.find((row) => row.season_grade === rank.season_grade);
 * console.log(badge?.season_grade_image);
 * ```
 */
export class SuddenAttackMetadataClient {
  constructor(private readonly http: HttpClient) {}

  /**
   * 서든어택 로고의 이미지 주소를 조회한다.
   *
   * @throws {NexonError} 요청에 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 전적 검색기 상단에 공식 로고를 표시할 때
   * const result = await client.suddenAttack.metadata.getLogo();
   * console.log(result);
   * ```
   */
  async getLogo(): Promise<SuddenAttackLogo> {
    return this.http.get(SUDDEN_ATTACK_ENDPOINTS.LOGO, undefined, SUDDEN_ATTACK_LOGO_SHAPE);
  }

  /**
   * 통합 계급 이름과 배지 이미지 주소를 조회한다.
   *
   * @throws {NexonError} 요청에 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 클랜원 프로필에 통합 계급 배지를 붙일 때
   * const result = await client.suddenAttack.metadata.getGrade();
   * console.log(result);
   * ```
   */
  async getGrade(): Promise<readonly SuddenAttackGradeMeta[]> {
    return this.http.get(SUDDEN_ATTACK_ENDPOINTS.GRADE, undefined, SUDDEN_ATTACK_GRADE_SHAPE);
  }

  /**
   * 시즌 계급 이름과 배지 이미지 주소를 조회한다.
   *
   * @throws {NexonError} 요청에 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 클랜 랭킹 표에 시즌 계급 배지를 붙일 때
   * const result = await client.suddenAttack.metadata.getSeasonGrade();
   * console.log(result);
   * ```
   */
  async getSeasonGrade(): Promise<readonly SuddenAttackSeasonGradeMeta[]> {
    return this.http.get(
      SUDDEN_ATTACK_ENDPOINTS.SEASON_GRADE,
      undefined,
      SUDDEN_ATTACK_SEASON_GRADE_SHAPE,
    );
  }

  /**
   * 랭크전 티어 이름과 배지 이미지 주소를 조회한다.
   *
   * @throws {NexonError} 요청에 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 파티 모집 게시판에 랭크전 티어 배지를 표시할 때
   * const result = await client.suddenAttack.metadata.getTier();
   * console.log(result);
   * ```
   */
  async getTier(): Promise<readonly SuddenAttackTierMeta[]> {
    return this.http.get(SUDDEN_ATTACK_ENDPOINTS.TIER, undefined, SUDDEN_ATTACK_TIER_SHAPE);
  }
}
