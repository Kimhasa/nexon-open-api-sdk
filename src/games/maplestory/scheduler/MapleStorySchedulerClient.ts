import { schedulerDate } from '../../_base/maple-date.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { assertOcid } from '../input.js';
import { SCHEDULER_CHARACTER_STATE_SHAPE } from '../shapes.js';
import type { SchedulerCharacterState, SchedulerCharacterStateRequest } from './types.js';

/**
 * 메이플스토리 스케줄러: 인게임 스케줄러에 표시되는 일일, 주간, 보스 콘텐츠 수행 현황.
 *
 * 내 계정(API Key를 발급받은 계정)의 캐릭터만 조회할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 * const ocid = await client.maplestory.getOcid('캐릭터명');
 *
 * const state = await client.maplestory.scheduler.getCharacterState({ ocid });
 * console.log(`주간 보스 ${state.weekly_boss_clear_count}/${state.weekly_boss_clear_limit_count}`);
 * ```
 */
export class MapleStorySchedulerClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestory/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 인게임 스케줄러의 일일, 주간, 보스 콘텐츠 수행 현황(주간 보스 처치 횟수 포함)을 조회한다.
   *
   * - 오늘의 현황은 실시간으로 조회할 수 있고, 지난 날짜는 최대 14일 전까지 조회할 수 있다.
   * - 길드 콘텐츠, 에픽던전, 무릉도장, 보스 콘텐츠는 완료할 때 갱신된다.
   *   그 밖의 콘텐츠와 퀘스트는 캐릭터가 접속 중일 때와 접속을 종료할 때 갱신된다.
   * - 캐릭터가 기준일에 접속하지 않았다면 응답 결과가 없을 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). 내 계정(API Key를 발급받은 계정)의 캐릭터만 조회할 수 있다
   * @param params.date - 조회 기준일 (한국 시간, YYYY-MM-DD). 14일 전부터 오늘까지 넣을 수 있고, 생략하면 오늘의 수행 현황을 조회한다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있거나, 날짜 형식이 잘못되었거나, 14일 전부터 오늘까지의 범위를 벗어났을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonAuthError} API Key가 유효하지 않거나 다른 계정의 캐릭터일 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 디스코드 봇에서 완료한 보스를 보여 줄 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const state = await client.maplestory.scheduler.getCharacterState({ ocid });
   * for (const boss of state.boss_contents) {
   *   if (boss.complete_flag === 'true') console.log(`${boss.difficulty} ${boss.content_name} 완료`);
   * }
   * ```
   */
  async getCharacterState(
    params: SchedulerCharacterStateRequest,
  ): Promise<SchedulerCharacterState> {
    assertOcid(params);
    return this.http.get<SchedulerCharacterState>(
      `${MapleStorySchedulerClient.BASE}/scheduler/character-state`,
      { ocid: params.ocid, date: schedulerDate(params.date) },
      SCHEDULER_CHARACTER_STATE_SHAPE,
    );
  }
}
