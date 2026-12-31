import { parseOpenApi, HTTP_METHODS } from './specs-portal.js';

type JsonObject = Record<string, unknown>;

export interface Field {
  readonly shape: Shape;
  readonly required: boolean;
}

export interface Shape {
  types: string[];
  nullable: boolean;
  format: string | undefined;
  enumValues: string[];
  properties: Map<string, Field>;
  items: Shape | undefined;
  unsupported: string | undefined;
  /** OpenAPI `deprecated: true` 표시 */
  deprecated: boolean;
  /** 공백을 한 칸으로 줄인 `description`. 포털은 미사용 안내와 null 응답을 설명 문장으로만 알리기도 한다. */
  description: string | undefined;
  minimum: number | undefined;
  maximum: number | undefined;
  /** `default` 값의 정규화한 표기 */
  defaultValue: string | undefined;
}

export interface Parameter extends Field {
  readonly name: string;
  readonly location: string;
}

/** 오퍼레이션이 들어 있는 YAML 파일. `description` 은 파일 전체 안내문(`info.description`)으로, 데이터 갱신 시점과 조회 가능 기간이 여기에 적힌다. */
export interface SourceDocument {
  readonly file: string;
  readonly description: string | undefined;
}

export interface Operation {
  readonly game: string;
  readonly key: string;
  readonly source: SourceDocument;
  readonly parameters: ReadonlyMap<string, Parameter>;
  readonly responses: ReadonlyMap<string, Shape>;
  readonly deprecated: boolean;
  readonly summary: string | undefined;
  readonly description: string | undefined;
}

export function compareText(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function isObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function fieldPath(parent: string, name: string): string {
  return /^[\w-]+$/.test(name) ? `${parent}.${name}` : `${parent}[${JSON.stringify(name)}]`;
}

export function emptyShape(): Shape {
  return {
    types: [],
    nullable: false,
    format: undefined,
    enumValues: [],
    properties: new Map(),
    items: undefined,
    unsupported: undefined,
    deprecated: false,
    description: undefined,
    minimum: undefined,
    maximum: undefined,
    defaultValue: undefined,
  };
}

/** 줄바꿈과 들여쓰기만 다른 설명을 같은 값으로 보도록 공백을 한 칸으로 줄인다. */
function documentText(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const text = value.replace(/\s+/g, ' ').trim();
  return text === '' ? undefined : text;
}

// 포털은 필드를 지우기 전에 설명 문장으로 먼저 알린다 (한국어, 영어, 번체 중국어 스펙).
// "(0:미사용, 1:사용)"이나 "0:停用" 같은 코드값 설명은 안내가 아니므로 낱말 하나가 아니라 문장 꼴로 찾는다.
const RETIREMENT_NOTICES = [
  /사용하지\s*않는\s*(?:항목|파라미터|필드|값)/,
  /(?:삭제|제거)\s*(?:될|할)?\s*예정/,
  /(?:제공|지원)(?:이|을|은)?\s*(?:종료|중단)/,
  /더\s*이상\s*(?:사용|제공|지원)/,
  /\bdeprecated\b/i,
  /\bwill be (?:removed|discontinued|retired)\b/i,
  /\bno longer (?:used|in use|supported|provided|available)\b/i,
  /\bdiscontinued\b/i,
  /(?:預計|即將|將)[^。<]{0,20}(?:移除|刪除|停止提供|終止)/,
  /不再(?:使用|提供|支援)/,
  /已(?:棄用|廢棄)/,
];

/** 설명이 미사용, 제공 종료, 삭제 예정을 알리는지 확인한다. */
export function hasRetirementNotice(description: string | undefined): boolean {
  return description !== undefined && RETIREMENT_NOTICES.some((notice) => notice.test(description));
}

/** 설명이 null 응답을 언급하는지 확인한다 (예: "null로 응답됩니다", "null:무제한"). */
export function mentionsNull(description: string | undefined): boolean {
  return description !== undefined && /(?<![\w-])null(?![\w-])/i.test(description);
}

function canonicalValue(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalValue).join(',')}]`;
  if (isObject(value)) {
    return `{${Object.keys(value)
      .sort(compareText)
      .map((key) => `${JSON.stringify(key)}:${canonicalValue(value[key])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value) ?? String(value);
}

function typeNames(value: unknown, properties: unknown, items: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return [...new Set(value.filter((type) => typeof type === 'string'))];
  if (isObject(properties)) return ['object'];
  return isObject(items) ? ['array'] : [];
}

class OpenApiDocument {
  private readonly shapes = new WeakMap<JsonObject, Shape>();

  constructor(
    private readonly root: JsonObject,
    private readonly label: string,
  ) {}

  private resolve(value: unknown): JsonObject {
    if (!isObject(value)) throw new Error(`OpenAPI 객체 형식 오류: ${this.label}`);
    let node = value;
    const seen = new Set<JsonObject>();
    while (typeof node['$ref'] === 'string') {
      const ref = node['$ref'];
      if (!ref.startsWith('#/components/') || seen.has(node)) {
        throw new Error(`해석할 수 없는 OpenAPI 참조: ${this.label} (${ref})`);
      }
      seen.add(node);
      const parts = decodeURIComponent(ref.slice(2))
        .split('/')
        .map((part) => part.replace(/~1/g, '/').replace(/~0/g, '~'));
      let target: unknown = this.root;
      for (const part of parts)
        target = isObject(target) && Object.hasOwn(target, part) ? target[part] : undefined;
      if (!isObject(target)) throw new Error(`OpenAPI 참조가 없습니다: ${this.label} (${ref})`);
      node = target;
    }
    return node;
  }

  private shape(value: unknown): Shape {
    const node = this.resolve(value);
    const cached = this.shapes.get(node);
    if (cached) return cached;
    const shape = emptyShape();
    this.shapes.set(node, shape);
    const types = typeNames(node['type'], node['properties'], node['items']);
    shape.types = types.filter((type) => type !== 'null').sort(compareText);
    shape.nullable = node['nullable'] === true || types.includes('null');
    const format = node['format'];
    if (typeof format === 'string') shape.format = format;
    const values = node['enum'];
    if (Array.isArray(values)) shape.enumValues = [...new Set(values.map(canonicalValue))].sort();
    shape.deprecated = node['deprecated'] === true;
    shape.description = documentText(node['description']);
    if (typeof node['minimum'] === 'number') shape.minimum = node['minimum'];
    if (typeof node['maximum'] === 'number') shape.maximum = node['maximum'];
    if (node['default'] !== undefined) shape.defaultValue = canonicalValue(node['default']);
    for (const keyword of ['allOf', 'oneOf', 'anyOf', 'not', 'additionalProperties']) {
      if (Object.hasOwn(node, keyword)) {
        shape.unsupported = [shape.unsupported, keyword].filter(Boolean).join(', ');
      }
    }
    const required = Array.isArray(node['required']) ? node['required'] : [];
    const properties = node['properties'];
    if (properties !== undefined) {
      if (!isObject(properties)) throw new Error(`properties 형식 오류: ${this.label}`);
      for (const name of Object.keys(properties).sort(compareText)) {
        shape.properties.set(name, {
          shape: this.shape(properties[name]),
          required: required.includes(name),
        });
      }
    }
    if (node['items'] !== undefined) shape.items = this.shape(node['items']);
    return shape;
  }

  parameters(path: JsonObject, operation: JsonObject): Map<string, Parameter> {
    const parameters = new Map<string, Parameter>();
    for (const raw of [path['parameters'], operation['parameters']]) {
      if (raw === undefined) continue;
      if (!Array.isArray(raw)) throw new Error(`parameters 형식 오류: ${this.label}`);
      for (const value of raw) {
        const parameter = this.resolve(value);
        const name = parameter['name'];
        const location = parameter['in'];
        if (typeof name !== 'string' || typeof location !== 'string') {
          throw new Error(`파라미터 name/in이 없습니다: ${this.label}`);
        }
        const shape =
          parameter['schema'] === undefined ? emptyShape() : this.shape(parameter['schema']);
        parameters.set(`${location}:${name}`, {
          name,
          location,
          required: parameter['required'] === true || location === 'path',
          // 파라미터의 설명과 deprecated 표시는 스키마 바깥에 적히므로 응답 필드처럼 shape에 모은다.
          shape: {
            ...shape,
            deprecated: parameter['deprecated'] === true || shape.deprecated,
            description: documentText(parameter['description']) ?? shape.description,
          },
        });
      }
    }
    return parameters;
  }

  responses(operation: JsonObject): Map<string, Shape> {
    const schemas = new Map<string, Shape>();
    const responses = operation['responses'];
    if (!isObject(responses) || responses['200'] === undefined) return schemas;
    const response = this.resolve(responses['200']);
    const content = response['content'];
    if (!isObject(content)) return schemas;
    for (const type of Object.keys(content).sort(compareText)) {
      const mediaType = content[type];
      if (isObject(mediaType) && mediaType['schema'] !== undefined) {
        schemas.set(type, this.shape(mediaType['schema']));
      }
    }
    return schemas;
  }
}

export function jsonResponse(operation: Operation): Shape | undefined {
  const primary = operation.responses.get('application/json');
  if (primary) return primary;
  for (const [type, shape] of operation.responses) {
    if (/^application\/(?:json|[^;]+\+json)(?:;|$)/i.test(type)) return shape;
  }
  return undefined;
}

export function readOperations(game: string, label: string, yaml: Buffer | string): Operation[] {
  const { root, paths } = parseOpenApi(yaml, label);
  const document = new OpenApiDocument(root, label);
  const info = root['info'];
  const source: SourceDocument = {
    file: label,
    description: isObject(info) ? documentText(info['description']) : undefined,
  };
  const result: Operation[] = [];
  for (const path of Object.keys(paths).sort(compareText)) {
    const item = paths[path];
    if (!isObject(item)) throw new Error(`OpenAPI 경로 형식 오류: ${label} (${path})`);
    for (const method of HTTP_METHODS) {
      const operation = item[method];
      if (operation === undefined) continue;
      if (!isObject(operation)) throw new Error(`OpenAPI 오퍼레이션 형식 오류: ${label} (${path})`);
      result.push({
        game,
        key: `${method.toUpperCase()} ${path.trim()}`,
        source,
        parameters: document.parameters(item, operation),
        responses: document.responses(operation),
        deprecated: operation['deprecated'] === true,
        summary: documentText(operation['summary']),
        description: documentText(operation['description']),
      });
    }
  }
  return result;
}

export function markdownCode(value: string): string {
  const text = value.replace(/\s+/g, ' ');
  let fence = '`';
  while (text.includes(fence)) fence += '`';
  return `${fence} ${text} ${fence}`;
}
