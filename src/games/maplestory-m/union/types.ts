// GET /maplestorym/v1/user/union

/** 유니온 레벨과 등급. `client.maplestorym.union.get()` 의 응답이다. */
export interface MUnion {
  /** 유니온 레벨 */
  readonly union_level: number;
  /** 유니온 등급 */
  readonly union_grade: string;
  /** 레벨 총합 누적 효과 */
  readonly union_level_total_option: string;
  /** 유니온 등급 아이콘 주소 */
  readonly union_grade_icon: string;
}

// GET /maplestorym/v1/user/union-raider

/** 유니온 효과 하나. 공격대원 효과와 점령 효과에 함께 쓴다. */
export interface MUnionOption {
  /** 옵션 이름 */
  readonly option_name: string;
  /** 옵션 값. 문자열로 온다 */
  readonly option_value: string;
}

/** 공격대 블록이 차지한 칸 하나. `MUnionRaiderBlock.block_position` 에 담긴다. */
export interface MUnionBlockCell {
  /** 칸 번호. 블록마다 1~5개의 칸과 `position` 기준점이 온다 */
  readonly cell_no: string;
  /** 칸의 x 좌표. 문자열로 온다 */
  readonly cell_x: string;
  /** 칸의 y 좌표. 문자열로 온다 */
  readonly cell_y: string;
}

/** 전투 지도에 배치한 공격대 블록 하나. `MUnionBattleMap.union_raider` 에 담긴다. */
export interface MUnionRaiderBlock {
  /** 블록 랭크 (`"0"`: B, `"1"`: A, `"2"`: S, `"3"`: SS, `"4"`: SSS) */
  readonly block_rank: string;
  /** 블록 직업군 (`"0"`: 공통, `"1"`: 전사, `"2"`: 궁수, `"3"`: 도적, `"4"`: 마법사, `"5"`: 해적) */
  readonly block_type: string;
  /** 블록이 놓인 칸 목록. 전투 지도는 0x0부터 21x19까지 모두 440칸이다 */
  readonly block_position: MUnionBlockCell[];
}

/**
 * 전투 지도의 구역별 옵션 설정. `MUnionBattleMap.option_setting` 에 담긴다.
 *
 * 왼쪽 위가 구역 1이고, 반시계 방향으로 번호가 커져 오른쪽 위가 구역 8이다.
 */
export interface MUnionOptionSetting {
  /** 구역 1의 옵션 이름 */
  readonly option_name_1: string;
  /** 구역 2의 옵션 이름 */
  readonly option_name_2: string;
  /** 구역 3의 옵션 이름 */
  readonly option_name_3: string;
  /** 구역 4의 옵션 이름 */
  readonly option_name_4: string;
  /** 구역 5의 옵션 이름 */
  readonly option_name_5: string;
  /** 구역 6의 옵션 이름 */
  readonly option_name_6: string;
  /** 구역 7의 옵션 이름 */
  readonly option_name_7: string;
  /** 구역 8의 옵션 이름 */
  readonly option_name_8: string;
}

/** 전투 지도 프리셋 하나. `MUnionRaider.battle_map` 에 담긴다. */
export interface MUnionBattleMap {
  /** 프리셋 번호. 문자열로 온다 */
  readonly preset_no: string;
  /** 구역별 옵션 설정 */
  readonly option_setting: MUnionOptionSetting;
  /** 배치한 공격대 블록 목록 */
  readonly union_raider: MUnionRaiderBlock[];
}

/** 유니온 공격대원 효과. `client.maplestorym.union.getRaider()` 의 응답이다. */
export interface MUnionRaider {
  /**
   * 적용 중인 전투 지도 프리셋 번호.
   * @deprecated 현재 포털 스펙에서 제거된 필드다. 유니온 스탯 프리셋 번호는 `union.getStat()` 으로 조회한다.
   */
  readonly use_preset_no?: number | undefined;
  /**
   * 적용 중인 점령 효과 목록.
   * @deprecated 현재 포털 스펙에서 제거된 필드다.
   */
  readonly use_union_occupied_option?: MUnionOption[] | undefined;
  /** 적용 중인 공격대원 효과 목록 */
  readonly use_union_raider_option: MUnionOption[];
  /**
   * 프리셋별 전투 지도.
   * @deprecated 현재 포털 스펙에서 제거된 필드다.
   */
  readonly battle_map?: MUnionBattleMap[] | undefined;
}

// GET /maplestorym/v1/user/union-stat

/** 유니온 스탯 하나. 적용 중인 스탯과 프리셋 스탯에 함께 쓴다. */
export interface MUnionStatEntry {
  /** 스탯 이름 */
  readonly stat_name: string;
  /** 이 스탯에 분배한 유니온 포인트 */
  readonly stat_point: number;
  /** 스탯 값. 문자열로 온다 */
  readonly stat_value: string;
}

/** 유니온 스탯 프리셋 하나. `MUnionStat.union_stat_preset` 에 담긴다. */
export interface MUnionStatPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 이 프리셋의 유니온 스탯 목록 */
  readonly union_stat: MUnionStatEntry[];
}

/** 유니온 스탯. `client.maplestorym.union.getStat()` 의 응답이다. */
export interface MUnionStat {
  /** 적용 중인 유니온 스탯 프리셋 번호 */
  readonly use_preset_no: number;
  /** 적용 중인 유니온 스탯 목록 */
  readonly use_union_stat: MUnionStatEntry[];
  /** 프리셋별 유니온 스탯 */
  readonly union_stat_preset: MUnionStatPreset[];
}
