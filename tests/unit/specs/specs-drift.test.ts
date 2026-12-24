import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildDriftReport, parseBaseline, renderDrift } from '../../../scripts/lib/specs-drift.js';
import { analyzeSdk } from '../../../scripts/lib/specs-sdk.js';
import { hasRetirementNotice, readOperations } from '../../../scripts/lib/specs-schema.js';

const CLIENT = [
  "import { ENDPOINTS } from './endpoints.js';",
  'class HttpClient {',
  '  get<T>(_url: string, _query?: object): Promise<T> { throw new Error(); }',
  '}',
  'type Id = string & { readonly brand: unique symbol };',
  'interface Entry {',
  '  readonly id: Id;',
  '  readonly value: number;',
  '  readonly local: boolean;',
  '  readonly label: string;',
  '  /** @deprecated old response key */',
  '  readonly old?: string;',
  '}',
  'interface Request {',
  '  readonly limit?: number;',
  '  /** @deprecated old wire query */',
  '  readonly old?: string;',
  '  /** @deprecated old SDK-only query */',
  '  readonly kept?: string;',
  '}',
  'interface Response {',
  '  readonly nested?: readonly Entry[] | null;',
  '}',
  'class Client {',
  "  protected readonly pathPrefix = 'fixture';",
  '  private readonly http = new HttpClient();',
  '  protected buildUrl(path: string, version = "v1"): string { return `/fixture/${version}/${path}`; }',
  '  async getItems(params: Request): Promise<Response> {',
  "    const url = this.buildUrl('items', 'openapi/v2');",
  '    return this.http.get(url, { limit: params.limit, old: params.old, extra: true });',
  '  }',
  '  async getMeta(): Promise<number[]> { return this.http.get(ENDPOINTS.META); }',
  '  async getLocalizedMeta(language: "ko" | "en" = "ko"): Promise<number[]> {',
  '    const url = `https://api.example.test/static/fixture/${language}/meta.json`;',
  '    return this.http.get(url);',
  '  }',
  '  async getDynamicMeta(path: "a" | "b/c"): Promise<number[]> {',
  '    return this.http.get(`https://api.example.test/static/fixture/${path}/meta.json`);',
  '  }',
  "  async getLiteral(): Promise<string> { return this.http.get('https://api.example.test/fixture/v1/literal'); }",
  '  async getDynamic(path: string): Promise<boolean> { return this.http.get(this.buildUrl(path)); }',
  '  async getGeneric<T>(): Promise<T> { return this.http.get("/fixture/v1/generic"); }',
  '  /** @deprecated endpoint removed from the portal */',
  '  async getRetired(): Promise<string> { return this.http.get("/fixture/v1/retired"); }',
  '  async getId(): Promise<Id> {',
  '    const data = await this.http.get<{ ocid: string }>("/fixture/v1/id");',
  '    return data.ocid as Id;',
  '  }',
  '  async getExpandedId(): Promise<Id> {',
  '    const data = await this.http.get<{ ocid: string }>("/fixture/v1/expanded-id");',
  '    return data.ocid as Id;',
  '  }',
  '}',
].join('\n');

const SPEC = `
openapi: 3.0.3
paths:
  /fixture/openapi/v2/items:
    get:
      parameters:
        - { name: limit, in: query, required: true, schema: { type: integer } }
      responses:
        '200':
          content:
            application/json:
              schema:
                type: object
                properties:
                  nested:
                    type: array
                    items:
                      type: object
                      properties:
                        id: { type: string }
                        value: { type: string }
                        portal: { type: boolean }
                        label: { type: string, nullable: true }
  /fixture/v1/id:
    get:
      responses:
        '200':
          content:
            application/json:
              schema:
                type: object
                properties:
                  ocid: { type: string }
  /fixture/v1/expanded-id:
    get:
      responses:
        '200':
          content:
            application/json:
              schema:
                type: object
                properties:
                  ocid: { type: string }
                  newField: { type: string }
  /static/fixture/meta.json:
    get:
      responses:
        '200':
          content:
            application/json:
              schema: { type: array, items: { type: integer } }
  /static/fixture/{language_code}/meta.json:
    get:
      responses:
        '200':
          content:
            application/json:
              schema: { type: array, items: { type: integer } }
  /fixture/v1/literal:
    get:
      responses:
        '200':
          content:
            application/json:
              schema: { type: string }
  /fixture/v1/generic:
    get:
      responses:
        '200':
          content:
            application/json:
              schema: { type: boolean }
`;

/** 임시 SDK 소스와 스펙 한 벌로 drift 보고서를 만든다. */
function driftReport(
  client: readonly string[],
  spec: readonly string[],
  baseline: unknown[] = [],
  // null이면 모든 게임을 분석한다.
  onlyGame: string | null = 'fixture',
): ReturnType<typeof buildDriftReport> {
  const root = mkdtempSync(join(tmpdir(), 'nexon-sdk-drift-'));
  try {
    const folder = join(root, 'src', 'games', 'fixture');
    mkdirSync(folder, { recursive: true });
    writeFileSync(
      join(root, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: { strict: true, target: 'ES2022', types: [] },
        include: ['src'],
      }),
    );
    writeFileSync(
      join(folder, 'Client.ts'),
      [
        'class HttpClient {',
        '  get<T>(_url: string, _query?: object): Promise<T> { throw new Error(); }',
        '}',
        ...client,
      ].join('\n'),
    );
    const operations = readOperations('fixture', 'spec.yaml', spec.join('\n'));
    const other = readOperations(
      'other',
      'other.yaml',
      ['openapi: 3.0.3', 'paths:', '  /other/v1/item:', '    get: {}'].join('\n'),
    );
    const snapshot = new Map([
      ['fixture', new Map(operations.map((op) => [op.key, op]))],
      ['other', new Map(other.map((op) => [op.key, op]))],
    ]);
    return buildDriftReport(
      snapshot,
      analyzeSdk(root),
      parseBaseline(baseline),
      onlyGame ?? undefined,
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function jsonOperation(path: string, schema: readonly string[], parameters = ''): string[] {
  return [
    `  ${path}:`,
    '    get:',
    ...(parameters ? [`      parameters: ${parameters}`] : []),
    '      responses:',
    "        '200':",
    '          content:',
    '            application/json:',
    '              schema:',
    ...schema.map((line) => `                ${line}`),
  ];
}

// 테스트마다 TypeScript 프로그램을 새로 만들어 느린 CI runner에서는 기본 제한 시간을 넘을 수 있다.
describe('SDK drift', { timeout: 30_000 }, () => {
  it('matches literal and constant URLs and reports nested, nullable, query and unanalyzable shapes', () => {
    const root = mkdtempSync(join(tmpdir(), 'nexon-sdk-drift-'));
    try {
      const folder = join(root, 'src', 'games', 'different-folder-name');
      mkdirSync(folder, { recursive: true });
      writeFileSync(
        join(root, 'tsconfig.json'),
        JSON.stringify({
          compilerOptions: { strict: true, target: 'ES2022', types: [] },
          include: ['src'],
        }),
      );
      writeFileSync(join(folder, 'Client.ts'), CLIENT);
      writeFileSync(
        join(folder, 'endpoints.ts'),
        "const BASE = 'https://api.example.test/static';\n" +
          'export const ENDPOINTS = { META: `${BASE}/fixture/meta.json` } as const;\n',
      );
      const operations = readOperations('fixture', 'spec.yaml', SPEC);
      const snapshot = new Map([['fixture', new Map(operations.map((op) => [op.key, op]))]]);
      const baseline = parseBaseline([
        {
          operation: 'GET /fixture/openapi/v2/items',
          path: 'response.nested[].label',
          kind: 'nullable-mismatch',
          reason: 'Intentionally narrows the label',
        },
      ]);
      const report = buildDriftReport(snapshot, analyzeSdk(root), baseline, 'fixture');
      expect(report.newCount).toBe(6);
      expect(report.baselineCount).toBe(1);
      expect(report.deprecatedCount).toBe(4);
      const game = report.games[0];
      expect(game?.matchedMethods).toBe(7);
      expect(game?.findings.map(({ path, kind }) => [path, kind])).toEqual([
        ['query.extra', 'missing-spec-query'],
        ['query.limit', 'required-query-mismatch'],
        ['response.nested[].label', 'nullable-mismatch'],
        ['response.nested[].local', 'missing-spec-field'],
        ['response.nested[].portal', 'missing-sdk-field'],
        ['response.nested[].value', 'type-mismatch'],
        ['response', 'type-mismatch'],
      ]);
      expect(game?.deprecated.map(({ path, kind }) => [path, kind])).toEqual([
        ['query.kept', 'missing-spec-query'],
        ['query.old', 'missing-spec-query'],
        ['response.nested[].old', 'missing-spec-field'],
        ['$', 'missing-spec-operation'],
      ]);
      expect(game?.unresolved.map(({ method }) => method)).toEqual([
        'Client.getDynamic',
        'Client.getDynamicMeta',
        'Client.getGeneric',
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('compares both forms of a response field typed as a single object or a list of it', () => {
    const root = mkdtempSync(join(tmpdir(), 'nexon-sdk-drift-'));
    try {
      const folder = join(root, 'src', 'games', 'fixture');
      mkdirSync(folder, { recursive: true });
      writeFileSync(
        join(root, 'tsconfig.json'),
        JSON.stringify({
          compilerOptions: { strict: true, target: 'ES2022', types: [] },
          include: ['src'],
        }),
      );
      writeFileSync(
        join(folder, 'Client.ts'),
        [
          'class HttpClient {',
          '  get<T>(_url: string, _query?: object): Promise<T> { throw new Error(); }',
          '}',
          'interface Preset { readonly name: string; readonly sdkOnly: number }',
          'interface Other { readonly name: string }',
          'interface PresetResponse {',
          '  readonly preset?: Preset[] | Preset | null;',
          '  readonly listed: readonly Preset[] | Preset;',
          '  readonly mixed: Other[] | Preset;',
          '}',
          'class Client {',
          '  private readonly http = new HttpClient();',
          "  async getPreset(): Promise<PresetResponse> { return this.http.get('/fixture/v1/preset'); }",
          '}',
        ].join('\n'),
      );
      const preset =
        '{ type: object, properties: { name: { type: string }, portalOnly: { type: string } } }';
      const spec = [
        'openapi: 3.0.3',
        'paths:',
        '  /fixture/v1/preset:',
        '    get:',
        '      responses:',
        "        '200':",
        '          content:',
        '            application/json:',
        '              schema:',
        '                type: object',
        '                properties:',
        `                  preset: ${preset}`,
        `                  listed: { type: array, items: ${preset} }`,
        `                  mixed: ${preset}`,
      ].join('\n');
      const operations = readOperations('fixture', 'spec.yaml', spec);
      const snapshot = new Map([['fixture', new Map(operations.map((op) => [op.key, op]))]]);
      const report = buildDriftReport(snapshot, analyzeSdk(root), parseBaseline([]), 'fixture');
      const game = report.games[0];
      expect(game?.findings.map(({ path, kind, sdk }) => [path, kind, sdk])).toEqual([
        ['response.listed', 'type-mismatch', 'array | object'],
        ['response.listed[].portalOnly', 'missing-sdk-field', undefined],
        ['response.listed[].sdkOnly', 'missing-spec-field', undefined],
        ['response.preset', 'type-mismatch', 'array | object'],
        ['response.preset.portalOnly', 'missing-sdk-field', undefined],
        ['response.preset.sdkOnly', 'missing-spec-field', undefined],
      ]);
      // 원소 타입이 다른 유니온은 어느 쪽을 대조할지 정할 수 없다.
      expect(game?.unresolved.map(({ path }) => path)).toEqual(['response.mixed']);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('requires a reason for baseline entries', () => {
    expect(() =>
      parseBaseline([
        {
          operation: 'GET /fixture/v1/items',
          path: 'response',
          kind: 'type-mismatch',
          reason: '  ',
        },
      ]),
    ).toThrow('reason');
  });

  it('keeps comparing fields when one side is a single object and the other a list', () => {
    const report = driftReport(
      [
        'interface Division { readonly matchType: number; readonly sdkOnly: string }',
        'interface Stat { readonly stat_name: string }',
        'interface Equipment { readonly preset: Stat; readonly tags: string }',
        'class Client {',
        '  private readonly http = new HttpClient();',
        "  async getMaxDivision(): Promise<readonly Division[]> { return this.http.get('/fixture/v1/maxdivision'); }",
        "  async getEquipment(): Promise<Equipment> { return this.http.get('/fixture/v1/equipment'); }",
        '}',
      ],
      [
        'openapi: 3.0.3',
        'paths:',
        ...jsonOperation('/fixture/v1/maxdivision', [
          'type: object',
          'properties:',
          '  matchType: { type: integer }',
          '  division: { type: integer }',
        ]),
        ...jsonOperation('/fixture/v1/equipment', [
          'type: object',
          'properties:',
          '  preset:',
          '    type: array',
          '    items: { type: object, properties: { stat_name: { type: string }, stat_value: { type: string } } }',
          '  tags: { type: array, items: { type: string } }',
        ]),
      ],
      [
        {
          operation: 'GET /fixture/v1/maxdivision',
          path: 'response',
          kind: 'type-mismatch',
          reason: 'SDK는 단일 객체를 목록으로 정규화한다.',
        },
      ],
    );
    expect(
      report.games[0]?.findings.map(({ path, kind, reason }) => [path, kind, reason !== undefined]),
    ).toEqual([
      ['response.preset', 'type-mismatch', false],
      ['response.preset[].stat_value', 'missing-sdk-field', false],
      // 원소가 객체가 아닌 목록은 한 번만 보고한다.
      ['response.tags', 'type-mismatch', false],
      ['response', 'type-mismatch', true],
      ['response[].division', 'missing-sdk-field', false],
      ['response[].sdkOnly', 'missing-spec-field', false],
    ]);
    expect(report.newCount).toBe(5);
    expect(report.staleBaseline).toEqual([]);
  });

  it('accepts a baseline entry with spec and sdk values only while they still match', () => {
    const client = [
      'interface Enchant { readonly grade: string; readonly level: string }',
      'class Client {',
      '  private readonly http = new HttpClient();',
      "  async getEnchant(): Promise<Enchant> { return this.http.get('/fixture/v1/enchant'); }",
      '}',
    ];
    const spec = (grade: string): string[] => [
      'openapi: 3.0.3',
      'paths:',
      ...jsonOperation('/fixture/v1/enchant', [
        'type: object',
        `properties: { grade: { type: ${grade} }, level: { type: number } }`,
      ]),
    ];
    const entry = {
      operation: 'GET /fixture/v1/enchant',
      kind: 'type-mismatch',
      reason: '실 API는 포털에 적힌 number가 아니라 string으로 준다.',
    };
    const baseline = [
      { ...entry, path: 'response.grade', spec: 'number', sdk: 'string' },
      { ...entry, path: 'response.level' },
    ];

    const matching = driftReport(client, spec('number'), baseline);
    expect(matching.newCount).toBe(0);
    expect(matching.baselineCount).toBe(2);
    expect(matching.staleBaseline).toEqual([]);

    // 포털이 타입을 사유와 다른 값으로 바꾸면 더 이상 가려지지 않는다.
    const changed = driftReport(client, spec('boolean'), baseline);
    expect(changed.games[0]?.findings.filter(({ reason }) => reason === undefined)).toEqual([
      expect.objectContaining({ path: 'response.grade', spec: 'boolean', sdk: 'string' }),
    ]);
    expect(changed.staleBaseline).toEqual([
      { ...baseline[0], current: { spec: 'boolean', sdk: 'string' } },
    ]);
    expect(renderDrift(changed, true)).toMatch(
      /### 낡은 baseline \(1\)[\s\S]*` response\.grade `: type-mismatch \(현재 스펙 ` boolean `, SDK ` string `\)/,
    );

    expect(() => parseBaseline([{ ...baseline[0], spec: 1 }])).toThrow('spec, sdk');
  });

  it('reports baseline entries that no longer match any drift without failing the gate', () => {
    const client = [
      'interface Enchant { readonly grade: string }',
      'class Client {',
      '  private readonly http = new HttpClient();',
      "  async getEnchant(): Promise<Enchant> { return this.http.get('/fixture/v1/enchant'); }",
      '}',
    ];
    const spec = [
      'openapi: 3.0.3',
      'paths:',
      // 포털이 표기를 고쳐 차이가 사라진 경우다.
      ...jsonOperation('/fixture/v1/enchant', [
        'type: object',
        'properties: { grade: { type: string } }',
      ]),
    ];
    const fixed = {
      operation: 'GET /fixture/v1/enchant',
      path: 'response.grade',
      kind: 'type-mismatch',
      reason: '실 API는 string으로 준다.',
    };
    const otherGame = {
      operation: 'GET /other/v1/item',
      path: 'response',
      kind: 'type-mismatch',
      reason: '다른 게임의 의도적 차이다.',
    };
    const removed = {
      operation: 'GET /fixture/v1/removed',
      path: 'response',
      kind: 'type-mismatch',
      reason: '포털과 SDK에서 모두 사라진 오퍼레이션이다.',
    };
    const baseline = [fixed, otherGame, removed];

    const single = driftReport(client, spec, baseline);
    expect(single.newCount).toBe(0);
    expect(single.baselineCount).toBe(0);
    // 한 게임만 볼 때는 분석한 오퍼레이션의 항목만 낡았다고 판정한다.
    expect(single.staleBaseline).toEqual([fixed]);
    expect(renderDrift(single, true)).toContain('낡은 baseline 1건');

    const all = driftReport(client, spec, baseline, null);
    expect(all.newCount).toBe(0);
    expect(all.staleBaseline).toEqual([fixed, removed, otherGame]);
    expect(renderDrift(driftReport(client, spec), false)).not.toContain('### 낡은 baseline');
  });

  it('checks that deprecations and null responses announced by the portal reach the SDK', () => {
    const report = driftReport(
      [
        'interface Core {',
        '  readonly slot_level: number;',
        '  /** @deprecated 2025년 12월 18일 점검 이후 사용하지 않는 항목이다. */',
        '  readonly v_core_skill: string | null;',
        '  readonly artifact_point: number;',
        '  readonly date_expire: string;',
        '  readonly validity_flag: string | null;',
        '  readonly job_name: string;',
        '  readonly flagged: string;',
        '}',
        'interface Request { readonly page?: number; readonly world?: string }',
        'class Client {',
        '  private readonly http = new HttpClient();',
        '  async getCore(params: Request): Promise<Core> {',
        "    return this.http.get('/fixture/v1/core', { page: params.page, world: params.world });",
        '  }',
        "  async getRetiring(): Promise<string> { return this.http.get('/fixture/v1/retiring'); }",
        '  /** @deprecated 넥슨이 제공 종료를 알렸다. */',
        "  async getRetired(): Promise<string> { return this.http.get('/fixture/v1/retired'); }",
        '}',
      ],
      [
        'openapi: 3.0.3',
        'paths:',
        ...jsonOperation(
          '/fixture/v1/core',
          [
            'type: object',
            'properties:',
            '  slot_level: { type: number, deprecated: true }',
            '  v_core_skill: { type: string, deprecated: true }',
            '  artifact_point:',
            '    type: number',
            '    description: 보유 아티팩트 포인트<br>- 2026년 12월 17일 점검 이후부터 사용하지 않는 항목입니다. null로 응답됩니다.',
            '  date_expire: { type: string, description: "능력치 유효 기간 (expired:만료, null:무제한)" }',
            '  validity_flag: { type: string, description: 이후 데이터는 null로 응답됩니다. }',
            '  job_name: { type: string, description: 이 파라미터는 일정 기간 이후 삭제될 예정입니다. }',
            '  flagged: { type: string, description: "사용 여부 (0:미사용, 1:사용)" }',
          ],
          '[{ name: page, in: query, deprecated: true, schema: { type: integer } }, { name: world, in: query, description: This parameter will be removed in the future., schema: { type: string } }]',
        ),
        '  /fixture/v1/retiring:',
        '    get:',
        '      deprecated: true',
        "      responses: { '200': { content: { application/json: { schema: { type: string } } } } }",
        '  /fixture/v1/retired:',
        '    get:',
        '      description: 해당 메타데이터는 2026년 11월 19일 이후 제공이 종료될 예정입니다.',
        "      responses: { '200': { content: { application/json: { schema: { type: string } } } } }",
      ],
      [
        {
          operation: 'GET /fixture/v1/core',
          path: 'response.job_name',
          kind: 'retirement-notice',
          reason: '포털이 삭제를 미뤘다고 공지해 아직 표시하지 않는다.',
        },
      ],
    );
    const game = report.games[0];
    expect(
      game?.findings.map(({ path, kind, reason }) => [path, kind, reason !== undefined]),
    ).toEqual([
      ['query.page', 'missing-sdk-deprecation', false],
      ['response.job_name', 'retirement-notice', true],
      ['response.slot_level', 'missing-sdk-deprecation', false],
      ['$', 'missing-sdk-deprecation', false],
    ]);
    expect(game?.hints.map(({ path, kind }) => [path, kind])).toEqual([
      ['query.world', 'retirement-notice'],
      ['response.artifact_point', 'null-notice'],
      ['response.artifact_point', 'retirement-notice'],
      ['response.date_expire', 'null-notice'],
    ]);
    // 설명 문장에서 찾은 항목은 게이트 건수에 넣지 않는다.
    expect(report.newCount).toBe(3);
    expect(report.hintCount).toBe(4);
    expect(report.staleBaseline).toEqual([]);
    const text = renderDrift(report, false);
    expect(text).toContain('확인 필요 4건');
    expect(text).toContain('- ` GET /fixture/v1/core ` ` response.date_expire `: null-notice');
    // 사람이 읽을 목록은 주간 스펙 PR에 들어가는 요약에도 나온다.
    const summary = renderDrift(report, true);
    expect(summary).toContain('### 확인 필요 (4)');
    expect(summary).not.toContain('### 분석 범위');
  });

  it.each([
    ['2026년 12월 17일 점검 이후부터 사용하지 않는 항목입니다.', true],
    ['이 파라미터는 일정 기간 이후 삭제될 예정입니다.', true],
    ['해당 파라미터는 향후 제거될 예정입니다.', true],
    ['해당 메타데이터는 2026년 11월 19일 이후 제공이 종료될 예정입니다.', true],
    ['This parameter will be deprecated and removed after January 2026.', true],
    ['此參數預計將於未來移除，請改用 skill_info 中的內容。', true],
    ['놀라운 장비 강화 주문서 사용 여부 (0:미사용, 1:사용)', false],
    ['潛在的 步 (1~3, 0:停用)', false],
    ['능력치 유효 기간 (expired:만료, null:무제한)', false],
    [undefined, false],
  ])('detects a retirement notice in %s', (description, expected) => {
    expect(hasRetirementNotice(description)).toBe(expected);
  });

  it('compares spec enums with the values written in SDK query and path types', () => {
    const report = driftReport(
      [
        "type Server = '연' | '무휼' | (string & {});",
        "type Mode = 'solo' | 'squad';",
        "type Language = 'ko' | 'en' | 'fr';",
        // DOM 전역 타입(Request)과 합쳐지지 않는 이름을 쓴다.
        'interface RankingRequest {',
        '  readonly server: Server;',
        '  readonly mode: Mode;',
        '  readonly period: 0 | 1;',
        '  readonly name: string;',
        '}',
        'class Client {',
        '  private readonly http = new HttpClient();',
        '  async getRanking(params: RankingRequest): Promise<string> {',
        "    return this.http.get('/fixture/v1/ranking', {",
        '      server: params.server,',
        '      mode: params.mode,',
        '      period: params.period,',
        '      name: params.name,',
        "      type: 'all' as const,",
        '    });',
        '  }',
        '  async getMeta(language: Language): Promise<string> {',
        '    return this.http.get(`/static/fixture/meta/${language}/item.json`);',
        '  }',
        '}',
      ],
      [
        'openapi: 3.0.3',
        'paths:',
        ...jsonOperation(
          '/fixture/v1/ranking',
          ['type: string'],
          [
            '[{ name: server, in: query, schema: { type: string, enum: [연, 무휼, 유리] } }',
            '{ name: mode, in: query, schema: { type: string, enum: [solo, duo] } }',
            '{ name: period, in: query, schema: { type: integer, enum: [0, 1] } }',
            '{ name: name, in: query, schema: { type: string, enum: [a, b] } }',
            '{ name: type, in: query, schema: { type: string, enum: [all, weekly] } }]',
          ].join(', '),
        ),
        ...jsonOperation(
          '/static/fixture/meta/{language_code}/item.json',
          ['type: string'],
          '[{ name: language_code, in: path, required: true, schema: { type: string, enum: [ko, en] } }]',
        ),
      ],
    );
    const game = report.games[0];
    // 닫힌 리터럴 유니온은 목록 밖의 값을 넘길 수 없으므로 drift다. 스펙과 SDK 칸에는 한쪽에만 있는 값이 들어간다.
    expect(game?.findings.map(({ path, kind, spec, sdk }) => [path, kind, spec, sdk])).toEqual([
      ['query.mode', 'enum-mismatch', 'duo', 'squad'],
      ['query.type', 'enum-mismatch', 'weekly', '없음'],
      ['path.language_code', 'enum-mismatch', '없음', 'fr'],
    ]);
    // 목록 밖의 값도 받는 열린 타입은 자동 완성 후보만 낡은 것이라 게이트에 넣지 않는다.
    expect(game?.hints.map(({ path, kind, spec, sdk }) => [path, kind, spec, sdk])).toEqual([
      ['query.server', 'enum-mismatch', '유리', '없음'],
    ]);
    expect(report.newCount).toBe(3);
    expect(renderDrift(report, false)).toContain(
      '` query.server `: enum-mismatch (Client.getRanking), 스펙에만 ` 유리 `, SDK에만 ` 없음 `',
    );
  });
});
