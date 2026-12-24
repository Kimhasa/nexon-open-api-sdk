import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { _resetDeprecationWarnings } from '../../../src/core/deprecation/deprecation.js';
import { NexonAuthError } from '../../../src/core/errors/NexonAuthError.js';
import { NexonBadRequestError } from '../../../src/core/errors/NexonBadRequestError.js';
import { server } from '../../mocks/server.js';
import {
  seaCharacterPopularityFixture,
  seaCharacterStatFixture,
  seaCharacterHyperStatFixture,
  seaCharacterPropensityFixture,
  seaCharacterAbilityFixture,
  seaCharacterItemEquipmentFixture,
  seaCharacterCashItemEquipmentFixture,
  seaCharacterSymbolEquipmentFixture,
  seaCharacterSetEffectFixture,
  seaCharacterBeautyEquipmentFixture,
  seaCharacterAndroidEquipmentFixture,
  seaCharacterPetEquipmentFixture,
  seaCharacterSkillFixture,
  seaCharacterLinkSkillFixture,
  seaCharacterVMatrixFixture,
  seaCharacterHexaMatrixFixture,
  seaCharacterHexaMatrixStatFixture,
  seaCharacterDojangFixture,
} from '../../fixtures/maplestory-sea/character.fixture.js';
import {
  SEA_UNION_CHAMPION_DATE,
  seaUnionRaiderFixture,
  seaUnionArtifactFixture,
  seaUnionChampionFixture,
} from '../../fixtures/maplestory-sea/union-detail.fixture.js';
import { HttpClient } from '../../../src/core/http/HttpClient.js';
import { MapleStorySEAClient } from '../../../src/games/maplestory-sea/MapleStorySEAClient.js';
import { MapleStorySEACharacterClient } from '../../../src/games/maplestory-sea/character/MapleStorySEACharacterClient.js';
import { MapleStorySEAUnionClient } from '../../../src/games/maplestory-sea/union/MapleStorySEAUnionClient.js';
import { MapleStorySEAGuildClient } from '../../../src/games/maplestory-sea/guild/MapleStorySEAGuildClient.js';
import type { OCID } from '../../../src/games/_base/maple-base-types.js';
import { seaOcidFixture } from '../../fixtures/maplestory-sea/ocid.fixture.js';
import { seaCharacterBasicFixture } from '../../fixtures/maplestory-sea/character-basic.fixture.js';
import { seaUnionFixture } from '../../fixtures/maplestory-sea/union.fixture.js';
import {
  seaGuildIdFixture,
  seaGuildBasicFixture,
} from '../../fixtures/maplestory-sea/guild.fixture.js';

const TEST_API_KEY = 'test-api-key';
const createClient = (): MapleStorySEAClient => {
  const http = new HttpClient({ apiKey: TEST_API_KEY });
  return new MapleStorySEAClient(http);
};

const TEST_OCID = seaOcidFixture.ocid as OCID;
const TEST_GUILD_ID = seaGuildIdFixture.oguild_id;
const query = { ocid: TEST_OCID, date: '2025-04-21' };

describe('MapleStorySEAClient', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
  });
  afterEach(() => vi.useRealTimers());

  describe('lazy getters', () => {
    it('character getter는 MapleStorySEACharacterClient를 반환한다', () => {
      const client = createClient();
      expect(client.character).toBeInstanceOf(MapleStorySEACharacterClient);
    });

    it('union getter는 MapleStorySEAUnionClient를 반환한다', () => {
      const client = createClient();
      expect(client.union).toBeInstanceOf(MapleStorySEAUnionClient);
    });

    it('guild getter는 MapleStorySEAGuildClient를 반환한다', () => {
      const client = createClient();
      expect(client.guild).toBeInstanceOf(MapleStorySEAGuildClient);
    });

    it('같은 getter는 같은 인스턴스를 반환한다', () => {
      const client = createClient();
      expect(client.character).toBe(client.character);
      expect(client.union).toBe(client.union);
      expect(client.guild).toBe(client.guild);
    });
  });

  describe('getOcid', () => {
    it('캐릭터명으로 OCID를 조회한다', async () => {
      const client = createClient();
      const ocid = await client.getOcid(seaCharacterBasicFixture.character_name);
      expect(ocid).toBe(seaOcidFixture.ocid);
    });
  });

  describe('character', () => {
    it.each([
      { name: 'getPopularity', fixture: seaCharacterPopularityFixture },
      { name: 'getStat', fixture: seaCharacterStatFixture },
      { name: 'getHyperStat', fixture: seaCharacterHyperStatFixture },
      { name: 'getPropensity', fixture: seaCharacterPropensityFixture },
      { name: 'getAbility', fixture: seaCharacterAbilityFixture },
      { name: 'getItemEquipment', fixture: seaCharacterItemEquipmentFixture },
      { name: 'getCashItemEquipment', fixture: seaCharacterCashItemEquipmentFixture },
      { name: 'getSymbolEquipment', fixture: seaCharacterSymbolEquipmentFixture },
      { name: 'getSetEffect', fixture: seaCharacterSetEffectFixture },
      { name: 'getBeautyEquipment', fixture: seaCharacterBeautyEquipmentFixture },
      { name: 'getAndroidEquipment', fixture: seaCharacterAndroidEquipmentFixture },
      { name: 'getPetEquipment', fixture: seaCharacterPetEquipmentFixture },
      { name: 'getSkill', fixture: seaCharacterSkillFixture },
      { name: 'getLinkSkill', fixture: seaCharacterLinkSkillFixture },
      { name: 'getVMatrix', fixture: seaCharacterVMatrixFixture },
      { name: 'getHexaMatrix', fixture: seaCharacterHexaMatrixFixture },
      { name: 'getHexaMatrixStat', fixture: seaCharacterHexaMatrixStatFixture },
      { name: 'getDojang', fixture: seaCharacterDojangFixture },
    ] as const)('$name returns the response without shape warnings', async ({ name, fixture }) => {
      const onResponseShapeMismatch = vi.fn();
      const client = new MapleStorySEAClient(
        new HttpClient({
          apiKey: TEST_API_KEY,
          responseValidation: true,
          logger: { onResponseShapeMismatch },
        }),
      );
      const result =
        name === 'getSkill'
          ? await client.character.getSkill({ ...query, character_skill_grade: '6' })
          : await client.character[name](query);
      expect(result).toEqual(fixture);
      expect(onResponseShapeMismatch).not.toHaveBeenCalled();
    });

    it('accepts a null date for the latest character data', async () => {
      const onResponseShapeMismatch = vi.fn();
      const client = new MapleStorySEAClient(
        new HttpClient({
          apiKey: TEST_API_KEY,
          responseValidation: true,
          logger: { onResponseShapeMismatch },
        }),
      );
      const response = { ...seaCharacterBasicFixture, date: null };
      server.use(
        http.get('https://open.api.nexon.com/maplestorysea/v1/character/basic', () =>
          HttpResponse.json(response),
        ),
      );

      await expect(client.character.getBasic({ ocid: TEST_OCID })).resolves.toEqual(response);
      expect(onResponseShapeMismatch).not.toHaveBeenCalled();
    });

    it('accepts a null HEXA core list before the character unlocks HEXA', async () => {
      const onResponseShapeMismatch = vi.fn();
      const client = new MapleStorySEAClient(
        new HttpClient({
          apiKey: TEST_API_KEY,
          responseValidation: true,
          logger: { onResponseShapeMismatch },
        }),
      );
      const response: typeof seaCharacterHexaMatrixFixture = {
        date: null,
        character_hexa_core_equipment: null,
      };
      server.use(
        http.get('https://open.api.nexon.com/maplestorysea/v1/character/hexamatrix', () =>
          HttpResponse.json(response),
        ),
      );

      await expect(client.character.getHexaMatrix({ ocid: TEST_OCID })).resolves.toEqual(response);
      expect(onResponseShapeMismatch).not.toHaveBeenCalled();
    });

    it('accepts null job, node points, and skill grade in V Matrix and skill responses', async () => {
      const onResponseShapeMismatch = vi.fn();
      const client = new MapleStorySEAClient(
        new HttpClient({
          apiKey: TEST_API_KEY,
          responseValidation: true,
          logger: { onResponseShapeMismatch },
        }),
      );
      const vmatrix: typeof seaCharacterVMatrixFixture = {
        ...seaCharacterVMatrixFixture,
        character_class: null,
        character_v_matrix_remain_slot_upgrade_point: null,
      };
      const skill: typeof seaCharacterSkillFixture = {
        ...seaCharacterSkillFixture,
        character_skill_grade: null,
      };
      server.use(
        http.get('https://open.api.nexon.com/maplestorysea/v1/character/vmatrix', () =>
          HttpResponse.json(vmatrix),
        ),
        http.get('https://open.api.nexon.com/maplestorysea/v1/character/skill', () =>
          HttpResponse.json(skill),
        ),
      );

      await expect(client.character.getVMatrix(query)).resolves.toEqual(vmatrix);
      await expect(
        client.character.getSkill({ ...query, character_skill_grade: '6' }),
      ).resolves.toEqual(skill);
      expect(onResponseShapeMismatch).not.toHaveBeenCalled();
    });

    it('getBasic: 캐릭터 기본 정보를 반환한다', async () => {
      const client = createClient();
      const result = await client.character.getBasic({ ocid: TEST_OCID });

      expect(result.character_name).toBe(seaCharacterBasicFixture.character_name);
      expect(result.character_level).toBe(seaCharacterBasicFixture.character_level);
      expect(result.world_name).toBe(seaCharacterBasicFixture.world_name);
    });
  });

  describe('union', () => {
    it.each([
      { name: 'getUnion', date: query.date, fixture: seaUnionFixture },
      { name: 'getRaider', date: query.date, fixture: seaUnionRaiderFixture },
      { name: 'getArtifact', date: query.date, fixture: seaUnionArtifactFixture },
      { name: 'getChampion', date: SEA_UNION_CHAMPION_DATE, fixture: seaUnionChampionFixture },
    ] as const)(
      '$name returns the response without shape warnings',
      async ({ name, date, fixture }) => {
        const onResponseShapeMismatch = vi.fn();
        const client = new MapleStorySEAClient(
          new HttpClient({
            apiKey: TEST_API_KEY,
            responseValidation: true,
            logger: { onResponseShapeMismatch },
          }),
        );
        const result = await client.union[name]({ ...query, date });
        expect(result).toEqual(fixture);
        expect(onResponseShapeMismatch).not.toHaveBeenCalled();
      },
    );

    it('getUnion은 날짜를 생략하면 최신 유니온 정보를 반환한다', async () => {
      const client = createClient();
      const result = await client.union.getUnion({ ocid: TEST_OCID });

      expect(result).toEqual({ ...seaUnionFixture, date: null });
    });
  });

  describe('guild', () => {
    it('길드 식별자와 길드 정보를 응답 형식 경고 없이 반환한다', async () => {
      const onResponseShapeMismatch = vi.fn();
      const client = new MapleStorySEAClient(
        new HttpClient({
          apiKey: TEST_API_KEY,
          responseValidation: true,
          logger: { onResponseShapeMismatch },
        }),
      );

      const guildId = await client.guild.getId('TestGuild', 'Aquila');
      expect(guildId).toBe(seaGuildIdFixture.oguild_id);
      await expect(
        client.guild.getBasic({ oguild_id: guildId, date: query.date }),
      ).resolves.toEqual(seaGuildBasicFixture);
      // 날짜를 생략한 최신 길드 정보의 기준일은 null 이다
      await expect(client.guild.getBasic({ oguild_id: TEST_GUILD_ID })).resolves.toEqual({
        ...seaGuildBasicFixture,
        date: null,
      });
      expect(onResponseShapeMismatch).not.toHaveBeenCalled();
    });
  });

  it('reports a missing SEA response field through responseValidation', async () => {
    const onResponseShapeMismatch = vi.fn();
    const client = new MapleStorySEAClient(
      new HttpClient({
        apiKey: TEST_API_KEY,
        responseValidation: true,
        logger: { onResponseShapeMismatch },
      }),
    );
    server.use(
      http.get('https://open.api.nexon.com/maplestorysea/v1/character/popularity', () =>
        HttpResponse.json({ date: seaCharacterPopularityFixture.date }),
      ),
    );
    await expect(client.character.getPopularity(query)).resolves.toEqual({
      date: seaCharacterPopularityFixture.date,
    });
    expect(onResponseShapeMismatch).toHaveBeenCalledWith(
      expect.objectContaining({ missingKeys: ['popularity'] }),
    );
  });

  it('accepts stat responses from before mentorship was added', async () => {
    const { date, character_class, final_stat, remain_ap } = seaCharacterStatFixture;
    const response = { date, character_class, final_stat, remain_ap };
    server.use(
      http.get('https://open.api.nexon.com/maplestorysea/v1/character/stat', () =>
        HttpResponse.json(response),
      ),
    );
    const onResponseShapeMismatch = vi.fn();
    const client = new MapleStorySEAClient(
      new HttpClient({
        apiKey: TEST_API_KEY,
        responseValidation: true,
        logger: { onResponseShapeMismatch },
      }),
    );
    await expect(client.character.getStat(query)).resolves.toEqual(response);
    expect(onResponseShapeMismatch).not.toHaveBeenCalled();
  });

  it('returns cash equipment skills without a warning while the portal still lists them', async () => {
    _resetDeprecationWarnings();
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      const result = await createClient().character.getCashItemEquipment(query);
      expect(result.cash_item_equipment_base[0]?.skills).toEqual(['skill name']);
      expect(warning).not.toHaveBeenCalled();
    } finally {
      warning.mockRestore();
    }
  });

  it('preserves undocumented potential fields on class equipment and warns once', async () => {
    _resetDeprecationWarnings();
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const response = {
      ...seaCharacterItemEquipmentFixture,
      dragon_equipment: seaCharacterItemEquipmentFixture.dragon_equipment.map((item) => ({
        ...item,
        potential_option_grade: null,
      })),
    };
    server.use(
      http.get('https://open.api.nexon.com/maplestorysea/v1/character/item-equipment', () =>
        HttpResponse.json(response),
      ),
    );
    try {
      const client = createClient();
      await expect(client.character.getItemEquipment(query)).resolves.toEqual(response);
      await expect(client.character.getItemEquipment(query)).resolves.toEqual(response);
      expect(warning).toHaveBeenCalledExactlyOnceWith(
        expect.stringContaining('메카닉 장비의 잠재능력'),
      );
    } finally {
      warning.mockRestore();
    }
  });

  it('uses Singapore midnight and accepts the first character snapshot date', async () => {
    const onRequest = vi.fn();
    const client = new MapleStorySEAClient(
      new HttpClient({ apiKey: TEST_API_KEY, logger: { onRequest } }),
    );
    const ocid = TEST_OCID;
    vi.setSystemTime(new Date('2025-04-20T15:59:59.999Z'));
    await expect(client.character.getBasic({ ocid, date: '2025-04-19' })).rejects.toThrow(
      /2025-04-20.*empty data/,
    );
    await expect(client.character.getBasic({ ocid, date: '2025-04-20' })).rejects.toMatchObject({
      code: 'OPENAPI00004',
      message: expect.stringContaining('Omit date'),
    });
    expect(onRequest).not.toHaveBeenCalled();
    vi.setSystemTime(new Date('2025-04-20T16:00:00Z'));
    await client.character.getBasic({ ocid, date: '2025-04-20' });
    expect(onRequest).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ params: { ocid, date: '2025-04-20' } }),
    );
  });

  it('rejects dates before Union Champion data starts', async () => {
    await expect(
      createClient().union.getChampion({ ocid: TEST_OCID, date: '2025-12-17' }),
    ).rejects.toThrow(/2025-12-18/);
  });

  it('rejects a blank identifier before making a request', async () => {
    const onRequest = vi.fn();
    const client = new MapleStorySEAClient(
      new HttpClient({ apiKey: TEST_API_KEY, logger: { onRequest } }),
    );
    await expect(client.character.getBasic({ ocid: ' ' as OCID })).rejects.toBeInstanceOf(
      NexonBadRequestError,
    );
    expect(onRequest).not.toHaveBeenCalled();
  });

  it.each([
    'character.getBasic',
    'character.getPopularity',
    'character.getStat',
    'character.getHyperStat',
    'character.getPropensity',
    'character.getAbility',
    'character.getItemEquipment',
    'character.getCashItemEquipment',
    'character.getSymbolEquipment',
    'character.getSetEffect',
    'character.getBeautyEquipment',
    'character.getAndroidEquipment',
    'character.getPetEquipment',
    'character.getSkill',
    'character.getLinkSkill',
    'character.getVMatrix',
    'character.getHexaMatrix',
    'character.getHexaMatrixStat',
    'character.getDojang',
    'union.getUnion',
    'union.getRaider',
    'union.getArtifact',
    'union.getChampion',
    'guild.getBasic',
  ] as const)(
    '%s은 JavaScript 호출이 요청 객체나 식별자를 빠뜨려도 요청 전에 알려 준다',
    async (path) => {
      const onRequest = vi.fn();
      const client = new MapleStorySEAClient(
        new HttpClient({ apiKey: TEST_API_KEY, logger: { onRequest } }),
      );
      const [group, method] = path.split('.') as ['character' | 'union' | 'guild', string];
      const target = client[group] as unknown as Record<
        string,
        (params?: unknown) => Promise<unknown>
      >;
      const guide =
        group === 'guild'
          ? 'oguild_id 값이 비어 있거나 문자열이 아닙니다. client.maplestorySEA.guild.getId('
          : 'ocid 값이 비어 있거나 문자열이 아닙니다. client.maplestorySEA.getOcid(';

      for (const params of [undefined, null, {}]) {
        const error = await target[method]?.(params).catch((err: unknown) => err);
        expect(error).toBeInstanceOf(NexonBadRequestError);
        expect(error).toMatchObject({
          code: 'OPENAPI00004',
          message: expect.stringContaining(guide),
        });
      }
      expect(onRequest).not.toHaveBeenCalled();
    },
  );

  it('getSkill은 전직 차수가 비어 있으면 넣을 수 있는 값을 요청 전에 알려 준다', async () => {
    const error = await createClient()
      .character.getSkill({ ...query, character_skill_grade: '' })
      .catch((err: unknown) => err);
    expect(error).toBeInstanceOf(NexonBadRequestError);
    expect(error).toMatchObject({ message: expect.stringMatching(/character_skill_grade.*2\.5/) });
  });

  it('maps HTTP 403 to NexonAuthError', async () => {
    server.use(
      http.get('https://open.api.nexon.com/maplestorysea/v1/id', () =>
        HttpResponse.json(
          { error: { name: 'OPENAPI00002', message: 'Invalid API key' } },
          { status: 403 },
        ),
      ),
    );
    await expect(createClient().getOcid('ExampleCharacter')).rejects.toBeInstanceOf(NexonAuthError);
  });
});
