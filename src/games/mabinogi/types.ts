import type { Brand } from '../../core/types/branded.js';

/**
 * 마비노기 캐릭터 식별자(ocid). `client.mabinogi.character.getList()` 로 얻는다.
 *
 * 마비노기 전용이라 다른 게임의 ocid와 섞어 쓸 수 없다.
 */
export type MabinogiOCID = Brand<string, 'MabinogiOCID'>;

/** 거대한 외침의 뿔피리와 NPC 상점을 조회할 때 고를 수 있는 서버. 봇의 선택지처럼 목록이 필요할 때 그대로 쓸 수 있다. */
export const MABINOGI_SERVERS = ['류트', '만돌린', '하프', '울프'] as const;

/** 마비노기 서버 이름. `MABINOGI_SERVERS` 중 하나다. */
export type MabinogiServerName = (typeof MABINOGI_SERVERS)[number];

/** 아이템 옵션 한 개. 경매장 매물과 거래 내역, NPC 상점 아이템이 같은 형태를 쓴다. */
export interface MabinogiItemOption {
  /** 아이템 옵션 유형 */
  readonly option_type: string;
  /** 아이템 옵션 하위 유형. 하위 유형이 없으면 null */
  readonly option_sub_type: string | null;
  /**
   * 아이템 옵션 값. 값이 없으면 null
   *
   * 경매장에서 인챈트 스크롤의 종류를 알아보려면 "인챈트 스크롤"로 검색한 뒤 이 값을 확인한다.
   */
  readonly option_value: string | null;
  /** 아이템 옵션의 두 번째 값. 값이 하나뿐이면 null */
  readonly option_value2: string | null;
  /** 아이템 옵션 부가 정보. 부가 정보가 없으면 null */
  readonly option_desc: string | null;
}
