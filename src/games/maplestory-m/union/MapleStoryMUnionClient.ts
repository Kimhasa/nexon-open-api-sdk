import { assertNonEmptyString } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { MOcidRequest } from '../types.js';
import { M_UNION_SHAPE, M_UNION_RAIDER_SHAPE, M_UNION_STAT_SHAPE } from '../shapes.js';
import type { MUnion, MUnionRaider, MUnionStat } from './types.js';

// 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 TypeError 가 아니라
// 입력 안내(NexonBadRequestError)를 받도록 검증에서는 `params?.` 로 읽는다.
const OCID_HINT = 'maplestorym.getOcid()로 캐릭터 식별자를 조회해 주세요.';

/**
 * 메이플스토리M 유니온. 유니온 레벨과 등급, 공격대원 효과, 유니온 스탯을 조회한다.
 *
 * 날짜를 넣지 않고 현재 데이터를 조회한다. 게임에서 바뀐 내용은 평균 10분 뒤에 조회된다.
 *
 * @example
 * ```ts
 * const union = await client.maplestorym.union.get({ ocid });
 * const raider = await client.maplestorym.union.getRaider({ ocid });
 * ```
 */
export class MapleStoryMUnionClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorym/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 유니온 레벨, 유니온 등급, 레벨 총합 누적 효과를 조회한다.
   *
   * 2025년 10월 30일 이후 데이터를 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 프로필 카드에 유니온 레벨과 등급을 적을 때
   * const union = await client.maplestorym.union.get({ ocid });
   * console.log(`유니온 Lv.${union.union_level} (${union.union_grade})`);
   * ```
   */
  async get(params: MOcidRequest): Promise<MUnion> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MUnion>(
      `${MapleStoryMUnionClient.BASE}/user/union`,
      { ocid: params.ocid },
      M_UNION_SHAPE,
    );
  }

  /**
   * 유니온에 배치한 공격대원의 효과를 조회한다.
   *
   * 2025년 10월 30일 이후 데이터를 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 적용 중인 공격대원 효과를 나열할 때
   * const raider = await client.maplestorym.union.getRaider({ ocid });
   * for (const stat of raider.use_union_raider_option) {
   *   console.log(stat);
   * }
   * ```
   */
  async getRaider(params: MOcidRequest): Promise<MUnionRaider> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MUnionRaider>(
      `${MapleStoryMUnionClient.BASE}/user/union-raider`,
      { ocid: params.ocid },
      M_UNION_RAIDER_SHAPE,
    );
  }

  /**
   * 유니온 스탯(적용 중인 스탯과 프리셋별 포인트 분배)을 조회한다.
   *
   * 2026년 10월 15일 이후 데이터를 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다
   * @throws {NexonBadRequestError} 캐릭터 식별자가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 저장해 둔 식별자라면 `getOcid()` 로 다시 조회한다
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   *
   * // 유니온 포인트를 어느 스탯에 분배했는지 보여 줄 때
   * const stat = await client.maplestorym.union.getStat({ ocid });
   * for (const option of stat.use_union_stat) {
   *   console.log(option.stat_name, option.stat_point, option.stat_value);
   * }
   * ```
   */
  async getStat(params: MOcidRequest): Promise<MUnionStat> {
    assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
    return this.http.get<MUnionStat>(
      `${MapleStoryMUnionClient.BASE}/user/union-stat`,
      { ocid: params.ocid },
      M_UNION_STAT_SHAPE,
    );
  }
}
