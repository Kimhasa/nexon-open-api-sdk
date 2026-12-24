import { UTC_PLUS_8_OFFSET_MINUTES, snapshotDate } from '../../_base/maple-date.js';
import { assertOcid } from '../input.js';
import {
  SEA_UNION_SHAPE,
  SEA_UNION_RAIDER_SHAPE,
  SEA_UNION_ARTIFACT_SHAPE,
  SEA_UNION_CHAMPION_SHAPE,
} from '../shapes.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import type { OcidDateRequest } from '../../_base/maple-base-types.js';
import type { SEAUnion, SEAUnionRaider, SEAUnionArtifact, SEAUnionChampion } from './types.js';

const SNAPSHOT = {
  firstDate: '2025-04-20',
  timezoneOffset: UTC_PLUS_8_OFFSET_MINUTES,
  language: 'en',
  apiLabel: 'Union',
} as const;

/**
 * MapleStorySEA 유니온(Union): 레벨과 등급, 공격대 배치, 아티팩트, 챔피언.
 *
 * 유니온 정보도 캐릭터 식별자(ocid)로 조회한다. 2025년 4월 20일 데이터부터 조회할 수 있고, 유니온 챔피언은 2025년 12월 18일부터다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 *
 * const ocid = await client.maplestorySEA.getOcid('CharacterName');
 * const union = await client.maplestorySEA.union.getUnion({ ocid });
 * const raider = await client.maplestorySEA.union.getRaider({ ocid });
 * ```
 */
export class MapleStorySEAUnionClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorysea/v1';

  constructor(private readonly http: HttpClient) {}

  // GET /maplestorysea/v1/user/union

  /**
   * 유니온(Union) 레벨과 등급, 아티팩트 레벨과 포인트를 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 디스코드 봇의 !유니온 캐릭터명 에 답할 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const union = await client.maplestorySEA.union.getUnion({ ocid });
   * console.log(`유니온 Lv.${union.union_level} (${union.union_grade})`);
   * ```
   */
  async getUnion(params: OcidDateRequest): Promise<SEAUnion> {
    assertOcid(params);
    return this.http.get<SEAUnion>(
      `${MapleStorySEAUnionClient.BASE}/user/union`,
      {
        ocid: params.ocid,
        date: snapshotDate(params.date, SNAPSHOT),
      },
      SEA_UNION_SHAPE,
    );
  }

  // GET /maplestorysea/v1/user/union-raider

  /**
   * 유니온 공격대(Union Raider)의 블록 배치와 공격대원 효과, 점령 효과, 프리셋을 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 지금 쓰는 공격대 프리셋의 공격대원 효과를 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const raider = await client.maplestorySEA.union.getRaider({ ocid });
   * console.log(`프리셋 ${raider.use_preset_no} 사용 중`);
   * for (const stat of raider.union_raider_stat) {
   *   console.log(stat);
   * }
   * ```
   */
  async getRaider(params: OcidDateRequest): Promise<SEAUnionRaider> {
    assertOcid(params);
    return this.http.get<SEAUnionRaider>(
      `${MapleStorySEAUnionClient.BASE}/user/union-raider`,
      {
        ocid: params.ocid,
        date: snapshotDate(params.date, SNAPSHOT),
      },
      SEA_UNION_RAIDER_SHAPE,
    );
  }

  // GET /maplestorysea/v1/user/union-artifact

  /**
   * 유니온 아티팩트(Union Artifact)의 효과 레벨과 크리스탈 옵션을 조회한다.
   *
   * 2025년 4월 20일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-04-20부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-04-20부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 아티팩트 효과 레벨표를 만들 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const artifact = await client.maplestorySEA.union.getArtifact({ ocid });
   * for (const effect of artifact.union_artifact_effect) {
   *   console.log(`${effect.name} Lv.${effect.level}`);
   * }
   * ```
   */
  async getArtifact(params: OcidDateRequest): Promise<SEAUnionArtifact> {
    assertOcid(params);
    return this.http.get<SEAUnionArtifact>(
      `${MapleStorySEAUnionClient.BASE}/user/union-artifact`,
      {
        ocid: params.ocid,
        date: snapshotDate(params.date, SNAPSHOT),
      },
      SEA_UNION_ARTIFACT_SHAPE,
    );
  }

  // GET /maplestorysea/v1/user/union-champion

  /**
   * 유니온 챔피언(Union Champion)의 캐릭터와 등급, 휘장 효과를 조회한다.
   *
   * 2025년 12월 18일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 약 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestorySEA.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (싱가포르 시간, YYYY-MM-DD). 2025-12-18부터 어제까지 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-12-18부터 어제까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonDataNotReadyError} 넣은 날짜의 데이터가 아직 준비되지 않았을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 유니온 챔피언 목록을 보여 줄 때
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const champion = await client.maplestorySEA.union.getChampion({ ocid });
   * for (const c of champion.union_champion) {
   *   console.log(`${c.champion_name} (${c.champion_class}): ${c.champion_grade}`);
   * }
   * ```
   */
  async getChampion(params: OcidDateRequest): Promise<SEAUnionChampion> {
    assertOcid(params);
    return this.http.get<SEAUnionChampion>(
      `${MapleStorySEAUnionClient.BASE}/user/union-champion`,
      {
        ocid: params.ocid,
        // 포털 스펙은 이 조회의 date 만 KST 기준이라고 적지만, 같은 응답의 date 는 +08:00(SGT)이고 나머지 유니온 조회도
        // SGT 기준이라 UTC+8 로 처리한다. 실제 서버의 기준 시간대는 확인하지 못했다
        date: snapshotDate(params.date, {
          ...SNAPSHOT,
          firstDate: '2025-12-18',
          apiLabel: 'Union Champion',
        }),
      },
      SEA_UNION_CHAMPION_SHAPE,
    );
  }
}
