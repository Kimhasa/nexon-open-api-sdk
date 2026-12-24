/**
 * 쓰지 않기로 한 문장부호를 찾는다.
 *
 * 이 저장소의 주석, 문서, 메시지는 가운뎃점과 줄표를 쓰지 않는다 (CLAUDE.md "문장부호").
 * 찾을 문자를 그대로 적으면 이 파일이 검사에 걸리므로 유니코드 이스케이프로 적는다.
 */

export interface ProseIssue {
  /** 1부터 세는 줄 번호 */
  readonly line: number;
  /** 1부터 세는 열 번호 */
  readonly column: number;
  /** 걸린 규칙 이름 */
  readonly rule: string;
  /** 고치는 방법 */
  readonly hint: string;
}

export interface ProseOptions {
  /** 코드 파일인지. 구분선 장식은 코드에서만 막는다 (문서에는 디렉터리 트리 그림이 있다). */
  readonly code: boolean;
}

interface Rule {
  readonly name: string;
  readonly hint: string;
  readonly pattern: RegExp;
  readonly codeOnly?: boolean;
}

const HANGUL = '\\uAC00-\\uD7A3';
const HYPHEN = '\\x20-\\x20';
const SPLIT_HINT = '문장을 나누거나 쌍점, 괄호, 쉼표로 바꿔 주세요.';

const RULES: readonly Rule[] = [
  { name: '가운뎃점', hint: '쉼표나 "와/과", "및"으로 바꿔 주세요.', pattern: /[\u00B7\u318D]/gu },
  { name: '줄표', hint: SPLIT_HINT, pattern: /[\u2012-\u2015]/gu },
  {
    name: '낱말 사이 붙임표',
    hint: SPLIT_HINT,
    pattern: new RegExp(
      `(?<=[${HANGUL}])${HYPHEN}(?=\\S)|(?<=\\S)${HYPHEN}(?=[${HANGUL}])|(?<=\\})${HYPHEN}(?=\\$\\{)`,
      'gu',
    ),
  },
  { name: '줄표로 쓴 한글 자모', hint: SPLIT_HINT, pattern: /(?<=^|\s)\u3161+(?=\s|$)/gu },
  {
    name: '구분선 장식',
    hint: '장식 없이 평문 주석 한 줄로 써 주세요.',
    pattern: /[\u2500\u2501\u2550]{3,}/gu,
    codeOnly: true,
  },
];

// `@param name - 설명` 의 붙임표는 JSDoc 문법이다.
const JSDOC_NAME_HYPHEN =
  /(@(?:param|property|prop|template|typeParam)\s+(?:\{[^}]*\}\s+)?\[?[\w$.[\]'"=]+\]?\s+)- /gu;

// 줄 맨 앞의 주석 기호나 인용 기호 바로 뒤에 오는 붙임표는 목록 기호이므로 검사에서 뺀다.
const LEADING_MARKERS = /^(\s*(?:\/\/+|\/?\*+|#+|>+|\|)\s*)+/u;

/** 한 파일의 본문에서 쓰지 않는 문장부호를 찾아 위치와 함께 돌려준다. */
export function findBannedPunctuation(text: string, options: ProseOptions): ProseIssue[] {
  const issues: ProseIssue[] = [];
  for (const [index, raw] of text.split('\n').entries()) {
    // 열 번호가 어긋나지 않게 지우지 않고 공백으로 덮는다.
    const line = raw
      .replace(LEADING_MARKERS, (match) => ' '.repeat(match.length))
      .replace(JSDOC_NAME_HYPHEN, (_, head: string) => `${head}  `);
    for (const rule of RULES) {
      if (rule.codeOnly && !options.code) continue;
      for (const match of line.matchAll(rule.pattern)) {
        issues.push({ line: index + 1, column: match.index + 1, rule: rule.name, hint: rule.hint });
      }
    }
  }
  return issues;
}
