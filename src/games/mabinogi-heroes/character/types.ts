import type { HeroesStatValue } from '../types.js';

// GET /heroes/v2/character/basic

/** 각성한 스킬 한 개와 사용한 각성의 돌 */
export interface HeroesSkillAwakening {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 사용한 각성의 돌 이름 */
  readonly item_name: string;
}

/** 드레스 수집 포인트 */
export interface HeroesDressPoint {
  /** 전체 드레스 수집 포인트 */
  readonly total_point: number;
  /** 아바타 수집 포인트 */
  readonly avatar_point: number;
  /** 등 부위 수집 포인트 */
  readonly back_point: number;
  /** 꼬리 부위 수집 포인트 */
  readonly tail_point: number;
  /** 오브젝트 수집 포인트 */
  readonly object_point: number;
}

/**
 * 캐릭터 기본 정보. `client.mabinogiHeroes.character.getBasic()` 의 응답이다.
 *
 * 버프나 아이템 사용 등으로 적용된 효과 때문에 경험치나 레벨이 게임 내 데이터와 다를 수 있다.
 */
export interface HeroesCharacterBasic {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 캐릭터 생성 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`). 값이 없으면 null */
  readonly character_date_create: string | null;
  /** 최근 7일 동안 접속했는지. boolean이 아닌 문자열이다 (`"true"`: 접속, `"false"`: 미접속). */
  readonly access_flag: string;
  /** 직업 이름 */
  readonly character_class_name: string;
  /** 성별 */
  readonly character_gender: string;
  /** 경험치 */
  readonly character_exp: number;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 카르제 이름. 카르제 이름을 정하지 않은 계정은 null일 수 있다 (포털 스펙에는 null 표기가 없다). */
  readonly cairde_name: string | null;
  /** 획득한 내 타이틀 개수 */
  readonly title_count: number;
  /** 내 타이틀로 획득하지 않은 ID 타이틀 개수 */
  readonly id_title_count: number;
  /** 획득한 타이틀 전체 개수 */
  readonly total_title_count: number;
  /** 타이틀로 오른 능력치 합계 */
  readonly title_stat: readonly HeroesStatValue[];
  /** 각성의 돌을 적용한 스킬 목록 */
  readonly skill_awakening: readonly HeroesSkillAwakening[];
  /** 드레스 수집 포인트. 값이 없으면 null */
  readonly dress_point: HeroesDressPoint | null;
}

// GET /heroes/v2/character/title

/** 보유한 타이틀 또는 문양 한 개 */
export interface HeroesTitle {
  /**
   * 타이틀인지 문양인지 (`"title"`: 타이틀, `"pattern"`: 문양).
   * 2023년 11월 23일 이후 획득한 것에만 값이 있고, 그 이전 것은 null일 수 있다.
   */
  readonly title_type: string | null;
  /** 타이틀 또는 문양 이름 */
  readonly title_name: string;
}

/** 캐릭터가 보유한 타이틀과 문양. `client.mabinogiHeroes.character.getTitle()` 의 응답이다. */
export interface HeroesCharacterTitle {
  /** 보유한 타이틀과 문양 목록 */
  readonly title: readonly HeroesTitle[];
}

// GET /heroes/v2/character/title-equipment

/** 장착한 타이틀 또는 문양 한 개 */
export interface HeroesTitleEquipment {
  /** 장착 위치 이름 */
  readonly title_equipment_type_name: string;
  /**
   * 타이틀인지 문양인지 (`"title"`: 타이틀, `"pattern"`: 문양).
   * 2023년 11월 23일 이후 장착한 것에만 값이 있고, 그 이전 것은 null일 수 있다.
   */
  readonly title_type: string | null;
  /** 장착한 타이틀 또는 문양 이름 */
  readonly title_name: string;
}

/** 캐릭터가 장착한 타이틀과 문양. `client.mabinogiHeroes.character.getTitleEquipment()` 의 응답이다. */
export interface HeroesCharacterTitleEquipment {
  /** 장착한 타이틀과 문양 목록 */
  readonly title_equipment: readonly HeroesTitleEquipment[];
}

// GET /heroes/v2/character/item-equipment

/** 아이템 색상. 색상 파트 1부터 5까지 나뉘어 온다. */
export interface HeroesItemColor {
  /** 색상 파트 1 */
  readonly color_1: string | null;
  /** 색상 파트 2 */
  readonly color_2: string | null;
  /** 색상 파트 3 */
  readonly color_3: string | null;
  /** 색상 파트 4 */
  readonly color_4: string | null;
  /** 색상 파트 5 */
  readonly color_5: string | null;
}

/** 아바타 하의 이너아머 색상 프리셋 */
export interface HeroesInnerArmorColor extends HeroesItemColor {
  /** 기본 색상을 적용했는지. 숫자가 아닌 문자열이다 (`"0"`: 미적용, `"1"`: 적용). */
  readonly default_color_flag: string | null;
}

/**
 * 장착 아이템의 옵션.
 *
 * 장비, 캐시, 아바타처럼 아이템 종류에 따라 해당하지 않는 옵션은 null일 수 있다.
 * 포털 스펙에는 null 표기가 없다.
 */
export interface HeroesItemEquipmentOption {
  /** 강화 단계 */
  readonly enhancement_level: number | null;
  /** 연마로 오른 능력치 */
  readonly tuning_stat: readonly HeroesStatValue[] | null;
  /** 장비에 부여된 어빌리티 이름 */
  readonly ability_name: string | null;
  /** 사용 중인 접두 인챈트 프리셋 번호. 장비를 장착하거나 게임에 다시 접속할 때 갱신된다. */
  readonly prefix_enchant_use_preset_no: number | null;
  /** 사용 중인 접미 인챈트 프리셋 번호. 장비를 장착하거나 게임에 다시 접속할 때 갱신된다. */
  readonly suffix_enchant_use_preset_no: number | null;
  /** 1번 프리셋의 접두 인챈트 이름 */
  readonly prefix_enchant_preset_1: string | null;
  /** 1번 프리셋의 접미 인챈트 이름 */
  readonly suffix_enchant_preset_1: string | null;
  /** 2번 프리셋의 접두 인챈트 이름 */
  readonly prefix_enchant_preset_2: string | null;
  /** 2번 프리셋의 접미 인챈트 이름 */
  readonly suffix_enchant_preset_2: string | null;
  /** 사용 중인 정령합성 프리셋 번호. 장비를 장착하거나 게임에 다시 접속할 때 갱신된다. */
  readonly power_infusion_use_preset_no: number | null;
  /**
   * 1번 프리셋의 정령합성 능력치. 정령합성을 하지 않은 아이템이면 null
   *
   * 포털 스펙에는 배열로 적혀 있지만 실제 응답은 능력치 하나를 담은 객체다 (2026-11-24 실측).
   */
  readonly power_infusion_preset_1: HeroesStatValue | null;
  /**
   * 2번 프리셋의 정령합성 능력치. 정령합성을 하지 않은 아이템이면 null
   *
   * 포털 스펙에는 배열로 적혀 있지만 실제 응답은 능력치 하나를 담은 객체다 (2026-11-24 실측).
   */
  readonly power_infusion_preset_2: HeroesStatValue | null;
  /** 캐시 아이템과 이너아머의 색상 */
  readonly cash_item_color: HeroesItemColor | null;
  /** 사용 중인 색상 프리셋 번호. 아바타와 아바타 하의 이너아머에 함께 적용된다. */
  readonly avatar_color_use_preset_no: number | null;
  /** 1번 프리셋의 아바타 색상 */
  readonly avatar_color_preset_1: HeroesItemColor | null;
  /** 2번 프리셋의 아바타 색상 */
  readonly avatar_color_preset_2: HeroesItemColor | null;
  /** 3번 프리셋의 아바타 색상 */
  readonly avatar_color_preset_3: HeroesItemColor | null;
  /** 4번 프리셋의 아바타 색상 */
  readonly avatar_color_preset_4: HeroesItemColor | null;
  /** 5번 프리셋의 아바타 색상 */
  readonly avatar_color_preset_5: HeroesItemColor | null;
  /** 1번 프리셋의 아바타 하의 이너아머 색상 */
  readonly avatar_inner_armor_color_preset_1: HeroesInnerArmorColor | null;
  /** 2번 프리셋의 아바타 하의 이너아머 색상 */
  readonly avatar_inner_armor_color_preset_2: HeroesInnerArmorColor | null;
  /** 3번 프리셋의 아바타 하의 이너아머 색상 */
  readonly avatar_inner_armor_color_preset_3: HeroesInnerArmorColor | null;
  /** 4번 프리셋의 아바타 하의 이너아머 색상 */
  readonly avatar_inner_armor_color_preset_4: HeroesInnerArmorColor | null;
  /** 5번 프리셋의 아바타 하의 이너아머 색상 */
  readonly avatar_inner_armor_color_preset_5: HeroesInnerArmorColor | null;
}

/** 장착 슬롯 하나와 그 자리의 아이템 */
export interface HeroesItemEquipment {
  /** 어느 소지품 창의 아이템인지 (`"Bag"`: 장착소지품, `"Cash"`: 캐시소지품) */
  readonly item_equipment_page: string;
  /** 장착 슬롯 이름 */
  readonly item_equipment_slot_name: string;
  /** 장착 아이템 이름 */
  readonly item_name: string;
  /** 아이템 옵션. 값이 없으면 null */
  readonly item_option: HeroesItemEquipmentOption | null;
}

/** 캐릭터가 장착한 아이템. `client.mabinogiHeroes.character.getItemEquipment()` 의 응답이다. */
export interface HeroesCharacterItemEquipment {
  /** 슬롯별 장착 아이템 */
  readonly item_equipment: readonly HeroesItemEquipment[];
}

// GET /heroes/v2/character/stat

/** 캐릭터 능력치. `client.mabinogiHeroes.character.getStat()` 의 응답이다. */
export interface HeroesCharacterStat {
  /** 능력치 목록 */
  readonly stat: readonly HeroesStatValue[];
}

// GET /heroes/v2/character/guild

/** 캐릭터가 가입했거나 가입 신청한 길드. `client.mabinogiHeroes.character.getGuild()` 의 응답이다. */
export interface HeroesCharacterGuild {
  /** 가입했거나 가입 신청한 길드 이름. 그런 길드가 없으면 null일 수 있다. */
  readonly guild_name: string | null;
}
