import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { KARTRIDER_USER_BASIC_SHAPE, KARTRIDER_USER_TITLE_EQUIPMENT_SHAPE } from '../shapes.js';
import type { KartriderOuidRequest } from '../types.js';
import type { KartriderUserBasic, KartriderUserTitleEquipment } from './types.js';

// 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 TypeError 가 아니라
// 입력 안내(NexonBadRequestError)를 받도록 검증에서는 `params?.` 로 읽는다.
const OUID_HINT =
  'client.kartrider.getOuidInfo(racerName) 응답의 ouid_info[].ouid 를 { ouid } 로 넣어 주세요.';

/**
 * 카트라이더 러쉬플러스 라이더 계정 클라이언트. `client.kartrider.user` 로 쓴다.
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
 * // 라이더 카드에 이름과 레벨을 표시할 때
 * const { ouid_info } = await client.kartrider.getOuidInfo('라이더명');
 * const ouid = ouid_info[0]?.ouid;
 * if (ouid) {
 *   const basic = await client.kartrider.user.getBasic({ ouid });
 *   console.log(basic.racer_name, basic.racer_level);
 * }
 * ```
 */
export class KartriderUserClient {
  private static readonly BASE = 'https://open.api.nexon.com/kartrush/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 라이더 프로필의 레벨과 최근 접속 시각을 조회한다.
   *
   * @param params - `ouid` 에는 `getOuidInfo()` 의 후보에서 고른 계정 식별자를 넣는다
   * @throws {NexonBadRequestError} `ouid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ouid가 바뀌었을 수 있으니 `getOuidInfo()` 로 다시 조회한다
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
   * // 라이더 검색 결과에 레벨을 표시할 때
   * const { ouid_info } = await client.kartrider.getOuidInfo('라이더명');
   * const ouid = ouid_info[0]?.ouid;
   * if (ouid) {
   *   const basic = await client.kartrider.user.getBasic({ ouid });
   *   console.log(`${basic.racer_name} Lv.${basic.racer_level}`);
   * }
   * ```
   */
  async getBasic(params: KartriderOuidRequest): Promise<KartriderUserBasic> {
    assertNonEmptyString(params?.ouid, 'ouid', OUID_HINT);
    return this.http.get<KartriderUserBasic>(
      `${KartriderUserClient.BASE}/user/basic`,
      { ouid: params.ouid },
      KARTRIDER_USER_BASIC_SHAPE,
    );
  }

  /**
   * 라이더가 장착한 칭호를 조회한다.
   *
   * @param params - `ouid` 에는 `getOuidInfo()` 의 후보에서 고른 계정 식별자를 넣는다
   * @throws {NexonBadRequestError} `ouid` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ouid가 바뀌었을 수 있으니 `getOuidInfo()` 로 다시 조회한다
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
   * // 라이더 카드에 장착 칭호를 표시할 때
   * const { ouid_info } = await client.kartrider.getOuidInfo('라이더명');
   * const ouid = ouid_info[0]?.ouid;
   * if (ouid) {
   *   const { title_equipment } = await client.kartrider.user.getTitleEquipment({ ouid });
   *   console.log(title_equipment.map((t) => t.title_name));
   * }
   * ```
   */
  async getTitleEquipment(params: KartriderOuidRequest): Promise<KartriderUserTitleEquipment> {
    assertNonEmptyString(params?.ouid, 'ouid', OUID_HINT);
    return this.http.get<KartriderUserTitleEquipment>(
      `${KartriderUserClient.BASE}/user/title-equipment`,
      { ouid: params.ouid },
      KARTRIDER_USER_TITLE_EQUIPMENT_SHAPE,
    );
  }
}
