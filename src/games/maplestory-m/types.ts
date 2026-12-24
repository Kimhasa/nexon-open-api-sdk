import type { OCID } from '../_base/maple-base-types.js';
import type { GuildId } from '../_base/maple-base-types.js';

/** 캐릭터 식별자로 조회하는 요청. 메이플스토리M의 캐릭터와 유니온 조회에 쓴다. */
export interface MOcidRequest {
  /** 캐릭터 식별자(ocid). `client.maplestorym.getOcid('월드명', '캐릭터명')` 으로 얻는다 */
  readonly ocid: OCID;
}

/** 길드 식별자로 조회하는 요청. `client.maplestorym.guild.getBasic()` 에 넣는다. */
export interface MGuildIdRequest {
  /** 길드 식별자(oguild_id). `client.maplestorym.guild.getId('월드명', '길드명')` 으로 얻는다 */
  readonly oguild_id: GuildId;
}
