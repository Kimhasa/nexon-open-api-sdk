import type { GuildId } from '../../_base/maple-base-types.js';

/** 길드 식별자 조회에 넣을 수 있는 대만 월드 이름 목록. */
export const TW_WORLD_NAMES = [
  '艾麗亞',
  '普力特',
  '琉德',
  '優依娜',
  '愛麗西亞',
  '米特拉',
  '挑戰者',
  '殺人鯨',
  '賽蓮',
] as const;

/** 길드 식별자 조회에 넣는 대만 월드 이름. */
export type TWWorldName = (typeof TW_WORLD_NAMES)[number];

// GET /maplestorytw/v1/guild/id

/** 길드 식별자 조회의 원본 응답. `client.maplestoryTW.guild.getId()` 는 여기서 식별자만 꺼내 돌려준다. */
export interface TWGuildIdResponse {
  /**
   * 길드 식별자(oguild_id). 그 월드에 없는 길드면 넥슨이 null을 준다.
   * `guild.getId()` 는 이때 null 대신 NexonNotFoundError 를 던진다.
   */
  readonly oguild_id: GuildId | null;
}

// GET /maplestorytw/v1/guild/basic

/** 길드 스킬 또는 노블레스 스킬 하나. */
export interface TWGuildSkill {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 현재 레벨의 스킬 효과 */
  readonly skill_effect: string;
  /** 스킬 아이콘 이미지 URL */
  readonly skill_icon: string;
}

/** 길드 기본 정보. `client.maplestoryTW.guild.getBasic()` 의 응답이다. */
export interface TWGuildBasic {
  /** 조회 기준일 (대만 시간). 날짜를 생략해 최신 길드 정보를 조회하면 null */
  readonly date: string | null;
  /** 길드가 있는 월드 이름 */
  readonly world_name: string;
  /** 길드 이름 */
  readonly guild_name: string;
  /** 길드 레벨 */
  readonly guild_level: number;
  /** 길드 명성치(公會名聲值) */
  readonly guild_fame: number;
  /** 길드 포인트(GP) */
  readonly guild_point: number;
  /** 길드 마스터의 캐릭터 이름 */
  readonly guild_master_name: string;
  /** 길드원 수 */
  readonly guild_member_count: number;
  /** 길드원 캐릭터 이름 목록 */
  readonly guild_member: readonly string[];
  /** 길드 스킬 목록 */
  readonly guild_skill: readonly TWGuildSkill[];
  /** 노블레스 스킬 목록 */
  readonly guild_noblesse_skill: readonly TWGuildSkill[];
}
