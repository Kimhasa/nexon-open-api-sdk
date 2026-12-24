import type { GuildId } from '../../_base/maple-base-types.js';

// GET /maplestory/v1/guild/id

/** 길드 식별자 조회의 원본 응답. `client.maplestory.guild.getId()` 는 여기서 식별자만 꺼내 돌려준다. */
export interface GuildIdResponse {
  /** 길드 식별자(oguild_id) */
  readonly oguild_id: GuildId;
}

/**
 * 메이플스토리 월드 이름.
 *
 * 2024년 12월 19일에 리부트는 에오스로, 리부트2는 핼리오스로 바뀌었다.
 */
export type WorldName =
  | '스카니아'
  | '베라'
  | '루나'
  | '제니스'
  | '크로아'
  | '유니온'
  | '엘리시움'
  | '이노시스'
  | '레드'
  | '오로라'
  | '아케인'
  | '노바'
  | '에오스'
  | '핼리오스'
  | '챌린저스'
  | '챌린저스2'
  | '챌린저스3'
  | '챌린저스4';

// GET /maplestory/v1/guild/basic

/** 길드 스킬 또는 노블레스 스킬 한 개 */
export interface GuildSkill {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 스킬 레벨에 따른 효과 */
  readonly skill_effect: string;
  /** 스킬 아이콘 이미지 URL */
  readonly skill_icon: string;
}

/** 길드 기본 정보. `client.maplestory.guild.getBasic()` 의 응답이다. */
export interface GuildBasic {
  /** 조회 기준일 (KST, YYYY-MM-DDT00:00+09:00). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 길드가 있는 월드 이름 */
  readonly world_name: string;
  /** 길드 이름 */
  readonly guild_name: string;
  /** 길드 레벨 */
  readonly guild_level: number;
  /** 길드 명성치 */
  readonly guild_fame: number;
  /** 길드 포인트(GP) */
  readonly guild_point: number;
  /** 길드 마스터의 캐릭터 이름 */
  readonly guild_master_name: string;
  /** 길드 캐릭터 전체 수. 길드원 수는 `guild_user_count` 다 */
  readonly guild_member_count: number;
  /** 길드원 수. 값이 없을 수 있다 */
  readonly guild_user_count?: number | undefined;
  /** 길드원 캐릭터 이름 목록 */
  readonly guild_member: readonly string[];
  /** 길드 스킬 목록 */
  readonly guild_skill: readonly GuildSkill[];
  /** 노블레스 스킬 목록 */
  readonly guild_noblesse_skill: readonly GuildSkill[];
}
