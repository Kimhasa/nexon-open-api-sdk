import {
  assertInteger,
  assertNonEmptyString,
  invalidInput,
} from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { isCalendarDate } from '../../_base/maple-date.js';
import { MABINOGI_DUNGEON_REWARD_SHAPE, MABINOGI_DUNGEON_SHARED_REWARD_SHAPE } from '../shapes.js';
import type {
  MabinogiDungeonReward,
  MabinogiDungeonRewardRequest,
  MabinogiDungeonSharedReward,
} from './types.js';

// 포털 스펙(59.yaml)의 "2026년 12월 10일 데이터부터 조회 가능"을 따른다.
// 같은 문장의 "최대 2년"과 미래 날짜는 스펙만으로 경계를 정할 수 없어 막지 않는다.
const FIRST_REWARD_DATE = '2026-12-10';

// 빈 문자열을 그대로 보내면 `date=` 같은 빈 쿼리가 나가므로 없는 값과 같게 본다.
function isMissing(value: unknown): boolean {
  return (
    value === undefined || value === null || (typeof value === 'string' && value.trim() === '')
  );
}

function validate(params: MabinogiDungeonRewardRequest): void {
  // JavaScript 호출이 요청 객체를 통째로 빠뜨려도 아래 검증이 입력을 안내하도록 본문에서 나눈다.
  const { ocid, count, date, cursor } = params ?? {};
  assertNonEmptyString(
    ocid,
    'ocid',
    '캐릭터 목록 조회 `character.getList()` 로 얻은 식별자를 넣어 주세요.',
  );
  assertInteger(count, 'count', { min: 10, max: 1000 });
  if (isMissing(date) && isMissing(cursor)) {
    invalidInput(
      'date 와 cursor 가 모두 없거나 비어 있습니다. 둘 중 하나 이상이 필요합니다.',
      "조회 기준일 date('2026-12-10' 형식)를 넣거나, 이전 응답의 next_cursor 를 cursor 로 넣어 주세요.",
    );
  }
  if (cursor !== undefined) {
    assertNonEmptyString(
      cursor,
      'cursor',
      '이전 응답의 next_cursor 를 그대로 넣어 주세요. 첫 페이지는 cursor 를 빼고 date 로 조회합니다. next_cursor 가 null 이면 마지막 페이지입니다.',
    );
  }
  if (date !== undefined) {
    assertNonEmptyString(
      date,
      'date',
      "조회 기준일을 '2026-12-10' 같은 YYYY-MM-DD 형식으로 넣어 주세요. cursor 로 다음 페이지를 조회할 때는 date 를 빼도 됩니다.",
    );
    if (!isCalendarDate(date)) {
      invalidInput(
        'date 값이 유효한 날짜가 아닙니다.',
        "실제 달력에 있는 날짜를 '2026-12-10' 같은 YYYY-MM-DD 형식으로 넣어 주세요.",
      );
    }
    if (date < FIRST_REWARD_DATE) {
      invalidInput(
        `date 값(${date})이 조회할 수 있는 첫 날짜 ${FIRST_REWARD_DATE}보다 이릅니다.`,
        `던전 보상은 2026년 12월 10일 데이터부터 조회할 수 있습니다. ${FIRST_REWARD_DATE} 이후 날짜를 넣어 주세요.`,
      );
    }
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
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나 `count` 가 10~1000 사이의 정수가 아닐 때 (요청 전 SDK 검증)
   * @throws {NexonBadRequestError} `date` 와 `cursor` 가 모두 없거나, 넣은 값이 빈 문자열일 때 (요청 전 SDK 검증)
   * @throws {NexonBadRequestError} `date` 가 실제 달력에 있는 `YYYY-MM-DD` 날짜가 아니거나 2026-12-10보다 이를 때 (요청 전 SDK 검증)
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
      MABINOGI_DUNGEON_REWARD_SHAPE,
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
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나 `count` 가 10~1000 사이의 정수가 아닐 때 (요청 전 SDK 검증)
   * @throws {NexonBadRequestError} `date` 와 `cursor` 가 모두 없거나, 넣은 값이 빈 문자열일 때 (요청 전 SDK 검증)
   * @throws {NexonBadRequestError} `date` 가 실제 달력에 있는 `YYYY-MM-DD` 날짜가 아니거나 2026-12-10보다 이를 때 (요청 전 SDK 검증)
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
      MABINOGI_DUNGEON_SHARED_REWARD_SHAPE,
    );
  }
}
