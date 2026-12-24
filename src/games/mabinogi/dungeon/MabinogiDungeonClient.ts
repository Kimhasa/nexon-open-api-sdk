import {
  assertInteger,
  assertNonEmptyString,
  invalidInput,
} from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { DUNGEON_REWARD_SHAPE, DUNGEON_SHARED_REWARD_SHAPE } from '../shapes.js';
import type {
  MabinogiDungeonReward,
  MabinogiDungeonRewardRequest,
  MabinogiDungeonSharedReward,
} from './types.js';

function validate({ ocid, count, date, cursor }: MabinogiDungeonRewardRequest): void {
  assertNonEmptyString(
    ocid,
    'ocid',
    '캐릭터 목록 조회 `character.getList()` 로 얻은 식별자를 넣어 주세요.',
  );
  assertInteger(count, 'count', { min: 10, max: 1000 });
  if (date === undefined && cursor === undefined) {
    invalidInput(
      'date 와 cursor 중 하나 이상이 필요합니다.',
      "조회 기준일 date('2026-12-10' 형식)를 넣거나, 이전 응답의 next_cursor 를 cursor 로 넣어 주세요.",
    );
  }
}

/** 마비노기 던전 보상 획득 내역 API. */
export class MabinogiDungeonClient {
  private static readonly BASE = 'https://open.api.nexon.com/mabinogi/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 던전을 이용하고 개인 보상으로 얻은 아이템 내역을 한 페이지 조회한다.
   *
   * 내 캐릭터가 얻은 보상만 조회되며 파티원의 보상은 나오지 않습니다.
   * 공용 상자 분배로 얻은 보상은 {@link MabinogiDungeonClient.listSharedRewards} 로 따로 조회합니다.
   * 2026년 12월 10일 데이터부터 조회할 수 있고 최대 2년 치만 제공됩니다.
   *
   * @param params - 캐릭터 식별자 `ocid`, 결과 개수 `count`(10~1000), 조회 기준일 `date`(KST) 또는 다음 페이지용 `cursor`
   * @throws {NexonBadRequestError} `count` 범위를 벗어났거나 `date` 와 `cursor` 가 모두 없을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정하세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 던전 보상 기록장에서 하루치 개인 보상을 보여 줄 때
   * const { account_list } = await client.mabinogi.character.getList();
   * const ocid = account_list[0]?.character_list[0]?.ocid;
   * if (ocid) {
   *   const page = await client.mabinogi.dungeon.listRewards({ ocid, count: 100, date: '2026-12-10' });
   *   console.log(page.dungeon_reward_history);
   * }
   * ```
   */
  async listRewards(params: MabinogiDungeonRewardRequest): Promise<MabinogiDungeonReward> {
    validate(params);
    const { ocid, count, date, cursor } = params;
    return this.http.get(
      `${MabinogiDungeonClient.BASE}/history/dungeon-reward`,
      { ocid, count, date, cursor },
      DUNGEON_REWARD_SHAPE,
    );
  }

  /**
   * 던전 공용 상자 분배로 얻은 보상 아이템 내역을 한 페이지 조회한다.
   *
   * 분배 결과 내 캐릭터가 얻은 보상만 조회되며, 입찰했지만 얻지 못한 내역과 파티원의 내역은 나오지 않습니다.
   * 개인 보상은 {@link MabinogiDungeonClient.listRewards} 로 따로 조회합니다.
   * 2026년 12월 10일 데이터부터 조회할 수 있고 최대 2년 치만 제공되며, 최대 30분 뒤에 확인할 수 있습니다.
   *
   * @param params - 캐릭터 식별자 `ocid`, 결과 개수 `count`(10~1000), 조회 기준일 `date`(KST) 또는 다음 페이지용 `cursor`
   * @throws {NexonBadRequestError} `count` 범위를 벗어났거나 `date` 와 `cursor` 가 모두 없을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정하세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 공용 상자에서 낙찰받은 아이템을 모아 볼 때
   * const { account_list } = await client.mabinogi.character.getList();
   * const ocid = account_list[0]?.character_list[0]?.ocid;
   * if (ocid) {
   *   const page = await client.mabinogi.dungeon.listSharedRewards({
   *     ocid,
   *     count: 100,
   *     date: '2026-12-10',
   *   });
   *   console.log(page.dungeon_shared_reward_history);
   * }
   * ```
   */
  async listSharedRewards(
    params: MabinogiDungeonRewardRequest,
  ): Promise<MabinogiDungeonSharedReward> {
    validate(params);
    const { ocid, count, date, cursor } = params;
    return this.http.get(
      `${MabinogiDungeonClient.BASE}/history/dungeon-shared-reward`,
      { ocid, count, date, cursor },
      DUNGEON_SHARED_REWARD_SHAPE,
    );
  }
}
