import { KST_OFFSET_MINUTES, snapshotDate } from '../../_base/maple-date.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { OcidDateRequest } from '../../_base/maple-base-types.js';
import { assertOcid } from '../input.js';
import {
  UNION_SHAPE,
  UNION_RAIDER_SHAPE,
  UNION_ARTIFACT_SHAPE,
  UNION_CHAMPION_SHAPE,
} from '../shapes.js';
import type { Union, UnionArtifact, UnionChampion, UnionRaider } from './types.js';

const SNAPSHOT = {
  firstDate: '2023-12-21',
  timezoneOffset: KST_OFFSET_MINUTES,
  apiLabel: '유니온',
} as const;

/**
 * 메이플스토리 유니온: 레벨과 등급, 공격대 배치, 아티팩트, 챔피언.
 *
 * 유니온 정보도 캐릭터 식별자(ocid)로 조회한다.
 *
 * @example
 * ```ts
 * const ocid = await client.maplestory.getOcid('캐릭터명');
 * const union = await client.maplestory.union.getUnion({ ocid });
 * const raider = await client.maplestory.union.getRaider({ ocid });
 * ```
 */
export class MapleStoryUnionClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestory/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 유니온 레벨과 등급, 아티팩트 레벨과 경험치를 조회한다.
   *
   * 2023년 12월 21일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestory.getOcid('캐릭터명')` 으로 얻는다
   * @param params.date - 조회 기준일 (한국 시간, YYYY-MM-DD). 2023-12-21부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있거나, 날짜 형식이 잘못되었거나, 2023-12-21부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   *
   * @example
   * ```ts
   * // 디스코드 봇의 !유니온 캐릭터명 에 답할 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const union = await client.maplestory.union.getUnion({ ocid });
   * console.log(`유니온 Lv.${union.union_level} (${union.union_grade})`);
   * ```
   */
  async getUnion(params: OcidDateRequest): Promise<Union> {
    assertOcid(params);
    return this.http.get<Union>(
      `${MapleStoryUnionClient.BASE}/user/union`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      UNION_SHAPE,
    );
  }

  /**
   * 유니온 공격대 배치(블록 위치, 공격대원 효과, 공격대 점령 효과, 프리셋)를 조회한다.
   *
   * 2023년 12월 21일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestory.getOcid('캐릭터명')` 으로 얻는다
   * @param params.date - 조회 기준일 (한국 시간, YYYY-MM-DD). 2023-12-21부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있거나, 날짜 형식이 잘못되었거나, 2023-12-21부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   *
   * @example
   * ```ts
   * // 지금 쓰는 공격대 프리셋의 공격대원 효과를 보여 줄 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const raider = await client.maplestory.union.getRaider({ ocid });
   * console.log(`프리셋 ${raider.use_preset_no} 사용 중`);
   * for (const stat of raider.union_raider_stat) {
   *   console.log(stat);
   * }
   * ```
   */
  async getRaider(params: OcidDateRequest): Promise<UnionRaider> {
    assertOcid(params);
    return this.http.get<UnionRaider>(
      `${MapleStoryUnionClient.BASE}/user/union-raider`,
      { ocid: params.ocid, date: snapshotDate(params.date, SNAPSHOT) },
      UNION_RAIDER_SHAPE,
    );
  }

  /**
   * 유니온 아티팩트(효과 레벨, 크리스탈 옵션, 프리셋)를 조회한다.
   *
   * 2024년 1월 18일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestory.getOcid('캐릭터명')` 으로 얻는다
   * @param params.date - 조회 기준일 (한국 시간, YYYY-MM-DD). 2024-01-18부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있거나, 날짜 형식이 잘못되었거나, 2024-01-18부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   *
   * @example
   * ```ts
   * // 아티팩트 효과 레벨표를 만들 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const artifact = await client.maplestory.union.getArtifact({ ocid });
   * for (const effect of artifact.union_artifact_effect) {
   *   console.log(`${effect.name} Lv.${effect.level}`);
   * }
   * ```
   */
  async getArtifact(params: OcidDateRequest): Promise<UnionArtifact> {
    assertOcid(params);
    return this.http.get<UnionArtifact>(
      `${MapleStoryUnionClient.BASE}/user/union-artifact`,
      {
        ocid: params.ocid,
        date: snapshotDate(params.date, {
          ...SNAPSHOT,
          firstDate: '2024-01-18',
          apiLabel: '유니온 아티팩트',
        }),
      },
      UNION_ARTIFACT_SHAPE,
    );
  }

  /**
   * 유니온 챔피언(챔피언 캐릭터와 등급, 휘장 효과)을 조회한다.
   *
   * 2025년 2월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestory.getOcid('캐릭터명')` 으로 얻는다
   * @param params.date - 조회 기준일 (한국 시간, YYYY-MM-DD). 2025-02-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있거나, 날짜 형식이 잘못되었거나, 2025-02-20부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   *
   * @example
   * ```ts
   * // 유니온 챔피언 목록을 보여 줄 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const champion = await client.maplestory.union.getChampion({ ocid });
   * for (const c of champion.union_champion) {
   *   console.log(`${c.champion_name} (${c.champion_class}): ${c.champion_grade}`);
   * }
   * ```
   */
  async getChampion(params: OcidDateRequest): Promise<UnionChampion> {
    assertOcid(params);
    return this.http.get<UnionChampion>(
      `${MapleStoryUnionClient.BASE}/user/union-champion`,
      {
        ocid: params.ocid,
        date: snapshotDate(params.date, {
          ...SNAPSHOT,
          firstDate: '2025-02-20',
          apiLabel: '유니온 챔피언',
        }),
      },
      UNION_CHAMPION_SHAPE,
    );
  }
}
