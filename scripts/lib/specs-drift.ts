import {
  compareText,
  fieldPath,
  hasRetirementNotice,
  isObject,
  jsonResponse,
  markdownCode,
  mentionsNull,
} from './specs-schema.js';
import type { Operation, Shape } from './specs-schema.js';
import { normalizedOperation } from './specs-sdk.js';
import type { SdkLiteralValues, SdkMethod, SdkQueryParameter, SdkShape } from './specs-sdk.js';
import type { Snapshot } from './specs-snapshot.js';

interface BaselineEntry {
  readonly operation: string;
  readonly path: string;
  readonly kind: string;
  readonly reason: string;
  /** 사유가 가리키는 스펙 쪽 값. 적으면 drift의 값이 이와 같을 때만 baseline으로 인정한다. */
  readonly spec?: string;
  /** 사유가 가리키는 SDK 쪽 값. 적으면 drift의 값이 이와 같을 때만 baseline으로 인정한다. */
  readonly sdk?: string;
}

interface Detail {
  readonly path: string;
  readonly kind: string;
  readonly spec?: string;
  readonly sdk?: string;
}

interface Finding extends Detail {
  readonly operation: string;
  readonly method: string;
  readonly reason?: string;
}

interface Limitation {
  readonly operation: string | undefined;
  readonly method: string;
  readonly path: string;
  readonly reason: string;
}

/** 지금의 어떤 drift와도 맞지 않는 baseline 항목. */
interface StaleBaseline extends BaselineEntry {
  /** 같은 위치에 drift는 있지만 항목에 적은 spec, sdk 값과 다를 때의 현재 값 */
  readonly current?: { readonly spec?: string; readonly sdk?: string };
}

interface GameReport {
  readonly game: string;
  matchedMethods: number;
  readonly findings: Finding[];
  readonly deprecated: Finding[];
  readonly unresolved: Limitation[];
  /** 스펙의 설명 문장을 읽고 사람이 판단해야 하는 항목. `--strict` 판정에는 넣지 않는다. */
  readonly hints: Finding[];
}

interface Reporter {
  readonly finding: (finding: Detail, deprecated?: boolean) => void;
  readonly hint: (hint: Detail) => void;
  readonly unable: (path: string, reason: string) => void;
}

type Ancestors = readonly (readonly [Shape, SdkShape])[];

const NONE = '없음';

const LIMITS = [
  '공개 메서드에 선언된 Promise 응답을 JSON 200 스키마와 비교합니다. HttpClient를 직접 호출하지 않는 메서드는 빠집니다. 엔드포인트 누락은 specs:coverage로 확인합니다.',
  'http.get에 적은 원응답 타입과 shape는 비교하지 않습니다. 원응답을 바꿔 반환 타입이 스펙과 같아지는 메서드의 차이는 보고되지 않습니다.',
  '응답은 타입 이름, null 허용, deprecated 표시를 비교합니다. SDK가 null을 더 넓게 허용하는 것은 drift가 아닙니다. format, enum, required는 비교하지 않습니다.',
  '쿼리는 키, 필수 여부, enum 값을, path 파라미터는 enum 값을 비교합니다. header 파라미터, 쿼리 타입, 값 범위, 직렬화는 비교하지 않습니다.',
  '한쪽에만 있는 객체(missing-sdk-field, missing-spec-field)의 하위 필드는 비교하지 않습니다.',
  'Deprecated 유지는 포털에서 제거됐거나 그 경로에 명세되지 않았지만 공개 타입 호환을 위해 @deprecated로 남긴 필드, 쿼리, 오퍼레이션입니다.',
  '확인 필요, 분석 불가, 낡은 baseline은 --strict 판정에 들어가지 않습니다. 뜻과 할 일은 specs/README.md에 있습니다.',
];

function signature(entry: Pick<BaselineEntry, 'operation' | 'path' | 'kind'>): string {
  return JSON.stringify([entry.operation, entry.path, entry.kind]);
}

export function parseBaseline(input: unknown): Map<string, BaselineEntry> {
  if (!Array.isArray(input)) throw new Error('drift baseline은 배열이어야 합니다.');
  const baseline = new Map<string, BaselineEntry>();
  for (const [index, value] of input.entries()) {
    const entry: unknown = value;
    if (!isObject(entry))
      throw new Error(`drift baseline 항목 ${index + 1}의 형식이 잘못되었습니다.`);
    const { operation, path, kind, reason, spec, sdk } = entry;
    if (
      typeof operation !== 'string' ||
      !operation.trim() ||
      typeof path !== 'string' ||
      !path.trim() ||
      typeof kind !== 'string' ||
      !kind.trim() ||
      typeof reason !== 'string' ||
      !reason.trim()
    ) {
      throw new Error(
        `drift baseline 항목 ${index + 1}에 operation, path, kind, reason이 필요합니다.`,
      );
    }
    if (
      (spec !== undefined && typeof spec !== 'string') ||
      (sdk !== undefined && typeof sdk !== 'string')
    ) {
      throw new Error(
        `drift baseline 항목 ${index + 1}의 spec, sdk는 specs:drift --json 결과의 문자열 값이어야 합니다.`,
      );
    }
    const key = signature({ operation, path, kind });
    if (baseline.has(key)) throw new Error(`중복 drift baseline 항목: ${key}`);
    baseline.set(key, {
      operation,
      path,
      kind,
      reason,
      ...(spec === undefined ? {} : { spec }),
      ...(sdk === undefined ? {} : { sdk }),
    });
  }
  return baseline;
}

/** 항목에 적은 spec, sdk 값이 지금의 drift와 같은지 본다. 값을 적지 않은 항목은 위치만 맞으면 된다. */
function accepts(entry: BaselineEntry, detail: Detail): boolean {
  return (
    (entry.spec === undefined || entry.spec === detail.spec) &&
    (entry.sdk === undefined || entry.sdk === detail.sdk)
  );
}

function comparableTypes(spec: Shape): string[] {
  return [...new Set(spec.types.map((type) => (type === 'integer' ? 'number' : type)))].sort(
    compareText,
  );
}

function unsupportedReason(spec: Shape, sdk: SdkShape): string | undefined {
  if (!spec.unsupported && !sdk.unsupported && (spec.types.length > 0 || spec.nullable)) {
    return undefined;
  }
  return (
    [
      spec.unsupported && `OpenAPI: ${spec.unsupported}`,
      sdk.unsupported && `SDK: ${sdk.unsupported}`,
    ]
      .filter(Boolean)
      .join(', ') || 'OpenAPI 스키마에 타입이 지정되지 않았습니다'
  );
}

/**
 * 스펙이 알린 미사용이 SDK에 반영됐는지 본다.
 *
 * `deprecated: true` 표시는 기계가 읽을 수 있어 drift로 보고한다. 설명 문장으로만 알린 내용은 오탐이 있을 수 있어
 * "확인 필요"로만 보여 준다.
 */
function compareNotices(
  spec: Pick<Shape, 'deprecated' | 'description'>,
  sdkDeprecated: boolean,
  path: string,
  { finding, hint }: Reporter,
): void {
  if (sdkDeprecated) return;
  if (spec.deprecated) finding({ path, kind: 'missing-sdk-deprecation' });
  else if (hasRetirementNotice(spec.description)) hint({ path, kind: 'retirement-notice' });
}

function compareFields(
  spec: Shape,
  sdk: SdkShape,
  path: string,
  reporter: Reporter,
  parents: Ancestors,
): void {
  const fields = [...new Set([...spec.properties.keys(), ...sdk.properties.keys()])].sort(
    compareText,
  );
  for (const field of fields) {
    const specField = spec.properties.get(field);
    const sdkField = sdk.properties.get(field);
    const child = fieldPath(path, field);
    if (!sdkField) reporter.finding({ path: child, kind: 'missing-sdk-field' });
    else if (!specField)
      reporter.finding({ path: child, kind: 'missing-spec-field' }, sdkField.deprecated);
    else {
      compareNotices(specField.shape, sdkField.deprecated, child, reporter);
      // 스펙이 nullable로 표시했다면 아래 compareResponse가 nullable-mismatch로 보고한다.
      if (
        mentionsNull(specField.shape.description) &&
        !specField.shape.nullable &&
        !sdkField.shape.nullable
      ) {
        reporter.hint({ path: child, kind: 'null-notice' });
      }
      compareResponse(specField.shape, sdkField.shape, child, reporter, parents);
    }
  }
}

function compareResponse(
  spec: Shape,
  sdk: SdkShape,
  path: string,
  reporter: Reporter,
  ancestors: Ancestors = [],
): void {
  if (ancestors.some(([a, b]) => a === spec && b === sdk)) return;
  const unsupported = unsupportedReason(spec, sdk);
  if (unsupported) {
    reporter.unable(path, unsupported);
    return;
  }
  const specTypes = comparableTypes(spec);
  const expected = specTypes.join(' | ') || 'null';
  const actual = sdk.types.join(' | ') || (sdk.nullable ? 'null' : 'undefined');
  if (expected !== actual)
    reporter.finding({ kind: 'type-mismatch', path, spec: expected, sdk: actual });
  if (spec.nullable && !sdk.nullable) {
    reporter.finding({
      kind: 'nullable-mismatch',
      path,
      spec: String(spec.nullable),
      sdk: String(sdk.nullable),
    });
  }

  const parents = [...ancestors, [spec, sdk] as const];
  const specObject = specTypes.includes('object');
  const specList = specTypes.includes('array');
  const sdkObject = sdk.types.includes('object');
  const sdkList = sdk.types.includes('array');
  if (specObject && sdkObject) compareFields(spec, sdk, path, reporter, parents);
  if (specList && sdkList) {
    if (spec.items && sdk.items) {
      compareResponse(spec.items, sdk.items, `${path}[]`, reporter, parents);
    } else {
      reporter.unable(`${path}[]`, '배열 원소 타입을 해석할 수 없습니다');
    }
  }
  // 단일 객체와 목록처럼 컨테이너 종류만 다르면 위에서 type-mismatch를 보고한 뒤에도 원소의 필드를 계속 비교한다.
  // 여기서 멈추면 baseline에 올린 type-mismatch 하나가 그 아래 필드의 추가, 삭제, 타입 변경을 모두 가린다.
  const element = `${path}[]`;
  if (specObject && !specList && sdkList && !sdkObject && sdk.items) {
    compareElement(spec, sdk.items, element, reporter, parents);
  } else if (specList && !specObject && sdkObject && !sdkList && spec.items) {
    compareElement(spec.items, sdk, element, reporter, parents);
  }
}

/** 컨테이너 종류가 다른 응답에서 객체 쪽과 목록 원소 쪽이 둘 다 객체일 때만 필드를 비교한다. */
function compareElement(
  spec: Shape,
  sdk: SdkShape,
  path: string,
  reporter: Reporter,
  parents: Ancestors,
): void {
  if (parents.some(([a, b]) => a === spec && b === sdk)) return;
  const unsupported = unsupportedReason(spec, sdk);
  if (unsupported) {
    reporter.unable(path, unsupported);
    return;
  }
  if (!comparableTypes(spec).includes('object') || !sdk.types.includes('object')) return;
  compareFields(spec, sdk, path, reporter, [...parents, [spec, sdk] as const]);
}

/** 정규화해 둔 스펙 enum 값을 쿼리와 경로에 실리는 글자로 바꾼다. */
function enumText(value: string): string {
  try {
    return String(JSON.parse(value));
  } catch {
    return value;
  }
}

/**
 * 스펙 enum(월드, 서버, 경매장 분류 등)과 SDK 타입에 적힌 값 목록을 비교한다.
 *
 * 닫힌 리터럴 유니온은 목록에 없는 값을 넘길 수 없으므로 drift다. `(string & {})` 를 섞은 열린 타입은
 * 호출을 막지 않고 자동 완성 후보만 낡은 것이라 "확인 필요"로 알린다.
 */
function compareEnum(
  spec: readonly string[],
  sdk: SdkLiteralValues | undefined,
  path: string,
  reporter: Reporter,
): void {
  if (spec.length === 0 || !sdk || sdk.values.length === 0) return;
  const allowed = spec.map(enumText);
  const missing = allowed.filter((value) => !sdk.values.includes(value));
  const extra = sdk.values.filter((value) => !allowed.includes(value));
  // 값 하나만 보내는 메서드는 고정값을 의도한 것이라 스펙의 나머지 값이 없어도 차이가 아니다.
  if (extra.length === 0 && (missing.length === 0 || sdk.values.length === 1)) return;
  const detail = {
    path,
    kind: 'enum-mismatch',
    spec: missing.join(' | ') || NONE,
    sdk: extra.join(' | ') || NONE,
  };
  if (sdk.open) reporter.hint(detail);
  else reporter.finding(detail);
}

function comparePath(spec: Operation, sdk: readonly SdkLiteralValues[], reporter: Reporter): void {
  // SDK와 스펙의 경로 변수 이름은 다를 수 있어 경로에 나오는 순서로 맞춘다.
  const names = [...spec.key.matchAll(/\{([^}]+)\}/g)].map((match) => match[1] ?? '');
  for (const [index, name] of names.entries()) {
    const parameter = spec.parameters.get(`path:${name}`);
    if (parameter) {
      compareEnum(parameter.shape.enumValues, sdk[index], fieldPath('path', name), reporter);
    }
  }
}

function compareQuery(
  spec: Operation,
  sdk: ReadonlyMap<string, SdkQueryParameter>,
  deprecatedInputs: readonly string[],
  reporter: Reporter,
): void {
  const report = reporter.finding;
  const parameters = new Set<string>();
  for (const parameter of spec.parameters.values()) {
    if (parameter.location !== 'query') continue;
    parameters.add(parameter.name);
    const path = fieldPath('query', parameter.name);
    const input = sdk.get(parameter.name);
    if (!input) report({ path, kind: 'missing-sdk-query' });
    else {
      if (parameter.required && !input.required) report({ path, kind: 'required-query-mismatch' });
      compareNotices(parameter.shape, input.deprecated, path, reporter);
      compareEnum(parameter.shape.enumValues, input.literals, path, reporter);
    }
  }
  const deprecated = new Set(deprecatedInputs);
  for (const name of new Set([...sdk.keys(), ...deprecated])) {
    if (!parameters.has(name))
      report(
        { path: fieldPath('query', name), kind: 'missing-spec-query' },
        sdk.get(name)?.deprecated ?? deprecated.has(name),
      );
  }
}

function gameReport(game: string): GameReport {
  return { game, matchedMethods: 0, findings: [], deprecated: [], unresolved: [], hints: [] };
}

export function buildDriftReport(
  snapshot: Snapshot,
  methods: readonly SdkMethod[],
  baseline: ReadonlyMap<string, BaselineEntry>,
  onlyGame?: string,
): {
  games: GameReport[];
  newCount: number;
  baselineCount: number;
  deprecatedCount: number;
  hintCount: number;
  unresolvedCount: number;
  staleBaseline: StaleBaseline[];
  limitations: readonly string[];
} {
  const games = new Map([...snapshot.keys()].map((game) => [game, gameReport(game)]));
  const matching = new Map(
    [...snapshot].map(([game, operations]) => {
      const paths = new Map<string, Operation[]>();
      for (const operation of operations.values()) {
        const key = normalizedOperation(operation.key);
        const candidates = paths.get(key) ?? [];
        candidates.push(operation);
        paths.set(key, candidates);
      }
      return [game, paths];
    }),
  );
  // baseline 항목이 실제로 쓰였는지와, 위치는 맞지만 값이 달라 쓰이지 못한 경우의 현재 값을 모은다.
  const used = new Set<string>();
  const rejected = new Map<string, Detail>();
  const analyzed = new Set<string>();
  for (const [game, operations] of snapshot) {
    if (onlyGame && game !== onlyGame) continue;
    for (const key of operations.keys()) analyzed.add(key);
  }
  for (const method of methods) {
    if (onlyGame && method.game !== onlyGame) continue;
    const row = games.get(method.game) ?? gameReport(method.game);
    games.set(method.game, row);
    const unable = (path: string, reason: string): void => {
      row.unresolved.push({ operation: method.operation, method: method.name, path, reason });
    };
    if (!method.operation) {
      unable('$', method.limitation ?? '오퍼레이션을 식별할 수 없습니다');
      continue;
    }
    const operations = matching.get(method.game)?.get(normalizedOperation(method.operation)) ?? [];
    const op =
      operations.find(({ key }) => key === method.operation) ??
      (operations.length === 1 ? operations[0] : undefined);
    const operation = op?.key ?? method.operation;
    analyzed.add(operation);
    const accepted = (detail: Detail): string | undefined => {
      const key = signature({ ...detail, operation });
      const entry = baseline.get(key);
      if (!entry) return undefined;
      if (!accepts(entry, detail)) {
        rejected.set(key, detail);
        return undefined;
      }
      used.add(key);
      return entry.reason;
    };
    const reporter: Reporter = {
      finding: (detail, deprecated = false) => {
        if (deprecated) {
          row.deprecated.push({ operation, method: method.name, ...detail });
          return;
        }
        const reason = accepted(detail);
        row.findings.push({
          operation,
          method: method.name,
          ...detail,
          ...(reason ? { reason } : {}),
        });
      },
      hint: (detail) => {
        const reason = accepted(detail);
        if (reason) row.findings.push({ operation, method: method.name, ...detail, reason });
        else row.hints.push({ operation, method: method.name, ...detail });
      },
      unable,
    };
    if (!op) {
      if (operations.length > 1) unable('$', '경로 변수만 다른 여러 포털 오퍼레이션이 있습니다');
      else reporter.finding({ path: '$', kind: 'missing-spec-operation' }, method.deprecated);
      continue;
    }
    row.matchedMethods++;
    compareNotices(op, method.deprecated, '$', reporter);
    const response = jsonResponse(op);
    if (method.response && response) {
      const projected =
        method.responseField &&
        !response.nullable &&
        !response.unsupported &&
        response.types.length === 1 &&
        response.types[0] === 'object' &&
        response.properties.size === 1
          ? response.properties.get(method.responseField)
          : undefined;
      if (
        projected?.shape.types.length === 1 &&
        projected.shape.types[0] === 'string' &&
        method.responseField
      ) {
        compareResponse(
          projected.shape,
          method.response,
          fieldPath('response', method.responseField),
          reporter,
        );
      } else {
        compareResponse(response, method.response, 'response', reporter);
      }
    } else {
      unable('response', method.limitation ?? 'JSON 200 응답 스키마가 없습니다');
    }
    comparePath(op, method.pathValues, reporter);
    if (method.query) compareQuery(op, method.query, method.deprecatedInputs, reporter);
    else unable('query', '동적 쿼리 키를 해석할 수 없습니다');
  }
  if (onlyGame && !games.has(onlyGame)) throw new Error(`알 수 없는 게임 slug: ${onlyGame}`);
  const rows = [...games.values()]
    .filter(({ game }) => !onlyGame || game === onlyGame)
    .sort((a, b) => compareText(a.game, b.game));
  let newCount = 0;
  let baselineCount = 0;
  let deprecatedCount = 0;
  let hintCount = 0;
  let unresolvedCount = 0;
  const compareFindings = (a: Finding, b: Finding): number =>
    compareText(a.operation, b.operation) ||
    compareText(a.path, b.path) ||
    compareText(a.kind, b.kind) ||
    compareText(a.method, b.method);
  for (const row of rows) {
    row.findings.sort(compareFindings);
    row.deprecated.sort(compareFindings);
    row.hints.sort(compareFindings);
    deprecatedCount += row.deprecated.length;
    hintCount += row.hints.length;
    unresolvedCount += row.unresolved.length;
    baselineCount += row.findings.filter(({ reason }) => reason !== undefined).length;
    newCount += row.findings.filter(({ reason }) => reason === undefined).length;
  }
  // 한 게임만 볼 때는 다른 게임의 항목이 쓰이지 않은 것처럼 보이므로 분석한 오퍼레이션의 항목만 판정한다.
  const staleBaseline = [...baseline]
    .filter(([key, entry]) => !used.has(key) && (!onlyGame || analyzed.has(entry.operation)))
    .map(([key, entry]): StaleBaseline => {
      const current = rejected.get(key);
      if (!current) return entry;
      return {
        ...entry,
        current: {
          ...(current.spec === undefined ? {} : { spec: current.spec }),
          ...(current.sdk === undefined ? {} : { sdk: current.sdk }),
        },
      };
    })
    .sort(
      (a, b) =>
        compareText(a.operation, b.operation) ||
        compareText(a.path, b.path) ||
        compareText(a.kind, b.kind),
    );
  return {
    games: rows,
    newCount,
    baselineCount,
    deprecatedCount,
    hintCount,
    unresolvedCount,
    staleBaseline,
    limitations: LIMITS,
  };
}

function renderItem(item: Finding): string {
  const [spec, sdk] = item.kind === 'enum-mismatch' ? ['스펙에만', 'SDK에만'] : ['스펙', 'SDK'];
  const values =
    item.spec === undefined
      ? ''
      : `, ${spec} ${markdownCode(item.spec)}, ${sdk} ${markdownCode(item.sdk ?? '')}`;
  const reason = item.reason === undefined ? '' : `, baseline ${markdownCode(item.reason)}`;
  return `${markdownCode(item.operation)} ${markdownCode(item.path)}: ${item.kind} (${item.method})${values}${reason}`;
}

function renderStale(item: StaleBaseline): string {
  const current = item.current
    ? ` (현재 스펙 ${markdownCode(item.current.spec ?? '')}, SDK ${markdownCode(item.current.sdk ?? '')})`
    : '';
  return `${markdownCode(item.operation)} ${markdownCode(item.path)}: ${item.kind}${current}`;
}

export function renderDrift(report: ReturnType<typeof buildDriftReport>, summary: boolean): string {
  const lines = [
    '## SDK drift',
    '',
    `Baseline 외 ${report.newCount}건, baseline ${report.baselineCount}건, deprecated로 유지 중 ${report.deprecatedCount}건, 확인 필요 ${report.hintCount}건, 분석 불가 ${report.unresolvedCount}건, 낡은 baseline ${report.staleBaseline.length}건`,
    '',
    '| 게임 | 매칭한 SDK 메서드 | Baseline 외 | Baseline | Deprecated 유지 | 확인 필요 | 분석 불가 |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
  ];
  for (const row of report.games) {
    const accepted = row.findings.filter(({ reason }) => reason !== undefined).length;
    lines.push(
      `| ${row.game} | ${row.matchedMethods} | ${row.findings.length - accepted} | ${accepted} | ${row.deprecated.length} | ${row.hints.length} | ${row.unresolved.length} |`,
    );
  }
  if (!summary) {
    for (const row of report.games) {
      const items = [
        ...row.findings.map(renderItem),
        ...row.unresolved.map(
          (item) =>
            `분석 불가: ${markdownCode(item.method)} ${markdownCode(item.path)}, ${markdownCode(item.reason)}`,
        ),
        ...row.deprecated.map((item) => `Deprecated 유지: ${renderItem(item)}`),
      ];
      if (items.length > 0)
        lines.push('', `### ${row.game}`, '', ...items.map((item) => `- ${item}`));
    }
  }
  // 사람이 처리할 두 목록은 주간 스펙 PR 본문에 들어가는 요약에도 싣는다.
  if (report.hintCount > 0) {
    lines.push(
      '',
      `### 확인 필요 (${report.hintCount})`,
      '',
      '스펙 설명을 읽고 SDK에 반영할지 판단해 주세요.',
      '',
      ...report.games.flatMap(({ hints }) => hints.map((item) => `- ${renderItem(item)}`)),
    );
  }
  if (report.staleBaseline.length > 0) {
    lines.push(
      '',
      `### 낡은 baseline (${report.staleBaseline.length})`,
      '',
      '지금의 어떤 drift와도 맞지 않는 항목입니다. specs/drift-baseline.json에서 지우거나 사유를 다시 확인해 주세요.',
      '',
      ...report.staleBaseline.map((item) => `- ${renderStale(item)}`),
    );
  }
  if (!summary) {
    lines.push('', '### 분석 범위', '', ...report.limitations.map((item) => `- ${item}`));
  }
  lines.push('');
  return lines.join('\n');
}
