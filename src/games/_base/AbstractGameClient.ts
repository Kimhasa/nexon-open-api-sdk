import type { HttpClient } from '../../core/http/HttpClient.js';

/**
 * 모든 게임 클라이언트의 최상위 추상 기반 클래스.
 *
 * NEXON Open API의 공통 URL 구조(`https://open.api.nexon.com/{pathPrefix}/{version}/{path}`)로 주소를 만드는
 * `buildUrl()` 을 제공한다.
 *
 * - 날짜 기준 조회가 있는 메이플스토리 계열(KMS, SEA, TW)은 `AbstractMapleBaseClient` 를 상속한다.
 * - 그 외 게임은 이 클래스를 직접 상속한다. 메이플스토리M도 날짜 변환이 필요 없어 여기에 속한다.
 *
 * @example
 * ```ts
 * class MabinogiClient extends AbstractGameClient {
 *   protected readonly pathPrefix = 'mabinogi';
 * }
 *
 * class FCOnlineClient extends AbstractGameClient {
 *   protected readonly pathPrefix = 'fconline';
 * }
 * ```
 */
export abstract class AbstractGameClient {
  /** 게임마다 정해진 API 주소의 첫 경로 (예: `'maplestory'`, `'fconline'`, `'mabinogi'`) */
  protected abstract readonly pathPrefix: string;

  constructor(protected readonly http: HttpClient) {}

  /**
   * 이 게임의 API 주소를 만든다.
   *
   * @param path - 게임 경로와 버전 뒤에 붙는 경로 (예: `'character/basic'`)
   * @param version - 경로의 버전 부분 (기본값: `'v1'`)
   */
  protected buildUrl(path: string, version: string = 'v1'): string {
    return `https://open.api.nexon.com/${this.pathPrefix}/${version}/${path}`;
  }
}
