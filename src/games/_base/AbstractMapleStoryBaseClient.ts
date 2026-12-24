import { toNexonDate } from './maple-date.js';
import type { NexonDate } from './maple-base-types.js';
import { AbstractGameClient } from './AbstractGameClient.js';

/**
 * 날짜 기준 조회가 있는 메이플스토리 계열(KMS, SEA, TW)의 공통 추상 기반 클라이언트.
 *
 * `AbstractGameClient`를 상속하고, 날짜를 게임 지역 시각으로 바꾸는 데 필요한
 * `timezoneOffset` 과 `formatDate()` 를 추가한다.
 * 메이플스토리M 은 날짜 변환이 필요 없어 이 클래스가 아니라 `AbstractGameClient` 를 직접 상속한다.
 *
 * @example
 * ```ts
 * class MapleStoryClient extends AbstractMapleBaseClient {
 *   protected readonly pathPrefix = 'maplestory';
 *   protected readonly timezoneOffset = 540; // UTC+9
 * }
 * ```
 */
export abstract class AbstractMapleBaseClient extends AbstractGameClient {
  /**
   * 게임 서버의 timezone offset (분 단위).
   * - KMS: 540 (UTC+9, KST)
   * - SEA, TW: 480 (UTC+8, SGT 와 TST)
   */
  protected abstract readonly timezoneOffset: number;

  /**
   * 날짜를 이 게임의 timezone 기준 Nexon API 날짜 형식(YYYY-MM-DD)으로 변환한다.
   *
   * @param date - `Date` 객체, `'YYYY-MM-DD'` 문자열, 또는 `'today'`
   */
  protected formatDate(date: Date | NexonDate | 'today' | string): NexonDate {
    return toNexonDate(date, this.timezoneOffset);
  }
}

/**
 * @deprecated `AbstractMapleBaseClient`로 이름이 변경되었습니다.
 */
export const AbstractMapleStoryBaseClient = AbstractMapleBaseClient;
