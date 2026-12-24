import { describe, expect, it } from 'vitest';
import { findBannedPunctuation } from '../../../scripts/lib/prose.js';

// 이 파일도 검사 대상이라 찾을 문자를 이스케이프로 적는다.
const DOT = '\u00B7';
const EM_DASH = '\u2014';
const EN_DASH = '\u2013';
const HYPHEN = ' \u002D ';
const RULER = '\u2500'.repeat(3);

const rules = (text: string, code = true): string[] =>
  findBannedPunctuation(text, { code }).map(({ rule }) => rule);

describe('findBannedPunctuation', () => {
  it.each([
    ['가운뎃점', `월드${DOT}서버`],
    ['가운뎃점', '월드\u318D서버'],
    ['줄표', `기본 정보 ${EM_DASH} 응답`],
    ['줄표', `1${EN_DASH}200`],
    ['낱말 사이 붙임표', `보이드 침식 정화${HYPHEN}도전`],
    ['낱말 사이 붙임표', `getBasic${HYPHEN}기본 정보`],
    ['낱말 사이 붙임표', `\`\${name}${HYPHEN}\${level}\``],
    ['줄표로 쓴 한글 자모', '이름 \u3161 설명'],
    ['구분선 장식', `// ${RULER} GET /path ${RULER}`],
  ])('%s: %s', (rule, text) => {
    expect(rules(text)).toContain(rule);
  });

  it('줄과 열의 위치를 1부터 센다', () => {
    expect(findBannedPunctuation(`첫 줄\n * 가${DOT}나`, { code: true })).toMatchObject([
      { line: 2, column: 5, rule: '가운뎃점' },
    ]);
  });

  it.each([
    ['JSDoc 파라미터', ` * @param params.ocid${HYPHEN}캐릭터 식별자`],
    ['주석 안의 목록', ` *${HYPHEN}항목 하나`],
    ['마크다운 목록', '- 항목 하나\n  - 들여쓴 항목'],
    ['인용 안의 목록', `>${HYPHEN}항목 하나`],
    ['표 구분 줄', '| --- | ---: |'],
    ['식별자와 날짜', 'nexon-open-api 는 2026-12-24 에 yarn specs:drift --strict 로 확인했다'],
    ['뺄셈', `const days = end${HYPHEN}start;`],
    ['화살표와 물결표', '이름 → 식별자, 1~200'],
  ])('%s 은 허용한다', (_, text) => {
    expect(rules(text)).toEqual([]);
  });

  it('문서에서는 디렉터리 트리의 선을 허용한다', () => {
    expect(rules(`├${RULER} src`, false)).toEqual([]);
  });
});
