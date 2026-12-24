import type { TWCharacterHexaMatrix } from '../../../src/games/maplestory-tw/character/types.js';

export const twCharacterHexaMatrixFixture: TWCharacterHexaMatrix = {
  date: '2025-10-15T00:00+08:00',
  character_hexa_core_equipment: [
    {
      hexa_core_name: 'Fixture HEXA core',
      hexa_core_level: 1,
      hexa_core_type: 'hexa core type',
      linked_skill: [{ hexa_skill_id: 'Fixture HEXA skill' }],
    },
  ],
};

/** HEXA 코어 정보가 없는 캐릭터 */
export const twCharacterHexaMatrixWithoutCoresFixture: TWCharacterHexaMatrix = {
  ...twCharacterHexaMatrixFixture,
  character_hexa_core_equipment: null,
};
