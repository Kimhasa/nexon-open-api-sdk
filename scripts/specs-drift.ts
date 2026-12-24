import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { analyzeSdk } from './lib/specs-sdk.js';
import { buildDriftReport, parseBaseline, renderDrift } from './lib/specs-drift.js';
import { REPO_ROOT } from './lib/specs-portal.js';
import { readGitSnapshot } from './lib/specs-snapshot.js';

function main(): void {
  const { values } = parseArgs({
    options: {
      game: { type: 'string' },
      json: { type: 'boolean' },
      strict: { type: 'boolean' },
      summary: { type: 'boolean' },
    },
  });
  const input: unknown = JSON.parse(
    readFileSync(resolve(REPO_ROOT, 'specs/drift-baseline.json'), 'utf8'),
  );
  const baseline = parseBaseline(input);
  const report = buildDriftReport(readGitSnapshot('HEAD'), analyzeSdk(), baseline, values.game);
  console.log(
    values.json ? JSON.stringify(report, null, 2) : renderDrift(report, values.summary ?? false),
  );
  if (values.strict && report.newCount > 0) process.exitCode = 1;
  // 게이트를 막지 않는 항목이 통과한 CI 로그에 묻히지 않게 주석 한 줄로 띄운다.
  const { hintCount, unresolvedCount, staleBaseline } = report;
  if (
    values.strict &&
    !values.json &&
    process.env['GITHUB_ACTIONS'] === 'true' &&
    hintCount + unresolvedCount + staleBaseline.length > 0
  ) {
    console.log(
      `::warning title=specs drift::확인 필요 ${hintCount}건, 분석 불가 ${unresolvedCount}건, 낡은 baseline ${staleBaseline.length}건이 있습니다. 할 일은 specs/README.md를 참고해 주세요.`,
    );
  }
}

try {
  main();
} catch (error: unknown) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
