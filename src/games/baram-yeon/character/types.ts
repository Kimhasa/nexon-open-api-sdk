// GET /baramy/v1/character/basic

/** 캐릭터 기본 정보. `client.baramYeon.character.getBasic()` 의 응답이다. */
export interface BaramYeonCharacterBasic {
  /** 서버 이름 */
  readonly server_name: string;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 캐릭터 생성 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly character_date_create: string;
  /** 직업군 이름 */
  readonly character_class_group_name: string;
  /** 직업 이름 */
  readonly character_class_name: string;
  /** 국적 */
  readonly character_nation: string;
  /** 성별 */
  readonly character_gender: string;
  /** 경험치 */
  readonly character_exp: number;
  /** 캐릭터 레벨 */
  readonly character_level: number;
}

// GET /baramy/v1/character/title

/** 보유 칭호 한 개 */
export interface BaramYeonTitle {
  /** 칭호 타입 이름. 2022년 3월 18일 이후 획득한 칭호에만 있고, 그 이전 칭호는 null일 수 있다. */
  readonly title_type_name: string | null;
  /** 칭호 이름 */
  readonly title_name: string;
}

/** 캐릭터가 보유한 칭호. `client.baramYeon.character.getTitle()` 의 응답이다. */
export interface BaramYeonCharacterTitle {
  /** 보유 칭호 목록 */
  readonly title: readonly BaramYeonTitle[];
}

// GET /baramy/v1/character/title-equipment

/** 장착 칭호 또는 표시 칭호 한 개 */
export interface BaramYeonTitleEquipment {
  /** 장착 칭호인지 표시 칭호인지. 문자열 `"1"` 은 장착 칭호, `"2"` 는 표시 칭호다. */
  readonly title_equipment_type: string;
  /** 칭호 타입 이름. 2022년 3월 18일 이후 장착한 칭호에만 있고, 그 이전 칭호는 null일 수 있다. */
  readonly title_type_name: string | null;
  /** 칭호 이름 */
  readonly title_name: string;
}

/** 캐릭터가 장착한 칭호와 표시 중인 칭호. `client.baramYeon.character.getTitleEquipment()` 의 응답이다. */
export interface BaramYeonCharacterTitleEquipment {
  /** 장착 칭호와 표시 칭호 목록 */
  readonly title_equipment: readonly BaramYeonTitleEquipment[];
}
