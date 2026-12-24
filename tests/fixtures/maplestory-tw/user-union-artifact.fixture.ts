import type { TWUnionArtifact } from '../../../src/games/maplestory-tw/union/types.js';

export const twUnionArtifactFixture: TWUnionArtifact = {
  date: '2025-10-15T00:00+08:00',
  union_artifact_effect: [
    {
      name: 'name',
      level: 1,
    },
  ],
  union_artifact_crystal: [
    {
      name: 'name',
      validity_flag: '0',
      date_expire: '2025-10-15T17:28+08:00',
      level: 1,
      crystal_option_name_1: 'crystal option name 1',
      crystal_option_name_2: 'crystal option name 2',
      crystal_option_name_3: 'crystal option name 3',
    },
  ],
  union_artifact_remain_ap: 1,
};

/** 잔여 아티팩트 AP 값이 없는 응답 */
export const twUnionArtifactWithoutRemainApFixture: TWUnionArtifact = {
  ...twUnionArtifactFixture,
  union_artifact_remain_ap: null,
};
