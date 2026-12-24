import type { OCID } from '../../_base/maple-base-types.js';

/** 계정에 속한 캐릭터 한 명. 식별자(`ocid`)는 던전 보상 조회의 요청 값으로 쓴다. */
export interface MabinogiCharacterSummary {
  /** 캐릭터 식별자(ocid) */
  readonly ocid: OCID;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 서버 이름 */
  readonly world_name: string;
}

/** 마비노기 계정 한 개와 그 계정의 캐릭터 목록. */
export interface MabinogiCharacterAccount {
  /** 마비노기 계정 식별자 */
  readonly account_id: string;
  /** 계정의 캐릭터 목록 */
  readonly character_list: readonly MabinogiCharacterSummary[];
}

/** API Key의 넥슨 계정에 연결된 마비노기 계정별 캐릭터 목록. */
export interface MabinogiCharacterList {
  /** 마비노기 계정 목록 */
  readonly account_list: readonly MabinogiCharacterAccount[];
}
