import { describe, it, expect } from 'vitest';
import { API_METADATA, getApiMetadata } from '../../../src/core/metadata/api-metadata.js';
import type { FcOnlineClient } from '../../../src/games/fc-online/FcOnlineClient.js';
import { analyzeSdk } from '../../../scripts/lib/specs-sdk.js';

/** SDK가 다루는 path prefix 목록. 포털 slug와 같다 (specs/openapi/index.json) */
const KNOWN_PREFIXES = [
  'maplestory',
  'maplestorym',
  'maplestorysea',
  'fconline',
  'maplestorytw',
  'tfd',
  'heroes',
  'suddenattack',
  'kartrush',
  'baram',
  'mabinogi',
  'baramy',
  'v4',
  'hit2',
  'platform',
];

describe('api-metadata', () => {
  it('지원하는 15개 게임의 path prefix가 모두 등록되어 있다', () => {
    expect(Object.keys(API_METADATA).sort()).toEqual([...KNOWN_PREFIXES].sort());
  });

  it('모든 키는 SDK 범위의 path prefix이고 pathPrefix 필드와 같다', () => {
    for (const [key, meta] of Object.entries(API_METADATA)) {
      expect(KNOWN_PREFIXES, key).toContain(key);
      expect(meta.pathPrefix, `${key}.pathPrefix`).toBe(key);
    }
  });

  it('모든 메타데이터 엔트리가 필수 필드를 가진다', () => {
    for (const [key, meta] of Object.entries(API_METADATA)) {
      expect(meta.game, `${key}.game`).toBeTruthy();
      expect(meta.lastVerifiedAt, `${key}.lastVerifiedAt`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(meta.sdkVersionAtVerification, `${key}.sdkVersionAtVerification`).toMatch(
        /^\d+\.\d+\.\d+$/,
      );
      expect(meta.endpointCount, `${key}.endpointCount`).toBeGreaterThan(0);
    }
  });

  it('endpointCount는 게임 클라이언트의 공개 API 메서드 수와 같다', () => {
    const counts = new Map<string, number>();
    for (const { game } of analyzeSdk()) counts.set(game, (counts.get(game) ?? 0) + 1);
    // analyzeSdk는 HttpClient로 요청을 보내는 메서드만 센다. EA SPORTS FC 온라인의 이미지 주소 도우미는
    // 요청 없이 주소만 만들지만 포털의 이미지 API를 담당하므로 더한다
    const imageHelpers = ['getPlayerImageUrl', 'getActionShotUrl'] satisfies Array<
      keyof FcOnlineClient
    >;
    counts.set('fconline', (counts.get('fconline') ?? 0) + imageHelpers.length);

    const declared = Object.entries(API_METADATA).map(([key, meta]) => [key, meta.endpointCount]);
    expect(Object.fromEntries(declared)).toEqual(Object.fromEntries(counts));
  }, 60_000);

  it('getApiMetadata()로 게임 메타데이터를 조회할 수 있다', () => {
    const meta = getApiMetadata('maplestory');
    expect(meta).toBeDefined();
    expect(meta!.pathPrefix).toBe('maplestory');
  });

  it('존재하지 않는 게임은 undefined를 반환한다', () => {
    expect(getApiMetadata('nonexistent')).toBeUndefined();
  });
});
