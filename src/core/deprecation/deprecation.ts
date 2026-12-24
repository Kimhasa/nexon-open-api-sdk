const _warned = new Set<string>();

/**
 * 더 이상 쓰지 않는 항목이라는 경고를 콘솔에 한 번만 출력한다.
 *
 * 같은 `id` 로 다시 불러도 프로그램이 끝날 때까지 다시 출력하지 않는다.
 *
 * @param id - 같은 경고인지 구분하는 이름 (예: `'VCoreEquipment.slot_level'`)
 * @param message - 무엇을 대신 써야 하는지 알려 주는 안내 문구
 *
 * @example
 * ```ts
 * emitDeprecation(
 *   'VCoreEquipment.slot_level',
 *   'V코어의 slot_level(슬롯 레벨)은 2025년 12월 18일 점검 이후부터 사용하지 않는 항목입니다. 그 이후 데이터는 0으로 응답합니다.',
 * );
 * ```
 */
export function emitDeprecation(id: string, message: string): void {
  if (_warned.has(id)) return;
  _warned.add(id);
  console.warn(`[nexon-sdk] DEPRECATED: ${message}`);
}

/**
 * 처음 부를 때 경고를 한 번 출력하고 원래 함수를 그대로 실행하는 함수를 만든다.
 *
 * SDK 내부 전용 도우미다. 루트(`nexon-open-api`)로 공개하는 것은 `emitDeprecation` 뿐이다.
 * 지금은 이 함수를 쓰는 메서드가 없다. 제공이 끝난 메서드는 본문에서 `emitDeprecation` 을 직접 부른다.
 *
 * @param id - 같은 경고인지 구분하는 이름 (예: `'MapleStoryClient.getCharacterBasic'`)
 * @param message - 무엇을 대신 써야 하는지 알려 주는 안내 문구
 * @param fn - 원래 함수
 *
 * @example
 * ```ts
 * class MyClient {
 *   /** @deprecated Use getBasic() instead *​/
 *   getCharacterBasic = deprecated(
 *     'MyClient.getCharacterBasic',
 *     'getCharacterBasic()은 v1.0에서 제거됩니다. getBasic()을 사용해 주세요.',
 *     (params: OcidDateRequest) => this.getBasic(params),
 *   );
 * }
 * ```
 */
export function deprecated<TArgs extends unknown[], TReturn>(
  id: string,
  message: string,
  fn: (...args: TArgs) => TReturn,
): (...args: TArgs) => TReturn {
  return (...args: TArgs): TReturn => {
    emitDeprecation(id, message);
    return fn(...args);
  };
}

/**
 * 이미 출력한 경고의 기록을 지워 같은 경고가 다시 나오게 한다.
 *
 * @internal 테스트 전용이다.
 */
export function _resetDeprecationWarnings(): void {
  _warned.clear();
}
