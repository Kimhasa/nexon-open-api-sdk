# 마비노기 — nexon-open-api

> `client.mabinogi` · API 8개 · [넥슨 공식 문서](https://openapi.nexon.com/ko/game/mabinogi/)

에린의 경매장 시세표, 채널별 NPC 상점 알림 봇, 서버별 거대한 외침의 뿔피리 소식판, 던전 보상 기록장을 만들 수 있습니다.

## 시작하기

NPC 이름, 서버, 채널로 바로 상점 판매 목록을 조회합니다.

처음이라면 [시작 가이드](./getting-started.md)를 따라 API Key를 발급받고 패키지를 설치해 주세요.

```js
import { NexonClient } from 'nexon-open-api';

const apiKey = process.env['NEXON_API_KEY'];
if (!apiKey) throw new Error('NEXON_API_KEY를 설정하세요.');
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

파일을 `index.mjs`(ES 모듈)로 저장하고 `.env`에 `NEXON_API_KEY`를 설정한 뒤 Node.js 20.6 이상에서 `node --env-file=.env index.mjs`로 실행합니다.

## 게임 용어 ↔ SDK 대응표

메서드는 `client.mabinogi`에서 호출합니다.

| 게임에서 부르는 이름        | SDK 메서드                                                          | 주요 응답 필드                                                                   |
| --------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 채널별 NPC 상점 판매 목록   | `npcShop.getList({ npc_name, server_name, channel })`               | `shop` (상점 탭별 매물), `date_shop_next_update` (다음 갱신 시각)                |
| 경매장 판매 중인 매물       | `auction.listItems({ auction_item_category, item_name, cursor })`   | `auction_item` (매물), `next_cursor` (다음 페이지 번호표)                        |
| 경매장 최근 1시간 거래 내역 | `auction.listHistory({ auction_item_category, item_name, cursor })` | `auction_history` (판매가와 거래 시각), `next_cursor` (다음 페이지 번호표)       |
| 경매장 키워드 검색          | `auction.listByKeyword({ keyword, cursor })`                        | `auction_item` (검색어가 모두 일치하는 매물), `next_cursor` (다음 페이지 번호표) |
| 거대한 외침의 뿔피리 기록   | `hornBugleWorld.getHistory(serverName)`                             | `horn_bugle_world_history` (서버의 모든 채널에 보낸 메시지)                      |
| 내 캐릭터 목록              | `character.getList()`                                               | `account_list[].character_list[]` (식별자 `ocid`, 캐릭터 이름, 서버 이름)        |
| 던전 개인 보상 획득 내역    | `dungeon.listRewards({ ocid, count, date, cursor })`                | `dungeon_reward_history` (던전, 난이도, `reward_info`), `next_cursor`            |
| 던전 공용 상자 분배 보상    | `dungeon.listSharedRewards({ ocid, count, date, cursor })`          | `dungeon_shared_reward_history` (획득 아이템과 수량), `next_cursor`              |

## 알아두기

- NPC 상점은 NPC 이름(`npc_name`), 서버 이름(`server_name`), 채널 번호(`channel`)가 필요합니다. 채널은 1 이상의 정수입니다. 서버는 `류트`, `만돌린`, `하프`, `울프`이며, 지원하는 NPC와 서버 이름은 `MabinogiNpcName`과 `MabinogiServerName`에서 확인할 수 있습니다.
- 게임 데이터는 평균 10분 뒤에 볼 수 있습니다. NPC 상점은 36분마다 바뀌며, 조회 시각과 다음 갱신 시각은 UTC 기준입니다.
- 경매장 검색어(`keyword`)는 한글·영문·숫자로 구성된 단어 1~10개를 쉼표로 구분합니다. 서버는 공백과 특수 문자도 구분자로 처리합니다. 모든 검색어가 아이템 이름 속 단어와 정확히 일치해야 합니다.
- 캐릭터 목록과 던전 보상은 API Key를 발급한 넥슨 계정의 캐릭터만 조회됩니다. 캐릭터가 보이지 않으면 해당 캐릭터로 게임에 접속한 뒤 다시 조회해 주세요.
- 던전 보상은 2026년 12월 10일 데이터부터 최대 2년 치만 제공됩니다. 공용 상자 분배 보상은 최대 30분 뒤에 확인할 수 있습니다.
- 던전 보상 조회에는 결과 개수 `count`(10~1000)가 필요하고, 조회 기준일 `date`(KST, `YYYY-MM-DD`)와 `cursor` 중 하나 이상을 넣어야 합니다. 빈 값, 달력에 없는 날짜, 2026-12-10보다 이른 날짜에는 SDK가 요청 전에 `NexonBadRequestError`(`OPENAPI00004`)를 던집니다.
- 새로 추가된 아이템은 일정 기간 동안 던전 보상의 아이템 이름(`item_name`)이 `Unknown`으로 조회될 수 있습니다.

## 카테고리별 사용법

아래 코드 조각은 시작 예제의 `try` 블록 안에 하나씩 붙여 실행합니다. 나머지 응답 필드는 편집기의 자동완성으로 확인할 수 있습니다.

### NPC 상점

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 채널별 상점 알림에서 다음 갱신 시각과 판매 목록을 표시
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
- 아이템의 `price`에는 화폐 종류와 가격이, `limit_type`과 `limit_value`에는 판매 제한 종류와 수량이 들어 있습니다. 판매 제한이 없는 상품은 둘 다 `null`입니다.
- `date_shop_next_update`는 다음 상점 갱신 시각입니다.

### 경매장 매물·거래 내역

시작 예제에서 만든 `client`를 사용합니다. 세 메서드 모두 한 페이지에 최대 500개를 반환합니다. 첫 페이지에는 `cursor`를 생략합니다. 같은 검색 조건에 받은 `next_cursor`를 `cursor`로 넣으면 다음 페이지를 받습니다. `next_cursor`가 `null`이면 마지막 페이지입니다.

```ts
// 시세 도구에서 동일 조건의 첫 두 페이지를 읽어 개당 가격 표시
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

- `auction_item`은 판매 중인 매물입니다. `item_count`는 수량, `auction_price_per_unit`은 개당 판매가입니다.
- `auction_history`는 최근 1시간 거래 내역입니다. `date_auction_buy`로 거래 시각을 확인합니다.
- `next_cursor`는 조회한 검색의 다음 페이지를 불러오는 값입니다.
- 인챈트 스크롤 아이템은 "인챈트 스크롤"로 검색한 뒤 아이템 세부 옵션(`item_option[].option_value`)에서 인챈트 스크롤 종류를 확인합니다.
- 반짝이는 색상의 코드 정보는 제공되지 않습니다.

### 거대한 외침의 뿔피리

시작 예제에서 만든 `client`를 사용합니다. 서버의 모든 채널에서 최근 1시간 동안 전송된 메시지를 최대 1,000개 조회합니다.

```ts
// 울프 서버 소식판에 뿔피리 메시지를 시간과 함께 표시
const { horn_bugle_world_history } = await client.mabinogi.hornBugleWorld.getHistory('울프');
for (const entry of horn_bugle_world_history) {
  console.log(entry.date_send, entry.character_name, entry.message);
}
```

- `character_name`은 메시지를 보낸 캐릭터입니다.
- `message`는 뿔피리 내용입니다. 넥슨은 큰따옴표와 역슬래시를 제거한 뒤 제공합니다.
- `date_send`는 외친 시각(UTC)입니다.

### 던전 보상

시작 예제에서 만든 `client`를 사용합니다. `character.getList()` 로 얻은 식별자(`ocid`)로 던전 개인 보상과 공용 상자 분배 보상을 따로 조회합니다. 개인 보상에는 공용 상자 분배 보상이 들어 있지 않습니다.

```ts
// 던전 보상 기록장에서 12월 10일에 얻은 보상을 표시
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

- 다음 페이지는 응답의 `next_cursor`를 `cursor`로 넣어 조회합니다. `next_cursor`가 `null`이면 마지막 페이지입니다.
- `date_create`는 보상을 얻은 시각(KST)입니다.
- 식별자(`ocid`)의 타입은 마비노기 전용인 `MabinogiOCID`입니다. 다른 게임의 식별자(ocid)와 섞어 쓸 수 없습니다.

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

- **에린 시세표** · 매물의 개당 가격과 최근 1시간 거래가를 함께 표시합니다.
- **채널 상점 알림** · 서버와 채널을 골라 판매 목록을 표시하고, 다음 갱신 시각에 새로 가져옵니다.
- **서버 소식판** · 거대한 외침의 뿔피리 메시지를 서버별로 시간순 정렬합니다.
- **던전 보상 기록장**: 내 캐릭터의 던전 개인 보상과 공용 상자 분배 보상을 날짜별로 모아 표시합니다.

## 참고

- 에러와 문제 해결: [FAQ](./faq.md)
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
