import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { compareSnapshots, diffSnapshots, renderDiff } from '../../../scripts/lib/specs-diff.js';
import { readOperations } from '../../../scripts/lib/specs-schema.js';
import type { Snapshot } from '../../../scripts/lib/specs-snapshot.js';

function snapshot(name: string): Snapshot {
  const bytes = readFileSync(new URL(`../../fixtures/specs/${name}.yaml`, import.meta.url));
  return parseSnapshot(name, bytes);
}

function parseSnapshot(name: string, yaml: string | Buffer): Snapshot {
  const operations = readOperations('fixture', name, yaml);
  return new Map([['fixture', new Map(operations.map((op) => [op.key, op]))]]);
}

describe('OpenAPI snapshot diff', () => {
  const before = snapshot('before');
  const after = snapshot('after');
  const changes = diffSnapshots(before, after);

  it.each([
    ['MINOR', 'operation-added', '$', 'POST /fixture/v1/new'],
    ['DEPRECATE', 'operation-removed', '$', 'DELETE /fixture/v1/retired'],
  ])('reports %s %s', (severity, kind, path, operation) => {
    expect(changes).toContainEqual(expect.objectContaining({ severity, kind, path, operation }));
  });

  it.each([
    ['MINOR', 'parameter-added', 'parameter.query.newlyOptional'],
    ['MAJOR', 'parameter-added', 'parameter.query.newlyRequired'],
    ['DEPRECATE', 'parameter-removed', 'parameter.query.obsolete'],
    ['MAJOR', 'parameter-required-changed', 'parameter.query.cursor'],
    ['MINOR', 'parameter-required-changed', 'parameter.query.nowOptional'],
    ['MAJOR', 'type-changed', 'parameter.query.mode'],
    ['MAJOR', 'format-changed', 'parameter.query.mode'],
    ['MAJOR', 'enum-changed', 'parameter.query.mode'],
    ['MINOR', 'field-added', 'response.new_response'],
    ['MINOR', 'field-added', 'response.entries[].new_nested'],
    ['DEPRECATE', 'field-removed', 'response.stale'],
    ['DEPRECATE', 'field-removed', 'response.entries[].legacy'],
    ['MAJOR', 'type-changed', 'response.entries[].id'],
    ['MAJOR', 'type-changed', 'response.entries[].flags[]'],
    ['MAJOR', 'type-changed', 'response.item'],
    ['MAJOR', 'nullable-changed', 'response.entries[].label'],
    ['MAJOR', 'format-changed', 'response.date'],
    ['MINOR', 'enum-changed', 'response.status'],
    ['MAJOR', 'field-required-changed', 'response.presence'],
  ])('reports %s %s at %s', (severity, kind, path) => {
    expect(changes).toContainEqual(
      expect.objectContaining({ severity, kind, path, operation: 'GET /fixture/v1/sample' }),
    );
  });

  it('ignores equivalent references, inherited parameters overridden by the operation and key order', () => {
    expect(diffSnapshots(before, snapshot('before'))).toEqual([]);
    expect(changes).toHaveLength(21);
    expect(
      changes.some(({ path }) => path.includes('overridden') || path.includes('recursive')),
    ).toBe(false);
    expect(renderDiff(changes)).toMatch(
      /### MAJOR \(\d+\)[\s\S]*### DEPRECATE \(\d+\)[\s\S]*### MINOR \(\d+\)/,
    );
  });

  it('rejects unresolved local references', () => {
    expect(() =>
      readOperations(
        'fixture',
        'invalid.yaml',
        `
openapi: 3.0.3
paths:
  /test:
    get:
      parameters:
        - $ref: '#/components/parameters/Missing'
`,
      ),
    ).toThrow('OpenAPI 참조가 없습니다');
  });

  it('compares each HTTP 200 representation', () => {
    const yaml = `
openapi: 3.0.3
paths:
  /test:
    get:
      responses:
        '200':
          content:
            application/json:
              schema: { type: object }
            image/png:
              schema: { type: string, format: binary }
        '201':
          content:
            text/plain:
              schema: { type: string, format: untouched }
`;
    const afterYaml = yaml
      .replace('format: binary', 'format: byte')
      .replace('format: untouched', 'format: date');
    expect(diffSnapshots(parseSnapshot('before', yaml), parseSnapshot('after', afterYaml))).toEqual(
      [
        {
          game: 'fixture',
          operation: 'GET /test',
          path: 'response["image/png"]',
          kind: 'format-changed',
          severity: 'MAJOR',
          before: 'binary',
          after: 'byte',
        },
      ],
    );
  });
});

describe('OpenAPI documentation diff', () => {
  const document = (operation: string, parameter: string, fields: string): string => `
openapi: 3.0.3
paths:
  /fixture/v1/union:
    get:
      summary: 유니온 정보 조회
      ${operation}
      parameters:
        - name: count
          in: query
          ${parameter}
      responses:
        '200':
          content:
            application/json:
              schema:
                type: object
                properties:
${fields}
`;
  const before = parseSnapshot(
    'before',
    document(
      'description: 유니온 정보를 조회합니다.',
      'schema: { type: integer, minimum: 10, maximum: 100, default: 10 }',
      [
        '                  point: { type: number, description: 보유 아티팩트 포인트 }',
        '                  grade: { type: string, description: "등급 (0:미사용, 1:사용)" }',
        '                  level: { type: number, description: 슬롯 레벨 }',
        '                  same:',
        '                    type: string',
        '                    description: |',
        '                      줄바꿈만',
        '                      다른 설명',
      ].join('\n'),
    ),
  );
  const after = parseSnapshot(
    'after',
    document(
      'description: 유니온 정보를 조회합니다. 해당 API는 2026년 11월 19일 이후 제공이 종료될 예정입니다.',
      [
        'deprecated: true',
        '          schema: { type: integer, minimum: 1, maximum: 1000, default: 50 }',
      ].join('\n'),
      [
        '                  point:',
        '                    type: number',
        '                    description: 보유 아티팩트 포인트<br>- 2026년 12월 17일 점검 이후부터 사용하지 않는 항목입니다.',
        '                  grade: { type: string, description: "등급 (0:미사용, 1:사용, 2:만료)" }',
        '                  level: { type: number, description: 슬롯 레벨, deprecated: true }',
        '                  same: { type: string, description: 줄바꿈만 다른 설명 }',
      ].join('\n'),
    ),
  );
  const { changes, notes } = compareSnapshots(before, after);

  it('classifies an added deprecated flag as DEPRECATE', () => {
    expect(changes.map(({ severity, kind, path }) => [severity, kind, path])).toEqual([
      ['DEPRECATE', 'deprecated-added', 'parameter.query.count'],
      ['DEPRECATE', 'deprecated-added', 'response.level'],
    ]);
    expect(diffSnapshots(before, after)).toEqual(changes);
  });

  it('keeps description, range and default changes out of the SEMVER counts', () => {
    expect(notes.map(({ path, kind, before: old, after: now }) => [path, kind, old, now])).toEqual([
      // 설명으로만 알린 미사용 안내도 뜻을 판정하지 않고 참고 항목으로 보여 준다.
      [
        '$',
        'description-changed',
        '유니온 정보를 조회합니다.',
        '유니온 정보를 조회합니다. 해당 API는 2026년 11월 19일 이후 제공이 종료될 예정입니다.',
      ],
      ['parameter.query.count', 'minimum-changed', '10', '1'],
      ['parameter.query.count', 'maximum-changed', '100', '1000'],
      ['parameter.query.count', 'default-changed', '10', '50'],
      [
        'response.grade',
        'description-changed',
        '등급 (0:미사용, 1:사용)',
        '등급 (0:미사용, 1:사용, 2:만료)',
      ],
      [
        'response.point',
        'description-changed',
        '보유 아티팩트 포인트',
        '보유 아티팩트 포인트<br>- 2026년 12월 17일 점검 이후부터 사용하지 않는 항목입니다.',
      ],
    ]);
    expect(notes.every((note) => !('severity' in note))).toBe(true);
  });

  it('reports a changed summary and a removed deprecated flag as notes', () => {
    const reverted = compareSnapshots(
      after,
      parseSnapshot(
        'reverted',
        document(
          'description: 유니온 정보를 조회합니다. 해당 API는 2026년 11월 19일 이후 제공이 종료될 예정입니다.',
          'schema: { type: integer, minimum: 1, maximum: 1000, default: 50 }',
          '                  level: { type: number, description: 슬롯 레벨 }',
        ).replace('summary: 유니온 정보 조회', 'summary: 유니온 조회'),
      ),
    );
    expect(reverted.notes.map(({ path, kind }) => [path, kind])).toEqual([
      ['$', 'summary-changed'],
      ['parameter.query.count', 'deprecated-removed'],
      ['response.level', 'deprecated-removed'],
    ]);
    expect(reverted.changes.every(({ kind }) => kind === 'field-removed')).toBe(true);
  });

  it('reports a changed file guide once, even when the file has several operations', () => {
    const guide = (minutes: number): Snapshot =>
      parseSnapshot(
        'fixture/1.yaml',
        `
openapi: 3.0.3
info:
  title: 예시 API
  description: |
    게임 데이터는 평균 ${minutes}분 후 확인 가능합니다.
    과거 데이터는 원하는 일자를 입력해 조회할 수 있습니다.
paths:
  /fixture/v1/basic:
    get: { summary: 기본 정보 조회 }
  /fixture/v1/stat:
    get: { summary: 능력치 조회 }
`,
      );
    expect(compareSnapshots(guide(15), guide(15))).toEqual({ changes: [], notes: [] });
    const result = compareSnapshots(guide(15), guide(30));
    expect(result).toEqual({
      changes: [],
      notes: [
        {
          game: 'fixture',
          operation: 'fixture/1.yaml',
          path: 'info',
          kind: 'description-changed',
          before:
            '게임 데이터는 평균 15분 후 확인 가능합니다. 과거 데이터는 원하는 일자를 입력해 조회할 수 있습니다.',
          after:
            '게임 데이터는 평균 30분 후 확인 가능합니다. 과거 데이터는 원하는 일자를 입력해 조회할 수 있습니다.',
        },
      ],
    });
    expect(renderDiff(result.changes, result.notes)).toMatch(
      /### 참고 \(1\)[\s\S]*` fixture\/1\.yaml ` ` info `: description-changed/,
    );
  });

  it('renders notes in their own section and shows the changed part of long descriptions', () => {
    const long = '가'.repeat(400);
    const report = renderDiff(changes, [
      ...notes,
      {
        game: 'fixture',
        operation: 'GET /x',
        path: 'response.long',
        kind: 'description-changed',
        before: long,
        after: `${long} 사용하지 않는 항목입니다.`,
      },
    ]);
    expect(report).toMatch(/### DEPRECATE \(2\)[\s\S]*### 참고 \(7\)/);
    expect(report).toContain('` response.grade `: description-changed');
    expect(report).not.toContain(long);
    expect(report).toMatch(/→ ` …가+ 사용하지 않는 항목입니다\. `\)/);
    expect(renderDiff([], [])).toContain('구조적 변경이 없습니다.');
    expect(renderDiff(changes)).not.toContain('참고');
  });
});
