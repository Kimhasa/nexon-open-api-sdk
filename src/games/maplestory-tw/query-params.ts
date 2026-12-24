import { UTC_PLUS_8_OFFSET_MINUTES, snapshotDate } from '../_base/maple-date.js';
import { assertOcid } from './input.js';
import type { TWDate, TWOcidDateRequest } from './types.js';

/**
 * 조회 기준일(date)을 확인하고 `YYYY-MM-DD` 문자열로 바꾸는 함수.
 *
 * 캐릭터, 유니온, 길드 클라이언트를 직접 만들 때 두 번째 인자로 넣을 수 있다. 생략하면 SDK 기본 변환을 쓴다.
 *
 * @param date - 메서드에 넣은 조회 기준일. 생략했으면 `undefined`
 * @param availableFrom - 그 정보의 첫 조회일 (`YYYY-MM-DD`)
 * @returns 넥슨에 보낼 날짜. `undefined` 면 날짜를 보내지 않고 최신 데이터를 조회한다
 */
export type TWFormatQueryDate = (
  date: TWDate | undefined,
  availableFrom: string,
) => string | undefined;

/** 대만 시간(UTC+8) 기준으로 조회 기준일을 바꾸고, 조회할 수 없는 날짜는 요청 전에 걸러 낸다. */
export const formatTaiwanDate: TWFormatQueryDate = (date, availableFrom) =>
  snapshotDate(date, {
    firstDate: availableFrom,
    timezoneOffset: UTC_PLUS_8_OFFSET_MINUTES,
    apiLabel: 'MapleStoryTaiwan',
    language: 'en',
  });

export function ocidDateParams(
  params: TWOcidDateRequest,
  formatDate: TWFormatQueryDate,
  availableFrom: string,
): { ocid: string; date: string | undefined } {
  assertOcid(params);
  return { ocid: params.ocid, date: formatDate(params.date, availableFrom) };
}
