import type { Brand } from '../../core/types/branded.js';

/**
 * 서든어택 계정 식별자(ouid). `client.suddenAttack.getOuid()` 로 얻는다.
 *
 * 서든어택 전용이라 다른 게임의 ouid와 섞어 쓸 수 없다.
 * 게임 콘텐츠 변경으로 값이 바뀔 수 있으므로, 오래 저장해 두고 쓸 때는 주기적으로 다시 조회한다.
 */
export type SuddenAttackOuid = Brand<string, 'SuddenAttackOuid'>;

/** 닉네임으로 계정을 찾은 결과. `client.suddenAttack.getOuid()` 는 여기서 `ouid` 만 꺼내 돌려준다. */
export interface SuddenAttackOuidResponse {
  /** 계정 식별자 */
  readonly ouid: SuddenAttackOuid;
}
