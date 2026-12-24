import { toNexonDate } from './maple-date.js';
import type { NexonDate } from './maple-base-types.js';
import { AbstractGameClient } from './AbstractGameClient.js';

/**
 * 날짜 기준 조회가 있는 메이플스토리 계열(KMS, SEA, TW)의 공통 추상 기반 클라이언트.
 *
 * `AbstractGameClient` 에 날짜를 게임 지역 시각으로 바꾸는 `timezoneOffset` 과 `formatDate()` 를 더한다.
 * 메이플스토리M은 날짜 변환이 필요 없어 이 클래스가 아니라 `AbstractGameClient` 를 직접 상속한다.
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
   * 게임 지역 시각과 UTC의 차이 (분).
   * - KMS: 540 (UTC+9, KST)
   * - SEA, TW: 480 (UTC+8, SGT와 TST)
   */
  protected abstract readonly timezoneOffset: number;

  /**
   * 날짜를 게임 지역 시각 기준의 `YYYY-MM-DD` 로 바꾼다.
   *
   * @param date - `Date` 객체, `'YYYY-MM-DD'` 문자열, 또는 `'today'`
   */
  protected formatDate(date: Date | NexonDate | 'today' | string): NexonDate {
    return toNexonDate(date, this.timezoneOffset);
  }
}

/** @deprecated 이름이 `AbstractMapleBaseClient` 로 바뀌었다. */
export const AbstractMapleStoryBaseClient = AbstractMapleBaseClient;
