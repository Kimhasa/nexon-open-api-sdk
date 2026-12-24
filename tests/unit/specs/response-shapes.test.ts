import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { ShapeDescriptor } from '../../../src/core/validation/response-shape.js';
import { analyzeSdk } from '../../../scripts/lib/specs-sdk.js';
import type { SdkShape } from '../../../scripts/lib/specs-sdk.js';

type ObjectDescriptor = Pick<ShapeDescriptor, 'expectedKeys' | 'deprecatedKeys'>;

/** 선언된 타입대로 온 응답인데도 responseValidation이 불일치로 경고할 최상위 키를 찾는다. */
function falseWarnings(
  type: SdkShape,
  { expectedKeys, deprecatedKeys }: ObjectDescriptor,
): string[] {
  const problems = Object.entries(expectedKeys)
    .filter(([key, expected]) => expected !== 'optional' && !type.properties.has(key))
    .map(([key]) => `${key}: shape에만 있음`);
  for (const [key, { shape, optional }] of type.properties) {
    const expected = expectedKeys[key];
    if (expected === undefined) {
      if (deprecatedKeys?.[key] === undefined) problems.push(`${key}: 타입에만 있음`);
    } else if (optional && expected !== 'optional') {
      problems.push(`${key}: 타입은 선택 필드인데 shape는 '${expected}'`);
    } else if (shape.nullable && !['any', 'object', 'optional'].includes(expected)) {
      problems.push(`${key}: 타입은 null을 받는데 shape는 '${expected}'`);
    }
  }
  return problems;
}

describe('response shape descriptors', () => {
  it('accept every response that matches the declared type', async () => {
    const problems: string[] = [];
    const incomparable: string[] = [];
    for (const { name, response, descriptor } of analyzeSdk()) {
      const list = response?.types.includes('array') ?? false;
      const type = list ? response?.items : response;
      // 식별자 문자열만 돌려주는 메서드는 비교할 필드가 없다.
      if (type && !type.types.includes('object')) continue;
      const module = descriptor
        ? ((await import(pathToFileURL(descriptor.file).href)) as Record<string, unknown>)
        : {};
      const shape = module[descriptor?.name ?? ''] as ShapeDescriptor | undefined;
      const item = list ? shape?.array?.items : shape;
      if (type && item && typeof item !== 'string') {
        problems.push(...falseWarnings(type, item).map((problem) => `${name} ${problem}`));
      } else {
        incomparable.push(name);
      }
    }
    expect(problems).toEqual([]);
    // 실제 응답은 { ranking: [...] } 이고 SDK가 목록만 꺼내 돌려주므로 shape와 반환 타입의 꼴이 다르다.
    expect(incomparable).toEqual([
      'MabinogiHeroesRankingClient.getHallOfHonor',
      'MabinogiHeroesRankingClient.getRealTime',
    ]);
  }, 60_000);
});
