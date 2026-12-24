// GET /maplestorysea/v1/user/union

/** 유니온 레벨과 등급, 아티팩트 레벨과 포인트. `client.maplestorySEA.union.getUnion()` 의 응답이다. */
export interface SEAUnion {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 유니온 레벨 */
  readonly union_level: number;
  /** 유니온 등급 이름 */
  readonly union_grade: string;
  /** 아티팩트 레벨 */
  readonly union_artifact_level: number;
  /** 보유 아티팩트 경험치 */
  readonly union_artifact_exp: number;
  /** 보유 아티팩트 포인트 */
  readonly union_artifact_point: number;
}

// GET /maplestorysea/v1/user/union-raider

/** 유니온 공격대 배치 안쪽 8구역 중 한 구역의 점령 효과. */
export interface SEAUnionInnerStat {
  /** 구역 위치. 11시 방향부터 시계 방향으로 "0"~"7" (문자열로 오는 숫자) */
  readonly stat_field_id: string;
  /** 이 구역을 점령했을 때의 효과 */
  readonly stat_field_effect: string;
}

/**
 * 유니온 공격대 배치에서 한 칸의 좌표.
 *
 * 중앙 4칸 중 오른쪽 아래 칸이 `x: 0, y: 0` 이다.
 * 오른쪽으로 한 칸 갈 때마다 x가 1씩, 위로 한 칸 갈 때마다 y가 1씩 커진다.
 */
export interface SEAUnionBlockPosition {
  /** 가로 좌표. 오른쪽으로 갈수록 커진다 */
  readonly x: number;
  /** 세로 좌표. 위로 갈수록 커진다 */
  readonly y: number;
}

/** 유니온 공격대에 배치하는 블록 하나. */
export interface SEAUnionBlock {
  /** 블록 모양. 포털 표기는 Warrior(전사), Magician(마법사), Bowman(궁수), Thief(도적), Pirate(해적), Maple M(메이플스토리M), Hybrid(하이브리드) */
  readonly block_type: string;
  /** 블록에 해당하는 캐릭터의 직업. 직업 정보가 없으면 null */
  readonly block_class: string | null;
  /** 블록에 해당하는 캐릭터의 레벨 (문자열로 오는 숫자) */
  readonly block_level: string;
  /** 블록의 기준점이 놓인 좌표 */
  readonly block_control_point: SEAUnionBlockPosition;
  /** 블록이 차지한 칸의 좌표 목록. 배치하지 않은 블록이면 null */
  readonly block_position: SEAUnionBlockPosition[] | null;
}

/** 유니온 공격대 프리셋 하나에 저장한 배치와 효과. */
export interface SEAUnionRaiderPreset {
  /** 유니온 공격대원 효과 문구 목록 */
  readonly union_raider_stat: readonly string[];
  /** 유니온 공격대 점령 효과 문구 목록 */
  readonly union_occupied_stat: readonly string[];
  /** 공격대 배치 안쪽 8구역의 점령 효과 */
  readonly union_inner_stat: readonly SEAUnionInnerStat[];
  /** 유니온 블록 목록 */
  readonly union_block: readonly SEAUnionBlock[];
}

/** 유니온 공격대 배치와 효과. `client.maplestorySEA.union.getRaider()` 의 응답이다. */
export interface SEAUnionRaider {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 유니온 공격대원 효과 문구 목록 */
  readonly union_raider_stat: readonly string[];
  /** 유니온 공격대 점령 효과 문구 목록 */
  readonly union_occupied_stat: readonly string[];
  /** 공격대 배치 안쪽 8구역의 점령 효과 */
  readonly union_inner_stat: readonly SEAUnionInnerStat[];
  /** 유니온 블록 목록 */
  readonly union_block: readonly SEAUnionBlock[];
  /** 적용 중인 유니온 공격대 프리셋 번호 */
  readonly use_preset_no: number;
  /** 유니온 공격대 프리셋 1번. 값이 없으면 null */
  readonly union_raider_preset_1: SEAUnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 2번. 값이 없으면 null */
  readonly union_raider_preset_2: SEAUnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 3번. 값이 없으면 null */
  readonly union_raider_preset_3: SEAUnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 4번. 값이 없으면 null */
  readonly union_raider_preset_4: SEAUnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 5번. 값이 없으면 null */
  readonly union_raider_preset_5: SEAUnionRaiderPreset | null;
}

// GET /maplestorysea/v1/user/union-artifact

/** 유니온 아티팩트 효과 하나. */
export interface SEAUnionArtifactEffect {
  /** 아티팩트 효과 이름 */
  readonly name: string;
  /** 아티팩트 효과 레벨 */
  readonly level: number;
}

/** 유니온 아티팩트 크리스탈 하나. */
export interface SEAUnionArtifactCrystal {
  /** 아티팩트 크리스탈 이름 */
  readonly name: string;
  /** 능력치 유효 여부 ("0": 유효, "1": 유효하지 않음) */
  readonly validity_flag: string;
  /** 능력치 유효 기간 (싱가포르 시간). 값이 없으면 null */
  readonly date_expire: string | null;
  /** 아티팩트 크리스탈 등급 */
  readonly level: number;
  /** 아티팩트 크리스탈의 첫 번째 옵션 이름 */
  readonly crystal_option_name_1: string;
  /** 아티팩트 크리스탈의 두 번째 옵션 이름 */
  readonly crystal_option_name_2: string;
  /** 아티팩트 크리스탈의 세 번째 옵션 이름 */
  readonly crystal_option_name_3: string;
}

/** 유니온 아티팩트의 효과와 크리스탈. `client.maplestorySEA.union.getArtifact()` 의 응답이다. */
export interface SEAUnionArtifact {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 아티팩트 효과 목록 */
  readonly union_artifact_effect: readonly SEAUnionArtifactEffect[];
  /** 아티팩트 크리스탈 목록 */
  readonly union_artifact_crystal: readonly SEAUnionArtifactCrystal[];
  /** 남은 아티팩트 AP. 값이 없으면 null */
  readonly union_artifact_remain_ap: number | null;
}

// GET /maplestorysea/v1/user/union-champion

/** 유니온 챔피언 휘장 효과 하나. */
export interface SEAUnionChampionBadgeInfo {
  /** 휘장 효과 문구 */
  readonly stat: string;
}

/** 유니온 챔피언으로 지정한 캐릭터 하나. */
export interface SEAUnionChampionInfo {
  /** 챔피언 캐릭터 이름 */
  readonly champion_name: string;
  /** 챔피언 슬롯 번호 */
  readonly champion_slot: number;
  /** 챔피언 등급 */
  readonly champion_grade: string;
  /** 챔피언 캐릭터의 직업 */
  readonly champion_class: string;
  /** 이 챔피언의 휘장 효과 목록 */
  readonly champion_badge_info: readonly SEAUnionChampionBadgeInfo[];
}

/** 유니온 챔피언 목록과 휘장 효과. `client.maplestorySEA.union.getChampion()` 의 응답이다. */
export interface SEAUnionChampion {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 유니온 챔피언 목록 */
  readonly union_champion: readonly SEAUnionChampionInfo[];
  /** 챔피언 휘장 효과 전체 목록 */
  readonly champion_badge_total_info: readonly SEAUnionChampionBadgeInfo[];
}
