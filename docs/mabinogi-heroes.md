# 마비노기 영웅전

> `client.mabinogiHeroes`로 부르는 API 19개, [넥슨 공식 문서](https://openapi.nexon.com/ko/game/heroes/)

타이틀과 장착 장비를 보여 주는 캐릭터 검색기, 인챈트 시세 추적기, 명예의 전당 알림 봇을 만들 수 있습니다.

## 시작하기

처음이라면 [시작 가이드](./getting-started.md)를 따라 API Key를 발급받고 패키지를 설치해 주세요.

```js
import { NexonClient } from 'nexon-open-api';

const apiKey = process.env['NEXON_API_KEY'];
if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
const client = new NexonClient({ apiKey });

try {
  const { mabinogiHeroes } = client;
  const ocid = await mabinogiHeroes.getOcid(process.argv[2] ?? '캐릭터명');
  const basic = await mabinogiHeroes.character.getBasic({ ocid });
  console.log(
    `${basic.character_name} Lv.${basic.character_level} (${basic.character_class_name})`,
  );
  // 예시 출력: 캐릭터명 Lv.120 (리시타)
} catch (error) {
  console.error('조회 실패', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
```

위 코드를 `index.mjs`(ES 모듈)로 저장하고, 같은 폴더의 `.env`에 `NEXON_API_KEY`를 적습니다. Node.js 20.6 이상에서 `node --env-file=.env index.mjs '캐릭터명'`으로 실행합니다. `캐릭터명` 자리에는 조회할 캐릭터 이름을 넣어 주세요.

## 게임 용어 ↔ SDK 대응표

메서드는 `client.mabinogiHeroes`에서 호출합니다.

| 게임에서 부르는 이름                     | SDK 메서드                                        | 주요 응답 필드                                                                                    |
| ---------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 캐릭터 이름으로 캐릭터 식별자(ocid) 조회 | `getOcid(characterName)`                          | 캐릭터 식별자 반환                                                                                |
| 캐릭터 프로필과 타이틀 능력치            | `character.getBasic({ ocid })`                    | `character_class_name` (직업), `character_level` (레벨), `title_stat` (타이틀 능력치)             |
| 보유 타이틀과 문양                       | `character.getTitle({ ocid })`                    | `title` (보유 타이틀과 문양)                                                                      |
| 장착 타이틀과 문양                       | `character.getTitleEquipment({ ocid })`           | `title_equipment` (장착 타이틀과 문양)                                                            |
| 장착 장비와 프리셋                       | `character.getItemEquipment({ ocid })`            | `item_equipment` (장착소지품과 캐시소지품), `item_equipment[].item_option` (강화, 인챈트 등 옵션) |
| 캐릭터 능력치                            | `character.getStat({ ocid })`                     | `stat` (능력치 이름과 값)                                                                         |
| 가입했거나 신청한 길드                   | `character.getGuild({ ocid })`                    | `guild_name` (길드 이름)                                                                          |
| 접두 인챈트와 접미 인챈트 효과           | `meta.getEnchant({ enchant_type, enchant_name })` | `enchant_grade` (등급), `enchant_available_slot_name` (적용 부위), `enchant_stat` (능력치)        |
| 공지사항 목록                            | `notice.getList()`                                | `notice` (공지 제목과 게시글 번호)                                                                |
| 공지사항 본문                            | `notice.getDetail(noticeId)`                      | `contents` (공지 본문)                                                                            |
| 패치노트 목록                            | `notice.getPatchList()`                           | `patch_notice` (패치 제목과 게시글 번호)                                                          |
| 패치노트 본문                            | `notice.getPatchDetail(noticeId)`                 | `contents` (패치 본문)                                                                            |
| 이벤트&샵 목록                           | `notice.getEventList()`                           | `event_notice` (이벤트&샵 게시글)                                                                 |
| 이벤트&샵 본문                           | `notice.getEventDetail(noticeId)`                 | `contents` (본문), `date_event_end` (종료 시각), `ongoing_flag` (상시 판매 여부)                  |
| 거래소의 최근 1주 아이템 거래 기록       | `marketplace.listHistory({ item_name, cursor })`  | `item` (가격 기록), `next_cursor` (다음 페이지를 여는 값)                                         |
| 골드 거래소 구매 상위 30명               | `marketplace.getGoldBuyTop30()`                   | `buy_gold` (카르제 이름 `cairde_name`, 구매량 `buy_gold`)                                         |
| 골드 거래소 판매 상위 30명               | `marketplace.getGoldSellTop30()`                  | `sell_gold` (카르제 이름 `cairde_name`, 판매량 `sell_gold`)                                       |
| 명예의 전당 순위                         | `ranking.getHallOfHonor({ ranking_type })`        | `ranking` (순위), `character_name` (캐릭터 이름), `score` (공격력 또는 마법 공격력 점수)          |
| 실시간 랭킹                              | `ranking.getRealTime({ ranking_type, page_no })`  | `ranking` (순위), `character_name` (캐릭터 이름), `score` (공격력 또는 마법 공격력 점수)          |

## 알아두기

- **캐릭터 식별자(ocid):** 캐릭터마다 부여되는 값이며, `getOcid()`에 캐릭터 이름을 넣어 받습니다. 게임 콘텐츠가 바뀌면 식별자가 달라질 수 있으므로, 저장한 식별자로 조회가 실패하면 이름으로 다시 받아 주세요.
- **없는 캐릭터:** `getOcid()`에 없는 이름을 넣으면 `NexonNotFoundError`가 발생합니다. 캐릭터 이름을 확인해 주세요.
- **데이터 반영 시점:** 게임 데이터는 평균 10분 뒤에 볼 수 있습니다. 2022년 1월 1일 이후 데이터를 제공하며, 2022년 1월 이전에 발생한 데이터는 응답 결과에 포함되지 않을 수 있습니다. 응답의 시각은 UTC 기준입니다.
- **게임 화면과 다른 값:** 버프나 아이템 효과 때문에 경험치와 레벨이 게임 화면과 다를 수 있습니다. 사용 중인 인챈트와 정령합성 프리셋 번호는 장비를 장착하거나 게임에 다시 접속할 때 갱신됩니다.
- **API 버전:** 공지사항, 패치노트, 이벤트&샵은 v1 API이고 나머지는 v2 API입니다. SDK가 맞는 버전으로 요청하므로 따로 고를 필요는 없습니다.
- **입력이 잘못됐을 때:** 캐릭터 이름, 인챈트 이름, 거래소에서 찾을 아이템 이름이 비어 있거나, 게시글 번호와 페이지 번호가 1 이상의 정수가 아니면 요청을 보내지 않고 `NexonBadRequestError`(`OPENAPI00004`)로 알려 줍니다.

## 카테고리별 사용법

아래 코드 조각은 시작 예제의 `try` 블록 안에 하나씩 붙여 실행합니다. 나머지 응답 필드는 편집기의 자동완성으로 확인할 수 있습니다.

### 캐릭터 장비, 타이틀, 길드

시작 예제에서 만든 `client`와 `ocid`를 사용합니다.

```ts
// 길드 모집 게시판에 장착 장비와 강화 단계를 표시할 때
const { character } = client.mabinogiHeroes;
const [gear, guild] = await Promise.all([
  character.getItemEquipment({ ocid }),
  character.getGuild({ ocid }),
]);
console.log(guild.guild_name ?? '길드 정보 없음');
for (const item of gear.item_equipment) {
  const level = item.item_option?.enhancement_level;
  console.log(item.item_equipment_slot_name, item.item_name, level == null ? '' : `+${level}`);
}
```

- `access_flag`는 최근 7일 동안 접속했는지 알려 줍니다. boolean이 아니라 문자열 `"true"` 또는 `"false"`입니다.
- `title_type`의 문자열 `"title"`은 타이틀, `"pattern"`은 문양입니다. 2023년 11월 23일 이후 획득하거나 장착한 것에만 값이 있고, 그 이전 것은 `null`일 수 있습니다.
- `item_equipment_page`의 문자열 `"Bag"`은 장착소지품, `"Cash"`는 캐시소지품입니다.
- `item_option`에는 강화 단계, 인챈트, 색상 프리셋 등이 들어 있습니다. 아이템 종류에 따라 해당하지 않는 옵션은 `null`일 수 있습니다.
- 정령합성 능력치(`power_infusion_preset_1`, `power_infusion_preset_2`)는 배열이 아니라 `{ stat_name, stat_value }` 객체 하나입니다. 정령합성을 하지 않은 아이템은 `null`입니다.
- `guild_name`은 가입했거나 가입 신청한 길드 이름입니다. 그런 길드가 없으면 `null`일 수 있습니다.
- `getBasic()` 응답의 `cairde_name`은 카르제 이름입니다. 값이 없으면 `null`일 수 있습니다.

### 접두 인챈트와 접미 인챈트

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 장비 계산기의 인챈트 선택 화면에 적용 부위를 표시할 때
const enchant = await client.mabinogiHeroes.meta.getEnchant({
  enchant_type: '0',
  enchant_name: '용맹한',
});
console.log(enchant.enchant_grade, enchant.enchant_available_slot_name, enchant.enchant_stat);
```

- `enchant_type`에는 접두 인챈트면 문자열 `"0"`, 접미 인챈트면 `"1"`을 넣습니다.
- `enchant_available_slot_name`은 인챈트할 수 있는 부위, `enchant_stat`은 인챈트 능력치입니다.
- `enchant_grade`는 인챈트 등급이며 숫자가 아닌 문자열로 옵니다.

### 아이템 거래소와 골드 거래소

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 인챈트 스크롤 시세 차트에 쓸 가격 기록을 두 페이지까지 모을 때
const { marketplace } = client.mabinogiHeroes;
const first = await marketplace.listHistory({ item_name: '인챈트 스크롤' });
const next = first.next_cursor
  ? await marketplace.listHistory({ item_name: '인챈트 스크롤', cursor: first.next_cursor })
  : undefined;
for (const record of [...first.item, ...(next?.item ?? [])]) {
  console.log(record.date_update, record.average_price, record.min_price, record.max_price);
}
```

- `item`은 최근 1주 동안의 거래 기록입니다. 최근 24시간 안에 10건 이상 거래된 아이템만 조회할 수 있습니다.
- 한 페이지에 최대 500개를 돌려줍니다. 다음 페이지를 보려면 같은 아이템 이름에 응답의 `next_cursor`를 `cursor`로 넣어 다시 조회합니다.
- `date_update`는 갱신 시각입니다. 마지막으로 갱신된 기록의 `average_price`가 현재 평균가이고, `min_price`는 최저가, `max_price`는 최고가입니다.
- 인챈트 스크롤은 `인챈트 스크롤`이나 `인챈트 스크롤 (무기한)`으로 검색합니다. 인챈트 이름은 `item_option`에 있습니다. 접두 인챈트면 `prefix_enchant_preset_1`에, 접미 인챈트면 `suffix_enchant_preset_1`에 들어 있고, 해당하지 않는 필드는 아예 없습니다.
- 골드 거래소의 거래가는 100만 골드당 가격입니다.
- 골드 거래 상위 30명은 구매자가 `buy_gold` 목록에, 판매자가 `sell_gold` 목록에 들어 있습니다. 한 사람의 골드 총량도 목록과 같은 이름의 필드에 숫자로 들어 있습니다.

### 명예의 전당과 실시간 랭킹

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 랭킹 게시판에 명예의 전당 공격력 상위 10명과 실시간 1위를 표시할 때
const { ranking } = client.mabinogiHeroes;
const honor = await ranking.getHallOfHonor({ ranking_type: '0' });
const live = await ranking.getRealTime({ ranking_type: '0', page_no: 1 });
for (const entry of honor.slice(0, 10)) {
  console.log(`${entry.ranking}위 ${entry.character_name} (${entry.score})`);
}
console.log('실시간 1위', live[0]?.character_name);
```

- `ranking_type`에는 공격력 순위면 문자열 `"0"`, 마법 공격력 순위면 `"1"`을 넣습니다.
- 명예의 전당은 매일 오전 9시의 실시간 랭킹 순위를 기준으로 반영됩니다. 공격력은 200위까지, 마법 공격력은 100위까지 조회할 수 있습니다.
- 실시간 랭킹은 1시간마다 반영됩니다. 공격력은 4,000위(8페이지)까지, 마법 공격력은 2,000위(4페이지)까지 조회할 수 있습니다. `page_no`는 1부터 시작하고 한 페이지에 최대 500명이 나옵니다.
- 두 메서드 모두 순위 목록을 배열로 돌려주므로 `honor.length`나 `live[0]`처럼 바로 쓸 수 있습니다. `ranking`은 순위, `score`는 고른 기준의 점수입니다.

### 공지사항, 패치노트, 이벤트&샵

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 디스코드 공지 채널에 최신 패치노트의 본문과 링크를 올릴 때
const { notice } = client.mabinogiHeroes;
const { patch_notice } = await notice.getPatchList();
const latest = patch_notice[0];
if (latest) {
  const patch = await notice.getPatchDetail(latest.notice_id);
  console.log(patch.title, patch.url, patch.contents);
}
```

- 목록은 게시판마다 최근 등록된 글 20개를 돌려줍니다. 공지사항은 `notice`, 패치노트는 `patch_notice`, 이벤트&샵은 `event_notice`에 들어 있습니다.
- 목록에서 받은 `notice_id`를 같은 게시판의 본문 메서드에 넣으면 `contents`로 본문을 받습니다.
- `date_event_start`와 `date_event_end`는 이벤트 기간이고, `ongoing_flag`의 문자열 `"true"`는 상시 판매를 뜻합니다. 기간이나 상시 판매 표시가 없는 글은 `null`일 수 있습니다.
- 등록된 글도 수정될 수 있습니다. 볼 때마다 새로 조회하거나, 저장해 둔 글을 하루에 한 번 이상 갱신해 주세요.

<details>
<summary>NEXON Open API 경로</summary>

| SDK 메서드                     | NEXON Open API 경로                                  |
| ------------------------------ | ---------------------------------------------------- |
| `getOcid`                      | `GET /heroes/v2/id`                                  |
| `character.getBasic`           | `GET /heroes/v2/character/basic`                     |
| `character.getTitle`           | `GET /heroes/v2/character/title`                     |
| `character.getTitleEquipment`  | `GET /heroes/v2/character/title-equipment`           |
| `character.getItemEquipment`   | `GET /heroes/v2/character/item-equipment`            |
| `character.getStat`            | `GET /heroes/v2/character/stat`                      |
| `character.getGuild`           | `GET /heroes/v2/character/guild`                     |
| `meta.getEnchant`              | `GET /heroes/v2/meta/enchant`                        |
| `notice.getList`               | `GET /heroes/v1/notice`                              |
| `notice.getDetail`             | `GET /heroes/v1/notice/detail`                       |
| `notice.getPatchList`          | `GET /heroes/v1/notice-patch`                        |
| `notice.getPatchDetail`        | `GET /heroes/v1/notice-patch/detail`                 |
| `notice.getEventList`          | `GET /heroes/v1/notice-event`                        |
| `notice.getEventDetail`        | `GET /heroes/v1/notice-event/detail`                 |
| `marketplace.listHistory`      | `GET /heroes/v2/marketplace/market-history`          |
| `marketplace.getGoldBuyTop30`  | `GET /heroes/v2/marketplace/gold-market-buy-top-30`  |
| `marketplace.getGoldSellTop30` | `GET /heroes/v2/marketplace/gold-market-sell-top-30` |
| `ranking.getHallOfHonor`       | `GET /heroes/v2/ranking/hall-of-honor`               |
| `ranking.getRealTime`          | `GET /heroes/v2/ranking/real-time`                   |

</details>

## 만들기 예제

- **길드 모집 카드:** 캐릭터의 직업, 레벨, 장착 장비의 강화 단계를 표시하고, 가입했거나 신청한 길드를 함께 보여 줍니다.
- **인챈트 시세 추적기:** 인챈트 스크롤의 거래 기록을 인챈트 이름별로 나누고, 갱신 시각별 평균가를 그래프로 그립니다.
- **명예의 전당 알림:** 매일 명예의 전당 상위 10명의 순위와 점수를 디스코드에 올립니다.

## 참고

- 마비노기 영웅전 타입만 필요하면 `nexon-open-api/mabinogi-heroes`에서 가져올 수 있습니다. 식별자 타입 `HeroesOCID`는 마비노기 영웅전 전용이라 다른 게임의 식별자(ocid)와 섞어 쓸 수 없습니다.
- 에러와 문제 해결: [FAQ](./faq.md)
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
