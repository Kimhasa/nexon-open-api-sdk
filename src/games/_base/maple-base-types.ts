import type { Brand } from '../../core/types/branded.js';

/**
 * 캐릭터 식별자(ocid).
 *
 * 메이플스토리 계열(KMS, M, SEA, TW)에서만 쓰는 브랜드 타입이고, `getOcid()` 로 얻는다.
 */
export type OCID = Brand<string, 'OCID'>;

/**
 * NEXON Open API가 받는 날짜 문자열 (YYYY-MM-DD).
 *
 * 메이플스토리 계열(KMS, M, SEA, TW)의 날짜 파라미터에 넣고, `toNexonDate()` 로 만든다.
 */
export type NexonDate = Brand<string, 'NexonDate'>;

/**
 * 길드 식별자(oguild_id).
 *
 * 메이플스토리 계열(KMS, M, SEA, TW)에서만 쓰는 브랜드 타입이고, `guild.getId()` 로 얻는다.
 */
export type GuildId = Brand<string, 'GuildId'>;

/** 캐릭터 식별자로 조회할 때 넣는 값. */
export interface OcidRequest {
  /** 캐릭터 식별자. `getOcid()` 로 얻는다 */
  readonly ocid: OCID;
}

/** 캐릭터 식별자와 날짜로 조회할 때 넣는 값. */
export interface OcidDateRequest {
  /** 캐릭터 식별자. `getOcid()` 로 얻는다 */
  readonly ocid: OCID;
  /**
   * 조회 기준일 (YYYY-MM-DD). 메이플스토리는 한국 시간, MapleStorySEA와 MapleStoryTaiwan은 UTC+8 기준이다.
   *
   * - 생략하면 가장 최근 데이터를 조회한다. 게임에서 바뀐 내용은 평균 15분 뒤 반영된다.
   * - 날짜를 넣으면 그날 0시부터 24시까지의 데이터를 조회한다.
   * - 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   */
  readonly date?: NexonDate | string | undefined;
}

/** 길드 식별자로 조회할 때 넣는 값. */
export interface GuildIdRequest {
  /** 길드 식별자. `guild.getId()` 로 얻는다 */
  readonly oguild_id: GuildId;
}

/** 길드 식별자와 날짜로 조회할 때 넣는 값. */
export interface GuildIdDateRequest {
  /** 길드 식별자. `guild.getId()` 로 얻는다 */
  readonly oguild_id: GuildId;
  /**
   * 조회 기준일 (YYYY-MM-DD). 메이플스토리는 한국 시간, MapleStorySEA와 MapleStoryTaiwan은 UTC+8 기준이다.
   *
   * - 생략하면 가장 최근 데이터를 조회한다. 게임에서 바뀐 내용은 평균 15분 뒤 반영된다.
   * - 날짜를 넣으면 그날 0시부터 24시까지의 데이터를 조회한다.
   * - 지난 날짜의 데이터는 다음날 오전 2시부터 조회할 수 있다.
   */
  readonly date?: NexonDate | string | undefined;
}
