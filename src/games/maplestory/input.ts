import { assertInteger, assertNonEmptyString } from '../../core/validation/input.js';

const OCID_HINT = "client.maplestory.getOcid('캐릭터명') 으로 얻은 값을 넣어 주세요.";
const GUILD_ID_HINT =
  "client.maplestory.guild.getId('길드명', '월드명') 으로 얻은 값을 넣어 주세요.";
const REPLAY_ID_HINT =
  'client.maplestory.battlePractice.getReplayId({ ocid }) 의 replay_list[].replay_id 를 넣어 주세요.';
const NOTICE_ID_HINT = '해당 공지 목록 응답의 notice_id 를 숫자 그대로 넣어 주세요.';

/**
 * 캐릭터 식별자(ocid)가 비어 있지 않은지 요청 전에 확인한다.
 *
 * 포털 스펙에서 ocid 는 필수다. 타입 검사 없이 쓰는 JavaScript 호출이 인자를 통째로 빠뜨려도
 * TypeError 가 아니라 같은 NexonBadRequestError 를 받도록 요청 객체가 없는 경우까지 받는다.
 */
export function assertOcid(params: { readonly ocid?: unknown } | null | undefined): void {
  assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT);
}

/**
 * 길드 식별자(oguild_id)가 비어 있지 않은지 요청 전에 확인한다.
 *
 * 포털 스펙에서 oguild_id 는 필수다. {@link assertOcid} 와 같은 이유로 요청 객체가 없는 경우까지 받는다.
 */
export function assertGuildId(params: { readonly oguild_id?: unknown } | null | undefined): void {
  assertNonEmptyString(params?.oguild_id, 'oguild_id', GUILD_ID_HINT);
}

/**
 * 연무장 리플레이 식별자(replay_id)가 비어 있지 않은지 요청 전에 확인한다.
 *
 * 포털 스펙에서 replay_id 는 필수다. {@link assertOcid} 와 같은 이유로 요청 객체가 없는 경우까지 받는다.
 */
export function assertReplayId(params: { readonly replay_id?: unknown } | null | undefined): void {
  assertNonEmptyString(params?.replay_id, 'replay_id', REPLAY_ID_HINT);
}

/**
 * 강화 기록을 한 번에 가져올 개수(count)가 10~1000 사이의 정수인지 요청 전에 확인한다.
 *
 * 포털 스펙은 강화 기록 조회 4개에 같은 조건(필수, 최소 10, 최대 1000)을 적는다.
 * {@link assertOcid} 와 같은 이유로 요청 객체가 없는 경우까지 받는다.
 */
export function assertHistoryCount(params: { readonly count?: unknown } | null | undefined): void {
  assertInteger(params?.count, 'count', { min: 10, max: 1000 });
}

/**
 * 공지 식별자(notice_id)가 정수인지 요청 전에 확인한다.
 *
 * 포털 스펙에서 notice_id 는 필수 정수이고 범위는 적혀 있지 않아 최솟값을 두지 않는다.
 */
export function assertNoticeId(noticeId: unknown): void {
  assertInteger(noticeId, 'noticeId', { hint: NOTICE_ID_HINT });
}
