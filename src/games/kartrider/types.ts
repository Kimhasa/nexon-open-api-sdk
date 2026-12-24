import type { Brand } from '../../core/types/branded.js';

/**
 * 카트라이더 러쉬플러스 계정 식별자(ouid). `client.kartrider.getOuidInfo()` 응답의 `ouid_info[].ouid` 에서 얻는다.
 *
 * 카트라이더 러쉬플러스 전용이라 다른 게임의 ouid와 섞어 쓸 수 없다.
 * 게임 콘텐츠 변경으로 값이 바뀔 수 있으므로, 오래 저장해 두고 쓸 때는 주기적으로 다시 조회한다.
 */
export type KartriderOUID = Brand<string, 'KartriderOUID'>;

/** 조회할 라이더를 고르는 요청. `client.kartrider.user` 의 메서드에 넣는다. */
export interface KartriderOuidRequest {
  /** `client.kartrider.getOuidInfo()` 의 후보에서 고른 계정 식별자 */
  readonly ouid: KartriderOUID;
}
