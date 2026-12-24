# 마비노기

> `client.mabinogi`로 부르는 API 8개, [넥슨 공식 문서](https://openapi.nexon.com/ko/game/mabinogi/)

경매장 시세표, 채널별 NPC 상점 알림 봇, 거대한 외침의 뿔피리 소식판, 던전 보상 기록장을 만들 수 있습니다.

## 시작하기

처음이라면 [시작 가이드](./getting-started.md)를 따라 API Key를 발급받고 패키지를 설치해 주세요. NPC 상점은 식별자 없이 NPC 이름, 서버, 채널만 넣으면 바로 조회할 수 있습니다.

```js
import { NexonClient } from 'nexon-open-api';

const apiKey = process.env['NEXON_API_KEY'];
if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
const client = new NexonClient({ apiKey });

try {
  const result = await client.mabinogi.npcShop.getList({
    npc_name: '델',
    server_name: '류트',
    channel: 1,
  });
  console.log(`[류트 1채널] 델 상점 탭 ${result.shop_tab_count}개`);
  // 예시 출력: [류트 1채널] 델 상점 탭 2개
} catch (error) {
  console.error('조회 실패', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
```

위 코드를 `index.mjs`(ES 모듈)로 저장하고, 같은 폴더의 `.env`에 `NEXON_API_KEY`를 적습니다. Node.js 20.6 이상에서 `node --env-file=.env index.mjs`로 실행합니다.

## 게임 용어 ↔ SDK 대응표

메서드는 `client.mabinogi`에서 호출합니다.

| 게임에서 부르는 이름        | SDK 메서드                                                          | 주요 응답 필드                                                                              |
| --------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 채널별 NPC 상점 판매 목록   | `npcShop.getList({ npc_name, server_name, channel })`               | `shop` (상점 탭별 판매 목록), `date_shop_next_update` (다음 갱신 시각)                      |
| 경매장 판매 중인 매물       | `auction.listItems({ auction_item_category, item_name, cursor })`   | `auction_item` (매물), `next_cursor` (다음 페이지를 여는 값)                                |
| 경매장 최근 1시간 거래 내역 | `auction.listHistory({ auction_item_category, item_name, cursor })` | `auction_history` (판매가와 거래 시각), `next_cursor` (다음 페이지를 여는 값)               |
| 경매장 키워드 검색          | `auction.listByKeyword({ keyword, cursor })`                        | `auction_item` (검색어가 모두 일치하는 매물), `next_cursor` (다음 페이지를 여는 값)         |
| 거대한 외침의 뿔피리 기록   | `hornBugleWorld.getHistory(serverName)`                             | `horn_bugle_world_history` (서버의 모든 채널에 보낸 메시지)                                 |
| 내 캐릭터 목록              | `character.getList()`                                               | `account_list[].character_list[]` (식별자(ocid), 캐릭터 이름, 서버 이름)                    |
| 던전 개인 보상 획득 내역    | `dungeon.listRewards({ ocid, count, date, cursor })`                | `dungeon_reward_history` (던전, 난이도, 얻은 아이템), `next_cursor` (다음 페이지를 여는 값) |
| 던전 공용 상자 분배 보상    | `dungeon.listSharedRewards({ ocid, count, date, cursor })`          | `dungeon_shared_reward_history` (얻은 아이템과 수량), `next_cursor` (다음 페이지를 여는 값) |

## 알아두기

- **캐릭터 식별자(ocid):** 던전 보상을 조회할 때 필요하며, `character.getList()`로 받습니다. 이름으로 찾는 메서드는 없습니다. 마비노기 전용이라 다른 게임의 식별자(ocid)와 섞어 쓸 수 없습니다.
- **내 캐릭터만 조회:** 캐릭터 목록과 던전 보상은 API Key를 발급한 넥슨 계정의 캐릭터만 조회할 수 있습니다. 캐릭터가 보이지 않으면 그 캐릭터로 게임에 접속한 뒤 다시 조회해 주세요.
- **NPC 상점:** NPC 이름(`npc_name`), 서버 이름(`server_name`), 채널 번호(`channel`)를 모두 넣어야 합니다. 서버는 `류트`, `만돌린`, `하프`, `울프` 중에서 고릅니다. 일부 NPC의 상점만 조회할 수 있고, 고를 수 있는 이름은 `MabinogiNpcName` 타입의 자동완성으로 확인할 수 있습니다.
- **경매장 검색어:** `keyword`에는 한글, 영문, 숫자로 된 검색어를 쉼표로 구분해 1~10개 넣습니다. 공백과 특수 문자도 쉼표처럼 검색어를 나눕니다. 모든 검색어가 아이템 이름 속 단어와 정확히 일치해야 합니다.
- **던전 보상 조회 조건:** 결과 개수 `count`(10~1000)를 넣고, 조회 기준일 `date`(KST, `YYYY-MM-DD`)와 다음 페이지를 여는 `cursor` 중 하나 이상을 넣어야 합니다.
- **데이터 반영 시점:** 게임 데이터는 평균 10분 뒤에 볼 수 있습니다. NPC 상점은 36분마다 바뀌고, 공용 상자 분배 보상은 최대 30분 뒤에 볼 수 있습니다. 던전 보상은 2026년 12월 10일 데이터부터 최대 2년 동안의 데이터만 제공됩니다. 던전 보상을 뺀 나머지 시각은 UTC 기준입니다.
- **입력이 잘못됐을 때:** 목록에 없는 NPC나 서버, 1보다 작은 채널, 빈 식별자, 2026-12-10보다 이른 날짜처럼 잘못된 값을 넣으면 요청을 보내지 않고 `NexonBadRequestError`(`OPENAPI00004`)로 알려 줍니다.

## 카테고리별 사용법

아래 코드 조각은 시작 예제의 `try` 블록 안에 하나씩 붙여 실행합니다. 나머지 응답 필드는 편집기의 자동완성으로 확인할 수 있습니다.

### NPC 상점

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 채널별 상점 알림에 판매 목록과 다음 갱신 시각을 표시할 때
const { shop, date_shop_next_update } = await client.mabinogi.npcShop.getList({
  npc_name: '델',
  server_name: '류트',
  channel: 1,
});
for (const tab of shop)
  console.log(
    tab.tab_name,
    tab.item.map((item) => item.item_display_name),
  );
console.log('다음 갱신', date_shop_next_update);
```

- `shop[].tab_name`은 상점 탭 이름이고 `shop[].item`은 해당 탭의 판매 목록입니다.
- 아이템의 `price`에는 화폐 종류와 가격이 들어 있습니다.
- `limit_type`은 판매 제한 종류, `limit_value`는 제한 수량입니다. 판매 제한이 없는 아이템은 둘 다 `null`입니다.
- `date_shop_next_update`는 상점 정보가 다음에 갱신될 시각입니다.

### 경매장 매물과 거래 내역

시작 예제에서 만든 `client`를 사용합니다. 세 메서드 모두 한 페이지에 최대 500개를 돌려줍니다. 다음 페이지를 보려면 같은 검색 조건에 응답의 `next_cursor`를 `cursor`로 넣어 다시 조회합니다. `next_cursor`가 `null`이면 마지막 페이지입니다.

```ts
// 시세 도구에서 같은 검색의 첫 두 페이지를 읽어 개당 가격을 표시할 때
const { auction } = client.mabinogi;
const filters = { auction_item_category: '검', item_name: '숏 소드' } as const;
const first = await auction.listItems(filters);
const second =
  first.next_cursor === null
    ? undefined
    : await auction.listItems({ ...filters, cursor: first.next_cursor });
for (const item of [...first.auction_item, ...(second?.auction_item ?? [])]) {
  console.log(item.item_display_name, item.item_count, item.auction_price_per_unit);
}
const byKeyword = await auction.listByKeyword({ keyword: '숏,소드' });
console.log(byKeyword.auction_item.length);
```

- `auction_item`은 판매 중인 매물입니다. `item_count`는 수량, `auction_price_per_unit`은 개당 판매 가격입니다.
- `auction_history`는 최근 1시간 동안의 거래 내역입니다. 거래된 시각은 `date_auction_buy`에 있습니다.
- 인챈트 스크롤의 종류를 알아보려면 "인챈트 스크롤"로 검색한 뒤 아이템 옵션의 `item_option[].option_value`를 확인해 주세요.
- 반짝이는 색상의 코드 정보는 제공되지 않습니다.

### 거대한 외침의 뿔피리

시작 예제에서 만든 `client`를 사용합니다. 최근 1시간 동안 서버의 모든 채널에 보낸 메시지를 최대 1,000개까지 조회합니다.

```ts
// 울프 서버 소식판에 뿔피리 메시지를 시각과 함께 표시할 때
const { horn_bugle_world_history } = await client.mabinogi.hornBugleWorld.getHistory('울프');
for (const entry of horn_bugle_world_history) {
  console.log(entry.date_send, entry.character_name, entry.message);
}
```

- `character_name`은 메시지를 보낸 캐릭터, `date_send`는 보낸 시각입니다.
- `message`는 메시지 내용입니다. 큰따옴표와 역슬래시는 넥슨이 지우고 보냅니다.

### 던전 보상

시작 예제에서 만든 `client`를 사용합니다. 먼저 `character.getList()`로 내 캐릭터의 식별자(ocid)를 찾습니다. 개인 보상과 공용 상자 분배 보상은 서로 다른 메서드로 조회합니다.

```ts
// 던전 보상 기록장에 12월 10일에 얻은 보상을 표시할 때
const { account_list } = await client.mabinogi.character.getList();
const ocid = account_list[0]?.character_list[0]?.ocid;
if (ocid) {
  const personal = await client.mabinogi.dungeon.listRewards({
    ocid,
    count: 100,
    date: '2026-12-10',
  });
  for (const entry of personal.dungeon_reward_history) {
    console.log(entry.dungeon_name, entry.dungeon_difficulty, entry.reward_info);
  }
  const shared = await client.mabinogi.dungeon.listSharedRewards({
    ocid,
    count: 100,
    date: '2026-12-10',
  });
  console.log(shared.dungeon_shared_reward_history.map((e) => `${e.item_name} x${e.item_count}`));
}
```

- 내 캐릭터가 얻은 보상만 나옵니다. 파티원이 얻은 보상과, 공용 상자에 입찰했지만 얻지 못한 내역은 나오지 않습니다.
- 다음 페이지를 보려면 응답의 `next_cursor`를 `cursor`로 넣어 다시 조회합니다. `next_cursor`가 `null`이면 마지막 페이지입니다.
- `date_create`는 보상을 얻은 시각이며, 마비노기의 다른 시각과 달리 한국 시간(KST)입니다.
- 새로 추가된 아이템은 일정 기간 동안 아이템 이름(`item_name`)이 `Unknown`으로 나올 수 있습니다.

<details>
<summary>NEXON Open API 경로</summary>

| SDK 메서드                  | NEXON Open API 경로                              |
| --------------------------- | ------------------------------------------------ |
| `npcShop.getList`           | `GET /mabinogi/v1/npcshop/list`                  |
| `auction.listItems`         | `GET /mabinogi/v1/auction/list`                  |
| `auction.listHistory`       | `GET /mabinogi/v1/auction/history`               |
| `auction.listByKeyword`     | `GET /mabinogi/v1/auction/keyword-search`        |
| `hornBugleWorld.getHistory` | `GET /mabinogi/v1/horn-bugle-world/history`      |
| `character.getList`         | `GET /mabinogi/v1/character/list`                |
| `dungeon.listRewards`       | `GET /mabinogi/v1/history/dungeon-reward`        |
| `dungeon.listSharedRewards` | `GET /mabinogi/v1/history/dungeon-shared-reward` |

</details>

## 만들기 예제

- **에린 시세표:** 판매 중인 매물의 개당 가격과 최근 1시간 동안의 거래가를 나란히 보여 줍니다.
- **채널 상점 알림:** 서버와 채널을 골라 판매 목록을 보여 주고, 다음 갱신 시각에 새로 가져옵니다.
- **서버 소식판:** 거대한 외침의 뿔피리 메시지를 서버별로 모아 시간순으로 보여 줍니다.
- **던전 보상 기록장:** 내 캐릭터가 얻은 개인 보상과 공용 상자 분배 보상을 날짜별로 모아 보여 줍니다.

## 참고

- 에러와 문제 해결: [FAQ](./faq.md)
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
