import type { KartriderOUID } from '../types.js';

// GET /kartrush/v1/id

/** 라이더명으로 찾은 계정 후보 한 개 */
export interface KartriderOuidInfo {
  /** 계정 식별자. 라이더 프로필이나 장착 칭호를 조회할 때 쓴다. */
  readonly ouid: KartriderOUID;
  /** 라이더 계정 생성 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly racer_date_create: string;
  /** 라이더 레벨. 포털 스펙에는 문자열로 적혀 있지만 실제 응답은 숫자다 (2026-11-24 실측). */
  readonly racer_level: number;
}

/** 라이더명으로 찾은 계정 후보. `client.kartrider.getOuidInfo()` 의 응답이다. */
export interface KartriderOuidLookup {
  /** 같은 라이더명으로 찾은 계정 후보. 레벨과 생성 시각을 보고 원하는 계정을 고른다. */
  readonly ouid_info: readonly KartriderOuidInfo[];
}

// GET /kartrush/v1/user/basic

/** 라이더 기본 정보. `client.kartrider.user.getBasic()` 의 응답이다. */
export interface KartriderUserBasic {
  /** 라이더명 */
  readonly racer_name: string;
  /** 라이더 계정 생성 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly racer_date_create: string;
  /** 마지막 로그인 시각 (UTC) */
  readonly racer_date_last_login: string;
  /** 마지막 로그아웃 시각 (UTC) */
  readonly racer_date_last_logout: string;
  /** 라이더 레벨 */
  readonly racer_level: number;
}

// GET /kartrush/v1/user/title-equipment

/** 장착 칭호 한 개 */
export interface KartriderTitleEquipment {
  /** 장착 칭호 이름. 칭호를 장착하지 않았으면 null */
  readonly title_name: string | null;
}

/** 라이더가 장착한 칭호. `client.kartrider.user.getTitleEquipment()` 의 응답이다. */
export interface KartriderUserTitleEquipment {
  /** 장착 칭호 목록 */
  readonly title_equipment: readonly KartriderTitleEquipment[];
}
