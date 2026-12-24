import type { TWCharacterSkill } from '../../../src/games/maplestory-tw/character/types.js';

export const twCharacterSkillFixture: TWCharacterSkill = {
  date: '2025-10-15T00:00+08:00',
  character_class: 'Night Lord',
  character_skill_grade: '2.5',
  character_skill: [
    {
      skill_name: 'Fixture skill',
      skill_description: 'skill description',
      skill_level: 1,
      skill_effect: 'skill effect',
      skill_effect_next: 'skill effect next',
      skill_icon: 'https://example.com/fixture.png',
    },
    {
      skill_name: 'Fixture max level skill',
      skill_description: 'skill description',
      skill_level: 30,
      skill_effect: 'skill effect',
      skill_effect_next: null,
      skill_icon: 'https://example.com/fixture.png',
    },
  ],
};

/** 스킬 전직 차수 값이 없는 응답 */
export const twCharacterSkillWithoutGradeFixture: TWCharacterSkill = {
  ...twCharacterSkillFixture,
  character_skill_grade: null,
};
