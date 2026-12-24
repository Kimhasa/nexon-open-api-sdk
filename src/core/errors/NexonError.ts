import type { NexonErrorCode } from './error-codes.js';

/** NEXON Open API가 조회에 실패했을 때 돌려주는 응답 본문. */
export interface NexonErrorPayload {
  readonly error: {
    readonly name: NexonErrorCode;
    readonly message: string;
  };
}

/**
 * 이 SDK가 던지는 모든 에러의 기반 클래스.
 *
 * 타임아웃, 네트워크 오류, 본문이 JSON이 아닌 성공 응답, 에러 코드와 HTTP 상태로 분류할 수 없는 에러는 하위 클래스 없이 이 클래스로 던진다.
 *
 * @example
 * ```ts
 * try {
 *   const basic = await client.maplestory.character.getBasic({ ocid });
 * } catch (err) {
 *   if (err instanceof NexonError) {
 *     console.log(err.code);    // 'OPENAPI00007'
 *     console.log(err.status);  // 429
 *   }
 * }
 * ```
 */
export class NexonError extends Error {
  /**
   * HTTP 상태 코드. SDK가 요청 전에 막은 입력은 400이다.
   * 타임아웃이나 네트워크 오류처럼 응답을 끝까지 받지 못했으면 `undefined` 다.
   */
  readonly status: number | undefined;

  /**
   * NEXON Open API 에러 코드 (예: `'OPENAPI00007'`). SDK가 요청 전에 막은 입력은 `'OPENAPI00004'` 다.
   * 넥슨의 응답에 코드가 없으면 `undefined` 다. HTTP 429는 코드가 없어도 `'OPENAPI00007'` 로 채운다.
   */
  readonly code: NexonErrorCode | undefined;

  /** 넥슨이 준 에러 메시지 원문. 넥슨이 주지 않았으면 `undefined` 다. */
  readonly nexonMessage: string | undefined;

  constructor(
    message: string,
    {
      status,
      code,
      nexonMessage,
      cause,
    }: {
      status?: number | undefined;
      code?: NexonErrorCode | undefined;
      nexonMessage?: string | undefined;
      cause?: unknown;
    } = {},
  ) {
    super(message, { cause });
    this.name = 'NexonError';
    this.status = status;
    this.code = code;
    this.nexonMessage = nexonMessage;

    // ES5로 변환해 쓰는 프로젝트에서도 하위 클래스의 instanceof 가 동작하도록 prototype을 되돌린다
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
