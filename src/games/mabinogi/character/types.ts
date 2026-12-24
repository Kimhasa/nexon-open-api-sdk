import type { MabinogiOCID } from '../types.js';

// GET /mabinogi/v1/character/list

/** 마비노기 계정에 속한 캐릭터 한 명 */
export interface MabinogiCharacterSummary {
  /** 캐릭터 식별자. `client.mabinogi.dungeon` 의 메서드로 던전 보상을 조회할 때 넣는다. */
  readonly ocid: MabinogiOCID;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 서버 이름 */
  readonly world_name: string;
}

/** 마비노기 계정 한 개와 그 계정의 캐릭터 목록 */
export interface MabinogiCharacterAccount {
  /** 마비노기 계정 식별자 */
  readonly account_id: string;
  /** 이 계정의 캐릭터 목록 */
  readonly character_list: readonly MabinogiCharacterSummary[];
}

/** API Key를 발급한 넥슨 계정의 마비노기 캐릭터 목록. `client.mabinogi.character.getList()` 의 응답이다. */
export interface MabinogiCharacterList {
  /** 넥슨 계정에 연결된 마비노기 계정 목록 */
  readonly account_list: readonly MabinogiCharacterAccount[];
}
