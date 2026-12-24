import type { GuildId } from '../../_base/maple-base-types.js';

// GET /maplestorym/v1/guild/id

/** 길드 식별자 조회의 넥슨 응답. `client.maplestorym.guild.getId()` 는 이 안의 `oguild_id` 만 돌려준다. */
export interface MGuildIdResponse {
  /** 길드 식별자 */
  readonly oguild_id: GuildId;
}

/** 메이플스토리M 월드 이름. 목록에 없는 새 월드도 문자열로 넣을 수 있다. */
export type MWorldName =
  | '아케인'
  | '크로아'
  | '엘리시움'
  | '루나'
  | '스카니아'
  | '유니온'
  | '제니스'
  | '챌린저스'
  | (string & {});

// GET /maplestorym/v1/guild/basic

/** 길드 스킬 하나. `MGuildBasic.guild_skill` 에 담긴다. */
export interface MGuildSkill {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 스킬 옵션 */
  readonly skill_option: string;
  /** 스킬 아이콘 주소 */
  readonly skill_icon: string;
}

/** 길드원의 길드 개인 스킬 하나. `MGuildMember.guild_personal_skill` 에 담긴다. */
export interface MGuildPersonalSkill {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 스킬 옵션 */
  readonly skill_option: string;
  /** 스킬 아이콘 주소 */
  readonly skill_icon: string;
}

/** 길드원 한 명. `MGuildBasic.guild_member` 에 담긴다. */
export interface MGuildMember {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 길드 활동량 */
  readonly guild_activity: number;
  /** 길드 개인 스킬 목록 */
  readonly guild_personal_skill: MGuildPersonalSkill[];
}

/** 길드 시설물 하나. `MGuildBasic.guild_building` 에 담긴다. */
export interface MGuildBuilding {
  /** 시설물 이름 */
  readonly building_name: string;
  /** 시설물 레벨 */
  readonly building_level: number;
}

/** 길드 어빌리티 하나. `MGuildBasic.guild_ability` 에 담긴다. */
export interface MGuildAbility {
  /** 어빌리티 차수 */
  readonly ability_no: number;
  /** 어빌리티 이름 */
  readonly ability_name: string;
  /** 어빌리티 레벨 */
  readonly ability_level: number;
  /** 어빌리티 옵션 */
  readonly ability_option: string;
  /** 어빌리티 아이콘 주소 */
  readonly ability_icon: string;
}

/** 길드 기본 정보. `client.maplestorym.guild.getBasic()` 의 응답이다. */
export interface MGuildBasic {
  /** 길드 이름 */
  readonly guild_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 길드 레벨 */
  readonly guild_level: number;
  /** 길드 생성일. 포털 스펙에 적힌 이름이지만 실제 응답에는 없다 (2026-11-24 실측). `guild_create_date` 를 읽는다 */
  readonly world_create_date?: string | undefined;
  /** 길드 생성일. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `world_create_date` 로 적혀 있다 */
  readonly guild_create_date?: string | undefined;
  /** 길드 키워드 목록 */
  readonly guild_keyword: string[];
  /** 길드 마크 아이콘 주소 */
  readonly guild_mark_icon: string;
  /** 길드 마스터의 캐릭터 이름 */
  readonly guild_master_name: string;
  /** 길드원 수 */
  readonly guild_member_count: number;
  /** 길드원 목록 */
  readonly guild_member: MGuildMember[];
  /** 길드 시설물 목록 */
  readonly guild_building: MGuildBuilding[];
  /** 길드 스킬 목록 */
  readonly guild_skill: MGuildSkill[];
  /** 길드 어빌리티 목록 */
  readonly guild_ability: MGuildAbility[];
}
