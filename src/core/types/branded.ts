/**
 * 뜻이 다른 값을 타입으로 구분하는 도구.
 *
 * 캐릭터 식별자와 길드 식별자는 둘 다 `string` 이라 서로 바꿔 넣기 쉽다.
 * 이름표(`B`)를 붙여 두면 바꿔 넣었을 때 컴파일 오류가 난다.
 *
 * 게임별 식별자 타입(OCID, GuildId, OUID 등)은 각 게임 폴더에서 정의한다.
 * @internal
 */

declare const __brand: unique symbol;
export type Brand<T, B extends string> = T & { readonly [__brand]: B };
