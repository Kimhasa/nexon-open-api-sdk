import type { TWCharacterLinkSkill } from '../../../src/games/maplestory-tw/character/types.js';

export const twCharacterLinkSkillFixture: TWCharacterLinkSkill = {
  date: '2025-10-15T00:00+08:00',
  character_class: 'Night Lord',
  character_link_skill: [
    {
      skill_name: 'Fixture skill',
      skill_description: 'skill description',
      skill_level: 1,
      skill_effect: 'skill effect',
      skill_effect_next: null,
      skill_icon: 'https://example.com/fixture.png',
    },
  ],
  character_link_skill_preset_1: [
    {
      skill_name: 'Fixture skill',
      skill_description: 'skill description',
      skill_level: 1,
      skill_effect: 'skill effect',
      skill_icon: 'https://example.com/fixture.png',
    },
  ],
  character_link_skill_preset_2: [
    {
      skill_name: 'Fixture skill',
      skill_description: 'skill description',
      skill_level: 1,
      skill_effect: 'skill effect',
      skill_icon: 'https://example.com/fixture.png',
    },
  ],
  character_link_skill_preset_3: [
    {
      skill_name: 'Fixture skill',
      skill_description: 'skill description',
      skill_level: 1,
      skill_effect: 'skill effect',
      skill_icon: 'https://example.com/fixture.png',
    },
  ],
  character_owned_link_skill: {
    skill_name: 'Fixture skill',
    skill_description: 'skill description',
    skill_level: 1,
    skill_effect: 'skill effect',
    skill_icon: 'https://example.com/fixture.png',
  },
  character_owned_link_skill_preset_1: {
    skill_name: 'Fixture skill',
    skill_description: 'skill description',
    skill_level: 1,
    skill_effect: 'skill effect',
    skill_icon: 'https://example.com/fixture.png',
  },
  character_owned_link_skill_preset_2: {
    skill_name: 'Fixture skill',
    skill_description: 'skill description',
    skill_level: 1,
    skill_effect: 'skill effect',
    skill_icon: 'https://example.com/fixture.png',
  },
  character_owned_link_skill_preset_3: {
    skill_name: 'Fixture skill',
    skill_description: 'skill description',
    skill_level: 1,
    skill_effect: 'skill effect',
    skill_icon: 'https://example.com/fixture.png',
  },
};

/** 직업 값이 없는 응답 */
export const twCharacterLinkSkillWithoutClassFixture: TWCharacterLinkSkill = {
  ...twCharacterLinkSkillFixture,
  character_class: null,
};
