/**
 * 주석, 문서, 메시지에 쓰지 않기로 한 문장부호가 들어갔는지 검사한다 (CLAUDE.md "문장부호").
 *
 * 사용법:
 *   yarn prose:check            # 걸린 위치를 모두 출력하고, 하나라도 있으면 exit 1
 *   yarn prose:check --summary  # 파일별 개수만 출력
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { findBannedPunctuation } from './lib/prose.js';
import { REPO_ROOT } from './lib/specs-portal.js';

const { values } = parseArgs({ options: { summary: { type: 'boolean', default: false } } });

const CODE = /\.(?:ts|mts|cts|js|mjs|cjs|yml|yaml)$/u;
const TEXT = /(?:\.(?:md|txt|json)|\.env\.example)$/u;
// 포털 원문은 넥슨이 쓴 글이라 검사하지 않는다.
const SKIP = /^specs\/openapi\//u;

const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], {
  cwd: REPO_ROOT,
  encoding: 'utf8',
  maxBuffer: 16 * 1024 * 1024,
})
  .split('\0')
  .filter((file) => (CODE.test(file) || TEXT.test(file)) && !SKIP.test(file))
  // 지운 파일과, CI 샌드박스가 두는 읽을 수 없는 보호용 노드는 뺀다.
  .filter((file) => statSync(resolve(REPO_ROOT, file), { throwIfNoEntry: false })?.isFile())
  .sort();

let total = 0;
let fileCount = 0;
for (const file of files) {
  const issues = findBannedPunctuation(readFileSync(resolve(REPO_ROOT, file), 'utf8'), {
    code: CODE.test(file),
  });
  if (issues.length === 0) continue;
  total += issues.length;
  fileCount += 1;
  if (values.summary) {
    console.log(`${String(issues.length).padStart(5)}  ${file}`);
    continue;
  }
  for (const issue of issues) {
    console.log(`${file}:${issue.line}:${issue.column}  ${issue.rule}: ${issue.hint}`);
  }
}

if (total > 0) {
  console.error(
    `\n쓰지 않는 문장부호가 ${total}곳(파일 ${fileCount}개)에 있습니다. CLAUDE.md의 "문장부호"를 참고해 고쳐 주세요.`,
  );
  process.exitCode = 1;
} else {
  console.log(`파일 ${files.length}개에 쓰지 않는 문장부호가 없습니다.`);
}
