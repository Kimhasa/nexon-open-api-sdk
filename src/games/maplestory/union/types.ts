// GET /maplestory/v1/user/union

/** 유니온 레벨과 등급, 아티팩트 레벨과 경험치. `client.maplestory.union.getUnion()` 의 응답이다. */
export interface Union {
  /** 조회 기준일 (KST, YYYY-MM-DDT00:00+09:00). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 유니온 레벨 */
  readonly union_level: number;
  /** 유니온 등급 이름 */
  readonly union_grade: string;
  /** 아티팩트 레벨 */
  readonly union_artifact_level: number;
  /** 보유 아티팩트 경험치 */
  readonly union_artifact_exp: number;
  /**
   * 보유 아티팩트 포인트
   * @deprecated 2026년 12월 17일 점검 이후 사용하지 않는 항목이다. 12월 17일 이전 데이터에는 그때 쌓인 값이, 이후 데이터에는 null이 온다 (포털 스펙 설명 기준, 실 API 확인 전).
   */
  readonly union_artifact_point: number | null;
}

// GET /maplestory/v1/user/union-raider

/** 유니온 공격대 배치 안쪽 8구역 중 한 구역의 점령 효과 */
export interface UnionInnerStat {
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
export interface UnionBlockPosition {
  /** 가로 좌표. 오른쪽으로 갈수록 커진다 */
  readonly x: number;
  /** 세로 좌표. 위로 갈수록 커진다 */
  readonly y: number;
}

/** 유니온 공격대에 배치하는 블록 한 개. 블록 하나가 캐릭터 하나다. */
export interface UnionBlock {
  /** 블록 모양 (전사, 마법사, 궁수, 도적, 해적, 메이플m, 하이브리드) */
  readonly block_type: string;
  /** 블록에 해당하는 캐릭터의 직업 */
  readonly block_class: string;
  /** 블록에 해당하는 캐릭터의 레벨 (문자열로 오는 숫자) */
  readonly block_level: string;
  /** 블록의 기준점이 놓인 좌표 */
  readonly block_control_point: UnionBlockPosition;
  /** 블록이 차지한 칸의 좌표 목록. 배치하지 않은 블록이면 null */
  readonly block_position: UnionBlockPosition[] | null;
}

/** 유니온 공격대 프리셋 한 개에 저장한 배치와 효과 */
export interface UnionRaiderPreset {
  /** 유니온 공격대원 효과 문구 목록 */
  readonly union_raider_stat: readonly string[];
  /** 유니온 공격대 점령 효과 문구 목록 */
  readonly union_occupied_stat: readonly string[];
  /** 공격대 배치 안쪽 8구역의 점령 효과 */
  readonly union_inner_stat: readonly UnionInnerStat[];
  /** 유니온 블록 목록 */
  readonly union_block: readonly UnionBlock[];
}

/** 유니온 공격대 배치와 효과. `client.maplestory.union.getRaider()` 의 응답이다. */
export interface UnionRaider {
  /** 조회 기준일 (KST, YYYY-MM-DDT00:00+09:00). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 유니온 공격대원 효과 문구 목록 */
  readonly union_raider_stat: readonly string[];
  /** 유니온 공격대 점령 효과 문구 목록 */
  readonly union_occupied_stat: readonly string[];
  /** 공격대 배치 안쪽 8구역의 점령 효과 */
  readonly union_inner_stat: readonly UnionInnerStat[];
  /** 유니온 블록 목록 */
  readonly union_block: readonly UnionBlock[];
  /** 적용 중인 유니온 공격대 프리셋 번호 */
  readonly use_preset_no: number;
  /** 유니온 공격대 프리셋 1번. 값이 없으면 null */
  readonly union_raider_preset_1: UnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 2번. 값이 없으면 null */
  readonly union_raider_preset_2: UnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 3번. 값이 없으면 null */
  readonly union_raider_preset_3: UnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 4번. 값이 없으면 null */
  readonly union_raider_preset_4: UnionRaiderPreset | null;
  /** 유니온 공격대 프리셋 5번. 값이 없으면 null */
  readonly union_raider_preset_5: UnionRaiderPreset | null;
  /** 적용 중인 유니온 스탯 효과 문구 목록 */
  readonly union_state_stat?: readonly string[] | undefined;
  /** 프리셋별 유니온 스탯 효과 */
  readonly union_state_stat_preset?: readonly UnionStateStatPreset[] | undefined;
  /** 총 유니온 포인트 */
  readonly union_max_point?: number | undefined;
}

/** 유니온 공격대 프리셋 한 개의 유니온 스탯 효과 */
export interface UnionStateStatPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 유니온 스탯 효과 문구 목록 */
  readonly union_state_stat: readonly string[];
}

// GET /maplestory/v1/user/union-artifact

/** 유니온 아티팩트 효과 한 개 */
export interface UnionArtifactEffect {
  /** 아티팩트 효과 이름 */
  readonly name: string;
  /** 아티팩트 효과 레벨 */
  readonly level: number;
}

/** 유니온 아티팩트 크리스탈 한 개 */
export interface UnionArtifactCrystal {
  /** 아티팩트 크리스탈 이름 */
  readonly name: string;
  /**
   * 능력치 유효 여부 ("0": 유효, "1": 유효하지 않음)
   * @deprecated 2026년 12월 17일 점검 이후 사용하지 않는 항목이다. 12월 17일 이전 데이터에는 그때 쌓인 값이, 이후 데이터에는 null이 온다 (포털 스펙 설명 기준, 실 API 확인 전).
   */
  readonly validity_flag: string | null;
  /**
   * 능력치 유효 기간 (KST). 2026년 12월 17일 이전 데이터에서만 "expired" 가 만료, null이 무제한을 뜻한다
   * @deprecated 2026년 12월 17일 점검 이후 사용하지 않는 항목이다. 이후 데이터에는 항상 null이 오므로 null을 무제한으로 읽으면 안 된다 (포털 스펙 설명 기준, 실 API 확인 전).
   */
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

/** 유니온 아티팩트 프리셋에 저장한 크리스탈 한 개 */
export interface UnionArtifactPresetCrystal {
  /** 아티팩트 크리스탈 이름 */
  readonly name: string;
  /** 아티팩트 크리스탈 등급 */
  readonly level: number;
  /** 아티팩트 크리스탈의 첫 번째 옵션 이름 */
  readonly crystal_option_name_1: string;
  /** 아티팩트 크리스탈의 두 번째 옵션 이름 */
  readonly crystal_option_name_2: string;
  /** 아티팩트 크리스탈의 세 번째 옵션 이름 */
  readonly crystal_option_name_3: string;
}

/** 유니온 아티팩트 프리셋 한 개에 저장한 효과와 크리스탈 */
export interface UnionArtifactPreset {
  /** 아티팩트 효과 목록 */
  readonly union_artifact_effect: readonly UnionArtifactEffect[];
  /** 아티팩트 크리스탈 목록 */
  readonly union_artifact_crystal: readonly UnionArtifactPresetCrystal[];
  /** 남은 아티팩트 AP */
  readonly union_artifact_remain_ap: number;
}

/** 유니온 아티팩트의 효과와 크리스탈. `client.maplestory.union.getArtifact()` 의 응답이다. */
export interface UnionArtifact {
  /** 조회 기준일 (KST, YYYY-MM-DDT00:00+09:00). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 아티팩트 효과 목록 */
  readonly union_artifact_effect: readonly UnionArtifactEffect[];
  /** 아티팩트 크리스탈 목록 */
  readonly union_artifact_crystal: readonly UnionArtifactCrystal[];
  /** 남은 아티팩트 AP. 값이 없으면 null */
  readonly union_artifact_remain_ap: number | null;
  /** 적용 중인 아티팩트 프리셋 번호. 유니온 공격대 프리셋 번호와는 다른 값이다 */
  readonly use_preset_no?: number | null | undefined;
  /** 아티팩트 프리셋 1번 */
  readonly union_artifact_preset_1?: UnionArtifactPreset | null | undefined;
  /** 아티팩트 프리셋 2번 */
  readonly union_artifact_preset_2?: UnionArtifactPreset | null | undefined;
  /** 아티팩트 프리셋 3번 */
  readonly union_artifact_preset_3?: UnionArtifactPreset | null | undefined;
}

// GET /maplestory/v1/user/union-champion

/** 유니온 챔피언 휘장 효과 한 개 */
export interface UnionChampionBadgeInfo {
  /** 휘장 효과 문구 */
  readonly stat: string;
}

/** 유니온 챔피언으로 지정한 캐릭터 한 명 */
export interface UnionChampionInfo {
  /** 챔피언 캐릭터 이름 */
  readonly champion_name: string;
  /** 챔피언 슬롯 번호 */
  readonly champion_slot: number;
  /** 챔피언 등급 */
  readonly champion_grade: string;
  /** 챔피언 캐릭터의 직업 */
  readonly champion_class: string;
  /** 이 챔피언의 휘장 효과 목록 */
  readonly champion_badge_info: readonly UnionChampionBadgeInfo[];
}

/** 유니온 챔피언 목록과 휘장 효과. `client.maplestory.union.getChampion()` 의 응답이다. */
export interface UnionChampion {
  /** 조회 기준일 (KST, YYYY-MM-DDT00:00+09:00). `date` 를 생략해 가장 최근 데이터를 조회하면 null */
  readonly date: string | null;
  /** 유니온 챔피언 목록 */
  readonly union_champion: readonly UnionChampionInfo[];
  /** 챔피언 휘장 효과 전체 목록 */
  readonly champion_badge_total_info: readonly UnionChampionBadgeInfo[];
}
