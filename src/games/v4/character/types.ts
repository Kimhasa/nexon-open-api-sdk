// GET /v4/v1/character/basic

/** 캐릭터 기본 정보. `client.v4.character.getBasic()` 의 응답이다. */
export interface V4CharacterBasic {
  /** 서버 이름 */
  readonly server_name: string;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 캐릭터 생성일 (UTC, 예: `"2023-12-14T00:00:00Z"`). 날짜 단위라 시, 분, 초는 항상 0이다. */
  readonly character_date_create: string;
  /** 캐릭터 생성 타입. 문자열 `"0"` 은 일반 캐릭터, `"1"` 은 점핑 캐릭터다. 값이 없으면 null */
  readonly character_create_type: string | null;
  /** 마지막으로 접속한 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`) */
  readonly character_date_last_login: string;
  /** 마지막으로 접속을 종료한 시각 (UTC) */
  readonly character_date_last_logout: string;
  /** 직업 이름 */
  readonly character_class_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
}

// GET /v4/v1/character/honor

/** 보유 명예 한 개 */
export interface V4Honor {
  /** 명예 타입 이름 */
  readonly honor_type_name: string;
  /** 명예 이름 */
  readonly honor_name: string;
  /**
   * 명예 만료 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`). 만료가 없는 명예는 null일 수 있다.
   * 포털 스펙에는 null 표기가 없고, 실제로 null이 오는지는 확인하지 못했다.
   */
  readonly date_expire: string | null;
}

/** 캐릭터가 보유한 명예. `client.v4.character.getHonor()` 의 응답이다. */
export interface V4CharacterHonor {
  /** 보유 명예 목록 */
  readonly honor: readonly V4Honor[];
}

// GET /v4/v1/character/honor-equipment

/** 장착 명예 한 개 */
export interface V4HonorEquipment {
  /** 장착 명예 타입 이름 */
  readonly honor_type_name: string;
  /** 장착 명예 이름 */
  readonly honor_name: string;
  /**
   * 장착 명예 만료 시각 (UTC). 만료가 없는 명예는 null일 수 있다.
   * 포털 스펙에는 null 표기가 없고, 실제로 null이 오는지는 확인하지 못했다.
   */
  readonly date_expire: string | null;
}

/** 캐릭터가 장착한 명예. `client.v4.character.getHonorEquipment()` 의 응답이다. */
export interface V4CharacterHonorEquipment {
  /** 장착 명예 목록 */
  readonly honor_equipment: readonly V4HonorEquipment[];
}
