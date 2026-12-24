import { http, HttpResponse } from 'msw';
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

const BASE = 'https://open.api.nexon.com/mabinogi/v1';

/**
 * 던전 보상 요청의 쿼리를 스펙(59.yaml)의 필수 조건으로 확인한다.
 *
 * `ocid` 와 `count` 는 필수이고 `date` 와 `cursor` 중 하나 이상이 있어야 한다.
 * SDK가 파라미터를 빠뜨리면 400 이 돌아가 테스트가 실패한다.
 */
function dungeonRewardQuery(request: Request): URLSearchParams | undefined {
  const query = new URL(request.url).searchParams;
  const hasRequired = Boolean(query.get('ocid')) && Boolean(query.get('count'));
  const hasDateOrCursor = Boolean(query.get('date')) || Boolean(query.get('cursor'));
  return hasRequired && hasDateOrCursor ? query : undefined;
}

function missingParameter(): Response {
  return HttpResponse.json(
    { error: { name: 'OPENAPI00004', message: 'Please input valid parameter' } },
    { status: 400 },
  );
}

export const mabinogiHandlers = [
  http.get(`${BASE}/npcshop/list`, () => HttpResponse.json(mabinogiNpcShopFixture)),
  http.get(`${BASE}/auction/list`, ({ request }) => {
    const cursor = new URL(request.url).searchParams.get('cursor');
    return HttpResponse.json(
      cursor === mabinogiAuctionListFixture.next_cursor
        ? { auction_item: [], next_cursor: null }
        : mabinogiAuctionListFixture,
    );
  }),
  http.get(`${BASE}/auction/history`, () => HttpResponse.json(mabinogiAuctionHistoryFixture)),
  http.get(`${BASE}/auction/keyword-search`, () => HttpResponse.json(mabinogiAuctionListFixture)),
  http.get(`${BASE}/character/list`, () => HttpResponse.json(mabinogiCharacterListFixture)),
  http.get(`${BASE}/history/dungeon-reward`, ({ request }) => {
    const query = dungeonRewardQuery(request);
    if (!query) return missingParameter();
    return HttpResponse.json(
      query.get('cursor') === mabinogiDungeonRewardFixture.next_cursor
        ? mabinogiDungeonRewardLastPageFixture
        : mabinogiDungeonRewardFixture,
    );
  }),
  http.get(`${BASE}/history/dungeon-shared-reward`, ({ request }) =>
    dungeonRewardQuery(request)
      ? HttpResponse.json(mabinogiDungeonSharedRewardFixture)
      : missingParameter(),
  ),
  http.get(`${BASE}/horn-bugle-world/history`, () =>
    HttpResponse.json(mabinogiHornBugleWorldFixture),
  ),
];
