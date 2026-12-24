/**
 * `yarn test:deep` 의 게임별 집계 규칙.
 *
 * E2E 스크립트가 부르지 않은 메서드는 대조 결과에 아예 나오지 않아 "차이 0건"만 보면 빠진 줄 모른다.
 * SDK의 공개 메서드 목록과 견주어 응답을 확인하지 못한 메서드를 함께 알린다.
 */
import type { SdkMethod } from './specs-sdk.js';

/** E2E 스크립트 이름(`scripts/test-{이름}.ts`) → 포털 slug */
export const E2E_GAMES: ReadonlyMap<string, string> = new Map([
  ['maplestory', 'maplestory'],
  ['maplestory-m', 'maplestorym'],
  ['maplestory-sea', 'maplestorysea'],
  ['maplestory-tw', 'maplestorytw'],
  ['fconline', 'fconline'],
  ['first-descendant', 'tfd'],
  ['mabinogi-heroes', 'heroes'],
  ['sudden-attack', 'suddenattack'],
  ['kartrider', 'kartrush'],
  ['baram', 'baram'],
  ['mabinogi', 'mabinogi'],
  ['baram-yeon', 'baramy'],
  ['v4', 'v4'],
  ['hit2', 'hit2'],
  ['platform', 'platform'],
]);

export interface MethodReport {
  /** 응답을 받아 타입과 대조한 횟수 */
  calls: number;
  /** 에러로 끝나 대조하지 못한 횟수 */
  failures: number;
  /** 차이 항목("$.path 설명") → 발생 횟수 */
  differences: Record<string, number>;
  /** 선언된 응답 타입을 해석할 수 없어 대조하지 못한 이유 */
  limitation?: string | undefined;
}

export interface DeepSummary {
  readonly checkedMethods: number;
  readonly calls: number;
  /** 타입과 차이가 난 메서드 */
  readonly different: readonly (readonly [name: string, report: MethodReport])[];
  readonly differenceKinds: number;
  /** 응답을 한 번도 받지 못한 공개 메서드에 붙일 설명 */
  readonly unchecked: readonly string[];
}

export function summarizeDeepReport(
  reports: Readonly<Record<string, MethodReport>>,
  sdkMethods: readonly Pick<SdkMethod, 'name' | 'deprecated'>[],
): DeepSummary {
  const checked = Object.entries(reports).filter(([, { calls }]) => calls > 0);
  const different = checked.filter(([, { differences }]) => Object.keys(differences).length > 0);
  return {
    checkedMethods: checked.length,
    calls: checked.reduce((sum, [, { calls }]) => sum + calls, 0),
    different,
    differenceKinds: different.reduce(
      (sum, [, { differences }]) => sum + Object.keys(differences).length,
      0,
    ),
    unchecked: sdkMethods
      .filter(({ name }) => !reports[name]?.calls)
      .map(({ name, deprecated }) => {
        const failures = reports[name]?.failures ?? 0;
        const notes = [
          failures > 0 ? `에러만 ${failures}회` : '미호출',
          ...(deprecated ? ['@deprecated'] : []),
        ];
        return `${name} (${notes.join(', ')})`;
      }),
  };
}
