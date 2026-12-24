import type {
  Union,
  UnionArtifact,
  UnionArtifactPreset,
  UnionArtifactPresetCrystal,
  UnionChampion,
  UnionRaider,
} from '../../../src/games/maplestory/union/types.js';

export const unionFixture: Union = {
  date: '2024-01-15T00:00+09:00',
  union_level: 8500,
  union_grade: '그랜드 마스터 유니온 2',
  union_artifact_level: 10,
  union_artifact_exp: 500,
  union_artifact_point: 30,
};

/**
 * GET /maplestory/v1/user/union 중 2026년 12월 17일 점검 이후 데이터.
 * 포털 스펙 설명대로 보유 아티팩트 포인트가 null 이다.
 */
export const unionAfterArtifactPointRetiredFixture: Union = {
  ...unionFixture,
  date: '2026-12-23T00:00+09:00',
  union_artifact_point: null,
};

/** GET /maplestory/v1/user/union-raider 응답. 포털 스펙 스키마로 합성했다. */
export const unionRaiderFixture: UnionRaider = {
  date: '2023-12-21T00:00+09:00',
  union_raider_stat: ['공격력 +10'],
  union_state_stat: ['공격력 +10'],
  union_state_stat_preset: [
    {
      preset_no: 1,
      union_state_stat: ['공격력 +10'],
    },
  ],
  union_max_point: 1,
  union_occupied_stat: ['공격력 +10'],
  union_inner_stat: [
    {
      stat_field_id: '0',
      stat_field_effect: '공격력 +10',
    },
  ],
  union_block: [
    {
      block_type: '마법사',
      block_class: '아크메이지(불,독)',
      block_level: '10',
      block_control_point: {
        x: 1,
        y: 1,
      },
      block_position: [
        {
          x: 1,
          y: 1,
        },
      ],
    },
    // 공격대에 배치하지 않은 블록
    {
      block_type: '전사',
      block_class: '히어로',
      block_level: '200',
      block_control_point: {
        x: 0,
        y: 0,
      },
      block_position: null,
    },
  ],
  use_preset_no: 1,
  union_raider_preset_1: {
    union_raider_stat: ['공격력 +10'],
    union_occupied_stat: ['공격력 +10'],
    union_inner_stat: [
      {
        stat_field_id: '0',
        stat_field_effect: '공격력 +10',
      },
    ],
    union_block: [
      {
        block_type: '마법사',
        block_class: '아크메이지(불,독)',
        block_level: '10',
        block_control_point: {
          x: 1,
          y: 1,
        },
        block_position: [
          {
            x: 1,
            y: 1,
          },
        ],
      },
    ],
  },
  union_raider_preset_2: {
    union_raider_stat: ['공격력 +10'],
    union_occupied_stat: ['공격력 +10'],
    union_inner_stat: [
      {
        stat_field_id: '0',
        stat_field_effect: '공격력 +10',
      },
    ],
    union_block: [
      {
        block_type: '마법사',
        block_class: '아크메이지(불,독)',
        block_level: '10',
        block_control_point: {
          x: 1,
          y: 1,
        },
        block_position: [
          {
            x: 1,
            y: 1,
          },
        ],
      },
    ],
  },
  union_raider_preset_3: {
    union_raider_stat: ['공격력 +10'],
    union_occupied_stat: ['공격력 +10'],
    union_inner_stat: [
      {
        stat_field_id: '0',
        stat_field_effect: '공격력 +10',
      },
    ],
    union_block: [
      {
        block_type: '마법사',
        block_class: '아크메이지(불,독)',
        block_level: '10',
        block_control_point: {
          x: 1,
          y: 1,
        },
        block_position: [
          {
            x: 1,
            y: 1,
          },
        ],
      },
    ],
  },
  union_raider_preset_4: {
    union_raider_stat: ['공격력 +10'],
    union_occupied_stat: ['공격력 +10'],
    union_inner_stat: [
      {
        stat_field_id: '0',
        stat_field_effect: '공격력 +10',
      },
    ],
    union_block: [
      {
        block_type: '마법사',
        block_class: '아크메이지(불,독)',
        block_level: '10',
        block_control_point: {
          x: 1,
          y: 1,
        },
        block_position: [
          {
            x: 1,
            y: 1,
          },
        ],
      },
    ],
  },
  // 비어 있는 프리셋. 포털 스펙에는 null 표기가 없고 SDK 타입이 받는 경우다
  union_raider_preset_5: null,
};

/** 아티팩트 프리셋의 크리스탈. 포털 스펙에 예시 값이 없어 타입에 맞춰 합성했다 */
const unionArtifactPresetCrystalFixture: UnionArtifactPresetCrystal = {
  name: '샘플 아티팩트 크리스탈',
  level: 10,
  crystal_option_name_1: '샘플 아티팩트 크리스탈 첫 번째 옵션',
  crystal_option_name_2: '샘플 아티팩트 크리스탈 두 번째 옵션',
  crystal_option_name_3: '샘플 아티팩트 크리스탈 세 번째 옵션',
};

/** 아티팩트 프리셋 한 개 */
const unionArtifactPresetFixture: UnionArtifactPreset = {
  union_artifact_effect: [
    {
      name: '샘플 아티팩트 효과',
      level: 10,
    },
  ],
  union_artifact_crystal: [unionArtifactPresetCrystalFixture],
  union_artifact_remain_ap: 1,
};

/** GET /maplestory/v1/user/union-artifact 응답. 포털 스펙 스키마로 합성했다. */
export const unionArtifactFixture: UnionArtifact = {
  date: '2023-12-21T00:00+09:00',
  union_artifact_effect: [
    {
      name: '샘플 아티팩트 효과',
      level: 10,
    },
  ],
  union_artifact_crystal: [
    {
      name: '샘플 아티팩트 크리스탈',
      validity_flag: '1',
      date_expire: '2023-12-21T17:28+09:00',
      level: 10,
      crystal_option_name_1: '샘플 아티팩트 크리스탈 첫 번째 옵션',
      crystal_option_name_2: '샘플 아티팩트 크리스탈 두 번째 옵션',
      crystal_option_name_3: '샘플 아티팩트 크리스탈 세 번째 옵션',
    },
  ],
  union_artifact_remain_ap: 1,
  use_preset_no: 1,
  union_artifact_preset_1: unionArtifactPresetFixture,
  union_artifact_preset_2: unionArtifactPresetFixture,
  union_artifact_preset_3: null,
};

/**
 * GET /maplestory/v1/user/union-artifact 중 2026년 12월 17일 점검 이후 데이터.
 * 포털 스펙 설명대로 크리스탈의 validity_flag 와 date_expire 가 null 이다.
 * 프리셋 필드의 null 은 스펙에 없고, SDK 타입이 허용하는 경우를 다루려고 넣었다.
 */
export const unionArtifactAfterCrystalFieldsRetiredFixture: UnionArtifact = {
  ...unionArtifactFixture,
  date: '2026-12-23T00:00+09:00',
  union_artifact_crystal: [
    {
      name: '샘플 아티팩트 크리스탈',
      validity_flag: null,
      date_expire: null,
      level: 10,
      crystal_option_name_1: '샘플 아티팩트 크리스탈 첫 번째 옵션',
      crystal_option_name_2: '샘플 아티팩트 크리스탈 두 번째 옵션',
      crystal_option_name_3: '샘플 아티팩트 크리스탈 세 번째 옵션',
    },
  ],
  use_preset_no: null,
  union_artifact_preset_1: null,
  union_artifact_preset_2: null,
  union_artifact_preset_3: null,
};

/**
 * 잔여 아티팩트 AP 정보가 없는 캐릭터의 응답.
 * 이 null 은 포털 스펙에 없고 실 API 로도 직접 확인하지 못했다. 공개된 다른 라이브러리의 실제 응답 기록을 따랐다.
 */
export const unionArtifactNoRemainApFixture: UnionArtifact = {
  ...unionArtifactFixture,
  union_artifact_remain_ap: null,
};

/** GET /maplestory/v1/user/union-champion 응답. 포털 스펙 스키마로 합성했다. */
export const unionChampionFixture: UnionChampion = {
  date: '2023-12-21T00:00+09:00',
  union_champion: [
    {
      champion_name: '샘플 유니온 챔피언 캐릭터',
      champion_slot: 1,
      champion_grade: '레전드리',
      champion_class: '아크메이지(불,독)',
      champion_badge_info: [
        {
          stat: '공격력 +10',
        },
      ],
    },
  ],
  champion_badge_total_info: [
    {
      stat: '공격력 +10',
    },
  ],
};
