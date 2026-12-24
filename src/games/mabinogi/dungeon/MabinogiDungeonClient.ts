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
  // 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 아래 검증이 입력을 안내하도록,
  // 매개변수 자리가 아니라 본문에서 나눈다.
  const { ocid, count, date, cursor } = params ?? {};
  assertNonEmptyString(
    ocid,
    'ocid',
    'client.mabinogi.character.getList() 로 얻은 캐릭터 식별자를 넣어 주세요.',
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

/**
 * 마비노기 던전 보상 클라이언트. `client.mabinogi.dungeon` 으로 쓴다.
 *
 * - API Key를 발급한 넥슨 계정의 캐릭터가 얻은 보상만 조회할 수 있다.
 * - 2026년 12월 10일 이후 데이터를 조회할 수 있고, 최대 2년 동안의 데이터만 제공된다.
 * - 새로 추가된 아이템은 일정 기간 동안 이름이 `"Unknown"` 으로 나올 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 던전 보상 기록장에 개인 보상과 공용 상자 분배 보상을 함께 표시할 때
 * const { account_list } = await client.mabinogi.character.getList();
 * const ocid = account_list[0]?.character_list[0]?.ocid;
 * if (ocid) {
 *   const params = { ocid, count: 100, date: '2026-12-10' };
 *   const personal = await client.mabinogi.dungeon.listRewards(params);
 *   const shared = await client.mabinogi.dungeon.listSharedRewards(params);
 *   console.log(personal.count, shared.count);
 * }
 * ```
 */
export class MabinogiDungeonClient {
  private static readonly BASE = 'https://open.api.nexon.com/mabinogi/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 내 캐릭터가 던전 개인 보상으로 얻은 아이템 내역을 한 페이지 조회한다.
   *
   * 파티원의 보상은 나오지 않는다. 공용 상자 분배로 얻은 보상은 {@link MabinogiDungeonClient.listSharedRewards} 로 따로 조회한다.
   * 2026년 12월 10일 데이터부터 조회할 수 있고, 최대 2년 동안의 데이터만 제공된다.
   *
   * @param params - `ocid` 에는 `character.getList()` 로 찾은 캐릭터 식별자를, `count` 에는 한 페이지에 받을 개수(10~1000)를 넣는다. `date` 에는 조회 기준일(KST)을 넣고, 다음 페이지를 열 때는 `cursor` 를 넣는다
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나 `count` 가 10~1000 사이의 정수가 아닐 때
   * @throws {NexonBadRequestError} `date` 와 `cursor` 가 모두 없거나, 넣은 값이 빈 문자열일 때
   * @throws {NexonBadRequestError} `date` 가 실제 달력에 있는 `YYYY-MM-DD` 날짜가 아니거나 2026-12-10보다 이를 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. `character.getList()` 로 다시 조회한다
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
   * 내 캐릭터가 던전 공용 상자 분배로 얻은 아이템 내역을 한 페이지 조회한다.
   *
   * 입찰했지만 얻지 못한 내역과 파티원이 얻은 내역은 나오지 않는다. 개인 보상은 {@link MabinogiDungeonClient.listRewards} 로 따로 조회한다.
   * 얻은 보상은 최대 30분 후 확인할 수 있다. 2026년 12월 10일 데이터부터 조회할 수 있고, 최대 2년 동안의 데이터만 제공된다.
   *
   * @param params - `ocid` 에는 `character.getList()` 로 찾은 캐릭터 식별자를, `count` 에는 한 페이지에 받을 개수(10~1000)를 넣는다. `date` 에는 조회 기준일(KST)을 넣고, 다음 페이지를 열 때는 `cursor` 를 넣는다
   * @throws {NexonBadRequestError} `ocid` 가 비어 있거나 `count` 가 10~1000 사이의 정수가 아닐 때
   * @throws {NexonBadRequestError} `date` 와 `cursor` 가 모두 없거나, 넣은 값이 빈 문자열일 때
   * @throws {NexonBadRequestError} `date` 가 실제 달력에 있는 `YYYY-MM-DD` 날짜가 아니거나 2026-12-10보다 이를 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. `character.getList()` 로 다시 조회한다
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
   * // 공용 상자 분배로 얻은 아이템을 모아 볼 때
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
