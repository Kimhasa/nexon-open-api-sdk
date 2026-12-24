import type { Brand } from '../../core/types/branded.js';

/**
 * V4 캐릭터 식별자(ocid). `client.v4.getOcid()` 로 얻는다.
 *
 * V4 전용이라 다른 게임의 ocid와 섞어 쓸 수 없다.
 * 게임 콘텐츠 변경으로 값이 바뀔 수 있으므로, 오래 저장해 두고 쓸 때는 주기적으로 다시 조회한다.
 */
export type V4OCID = Brand<string, 'V4OCID'>;

/** 조회할 캐릭터를 고르는 요청. `client.v4.character` 의 메서드에 넣는다. */
export interface V4OcidRequest {
  /** `client.v4.getOcid()` 로 얻은 캐릭터 식별자 */
  readonly ocid: V4OCID;
}
