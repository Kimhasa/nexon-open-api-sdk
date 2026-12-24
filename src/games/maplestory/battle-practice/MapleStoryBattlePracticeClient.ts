import { assertInteger } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { assertOcid, assertReplayId } from '../input.js';
import {
  BATTLE_PRACTICE_REPLAY_ID_SHAPE,
  BATTLE_PRACTICE_RESULT_SHAPE,
  BATTLE_PRACTICE_SKILL_TIMELINE_SHAPE,
  BATTLE_PRACTICE_CHARACTER_INFO_SHAPE,
} from '../shapes.js';
import type {
  BattlePracticeCharacterInfo,
  BattlePracticeReplayId,
  BattlePracticeReplayIdRequest,
  BattlePracticeReplayRequest,
  BattlePracticeResult,
  BattlePracticeSkillTimeline,
  BattlePracticeSkillTimelineRequest,
} from './types.js';

/**
 * 메이플스토리 연무장: 리플레이별 측정 결과(데미지와 DPS), 스킬 사용 내역, 입장 당시 캐릭터 정보.
 *
 * 리플레이 식별자(`replay_id`)를 먼저 조회한 뒤, 그 식별자로 나머지 정보를 조회한다.
 * 연무장 리플레이를 등록한 캐릭터만 조회할 수 있다. 등록하지 않은 캐릭터로 `getReplayId()` 를 부르면
 * 빈 목록이 오지 않고 `NexonBadRequestError` 가 난다.
 *
 * @example
 * ```ts
 * import { NexonBadRequestError, NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 * const ocid = await client.maplestory.getOcid('캐릭터명');
 *
 * const replays = await client.maplestory.battlePractice.getReplayId({ ocid }).catch((err) => {
 *   // 리플레이를 등록하지 않은 캐릭터면 넥슨이 OPENAPI00004 를 돌려준다
 *   if (err instanceof NexonBadRequestError) return null;
 *   throw err;
 * });
 * const replayId = replays?.replay_list[0]?.replay_id;
 * if (replayId) {
 *   const result = await client.maplestory.battlePractice.getResult({ replay_id: replayId });
 *   console.log(`총 데미지 ${result.total_damage}, DPS ${result.total_dps}`);
 * } else {
 *   console.log('등록한 연무장 리플레이가 없습니다.');
 * }
 * ```
 */
export class MapleStoryBattlePracticeClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestory/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 캐릭터가 등록한 연무장 리플레이 목록(리플레이 식별자, 등록일)을 조회한다.
   *
   * 리플레이를 등록한 캐릭터만 조회할 수 있다.
   *
   * @param params.ocid - 캐릭터 식별자(ocid). `client.maplestory.getOcid('캐릭터명')` 으로 얻는다
   *
   * @throws {NexonBadRequestError} ocid가 비어 있을 때. 리플레이를 등록하지 않은 캐릭터도 빈 목록이 아니라 이 에러로 알린다 (넥슨이 OPENAPI00004 를 돌려준다, 2026-11-24 실측)
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * import { NexonBadRequestError } from 'nexon-open-api';
   *
   * // 연무장 기록 페이지에서 리플레이 목록을 보여 줄 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * try {
   *   const { replay_list } = await client.maplestory.battlePractice.getReplayId({ ocid });
   *   for (const replay of replay_list) {
   *     console.log(`${replay.period_no}기: ${replay.replay_id} (${replay.register_date})`);
   *   }
   * } catch (err) {
   *   // 리플레이를 등록하지 않은 캐릭터면 넥슨이 OPENAPI00004 를 돌려준다
   *   if (!(err instanceof NexonBadRequestError)) throw err;
   *   console.log('등록한 연무장 리플레이가 없습니다.');
   * }
   * ```
   */
  async getReplayId(params: BattlePracticeReplayIdRequest): Promise<BattlePracticeReplayId> {
    assertOcid(params);
    return this.http.get<BattlePracticeReplayId>(
      `${MapleStoryBattlePracticeClient.BASE}/battle-practice/replay-id`,
      { ocid: params.ocid },
      BATTLE_PRACTICE_REPLAY_ID_SHAPE,
    );
  }

  /**
   * 연무장 측정 결과(총 데미지, DPS, 스킬별 데미지 비중)를 조회한다.
   *
   * @param params.replay_id - 연무장 리플레이 식별자. `getReplayId()` 응답의 `replay_list[].replay_id`
   *
   * @throws {NexonBadRequestError} replay_id가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 스킬별 데미지 비중 표를 만들 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const { replay_list } = await client.maplestory.battlePractice.getReplayId({ ocid });
   * const replayId = replay_list[0]?.replay_id;
   * if (replayId) {
   *   const result = await client.maplestory.battlePractice.getResult({ replay_id: replayId });
   *   for (const skill of result.skill_statistic) {
   *     console.log(`${skill.skill_name}: ${skill.damage_percent}%`);
   *   }
   * }
   * ```
   */
  async getResult(params: BattlePracticeReplayRequest): Promise<BattlePracticeResult> {
    assertReplayId(params);
    return this.http.get<BattlePracticeResult>(
      `${MapleStoryBattlePracticeClient.BASE}/battle-practice/result`,
      { replay_id: params.replay_id },
      BATTLE_PRACTICE_RESULT_SHAPE,
    );
  }

  /**
   * 연무장 측정 중의 스킬 사용 내역(타임라인)을 한 페이지 조회한다.
   *
   * 다음 페이지는 `page_no` 를 1씩 올려 응답의 `total_page_no` 까지 조회한다.
   *
   * @param params.replay_id - 연무장 리플레이 식별자. `getReplayId()` 응답의 `replay_list[].replay_id`
   * @param params.page_no - 페이지 번호 (1부터 시작). 생략하면 1페이지
   *
   * @throws {NexonBadRequestError} replay_id가 비어 있거나, page_no가 1 이상의 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 스킬을 쓴 순서를 보여 줄 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const { replay_list } = await client.maplestory.battlePractice.getReplayId({ ocid });
   * const replayId = replay_list[0]?.replay_id;
   * if (replayId) {
   *   const first = await client.maplestory.battlePractice.getSkillTimeline({ replay_id: replayId });
   *   for (const use of first.skill_timeline) {
   *     console.log(`${use.elapse_time}ms ${use.skill_name}`);
   *   }
   *   if (first.total_page_no > 1) {
   *     await client.maplestory.battlePractice.getSkillTimeline({ replay_id: replayId, page_no: 2 });
   *   }
   * }
   * ```
   */
  async getSkillTimeline(
    params: BattlePracticeSkillTimelineRequest,
  ): Promise<BattlePracticeSkillTimeline> {
    assertReplayId(params);
    if (params.page_no !== undefined) assertInteger(params.page_no, 'page_no', { min: 1 });
    return this.http.get<BattlePracticeSkillTimeline>(
      `${MapleStoryBattlePracticeClient.BASE}/battle-practice/skill-timeline`,
      { replay_id: params.replay_id, page_no: params.page_no },
      BATTLE_PRACTICE_SKILL_TIMELINE_SHAPE,
    );
  }

  /**
   * 연무장 입장 당시의 캐릭터 정보(스탯, 장비, 펫, 스킬, 유니온, 길드 스킬 등)를 한 번에 조회한다.
   *
   * 정보는 종류별로 나뉘어 `stat_object`, `item_object` 처럼 `_object` 로 끝나는 키 아래에 담겨 온다.
   *
   * @param params.replay_id - 연무장 리플레이 식별자. `getReplayId()` 응답의 `replay_list[].replay_id`
   *
   * @throws {NexonBadRequestError} replay_id가 비어 있을 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량 초과 시
   *
   * @example
   * ```ts
   * // 연무장에 들어갈 때의 레벨과 장비를 확인할 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const { replay_list } = await client.maplestory.battlePractice.getReplayId({ ocid });
   * const replayId = replay_list[0]?.replay_id;
   * if (replayId) {
   *   const info = await client.maplestory.battlePractice.getCharacterInfo({ replay_id: replayId });
   *   console.log(info.basic_object.character_name, info.basic_object.character_level);
   *   console.log(info.item_object.item_equipment_object.item_equipment.length);
   * }
   * ```
   */
  async getCharacterInfo(
    params: BattlePracticeReplayRequest,
  ): Promise<BattlePracticeCharacterInfo> {
    assertReplayId(params);
    return this.http.get<BattlePracticeCharacterInfo>(
      `${MapleStoryBattlePracticeClient.BASE}/battle-practice/character-info`,
      { replay_id: params.replay_id },
      BATTLE_PRACTICE_CHARACTER_INFO_SHAPE,
    );
  }
}
