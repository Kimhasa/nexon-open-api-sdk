/**
 * `yarn test:live` 의 정적 메타데이터 판정 규칙.
 *
 * 넥슨이 제공 종료를 알리고 포털 스펙에서 뺀 정적 파일은 언제든 내려갈 수 있다. SDK는 그 메서드를 `@deprecated` 로
 * 남겨 두므로 계속 불러 보되, 응답이 오지 않아도 SDK 결함이 아니라서 통과 판정에서는 뺀다.
 */
import { normalizedOperation } from './specs-sdk.js';
import type { SdkMethod } from './specs-sdk.js';

export interface StaticOutcome {
  readonly method: string;
  readonly shapeWarnings: readonly unknown[];
  readonly differences: Readonly<Record<string, number>>;
  /** 마지막으로 받은 HTTP 상태. 응답을 받지 못했으면 없다. */
  status?: number;
  error?: string;
}

/** 파일이 내려갔을 때 정적 호스트가 돌려주는 상태. */
const GONE_STATUSES = [403, 404, 410];

/** 포털 스펙에서 빠졌고 SDK가 `@deprecated` 로만 남겨 둔 정적 메서드인지 본다. */
export function isRetiredStatic(
  method: Pick<SdkMethod, 'operation' | 'deprecated'>,
  portalOperations: { has(operation: string): boolean },
): boolean {
  return (
    method.deprecated &&
    method.operation !== undefined &&
    !portalOperations.has(normalizedOperation(method.operation))
  );
}

export function passedStatic(row: StaticOutcome): boolean {
  return !row.error && row.shapeWarnings.length === 0 && Object.keys(row.differences).length === 0;
}

/** 통과하지 못한 호출을 실패와 판정에서 빼는 제공 종료 대상으로 나눈다. */
export function splitStaticFailures<Row extends StaticOutcome>(
  rows: readonly Row[],
  retiredMethods: ReadonlySet<string>,
): { failed: Row[]; retired: Row[] } {
  const problems = rows.filter((row) => !passedStatic(row));
  return {
    failed: problems.filter((row) => !retiredMethods.has(row.method)),
    retired: problems.filter((row) => retiredMethods.has(row.method)),
  };
}

/** 결과 표의 한 칸에 쓰는 문구. */
export function staticResultLabel(row: StaticOutcome, retired: boolean): string {
  if (passedStatic(row)) return 'PASS';
  const detail = row.error ?? 'FAIL';
  if (!retired) return detail;
  return row.status !== undefined && GONE_STATUSES.includes(row.status)
    ? `제공 종료 확인 (HTTP ${row.status}, 판정 제외)`
    : `판정 제외 (제공 종료 대상): ${detail}`;
}
