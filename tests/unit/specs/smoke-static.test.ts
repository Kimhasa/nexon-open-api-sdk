import { describe, expect, it } from 'vitest';
import {
  isRetiredStatic,
  passedStatic,
  splitStaticFailures,
  staticResultLabel,
} from '../../../scripts/lib/smoke-static.js';
import type { StaticOutcome } from '../../../scripts/lib/smoke-static.js';

const portalStatic = new Set(['GET /static/fixture/meta/{}/item.json']);

function outcome(method: string, patch: Partial<StaticOutcome> = {}): StaticOutcome {
  return { method, shapeWarnings: [], differences: {}, ...patch };
}

describe('test:live static metadata verdict', () => {
  it('treats only deprecated methods missing from the portal spec as retired', () => {
    const retired = { operation: 'GET /static/fixture/meta/seasonid.json', deprecated: true };
    expect(isRetiredStatic(retired, portalStatic)).toBe(true);
    // 포털 스펙에 없어도 @deprecated 가 아니면 SDK가 책임지는 경로다.
    expect(isRetiredStatic({ ...retired, deprecated: false }, portalStatic)).toBe(false);
    // 경로 변수 이름이 달라도 포털 스펙에 있는 경로는 계속 판정한다.
    expect(
      isRetiredStatic(
        { operation: 'GET /static/fixture/meta/{language}/item.json', deprecated: true },
        portalStatic,
      ),
    ).toBe(false);
    expect(isRetiredStatic({ operation: undefined, deprecated: true }, portalStatic)).toBe(false);
  });

  it('keeps a retired file that stopped responding out of the failures', () => {
    const rows = [
      outcome('FixtureClient.getItemMeta'),
      outcome('FixtureClient.getSeasonIdMeta', {
        status: 404,
        error: 'NexonError: [404] Not Found',
      }),
      outcome('FixtureClient.getGradeMeta', { status: 500, error: 'NexonServerError: [500]' }),
      outcome('FixtureClient.getTierMeta', { differences: { '$[] missing field tier': 1 } }),
    ];
    const { failed, retired } = splitStaticFailures(
      rows,
      new Set(['FixtureClient.getSeasonIdMeta']),
    );
    expect(failed.map(({ method }) => method)).toEqual([
      'FixtureClient.getGradeMeta',
      'FixtureClient.getTierMeta',
    ]);
    expect(retired.map(({ method }) => method)).toEqual(['FixtureClient.getSeasonIdMeta']);
    expect(rows.map(passedStatic)).toEqual([true, false, false, false]);
  });

  it('still fails when no method is retired', () => {
    const rows = [outcome('FixtureClient.getSeasonIdMeta', { status: 404, error: 'gone' })];
    expect(splitStaticFailures(rows, new Set())).toEqual({ failed: rows, retired: [] });
  });

  it('labels each row of the result table', () => {
    const gone = outcome('FixtureClient.getSeasonIdMeta', { status: 404, error: 'gone' });
    const timeout = outcome('FixtureClient.getSeasonIdMeta', { error: 'TimeoutError' });
    const mismatch = outcome('FixtureClient.getTierMeta', { differences: { '$ extra': 1 } });
    expect(staticResultLabel(outcome('FixtureClient.getItemMeta'), false)).toBe('PASS');
    // 파일이 아직 내려오면 제공 종료 대상도 평소처럼 통과로 적는다.
    expect(staticResultLabel(outcome('FixtureClient.getSeasonIdMeta'), true)).toBe('PASS');
    expect(staticResultLabel(gone, true)).toBe('제공 종료 확인 (HTTP 404, 판정 제외)');
    expect(staticResultLabel(timeout, true)).toBe('판정 제외 (제공 종료 대상): TimeoutError');
    expect(staticResultLabel(gone, false)).toBe('gone');
    expect(staticResultLabel(mismatch, false)).toBe('FAIL');
  });
});
