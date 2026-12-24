import type { Brand } from '../../core/types/branded.js';

/**
 * 히트2 캐릭터 식별자(ocid). `client.hit2.getOcid()` 로 얻는다.
 *
 * 히트2 전용이라 다른 게임의 ocid와 섞어 쓸 수 없다.
 * 게임 콘텐츠 변경으로 값이 바뀔 수 있으므로, 오래 저장해 두고 쓸 때는 주기적으로 다시 조회한다.
 */
export type Hit2OCID = Brand<string, 'Hit2OCID'>;

/** 조회할 캐릭터를 고르는 요청. `client.hit2.character` 의 메서드에 넣는다. */
export interface Hit2OcidRequest {
  /** `client.hit2.getOcid()` 로 얻은 캐릭터 식별자 */
  readonly ocid: Hit2OCID;
}
