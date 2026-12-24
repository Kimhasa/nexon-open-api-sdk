/**
 * 타입 검사 없이 쓰는 JavaScript 호출이 인자를 통째로 빠뜨려도 TypeError 가 아니라
 * 무엇을 넣어야 하는지 알려 주는 NexonBadRequestError 가 나는지 모든 게임의 공개 메서드로 확인한다.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpClient } from '../../../src/core/http/HttpClient.js';
import { NexonBadRequestError } from '../../../src/core/errors/NexonBadRequestError.js';
import { NexonClient } from '../../../src/NexonClient.js';

// 넥슨이 제공을 끝낸 조회라 입력 검증을 따로 두지 않는다
const EXEMPT = new Set(['fcOnline.getAllMatchList']);

/**
 * 클라이언트의 lazy getter 를 따라가며 공개 메서드를 모은다. private 은 런타임에 구분되지 않아 이름으로 뺀다.
 * 세 번째 값은 필수 인자 수다. 인자가 모두 선택인 메서드는 `params = {}` 처럼 기본값을 적어야 0 이 된다.
 */
function publicMethods(
  owner: object,
  path: string,
): Array<readonly [string, () => Promise<unknown>, number]> {
  const prototype = Object.getPrototypeOf(owner) as object;
  return Object.entries(Object.getOwnPropertyDescriptors(prototype)).flatMap(([name, member]) => {
    const memberPath = path === '' ? name : `${path}.${name}`;
    if (member.get) {
      const child: unknown = member.get.call(owner);
      return typeof child === 'object' && child !== null ? publicMethods(child, memberPath) : [];
    }
    const method: unknown = member.value;
    if (typeof method !== 'function' || name === 'constructor' || !/^(get|list)/.test(name)) {
      return [];
    }
    return [
      [memberPath, async () => (method as () => unknown).call(owner), method.length] as const,
    ];
  });
}

const methods = publicMethods(new NexonClient({ apiKey: 'test-key' }), '').filter(
  ([name]) => !EXEMPT.has(name),
);

describe('인자를 통째로 빠뜨린 호출', () => {
  beforeEach(() => {
    vi.spyOn(HttpClient.prototype, 'get').mockResolvedValue([]);
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it('모든 게임의 메서드를 찾는다', () => {
    expect(new Set(methods.map(([name]) => name.split('.')[0])).size).toBe(15);
  });

  it.each(methods)('%s() 는 TypeError 를 내지 않는다', async (_name, call, required) => {
    const error: unknown = await call().then(
      () => undefined,
      (reason: unknown) => reason,
    );
    // 인자가 필요 없는 조회는 요청까지 가고, 필요한 조회는 요청 전에 입력을 안내한다
    if (required === 0) {
      expect(error).toBeUndefined();
      expect(HttpClient.prototype.get).toHaveBeenCalled();
    } else {
      expect(error).toBeInstanceOf(NexonBadRequestError);
      expect(HttpClient.prototype.get).not.toHaveBeenCalled();
    }
  });
});
