import { assertNonEmptyString, assertOneOf } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { TFD_RECOMMENDATION_MODULE_SHAPE } from '../shapes.js';
import { TFD_RECOMMENDATION_PERIODS } from './types.js';
import type { TfdRecommendationModule, TfdRecommendationModuleRequest } from './types.js';

/**
 * 보이드 요격전 성공 기록을 바탕으로 추천 모듈을 조회하는 클라이언트.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * const result = await client.firstDescendant.recommendation.getModule({
 *   descendant_id: '101000001',
 *   weapon_id: '211011001',
 *   void_battle_id: '651000001',
 *   period: '1',
 * });
 * ```
 */
export class FirstDescendantRecommendationClient {
  private static readonly BASE = 'https://open.api.nexon.com/tfd/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 보이드 요격전 성공 기록에서 계승자와 무기의 추천 모듈을 조회한다.
   *
   * 조건에 맞는 성공 기록이 부족하면 추천이 비어 있을 수 있다.
   *
   * @param params - 도감에서 찾은 계승자, 무기, 보이드 요격전 번호와 추천 기간. `period` 의 `'0'` 은 최근 7일, `'1'` 은 최근 30일, `'2'` 는 전체다
   * @throws {NexonBadRequestError} 번호가 비어 있거나 period가 `'0'`, `'1'`, `'2'` 중 하나가 아닐 때(요청 전에 막는다), 또는 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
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
   * // 보이드 요격전 공략 페이지에 추천 모듈을 표시할 때
   * const result = await client.firstDescendant.recommendation.getModule({
   *   descendant_id: '101000001',
   *   weapon_id: '211011001',
   *   void_battle_id: '651000001',
   *   period: '0',
   * });
   * const moduleIds = result.descendant.recommendation.map((item) => item.module_id);
   * ```
   */
  async getModule(params: TfdRecommendationModuleRequest): Promise<TfdRecommendationModule> {
    // JavaScript에서 요청 객체를 통째로 빠뜨려도 TypeError 대신 입력 안내를 받도록 `params?.` 로 읽는다.
    assertNonEmptyString(
      params?.descendant_id,
      'descendant_id',
      'client.firstDescendant.meta.getDescendant() 응답의 descendant_id를 넣어 주세요.',
    );
    assertNonEmptyString(
      params?.weapon_id,
      'weapon_id',
      'client.firstDescendant.meta.getWeapon() 응답의 weapon_id를 넣어 주세요.',
    );
    assertNonEmptyString(
      params?.void_battle_id,
      'void_battle_id',
      'client.firstDescendant.meta.getVoidBattle() 응답의 void_battle_id를 넣어 주세요.',
    );
    assertOneOf(
      params?.period,
      TFD_RECOMMENDATION_PERIODS,
      'period',
      "'0'은 최근 7일, '1'은 최근 30일, '2'는 전체입니다.",
    );
    return this.http.get<TfdRecommendationModule>(
      `${FirstDescendantRecommendationClient.BASE}/recommendation/module`,
      {
        descendant_id: params.descendant_id,
        weapon_id: params.weapon_id,
        void_battle_id: params.void_battle_id,
        period: params.period,
      },
      TFD_RECOMMENDATION_MODULE_SHAPE,
    );
  }
}
