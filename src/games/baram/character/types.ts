// GET /baram/v1/character/basic

/**
 * 캐릭터 기본 정보. `client.baram.character.getBasic()` 의 응답이다.
 *
 * 버프나 아이템 사용 등으로 적용된 효과 때문에 경험치나 레벨이 게임 내 데이터와 다를 수 있다.
 */
export interface BaramCharacterBasic {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 캐릭터 생성 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly character_date_create: string;
  /** 캐릭터 생성 타입 이름 */
  readonly character_create_type_name: string;
  /** 직업 이름 */
  readonly character_class_name: string;
  /** 국가 이름 */
  readonly character_nation_name: string;
  /** 성별 */
  readonly character_gender: string;
  /** 경험치 */
  readonly character_exp: number;
  /** 캐릭터 레벨 */
  readonly character_level: number;
}

// GET /baram/v1/character/title

/** 보유 칭호 한 개 */
export interface BaramTitle {
  /** 칭호 이름. 필드 이름은 `id` 지만 포털 스펙은 칭호 이름으로 설명한다. */
  readonly title_id: string;
  /**
   * 칭호 만료 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`). 만료가 없는 칭호는 null일 수 있다.
   * 포털 스펙에는 null 표기가 없고, 실제로 null이 오는지는 확인하지 못했다.
   */
  readonly date_expire: string | null;
}

/** 캐릭터가 보유한 칭호. `client.baram.character.getTitle()` 의 응답이다. */
export interface BaramCharacterTitle {
  /** 보유 칭호 목록 */
  readonly title: readonly BaramTitle[];
}

// GET /baram/v1/character/title-equipment

/** 장착 칭호 한 개 */
export interface BaramTitleEquipment {
  /** 장착 칭호 이름. 필드 이름은 `id` 지만 포털 스펙은 칭호 이름으로 설명한다. */
  readonly title_id: string;
  /**
   * 장착 칭호 만료 시각 (UTC). 만료가 없는 칭호는 null일 수 있다.
   * 포털 스펙에는 null 표기가 없고, 실제로 null이 오는지는 확인하지 못했다.
   */
  readonly date_expire: string | null;
}

/** 캐릭터가 장착한 칭호. `client.baram.character.getTitleEquipment()` 의 응답이다. */
export interface BaramCharacterTitleEquipment {
  /** 장착 칭호 목록 */
  readonly title_equipment: readonly BaramTitleEquipment[];
}

// GET /baram/v1/character/item-equipment

/** 장착 슬롯 하나와 그 자리의 아이템 */
export interface BaramItemEquipment {
  /** 장착 아이템 이름. 필드 이름은 `id` 지만 포털 스펙은 아이템 이름으로 설명한다. 빈 슬롯이면 null */
  readonly item_id: string | null;
  /** 장착 슬롯 이름 */
  readonly item_equipment_slot_name: string;
}

/** 캐릭터가 장착한 아이템. `client.baram.character.getItemEquipment()` 의 응답이다. */
export interface BaramCharacterItemEquipment {
  /** 슬롯별 장착 아이템 */
  readonly item_equipment: readonly BaramItemEquipment[];
}

// GET /baram/v1/character/stat

/** 능력치 한 개 */
export interface BaramStat {
  /** 능력치 이름 */
  readonly stat_name: string;
  /** 능력치 값. 숫자가 아닌 문자열로 온다. */
  readonly stat_value: string;
}

/** 캐릭터 능력치. `client.baram.character.getStat()` 의 응답이다. */
export interface BaramCharacterStat {
  /** 능력치 목록 */
  readonly stat: readonly BaramStat[];
}

// GET /baram/v1/character/guild

/** 캐릭터가 가입한 문파. `client.baram.character.getGuild()` 의 응답이다. */
export interface BaramCharacterGuild {
  /** 가입한 문파 이름. 문파에 가입하지 않은 캐릭터는 null일 수 있다. */
  readonly guild_name: string | null;
}
