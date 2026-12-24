import { assertNonEmptyString } from '../../core/validation/input.js';

const OCID_HINT = "client.maplestorySEA.getOcid('CharacterName') 으로 얻은 값을 넣어 주세요.";
const GUILD_ID_HINT =
  "client.maplestorySEA.guild.getId('GuildName', 'Aquila') 로 얻은 값을 넣어 주세요.";

/**
 * 캐릭터 식별자(ocid)가 비어 있지 않은지 요청 전에 확인한다.
 *
 * 포털 스펙에서 ocid 는 필수다. 타입 검사 없이 쓰는 JavaScript 호출이 인자를 통째로 빠뜨려도
 * TypeError 가 아니라 같은 NexonBadRequestError 를 받도록 요청 객체가 없는 경우까지 받는다.
 */
export function assertOcid(params: { readonly ocid?: unknown } | null | undefined): void {
  assertNonEmptyString(params?.ocid, 'ocid', OCID_HINT, 'trim-truthy');
}

/**
 * 길드 식별자(oguild_id)가 비어 있지 않은지 요청 전에 확인한다.
 *
 * 포털 스펙에서 oguild_id 는 필수다. {@link assertOcid} 와 같은 이유로 요청 객체가 없는 경우까지 받는다.
 */
export function assertGuildId(params: { readonly oguild_id?: unknown } | null | undefined): void {
  assertNonEmptyString(params?.oguild_id, 'oguild_id', GUILD_ID_HINT, 'trim-truthy');
}
