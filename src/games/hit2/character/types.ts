// GET /hit2/v1/character/basic

/** 캐릭터 기본 정보. `client.hit2.character.getBasic()` 의 응답이다. */
export interface Hit2CharacterBasic {
  /** 서버 이름 */
  readonly server_name: string;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 캐릭터 생성일 (UTC, 예: `"2023-12-14T00:00:00Z"`). 날짜 단위라 시, 분, 초는 항상 0이다. */
  readonly character_date_create: string;
  /**
   * 마지막으로 접속한 시각 (UTC, 예: `"2023-12-14T08:28:35Z"`).
   * 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `character_last_login` 으로 적혀 있다.
   */
  readonly character_date_last_login?: string | undefined;
  /**
   * 마지막으로 접속을 종료한 시각 (UTC).
   * 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `character_last_logout` 으로 적혀 있다.
   */
  readonly character_date_last_logout?: string | undefined;
  /** 포털 스펙에 적힌 이름. 실제 응답에는 없고 `character_date_last_login` 으로 온다 (2026-11-24 실측). */
  readonly character_last_login?: string | undefined;
  /** 포털 스펙에 적힌 이름. 실제 응답에는 없고 `character_date_last_logout` 으로 온다 (2026-11-24 실측). */
  readonly character_last_logout?: string | undefined;
  /** 직업군 이름 */
  readonly character_class_group_name: string;
  /** 직업 이름 */
  readonly character_class_name: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
}
