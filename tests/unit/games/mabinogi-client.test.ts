import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NexonClient, NexonBadRequestError } from '../../../src/index.js';
import type {
  MabinogiAuctionItemCategory,
  MabinogiClient,
  MabinogiDungeonRewardRequest,
  MabinogiNpcName,
  MabinogiOCID,
  MabinogiServerName,
  OCID,
} from '../../../src/index.js';
import {
  mabinogiAuctionHistoryFixture,
  mabinogiAuctionListFixture,
  mabinogiCharacterListFixture,
  mabinogiDungeonRewardFixture,
  mabinogiDungeonRewardLastPageFixture,
  mabinogiDungeonSharedRewardFixture,
  mabinogiHornBugleWorldFixture,
  mabinogiNpcShopFixture,
} from '../../fixtures/mabinogi/fixtures.fixture.js';
import { server } from '../../mocks/server.js';

const onRequest = vi.fn<({ url }: { url: string }) => void>();
const onResponseShapeMismatch = vi.fn();
const ocid = 'test-ocid-0001' as MabinogiOCID;
let game: MabinogiClient;

function expectRequest(path: string, query: Record<string, string> = {}): void {
  const request = onRequest.mock.lastCall?.[0];
  expect(request).toBeDefined();
  const url = new URL(request!.url);
  expect(url.origin).toBe('https://open.api.nexon.com');
  expect(url.pathname).toBe(`/mabinogi/v1/${path}`);
  expect(Object.fromEntries(url.searchParams)).toEqual(query);
  expect(onResponseShapeMismatch).not.toHaveBeenCalled();
}

beforeEach(() => {
  onRequest.mockClear();
  onResponseShapeMismatch.mockClear();
  game = new NexonClient({
    apiKey: 'test-api-key',
    responseValidation: true,
    logger: { onRequest, onResponseShapeMismatch },
  }).mabinogi;
});

describe('MabinogiClient', () => {
  it('sub-client 인스턴스를 재사용한다', () => {
    expect(game.npcShop).toBe(game.npcShop);
    expect(game.auction).toBe(game.auction);
    expect(game.hornBugleWorld).toBe(game.hornBugleWorld);
    expect(game.character).toBe(game.character);
    expect(game.dungeon).toBe(game.dungeon);
  });

  it('NPC, 서버 및 채널로 상점 목록을 조회한다', async () => {
    await expect(
      game.npcShop.getList({ npc_name: '상인 라누', server_name: '류트', channel: 1 }),
    ).resolves.toEqual(mabinogiNpcShopFixture);
    expectRequest('npcshop/list', { npc_name: '상인 라누', server_name: '류트', channel: '1' });
  });

  it('경매장 매물을 한 페이지씩 조회하고 다음 커서를 그대로 전달한다', async () => {
    const filters = { auction_item_category: '검', item_name: '숏 소드' } as const;
    const firstPage = await game.auction.listItems(filters);
    expect(firstPage).toEqual(mabinogiAuctionListFixture);
    expectRequest('auction/list', filters);
    expect(onRequest).toHaveBeenCalledTimes(1);

    const cursor = firstPage.next_cursor!;
    await expect(game.auction.listItems({ ...filters, cursor })).resolves.toEqual({
      auction_item: [],
      next_cursor: null,
    });
    expectRequest('auction/list', { ...filters, cursor });
    expect(onRequest).toHaveBeenCalledTimes(2);
  });

  it('선택 필터를 생략할 수 있다', async () => {
    await expect(game.auction.listItems()).resolves.toEqual(mabinogiAuctionListFixture);
    expectRequest('auction/list');
    await expect(game.auction.listHistory()).resolves.toEqual(mabinogiAuctionHistoryFixture);
    expectRequest('auction/history');
  });

  it('경매장 거래 내역을 한 페이지 조회한다', async () => {
    const filters = {
      auction_item_category: '검',
      item_name: '숏 소드',
      cursor: 'history+cursor=',
    } as const;
    await expect(game.auction.listHistory(filters)).resolves.toEqual(mabinogiAuctionHistoryFixture);
    expectRequest('auction/history', filters);
  });

  it('경매장 매물을 키워드로 한 페이지 조회한다', async () => {
    const params = { keyword: '숏,소드', cursor: 'keyword+cursor=' };
    await expect(game.auction.listByKeyword(params)).resolves.toEqual(mabinogiAuctionListFixture);
    expectRequest('auction/keyword-search', params);
  });

  it('키워드 구분자는 서버가 정규화할 수 있도록 그대로 전송한다', async () => {
    const params = { keyword: '숏 + 소드' };
    await expect(game.auction.listByKeyword(params)).resolves.toEqual(mabinogiAuctionListFixture);
    expectRequest('auction/keyword-search', params);
  });

  it('서버의 거대한 외침의 뿔피리 내역을 조회한다', async () => {
    await expect(game.hornBugleWorld.getHistory('울프')).resolves.toEqual(
      mabinogiHornBugleWorldFixture,
    );
    expectRequest('horn-bugle-world/history', { server_name: '울프' });
  });

  it('내 계정의 캐릭터 목록을 조회한다', async () => {
    await expect(game.character.getList()).resolves.toEqual(mabinogiCharacterListFixture);
    expectRequest('character/list');
  });

  // 타입만 다르고 런타임 값은 같은 문자열이라, 브랜드가 섞이면 `yarn type-check` 가 알려 준다.
  it('마비노기 식별자(ocid)는 메이플스토리 OCID 와 타입이 섞이지 않는다', () => {
    const mapleOcid = 'maple-ocid' as OCID;
    const rest = { count: 10, date: '2026-12-10' };
    // @ts-expect-error 메이플스토리 OCID 는 마비노기 던전 보상 요청에 넣을 수 없다
    const request: MabinogiDungeonRewardRequest = { ...rest, ocid: mapleOcid };
    // @ts-expect-error 마비노기 식별자는 메이플스토리 OCID 자리에 넣을 수 없다
    const maple: OCID = ocid;
    expect([request.ocid, maple]).toEqual(['maple-ocid', 'test-ocid-0001']);
  });

  it('던전 개인 보상을 날짜로 조회하고 다음 커서로 마지막 페이지까지 넘긴다', async () => {
    const firstPage = await game.dungeon.listRewards({ ocid, count: 100, date: '2026-12-10' });
    expect(firstPage).toEqual(mabinogiDungeonRewardFixture);
    expectRequest('history/dungeon-reward', { ocid, count: '100', date: '2026-12-10' });
    expect(onRequest).toHaveBeenCalledTimes(1);

    const cursor = firstPage.next_cursor!;
    await expect(game.dungeon.listRewards({ ocid, count: 100, cursor })).resolves.toEqual(
      mabinogiDungeonRewardLastPageFixture,
    );
    expectRequest('history/dungeon-reward', { ocid, count: '100', cursor });
    expect(onRequest).toHaveBeenCalledTimes(2);
  });

  it('던전 공용 상자 분배 보상을 날짜 또는 커서로 한 페이지 조회한다', async () => {
    await expect(
      game.dungeon.listSharedRewards({ ocid, count: 10, date: '2026-12-10' }),
    ).resolves.toEqual(mabinogiDungeonSharedRewardFixture);
    expectRequest('history/dungeon-shared-reward', { ocid, count: '10', date: '2026-12-10' });

    await expect(
      game.dungeon.listSharedRewards({ ocid, count: 1000, cursor: 'next+cursor=' }),
    ).resolves.toEqual(mabinogiDungeonSharedRewardFixture);
    expectRequest('history/dungeon-shared-reward', {
      ocid,
      count: '1000',
      cursor: 'next+cursor=',
    });
  });

  it('던전 보상 조회에 date 와 cursor 를 함께 넣으면 둘 다 전달한다', async () => {
    const params = { ocid, count: 10, date: '2026-12-11', cursor: 'next+cursor=' };
    await expect(game.dungeon.listRewards(params)).resolves.toEqual(mabinogiDungeonRewardFixture);
    expectRequest('history/dungeon-reward', { ...params, count: '10' });
    await expect(game.dungeon.listSharedRewards(params)).resolves.toEqual(
      mabinogiDungeonSharedRewardFixture,
    );
    expectRequest('history/dungeon-shared-reward', { ...params, count: '10' });
  });

  // 스펙(59.yaml)에 미래 날짜와 "최대 2년"의 정확한 경계가 없어 SDK는 막지 않고 서버에 맡긴다.
  it('던전 보상 조회의 미래 날짜는 SDK가 막지 않는다', async () => {
    await expect(
      game.dungeon.listRewards({ ocid, count: 10, date: '2099-01-01' }),
    ).resolves.toEqual(mabinogiDungeonRewardFixture);
    expectRequest('history/dungeon-reward', { ocid, count: '10', date: '2099-01-01' });
  });

  describe.each(['listRewards', 'listSharedRewards'] as const)('dungeon.%s 입력 검증', (method) => {
    // JavaScript 호출자가 타입에 맞지 않는 값을 넣는 경우도 함께 확인한다.
    const untyped = (value: unknown): string => value as string;

    it.each<[string, MabinogiDungeonRewardRequest, RegExp]>([
      ['빈 ocid', { ocid: '' as MabinogiOCID, count: 100, date: '2026-12-10' }, /ocid.*getList/],
      ['10 미만 count', { ocid, count: 9, date: '2026-12-10' }, /count.*10 이상 1000 이하/],
      ['1000 초과 count', { ocid, count: 1001, date: '2026-12-10' }, /count.*10 이상 1000 이하/],
      ['정수가 아닌 count', { ocid, count: 10.5, date: '2026-12-10' }, /count.*정수/],
      ['date 와 cursor 가 모두 없는', { ocid, count: 100 }, /모두 없거나 비어.*하나 이상/],
      ['date 가 빈 문자열인', { ocid, count: 100, date: '' }, /모두 없거나 비어.*하나 이상/],
      ['cursor 가 공백뿐인', { ocid, count: 100, cursor: '   ' }, /모두 없거나 비어.*하나 이상/],
      [
        'date 와 cursor 가 모두 빈 문자열인',
        { ocid, count: 100, date: ' ', cursor: '' },
        /모두 없거나 비어.*하나 이상/,
      ],
      [
        'date 는 있지만 cursor 가 빈 문자열인',
        { ocid, count: 100, date: '2026-12-10', cursor: '' },
        /cursor 값이 비어.*next_cursor/,
      ],
      [
        'date 는 있지만 cursor 가 null 인',
        { ocid, count: 100, date: '2026-12-10', cursor: untyped(null) },
        /cursor 값이 비어.*next_cursor/,
      ],
      [
        'cursor 는 있지만 date 가 빈 문자열인',
        { ocid, count: 100, date: ' ', cursor: 'next+cursor=' },
        /date 값이 비어.*YYYY-MM-DD/,
      ],
      [
        'date 가 Date 객체인',
        { ocid, count: 100, date: untyped(new Date('2026-12-10T00:00:00+09:00')) },
        /date 값이 비어 있거나 문자열이 아닙니다/,
      ],
      [
        'date 에 붙임표가 없는',
        { ocid, count: 100, date: '20261210' },
        /유효한 날짜가 아닙니다.*YYYY-MM-DD/,
      ],
      [
        'date 가 날짜가 아닌 낱말인',
        { ocid, count: 100, date: 'yesterday' },
        /유효한 날짜가 아닙니다/,
      ],
      [
        'date 가 달력에 없는 날짜인',
        { ocid, count: 100, date: '2027-02-30' },
        /유효한 날짜가 아닙니다/,
      ],
      [
        'date 뒤에 시각이 붙은',
        { ocid, count: 100, date: '2026-12-10T00:00:00+09:00' },
        /유효한 날짜가 아닙니다/,
      ],
      [
        'date 가 2026-12-10 보다 이른',
        { ocid, count: 100, date: '2026-12-09' },
        /2026-12-09.*2026-12-10 이후 날짜/,
      ],
    ])('%s 요청은 보내기 전에 막는다', async (_label, params, message) => {
      const result = game.dungeon[method](params);
      await expect(result).rejects.toBeInstanceOf(NexonBadRequestError);
      await expect(result).rejects.toMatchObject({
        code: 'OPENAPI00004',
        message: expect.stringMatching(message),
      });
      expect(onRequest).not.toHaveBeenCalled();
    });
  });

  it('400 응답을 NexonBadRequestError로 분류한다', async () => {
    server.use(
      http.get('https://open.api.nexon.com/mabinogi/v1/npcshop/list', () =>
        HttpResponse.json(
          { error: { name: 'OPENAPI00004', message: 'Invalid channel' } },
          { status: 400 },
        ),
      ),
    );
    await expect(
      game.npcShop.getList({ npc_name: '델', server_name: '류트', channel: 999 }),
    ).rejects.toBeInstanceOf(NexonBadRequestError);
  });

  it('NPC, 서버 및 채널 입력을 요청 전에 검증한다', async () => {
    await expect(
      game.npcShop.getList({
        npc_name: '알 수 없음' as MabinogiNpcName,
        server_name: '류트',
        channel: 1,
      }),
    ).rejects.toThrow(/npc_name/);
    await expect(
      game.npcShop.getList({ npc_name: '델', server_name: '류트', channel: 1.5 }),
    ).rejects.toThrow(/channel/);
    await expect(game.hornBugleWorld.getHistory('' as MabinogiServerName)).rejects.toThrow(
      /server_name/,
    );
    expect(onRequest).not.toHaveBeenCalled();
  });

  it('경매장 카테고리 및 검색어 개수를 요청 전에 검증한다', async () => {
    await expect(
      game.auction.listItems({
        auction_item_category: '알 수 없음' as MabinogiAuctionItemCategory,
      }),
    ).rejects.toThrow(/auction_item_category/);
    await expect(game.auction.listByKeyword({ keyword: ' , +' })).rejects.toThrow(/keyword/);
    await expect(
      game.auction.listByKeyword({ keyword: '1,2,3,4,5,6,7,8,9,10,11' }),
    ).rejects.toThrow(/keyword/);
    expect(onRequest).not.toHaveBeenCalled();
  });
});
