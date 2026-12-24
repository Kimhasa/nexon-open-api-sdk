import type { HttpClient } from '../../../core/http/HttpClient.js';
import { formatTaiwanDate, ocidDateParams } from '../query-params.js';
import type { TWFormatQueryDate } from '../query-params.js';
import {
  TW_USER_UNION_SHAPE,
  TW_USER_UNION_RAIDER_SHAPE,
  TW_USER_UNION_ARTIFACT_SHAPE,
  TW_USER_UNION_CHAMPION_SHAPE,
} from '../shapes.js';
import type { TWOcidDateRequest } from '../types.js';
import type { TWUnion, TWUnionRaider, TWUnionArtifact, TWUnionChampion } from './types.js';

const FIRST_SNAPSHOT_DATE = '2025-10-14';

/**
 * MapleStoryTaiwan 유니온(戰地): 레벨과 등급, 공격대 배치, 아티팩트, 챔피언.
 *
 * 유니온 정보도 캐릭터 식별자(ocid)로 조회한다. 2025년 10월 14일 데이터부터 조회할 수 있고, 유니온 챔피언은 2025년 12월 18일부터다.
 */
export class MapleStoryTWUnionClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorytw/v1';

  constructor(
    private readonly http: HttpClient,
    // 0.2.0 에서 필수였던 인자다. 두 인자로 만든 기존 코드가 계속 동작하도록 선택 인자로 남긴다
    private readonly formatDate: TWFormatQueryDate = formatTaiwanDate,
  ) {}

  /**
   * 유니온(戰地) 레벨과 등급, 아티팩트 레벨과 포인트를 조회한다.
   *
   * 2025년 10월 14일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-14부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-14부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const union = await client.maplestoryTW.union.getUnion({ ocid });
   * console.log(`유니온 Lv.${union.union_level} (${union.union_grade})`);
   * ```
   */
  async getUnion(params: TWOcidDateRequest): Promise<TWUnion> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWUnion>(
      `${MapleStoryTWUnionClient.BASE}/user/union`,
      query,
      TW_USER_UNION_SHAPE,
    );
  }

  /**
   * 유니온 공격대(戰地攻擊隊)의 블록 배치와 공격대원 효과, 점령 효과, 프리셋을 조회한다.
   *
   * 2025년 10월 14일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-14부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-14부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const raider = await client.maplestoryTW.union.getRaider({ ocid });
   * console.log(`프리셋 ${raider.use_preset_no} 사용 중`);
   * for (const stat of raider.union_raider_stat) {
   *   console.log(stat);
   * }
   * ```
   */
  async getRaider(params: TWOcidDateRequest): Promise<TWUnionRaider> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWUnionRaider>(
      `${MapleStoryTWUnionClient.BASE}/user/union-raider`,
      query,
      TW_USER_UNION_RAIDER_SHAPE,
    );
  }

  /**
   * 유니온 아티팩트(戰地神器)의 효과 레벨과 크리스탈 옵션을 조회한다.
   *
   * 2025년 10월 14일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-10-14부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때, 날짜 형식이 잘못되었거나 2025-10-14부터 어제까지의 범위를 벗어났을 때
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const artifact = await client.maplestoryTW.union.getArtifact({ ocid });
   * for (const effect of artifact.union_artifact_effect) {
   *   console.log(`${effect.name} Lv.${effect.level}`);
   * }
   * ```
   */
  async getArtifact(params: TWOcidDateRequest): Promise<TWUnionArtifact> {
    const query = ocidDateParams(params, this.formatDate, FIRST_SNAPSHOT_DATE);
    return this.http.get<TWUnionArtifact>(
      `${MapleStoryTWUnionClient.BASE}/user/union-artifact`,
      query,
      TW_USER_UNION_ARTIFACT_SHAPE,
    );
  }

  /**
   * 유니온 챔피언(聯盟冠軍)의 캐릭터와 등급, 휘장 효과를 조회한다.
   *
   * 2025년 12월 18일 데이터부터 조회할 수 있다. 게임에서 바뀐 내용은 평균 15분 뒤 반영되고,
   * 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다
   * @param params.date - 조회 기준일 (대만 시간). 2025-12-18부터 어제까지 `YYYY-MM-DD` 문자열이나 `Date` 로 넣을 수 있고, 생략하면 가장 최근 데이터를 조회한다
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
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const champion = await client.maplestoryTW.union.getChampion({ ocid });
   * for (const c of champion.union_champion) {
   *   console.log(`${c.champion_name} (${c.champion_class}): ${c.champion_grade}`);
   * }
   * ```
   */
  async getChampion(params: TWOcidDateRequest): Promise<TWUnionChampion> {
    // 포털 스펙은 이 조회의 date 만 KST 기준이라고 적지만, 같은 응답의 date 는 +08:00(TST)이고 나머지 유니온 조회도
    // TST 기준이라 UTC+8 로 처리한다. 실제 서버의 기준 시간대는 확인하지 못했다
    const query = ocidDateParams(params, this.formatDate, '2025-12-18');
    return this.http.get<TWUnionChampion>(
      `${MapleStoryTWUnionClient.BASE}/user/union-champion`,
      query,
      TW_USER_UNION_CHAMPION_SHAPE,
    );
  }
}
