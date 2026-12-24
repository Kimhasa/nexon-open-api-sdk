import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { API_METADATA } from '../../../src/core/metadata/api-metadata.js';
import { E2E_GAMES, summarizeDeepReport } from '../../../scripts/lib/deep-report.js';
import type { MethodReport } from '../../../scripts/lib/deep-report.js';
import { REPO_ROOT } from '../../../scripts/lib/specs-portal.js';

function report(patch: Partial<MethodReport>): MethodReport {
  return { calls: 0, failures: 0, differences: {}, ...patch };
}

function method(name: string, deprecated = false): { name: string; deprecated: boolean } {
  return { name, deprecated };
}

describe('test:deep summary', () => {
  it('lists public methods whose response was never checked', () => {
    const summary = summarizeDeepReport(
      {
        'FixtureClient.getBasic': report({ calls: 3, failures: 1 }),
        'FixtureClient.getItem': report({
          calls: 2,
          differences: { '$.name unexpected null': 2, '$ missing field level': 1 },
        }),
        'FixtureClient.getTradeList': report({ failures: 2 }),
      },
      [
        method('FixtureClient.getBasic'),
        method('FixtureClient.getItem'),
        method('FixtureClient.getLegacyOuid'),
        method('FixtureClient.getAllMatchList', true),
        method('FixtureClient.getTradeList'),
      ],
    );
    expect(summary.unchecked).toEqual([
      'FixtureClient.getLegacyOuid (미호출)',
      'FixtureClient.getAllMatchList (미호출, @deprecated)',
      // 불렀지만 에러만 받은 메서드는 응답을 대조하지 못했으므로 확인한 메서드로 세지 않는다.
      'FixtureClient.getTradeList (에러만 2회)',
    ]);
    expect(summary.checkedMethods).toBe(2);
    expect(summary.calls).toBe(5);
    expect(summary.different.map(([name]) => name)).toEqual(['FixtureClient.getItem']);
    expect(summary.differenceKinds).toBe(2);
  });

  it('reports every method as unchecked when the E2E script stopped before any call', () => {
    const summary = summarizeDeepReport({}, [method('FixtureClient.getBasic')]);
    expect(summary.checkedMethods).toBe(0);
    expect(summary.unchecked).toEqual(['FixtureClient.getBasic (미호출)']);
  });

  it('covers every game in the SDK with an existing E2E script', () => {
    expect([...E2E_GAMES.values()].sort()).toEqual(Object.keys(API_METADATA).sort());
    for (const name of E2E_GAMES.keys()) {
      expect(existsSync(resolve(REPO_ROOT, 'scripts', `test-${name}.ts`))).toBe(true);
    }
  });
});
