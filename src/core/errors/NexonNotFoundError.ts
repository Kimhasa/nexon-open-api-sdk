import { NexonError } from './NexonError.js';
import { NEXON_ERROR_CODES } from './error-codes.js';
import type { NexonErrorCode } from './error-codes.js';

/**
 * 캐릭터, 길드, 계정을 찾을 수 없을 때 던지는 에러.
 *
 * 두 경우에 던진다.
 *
 * - **이름으로 찾았는데 없을 때:** `getOcid('캐릭터명')`, `getOuid('닉네임')`, `guild.getId('길드명', '월드')` 같은 조회다.
 *   넥슨은 대부분의 게임에서 없는 이름에 `OPENAPI00004`(파라미터 오류)를 돌려주고, 메이플스토리, MapleStorySEA,
 *   MapleStoryTaiwan의 길드 조회에서는 식별자 자리에 `null` 을 돌려준다 (2026-11-24 실측).
 *   SDK는 둘 다 이 에러로 바꿔 던지고, `code` 에는 넥슨이 준 값을 그대로 둔다 (`null` 이 왔으면 `undefined`).
 *   이름의 오타와 띄어쓰기, 대소문자, 고른 월드나 서버, 닉네임 변경 여부, 퍼스트 디센던트의 `#태그` 를 확인한다.
 * - **저장해 둔 식별자를 더 이상 쓸 수 없을 때:** `OPENAPI00003`(유효하지 않은 식별자)이 온다.
 *   식별자(ocid, ouid)는 게임 콘텐츠 변경으로 바뀔 수 있으므로 이름으로 다시 받는다.
 *
 * `status` 는 400이다. 길드 조회에서 `null` 이 온 경우만 서버가 준 200을 그대로 담는다.
 *
 * @example
 * ```ts
 * } catch (err) {
 *   if (err instanceof NexonNotFoundError) {
 *     console.log('캐릭터를 찾을 수 없어요. 이름을 다시 확인해 주세요.');
 *   }
 * }
 * ```
 */
export class NexonNotFoundError extends NexonError {
  constructor(
    message: string,
    options: {
      nexonMessage?: string | undefined;
      /**
       * 넥슨이 준 에러 코드. 생략하면 `OPENAPI00003` 이다.
       * 이름 조회에서는 `OPENAPI00004` 를, 코드 없이 null이 왔을 때는 `undefined` 를 직접 넘긴다.
       */
      code?: NexonErrorCode | undefined;
      /** 넥슨이 준 HTTP 상태. 생략하면 400이다. 길드 이름 조회처럼 200과 null이 왔으면 200을 넘긴다. */
      status?: number | undefined;
      cause?: unknown;
    } = {},
  ) {
    super(message, {
      status: options.status ?? 400,
      code: 'code' in options ? options.code : NEXON_ERROR_CODES.NOT_FOUND,
      nexonMessage: options.nexonMessage,
      cause: options.cause,
    });
    this.name = 'NexonNotFoundError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
