import type { GuildId } from '../../../src/games/_base/maple-base-types.js';
import type {
  SEAGuildBasic,
  SEAGuildIdResponse,
} from '../../../src/games/maplestory-sea/guild/types.js';

// 포털 스펙의 스키마와 example로 합성한 응답이다.

export const seaGuildIdFixture = {
  oguild_id: 'sea-guild-id-test-1234' as GuildId,
} satisfies SEAGuildIdResponse;

export const seaGuildBasicFixture: SEAGuildBasic = {
  date: '2025-04-21T00:00+08:00',
  world_name: 'Aquila',
  guild_name: 'TestGuild',
  guild_level: 25,
  guild_fame: 50000,
  guild_point: 10000,
  guild_master_name: 'ExampleCharacter',
  guild_member_count: 150,
  guild_member: ['ExampleCharacter', 'Member2'],
  guild_skill: [
    {
      skill_name: 'Example Guild Skill',
      skill_description: 'skill description',
      skill_level: 5,
      skill_effect: 'skill effect',
      skill_icon: 'https://example.test/icon.png',
    },
  ],
  guild_noblesse_skill: [
    {
      skill_name: 'Example Noblesse Skill',
      skill_description: 'skill description',
      skill_level: 15,
      skill_effect: 'skill effect',
      skill_icon: 'https://example.test/icon.png',
    },
  ],
};
