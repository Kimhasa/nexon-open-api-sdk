import { compareText, fieldPath, markdownCode } from './specs-schema.js';
import type { Operation, Shape, SourceDocument } from './specs-schema.js';
import type { Snapshot } from './specs-snapshot.js';

export const SEVERITIES = ['MAJOR', 'DEPRECATE', 'MINOR'] as const;
type Severity = (typeof SEVERITIES)[number];

export interface Change {
  readonly game: string;
  readonly operation: string;
  readonly path: string;
  readonly kind: string;
  readonly severity: Severity;
  readonly before?: string;
  readonly after?: string;
}

/**
 * SEMVER 등급을 매기지 않는 참고 항목이다 (설명, 요약, 값 범위, 기본값 변경).
 *
 * 구조는 그대로여도 JSDoc의 코드값 설명이나 SDK 입력 검증 범위가 낡을 수 있어 따로 보여 준다.
 */
export type Note = Omit<Change, 'severity'>;

type Detail = Omit<Change, 'game' | 'operation'>;

interface Reporter {
  readonly change: (change: Detail) => void;
  readonly note: (note: Omit<Detail, 'severity'>) => void;
}

type Documented = Pick<Shape, 'deprecated' | 'description'>;

const UNSET = '미지정';
/** 참고 항목 한 줄에 싣는 설명 길이. 전체 문장은 `--json` 출력에 있다. */
const NOTE_TEXT_LIMIT = 160;

function keys<T>(before: ReadonlyMap<string, T>, after: ReadonlyMap<string, T>): string[] {
  return [...new Set([...before.keys(), ...after.keys()])].sort(compareText);
}

function describe(values: readonly string[]): string {
  return values.length === 0 ? UNSET : values.join(' | ');
}

/**
 * `deprecated: true` 표시와 설명 문장의 변경을 보고한다.
 *
 * 표시는 기계가 읽을 수 있어 DEPRECATE로 분류한다. 설명은 세 언어의 자유 문장이라 뜻을 판정하지 않고 참고 항목으로 남긴다.
 * 미사용 안내가 SDK에 반영됐는지는 `specs:drift` 의 "확인 필요"가 본다.
 */
function compareDocumentation(
  before: Documented,
  after: Documented,
  path: string,
  { change, note }: Reporter,
): void {
  if (!before.deprecated && after.deprecated) {
    change({ path, kind: 'deprecated-added', severity: 'DEPRECATE' });
  } else if (before.deprecated && !after.deprecated) {
    note({ path, kind: 'deprecated-removed' });
  }
  if (before.description !== after.description) {
    note({
      path,
      kind: 'description-changed',
      before: before.description ?? UNSET,
      after: after.description ?? UNSET,
    });
  }
}

function compareShapes(
  before: Shape,
  after: Shape,
  path: string,
  reporter: Reporter,
  ancestors: readonly (readonly [Shape, Shape])[] = [],
): void {
  if (ancestors.some(([a, b]) => a === before && b === after)) return;
  const report = reporter.change;
  const parents = [...ancestors, [before, after] as const];
  const oldType = describe(before.types);
  const newType = describe(after.types);
  if (oldType !== newType) {
    const widening =
      before.types.length > 0 && before.types.every((type) => after.types.includes(type));
    report({
      path,
      kind: 'type-changed',
      severity: widening ? 'MINOR' : 'MAJOR',
      before: oldType,
      after: newType,
    });
  }
  if (before.format !== after.format) {
    report({
      path,
      kind: 'format-changed',
      severity: 'MAJOR',
      before: before.format ?? '미지정',
      after: after.format ?? '미지정',
    });
  }
  if (before.nullable !== after.nullable) {
    // 응답에 null이 새로 들어오면 기존 소비자에게 호환되지 않을 수 있다.
    const breaking = path.startsWith('response') ? after.nullable : before.nullable;
    report({
      path,
      kind: 'nullable-changed',
      severity: breaking ? 'MAJOR' : 'MINOR',
      before: String(before.nullable),
      after: String(after.nullable),
    });
  }
  if (describe(before.enumValues) !== describe(after.enumValues)) {
    const narrowed =
      after.enumValues.length > 0 &&
      (before.enumValues.length === 0 ||
        before.enumValues.some((v) => !after.enumValues.includes(v)));
    report({
      path,
      kind: 'enum-changed',
      severity: narrowed ? 'MAJOR' : 'MINOR',
      before: describe(before.enumValues),
      after: describe(after.enumValues),
    });
  }
  compareDocumentation(before, after, path, reporter);
  // 값 범위와 기본값은 SDK 입력 검증과 JSDoc에 옮겨 적은 값이라 바뀌면 함께 고쳐야 한다.
  for (const [kind, oldValue, newValue] of [
    ['minimum-changed', before.minimum, after.minimum],
    ['maximum-changed', before.maximum, after.maximum],
    ['default-changed', before.defaultValue, after.defaultValue],
  ] as const) {
    if (oldValue !== newValue) {
      reporter.note({
        path,
        kind,
        before: String(oldValue ?? UNSET),
        after: String(newValue ?? UNSET),
      });
    }
  }
  if (oldType !== newType && !before.types.some((type) => after.types.includes(type))) return;
  for (const name of keys(before.properties, after.properties)) {
    const oldField = before.properties.get(name);
    const newField = after.properties.get(name);
    const child = fieldPath(path, name);
    const response = path.startsWith('response');
    if (!oldField) {
      report({
        path: child,
        kind: 'field-added',
        severity: response || !newField?.required ? 'MINOR' : 'MAJOR',
      });
    } else if (!newField) {
      report({ path: child, kind: 'field-removed', severity: 'DEPRECATE' });
    } else {
      if (oldField.required !== newField.required) {
        report({
          path: child,
          kind: 'field-required-changed',
          severity: (response ? oldField.required : newField.required) ? 'MAJOR' : 'MINOR',
          before: oldField.required ? 'required' : 'optional',
          after: newField.required ? 'required' : 'optional',
        });
      }
      compareShapes(oldField.shape, newField.shape, child, reporter, parents);
    }
  }
  if (before.items && after.items) {
    compareShapes(before.items, after.items, `${path}[]`, reporter, parents);
  } else if (before.items !== after.items) {
    report({
      path: `${path}[]`,
      kind: 'array-items-changed',
      severity: 'MAJOR',
      before: before.items ? describe(before.items.types) : '미지정',
      after: after.items ? describe(after.items.types) : '미지정',
    });
  }
}

function compareOperations(before: Operation, after: Operation, reporter: Reporter): void {
  const report = reporter.change;
  compareDocumentation(before, after, '$', reporter);
  if (before.summary !== after.summary) {
    reporter.note({
      path: '$',
      kind: 'summary-changed',
      before: before.summary ?? UNSET,
      after: after.summary ?? UNSET,
    });
  }
  for (const key of keys(before.parameters, after.parameters)) {
    const oldParameter = before.parameters.get(key);
    const newParameter = after.parameters.get(key);
    const parameter = oldParameter ?? newParameter;
    if (!parameter) continue;
    const path = fieldPath(`parameter.${parameter.location}`, parameter.name);
    if (!oldParameter) {
      report({ path, kind: 'parameter-added', severity: parameter.required ? 'MAJOR' : 'MINOR' });
    } else if (!newParameter) {
      report({ path, kind: 'parameter-removed', severity: 'DEPRECATE' });
    } else {
      if (oldParameter.required !== newParameter.required) {
        report({
          path,
          kind: 'parameter-required-changed',
          severity: newParameter.required ? 'MAJOR' : 'MINOR',
          before: oldParameter.required ? 'required' : 'optional',
          after: newParameter.required ? 'required' : 'optional',
        });
      }
      compareShapes(oldParameter.shape, newParameter.shape, path, reporter);
    }
  }
  for (const media of keys(before.responses, after.responses)) {
    const path = media === 'application/json' ? 'response' : fieldPath('response', media);
    const oldResponse = before.responses.get(media);
    const newResponse = after.responses.get(media);
    if (oldResponse && newResponse) {
      compareShapes(oldResponse, newResponse, path, reporter);
    } else {
      report({
        path,
        kind: newResponse ? 'response-schema-added' : 'response-schema-removed',
        severity: newResponse ? 'MINOR' : 'MAJOR',
      });
    }
  }
}

/**
 * 파일 전체 안내문(`info.description`)의 변경을 파일마다 한 번씩 보고한다.
 *
 * 특정 오퍼레이션의 변경이 아니므로 `operation` 자리에 파일 이름을 넣고 `path` 는 `info` 로 둔다.
 * 한쪽에만 있는 파일은 오퍼레이션 추가나 삭제로 드러난다.
 */
function compareSources(
  game: string,
  before: ReadonlyMap<string, Operation>,
  after: ReadonlyMap<string, Operation>,
): Note[] {
  const sources = (operations: ReadonlyMap<string, Operation>): Map<string, SourceDocument> =>
    new Map([...operations.values()].map(({ source }) => [source.file, source]));
  const oldSources = sources(before);
  const newSources = sources(after);
  return keys(oldSources, newSources).flatMap((file) => {
    const oldSource = oldSources.get(file);
    const newSource = newSources.get(file);
    if (!oldSource || !newSource || oldSource.description === newSource.description) return [];
    return {
      game,
      operation: file,
      path: 'info',
      kind: 'description-changed',
      before: oldSource.description ?? UNSET,
      after: newSource.description ?? UNSET,
    };
  });
}

/** 두 스냅샷을 비교해 SEMVER 등급이 있는 변경과 등급이 없는 참고 항목을 함께 돌려준다. */
export function compareSnapshots(
  before: Snapshot,
  after: Snapshot,
): { changes: Change[]; notes: Note[] } {
  const changes: Change[] = [];
  const notes: Note[] = [];
  for (const game of keys(before, after)) {
    const oldOps = before.get(game) ?? new Map<string, Operation>();
    const newOps = after.get(game) ?? new Map<string, Operation>();
    notes.push(...compareSources(game, oldOps, newOps));
    for (const operation of keys(oldOps, newOps)) {
      const oldOp = oldOps.get(operation);
      const newOp = newOps.get(operation);
      const reporter: Reporter = {
        change: (change) => {
          changes.push({ game, operation, ...change });
        },
        note: (note) => {
          notes.push({ game, operation, ...note });
        },
      };
      if (!oldOp) reporter.change({ path: '$', kind: 'operation-added', severity: 'MINOR' });
      else if (!newOp)
        reporter.change({ path: '$', kind: 'operation-removed', severity: 'DEPRECATE' });
      else compareOperations(oldOp, newOp, reporter);
    }
  }
  return { changes, notes };
}

export function diffSnapshots(before: Snapshot, after: Snapshot): Change[] {
  return compareSnapshots(before, after).changes;
}

/** 긴 설명은 바뀐 부분이 보이도록 처음 달라지는 글자 조금 앞에서부터 자른다. */
function clipNote(note: Note): Note {
  const { before, after } = note;
  if (before === undefined || after === undefined) return note;
  let changedAt = 0;
  while (changedAt < before.length && before[changedAt] === after[changedAt]) changedAt++;
  const clip = (text: string): string => {
    const start = Math.max(0, Math.min(changedAt - 20, text.length - NOTE_TEXT_LIMIT));
    const end = start + NOTE_TEXT_LIMIT;
    return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
  };
  return { ...note, before: clip(before), after: clip(after) };
}

function renderItem(item: Note): string {
  const details =
    item.before === undefined
      ? ''
      : ` (${markdownCode(item.before)} → ${markdownCode(item.after ?? '')})`;
  return `- ${markdownCode(item.game)} ${markdownCode(item.operation)} ${markdownCode(item.path)}: ${item.kind}${details}`;
}

export function renderDiff(changes: readonly Change[], notes: readonly Note[] = []): string {
  const lines = ['## OpenAPI 스키마 변경', ''];
  if (!changes.length) lines.push('구조적 변경이 없습니다.', '');
  for (const severity of SEVERITIES) {
    const group = changes.filter((change) => change.severity === severity);
    if (group.length === 0) continue;
    lines.push(`### ${severity} (${group.length})`, '', ...group.map(renderItem), '');
  }
  if (notes.length > 0) {
    lines.push(
      `### 참고 (${notes.length})`,
      '',
      'SEMVER 등급이 없는 설명, 요약, 값 범위, 기본값 변경입니다. 미사용 안내, 코드값 설명, 입력 범위가 바뀌었는지 확인해 주세요.',
      '',
      ...notes.map((note) => renderItem(clipNote(note))),
      '',
    );
  }
  return lines.join('\n');
}
