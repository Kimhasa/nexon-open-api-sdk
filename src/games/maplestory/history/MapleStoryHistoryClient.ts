import { historyDate } from '../../_base/maple-date.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { assertHistoryCount } from '../input.js';
import {
  STARFORCE_HISTORY_SHAPE,
  POTENTIAL_HISTORY_SHAPE,
  CUBE_HISTORY_SHAPE,
  SOUL_POTENTIAL_HISTORY_SHAPE,
} from '../shapes.js';
import type {
  CubeHistory,
  HistoryRequest,
  PotentialHistory,
  SoulPotentialHistory,
  StarforceHistory,
} from './types.js';

/**
 * 내 계정의 강화 기록: 스타포스 강화, 큐브 및 특수 재화 사용, 잠재능력 재설정, 소울 잠재능력 재설정.
 *
 * API Key를 발급받은 계정의 기록만 조회한다.
 * 첫 페이지는 `date` 를 넣어 조회하고, 다음 페이지는 응답의 `next_cursor` 를 `cursor` 에 넣어 조회한다.
 *
 * @example
 * ```ts
 * const sf = await client.maplestory.history.getStarforce({ count: 100, date: '2026-11-01' });
 * for (const item of sf.starforce_history) {
 *   console.log(`${item.target_item}: ${item.before_starforce_count}→${item.after_starforce_count}`);
 * }
 * // 다음 페이지. 마지막 페이지면 next_cursor 가 null이다
 * if (sf.next_cursor) {
 *   await client.maplestory.history.getStarforce({ count: 100, cursor: sf.next_cursor });
 * }
 * ```
 */
export class MapleStoryHistoryClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestory/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 내 계정의 스타포스 강화 기록(강화 전후 별 수, 결과, 스타 캐치와 찬스 타임 여부)을 조회한다.
   *
   * 2023년 12월 27일 데이터부터 조회할 수 있고, 최대 2년 동안의 데이터만 제공된다.
   * 강화한 내용은 최대 5분 뒤에 조회된다.
   *
   * @param params.count - 한 번에 가져올 기록 수 (10~1000)
   * @param params.date - 기록을 볼 날짜 (한국 시간, YYYY-MM-DD). 2023-12-27부터 오늘까지의 날짜 중 최근 2년 이내. 첫 페이지를 조회할 때 넣는다
   * @param params.cursor - 다음 페이지를 조회할 때 넣는 값. 이전 응답의 `next_cursor` 를 그대로 넣는다
   *
   * @throws {NexonBadRequestError} count가 10~1000 사이의 정수가 아니거나, date와 cursor가 모두 빠졌거나, 날짜 형식이나 조회 범위가 잘못되었을 때
   *
   * @example
   * ```ts
   * // 그날의 스타포스 강화 기록을 100건까지 불러올 때
   * const sf = await client.maplestory.history.getStarforce({ count: 100, date: '2026-11-01' });
   * console.log(`${sf.count}건 조회됨`);
   * ```
   */
  async getStarforce(params: HistoryRequest): Promise<StarforceHistory> {
    assertHistoryCount(params);
    return this.http.get<StarforceHistory>(
      `${MapleStoryHistoryClient.BASE}/history/starforce`,
      {
        count: params.count,
        date: historyDate(params.date, params.cursor, '2023-12-27'),
        cursor: params.cursor,
      },
      STARFORCE_HISTORY_SHAPE,
    );
  }

  /**
   * 내 계정의 잠재능력 재설정 기록(재설정 전후의 잠재능력 옵션과 에디셔널 잠재능력 옵션)을 조회한다.
   *
   * 2024년 1월 25일 데이터부터 조회할 수 있고, 최대 2년 동안의 데이터만 제공된다.
   * 재설정한 내용은 최대 30분 뒤에 조회된다.
   *
   * @param params.count - 한 번에 가져올 기록 수 (10~1000). 옵션 재설정을 3회 진행한 결과가 섞여 있으면 이보다 적게 올 수 있다
   * @param params.date - 기록을 볼 날짜 (한국 시간, YYYY-MM-DD). 2024-01-25부터 오늘까지의 날짜 중 최근 2년 이내. 첫 페이지를 조회할 때 넣는다
   * @param params.cursor - 다음 페이지를 조회할 때 넣는 값. 이전 응답의 `next_cursor` 를 그대로 넣는다
   *
   * @throws {NexonBadRequestError} count가 10~1000 사이의 정수가 아니거나, date와 cursor가 모두 빠졌거나, 날짜 형식이나 조회 범위가 잘못되었을 때
   *
   * @example
   * ```ts
   * // 잠재능력 재설정 기록을 장비별로 볼 때
   * const pot = await client.maplestory.history.getPotential({ count: 100, date: '2026-11-01' });
   * for (const item of pot.potential_history) {
   *   console.log(`${item.target_item}: ${item.potential_option_grade}`);
   * }
   * ```
   */
  async getPotential(params: HistoryRequest): Promise<PotentialHistory> {
    assertHistoryCount(params);
    return this.http.get<PotentialHistory>(
      `${MapleStoryHistoryClient.BASE}/history/potential`,
      {
        count: params.count,
        date: historyDate(params.date, params.cursor, '2024-01-25'),
        cursor: params.cursor,
      },
      POTENTIAL_HISTORY_SHAPE,
    );
  }

  /**
   * 내 계정의 큐브 및 특수 재화 사용 기록(사용한 큐브 또는 특수 재화, 사용 전후 잠재능력 옵션, 등급 상승 여부)을 조회한다.
   *
   * 최근 2년 데이터만 조회할 수 있다. 큐브를 사용한 내용은 최대 30분 뒤에 조회된다.
   *
   * @param params.count - 한 번에 가져올 기록 수 (10~1000). 옵션 재설정을 3회 진행한 결과가 섞여 있으면 이보다 적게 올 수 있다
   * @param params.date - 기록을 볼 날짜 (한국 시간, YYYY-MM-DD). 오늘을 포함해 최근 2년 이내. 첫 페이지를 조회할 때 넣는다
   * @param params.cursor - 다음 페이지를 조회할 때 넣는 값. 이전 응답의 `next_cursor` 를 그대로 넣는다
   *
   * @throws {NexonBadRequestError} count가 10~1000 사이의 정수가 아니거나, date와 cursor가 모두 빠졌거나, 날짜 형식이나 조회 범위가 잘못되었을 때
   *
   * @example
   * ```ts
   * // 큐브 사용 기록을 볼 때
   * const cube = await client.maplestory.history.getCube({ count: 100, date: '2026-11-01' });
   * for (const item of cube.cube_history) {
   *   console.log(`${item.cube_type} → ${item.target_item}: ${item.item_upgrade_result}`);
   * }
   * ```
   */
  async getCube(params: HistoryRequest): Promise<CubeHistory> {
    assertHistoryCount(params);
    return this.http.get<CubeHistory>(
      `${MapleStoryHistoryClient.BASE}/history/cube`,
      {
        count: params.count,
        date: historyDate(params.date, params.cursor),
        cursor: params.cursor,
      },
      CUBE_HISTORY_SHAPE,
    );
  }

  /**
   * 내 계정의 소울 잠재능력 재설정 기록(재설정 전후 옵션, 소울 잠재능력 등급, 소울 증폭 단계)을 조회한다.
   *
   * 최근 2년 데이터만 조회할 수 있다. 재설정한 내용은 최대 30분 뒤에 조회된다.
   *
   * @param params.count - 한 번에 가져올 기록 수 (10~1000). 옵션 재설정을 3회 진행한 결과가 섞여 있으면 이보다 적게 올 수 있다
   * @param params.date - 기록을 볼 날짜 (한국 시간, YYYY-MM-DD). 오늘을 포함해 최근 2년 이내. 첫 페이지를 조회할 때 넣는다
   * @param params.cursor - 다음 페이지를 조회할 때 넣는 값. 이전 응답의 `next_cursor` 를 그대로 넣는다
   *
   * @throws {NexonBadRequestError} count가 10~1000 사이의 정수가 아니거나, date와 cursor가 모두 빠졌거나, 날짜 형식이나 조회 범위가 잘못되었을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 소울 잠재능력 재설정 기록을 볼 때
   * const soul = await client.maplestory.history.getSoulPotential({ count: 100, date: '2026-11-01' });
   * for (const item of soul.soul_potential_history) {
   *   console.log(`${item.target_item}: ${item.soul_potential_grade} (${item.item_upgrade_result})`);
   * }
   * // 다음 페이지. 마지막 페이지면 next_cursor 가 null이다
   * if (soul.next_cursor) {
   *   await client.maplestory.history.getSoulPotential({ count: 100, cursor: soul.next_cursor });
   * }
   * ```
   */
  async getSoulPotential(params: HistoryRequest): Promise<SoulPotentialHistory> {
    assertHistoryCount(params);
    return this.http.get<SoulPotentialHistory>(
      `${MapleStoryHistoryClient.BASE}/history/soul-potential`,
      {
        count: params.count,
        date: historyDate(params.date, params.cursor),
        cursor: params.cursor,
      },
      SOUL_POTENTIAL_HISTORY_SHAPE,
    );
  }
}
