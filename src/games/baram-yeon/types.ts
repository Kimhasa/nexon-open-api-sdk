import type { Brand } from '../../core/types/branded.js';

/**
 * 바람의나라: 연 캐릭터 식별자(ocid). `client.baramYeon.getOcid()` 로 얻는다.
 *
 * 바람의나라: 연 전용이라 다른 게임의 ocid와 섞어 쓸 수 없다.
 * 게임 콘텐츠 변경으로 값이 바뀔 수 있으므로, 오래 저장해 두고 쓸 때는 주기적으로 다시 조회한다.
 */
export type BaramYeonOCID = Brand<string, 'BaramYeonOCID'>;

/**
 * 바람의나라: 연 서버 이름.
 *
 * 포털 스펙에 있는 서버를 자동완성으로 보여 주고, 서버가 추가될 때를 대비해 다른 문자열도 받는다.
 */
export type BaramYeonServerName =
  | '연'
  | '무휼'
  | '세류'
  | '해명'
  | '낙랑'
  | '하백'
  | '비류'
  | '온조'
  | (string & {});

/** 조회할 캐릭터를 고르는 요청. `client.baramYeon.character` 의 메서드에 넣는다. */
export interface BaramYeonOcidRequest {
  /** `client.baramYeon.getOcid()` 로 얻은 캐릭터 식별자 */
  readonly ocid: BaramYeonOCID;
}
