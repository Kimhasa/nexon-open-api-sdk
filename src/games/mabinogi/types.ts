import type { Brand } from '../../core/types/branded.js';

/**
 * 마비노기 캐릭터 식별자(ocid).
 *
 * 캐릭터 목록 조회 `client.mabinogi.character.getList()` 로 얻는다.
 * 마비노기 전용 브랜드 타입이라 다른 게임의 ocid 와 섞어 쓸 수 없다.
 */
export type MabinogiOCID = Brand<string, 'MabinogiOCID'>;

/** 거대한 외침의 뿔피리와 NPC 상점 조회에 넣는 서버 이름 목록. */
export const MABINOGI_SERVERS = ['류트', '만돌린', '하프', '울프'] as const;

export type MabinogiServerName = (typeof MABINOGI_SERVERS)[number];

export interface MabinogiItemOption {
  /** 아이템 옵션 유형 */
  readonly option_type: string;
  /** 아이템 옵션 하위 유형. 하위 유형이 없는 옵션이면 null */
  readonly option_sub_type: string | null;
  /**
   * 아이템 옵션 값. 값이 없으면 null.
   * 경매장의 인챈트 스크롤 아이템은 "인챈트 스크롤"로 검색한 뒤 이 값에서 인챈트 스크롤 종류를 확인한다.
   */
  readonly option_value: string | null;
  /** 아이템 옵션 값 2. 값이 하나뿐인 옵션이면 null */
  readonly option_value2: string | null;
  /** 아이템 옵션 부가 정보. 부가 정보가 없는 옵션이면 null */
  readonly option_desc: string | null;
}
