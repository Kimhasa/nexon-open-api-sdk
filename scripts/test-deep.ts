/**
 * 실 API E2E(`yarn test:{game}`)를 응답 대조 장치(`scripts/lib/deep-check.ts`)와 함께 실행한다.
 *
 * E2E 스크립트는 대표 필드 몇 개만 확인한다. 이 명령은 그동안 호출된 모든 public 메서드의 반환값을
 * SDK가 선언한 응답 타입과 중첩 필드까지 대조하고, 빠지거나 늘어난 필드, 예상하지 못한 null, 타입 차이를 게임별로 요약한다.
 * 한 번도 응답을 받지 못한 공개 메서드도 적는다. API Key 소유 계정이나 이전 API Key가 필요한 메서드가 있어 실패로 보지는 않는다.
 * `.env` 에 게임별 API Key와 테스트할 캐릭터 이름이 있어야 한다 (`.env.example` 참고).
 *
 * 사용법:
 *   yarn test:deep                 # 15개 게임 전부
 *   yarn test:deep maplestory v4   # 일부 게임만
 *   yarn test:deep --out ./deep    # 게임별 대조 JSON을 남길 폴더 (기본: 임시 폴더)
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { E2E_GAMES, summarizeDeepReport } from './lib/deep-report.js';
import type { MethodReport } from './lib/deep-report.js';
import { REPO_ROOT } from './lib/specs-portal.js';
import { analyzeSdk } from './lib/specs-sdk.js';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, verbose: { type: 'boolean', default: false } },
});
const unknown = positionals.filter((game) => !E2E_GAMES.has(game));
if (unknown.length > 0) {
  console.error(
    `알 수 없는 게임: ${unknown.join(', ')}\n→ 다음 중에서 골라 주세요: ${[...E2E_GAMES.keys()].join(', ')}`,
  );
  process.exit(1);
}
const games = positionals.length > 0 ? positionals : [...E2E_GAMES.keys()];
const sdkMethods = analyzeSdk();
const outDir = values.out ? resolve(values.out) : mkdtempSync(join(tmpdir(), 'nexon-deep-'));
mkdirSync(outDir, { recursive: true });

const tsx = resolve(REPO_ROOT, 'node_modules', 'tsx', 'dist', 'cli.mjs');
const rows: string[][] = [];
let failed = false;
for (const game of games) {
  const report = join(outDir, `${game}.json`);
  const run = spawnSync(
    process.execPath,
    [tsx, '--import', './scripts/lib/deep-check.ts', `scripts/test-${game}.ts`],
    {
      cwd: REPO_ROOT,
      env: { ...process.env, DEEP_CHECK_REPORT: report },
      encoding: 'utf8',
      maxBuffer: 1 << 28,
    },
  );
  if (values.verbose) process.stdout.write(run.stdout);
  const e2eFailed = run.status !== 0;
  if (!existsSync(report)) {
    rows.push([game, e2eFailed ? '실패' : '통과', '-', '-', '-', '-', '-']);
    failed = true;
    continue;
  }
  const summary = summarizeDeepReport(
    JSON.parse(readFileSync(report, 'utf8')) as Record<string, MethodReport>,
    sdkMethods.filter((method) => method.game === E2E_GAMES.get(game)),
  );
  rows.push([
    game,
    e2eFailed ? '실패' : '통과',
    String(summary.checkedMethods),
    String(summary.unchecked.length),
    String(summary.calls),
    String(summary.different.length),
    String(summary.differenceKinds),
  ]);
  if (e2eFailed || summary.differenceKinds > 0) failed = true;
  if (summary.unchecked.length > 0) {
    console.log(`\n${game}: 응답을 확인하지 못한 메서드 ${summary.unchecked.length}개`);
    for (const method of summary.unchecked) console.log(`  - ${method}`);
  }
  for (const [name, method] of summary.different) {
    console.log(`\n${game}: ${name} (호출 ${method.calls}회)`);
    for (const [detail, count] of Object.entries(method.differences))
      console.log(`  - ${detail} ×${count}`);
  }
}

console.log(
  '\n| 게임 | E2E | 확인한 메서드 | 미확인 메서드 | 호출 수 | 차이 있는 메서드 | 차이 종류 |',
);
console.log('| --- | --- | ---: | ---: | ---: | ---: | ---: |');
for (const row of rows) console.log(`| ${row.join(' | ')} |`);
console.log(`\n게임별 대조 결과: ${outDir}`);
process.exitCode = failed ? 1 : 0;
