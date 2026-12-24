import type { GuildId, OCID } from '../_base/maple-base-types.js';

/** 대만 시간(UTC+8)으로 읽는 조회 기준일. `YYYY-MM-DD` 문자열이나 `Date` 를 넣는다. */
export type TWDate = Date | string;

/** 캐릭터 식별자 조회의 원본 응답. `client.maplestoryTW.getOcid()` 는 여기서 식별자만 꺼내 돌려준다. */
export interface TWOcidResponse {
  /** 캐릭터 식별자(ocid). 게임 콘텐츠가 바뀌면 식별자도 바뀔 수 있다 */
  readonly ocid: OCID;
}

/** 캐릭터와 유니온 조회에 넣는 값. */
export interface TWOcidDateRequest {
  /** 캐릭터 식별자. `client.maplestoryTW.getOcid()` 로 얻는다 */
  readonly ocid: OCID;
  /** 조회 기준일 (대만 시간 UTC+8). 생략하면 가장 최근 데이터(평균 15분 뒤 반영)를 조회한다 */
  readonly date?: TWDate | undefined;
}

/** 길드 조회에 넣는 값. */
export interface TWGuildIdDateRequest {
  /** 길드 식별자. `client.maplestoryTW.guild.getId()` 로 얻는다 */
  readonly oguild_id: GuildId;
  /** 조회 기준일 (대만 시간 UTC+8). 생략하면 가장 최근 데이터(평균 15분 뒤 반영)를 조회한다 */
  readonly date?: TWDate | undefined;
}
