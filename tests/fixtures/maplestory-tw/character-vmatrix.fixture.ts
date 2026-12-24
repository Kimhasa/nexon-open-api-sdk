import type { TWCharacterVMatrix } from '../../../src/games/maplestory-tw/character/types.js';

export const twCharacterVMatrixFixture: TWCharacterVMatrix = {
  date: '2025-10-15T00:00+08:00',
  character_class: 'Night Lord',
  character_v_core_equipment: [
    {
      slot_id: '1',
      slot_level: 1,
      v_core_name: 'Fixture V core',
      v_core_type: 'v core type',
      v_core_level: 1,
      v_core_skill_1: 'v core skill 1',
      v_core_skill_2: 'v core skill 2',
      v_core_skill_3: 'v core skill 3',
    },
    {
      slot_id: '2',
      slot_level: 1,
      v_core_name: null,
      v_core_type: null,
      v_core_level: 1,
      v_core_skill_1: null,
      v_core_skill_2: null,
      v_core_skill_3: null,
    },
  ],
  character_v_matrix_remain_slot_upgrade_point: 1,
};

/** 직업과 잔여 매트릭스 강화 포인트 값이 없는 응답 */
export const twCharacterVMatrixWithoutPointFixture: TWCharacterVMatrix = {
  ...twCharacterVMatrixFixture,
  character_class: null,
  character_v_matrix_remain_slot_upgrade_point: null,
};
