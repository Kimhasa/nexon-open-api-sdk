# 바람의나라

> `client.baram`으로 부르는 API 7개, [넥슨 공식 문서](https://openapi.nexon.com/ko/game/baram/)

서버별 캐릭터 검색기를 만들거나, 문파 디스코드에서 캐릭터의 장비, 능력치, 문파를 카드 한 장으로 보여 줄 수 있습니다.

## 시작하기

처음이라면 [시작 가이드](./getting-started.md)를 따라 API Key를 발급받고 패키지를 설치해 주세요.

```js
import { NexonClient } from 'nexon-open-api';

const apiKey = process.env['NEXON_API_KEY'];
if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
const client = new NexonClient({ apiKey });

try {
  const { baram } = client;
  const serverName = process.argv[3] ?? '연';
  const ocid = await baram.getOcid(process.argv[2] ?? '캐릭터명', serverName);
  const basic = await baram.character.getBasic({ ocid });
  console.log(
    `[${serverName}] ${basic.character_name} Lv.${basic.character_level} ${basic.character_class_name}`,
  );
  // 예시 출력: [연] 캐릭터명 Lv.800 도사
} catch (error) {
  console.error('조회 실패', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
```

위 코드를 `index.mjs`(ES 모듈)로 저장하고, 같은 폴더의 `.env`에 `NEXON_API_KEY`를 적습니다. Node.js 20.6 이상에서 `node --env-file=.env index.mjs '캐릭터명' '연'`으로 실행합니다. `캐릭터명`과 `연` 자리에는 조회할 캐릭터 이름과 서버 이름을 넣어 주세요.

## 게임 용어 ↔ SDK 대응표

메서드는 `client.baram`에서 호출합니다.

| 게임에서 부르는 이름                            | SDK 메서드                              | 주요 응답 필드                                                                          |
| ----------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------- |
| 서버와 캐릭터 이름으로 캐릭터 식별자(ocid) 조회 | `getOcid(characterName, serverName)`    | 캐릭터 식별자 반환                                                                      |
| 캐릭터 프로필                                   | `character.getBasic({ ocid })`          | `character_class_name` (직업), `character_nation_name` (국가), `character_level` (레벨) |
| 보유 칭호                                       | `character.getTitle({ ocid })`          | `title` (보유 칭호와 만료 시각)                                                         |
| 장착 칭호                                       | `character.getTitleEquipment({ ocid })` | `title_equipment` (장착 칭호와 만료 시각)                                               |
| 장착 장비                                       | `character.getItemEquipment({ ocid })`  | `item_equipment` (장착 부위와 아이템)                                                   |
| 캐릭터 능력치                                   | `character.getStat({ ocid })`           | `stat` (능력치 이름과 값)                                                               |
| 가입한 문파                                     | `character.getGuild({ ocid })`          | `guild_name` (문파 이름)                                                                |

## 알아두기

- **캐릭터 식별자(ocid):** 캐릭터마다 부여되는 값이며, `getOcid()`에 캐릭터 이름과 서버 이름을 함께 넣어 받습니다. 게임 콘텐츠가 바뀌면 식별자가 달라질 수 있으므로, 저장한 식별자로 조회가 실패하면 이름과 서버로 다시 받아 주세요.
- **없는 캐릭터:** `getOcid()`에 그 서버에 없는 이름을 넣으면 `NexonNotFoundError`가 발생합니다. 캐릭터 이름과 서버 이름을 확인해 주세요.
- **서버 이름:** `연`, `무휼`, `유리`, `진`, `하자`, `호동` 중에서 고릅니다. TypeScript에서는 `BaramServerName` 타입이 이 이름을 자동완성해 주고, 서버가 추가되면 새 이름도 그대로 넣을 수 있습니다.
- **데이터 반영 시점:** 게임 데이터는 평균 10분 뒤에 볼 수 있습니다. 2022년 1월 1일 이후 데이터를 제공하며, 2022년 1월 이전에 발생한 데이터는 응답 결과에 포함되지 않을 수 있습니다. 응답의 시각은 UTC 기준입니다.
- **입력이 잘못됐을 때:** 캐릭터 이름, 서버 이름, 식별자(ocid)가 비어 있으면 요청을 보내지 않고 `NexonBadRequestError`(`OPENAPI00004`)로 알려 줍니다.

## 카테고리별 사용법

아래 코드 조각은 시작 예제의 `try` 블록 안에 하나씩 붙여 실행합니다. 나머지 응답 필드는 편집기의 자동완성으로 확인할 수 있습니다.

### 캐릭터 장비, 능력치, 문파

시작 예제에서 만든 `client`와 `ocid`를 사용합니다.

```ts
// 문파 디스코드에 캐릭터의 문파, 장착 장비, 능력치를 보여 줄 때
const { character } = client.baram;
const [guild, gear, stats] = await Promise.all([
  character.getGuild({ ocid }),
  character.getItemEquipment({ ocid }),
  character.getStat({ ocid }),
]);
console.log(guild.guild_name ?? '문파 정보 없음');
for (const item of gear.item_equipment) console.log(item.item_equipment_slot_name, item.item_id);
for (const stat of stats.stat) console.log(stat.stat_name, stat.stat_value);
```

- 장비의 `item_id`는 아이템 이름입니다. 아이템을 장착하지 않은 슬롯은 `null`입니다.
- 칭호의 `title_id`는 칭호 이름이고 `date_expire`는 만료 시각입니다. 만료가 없는 칭호는 `date_expire`가 `null`일 수 있습니다.
- 능력치 값 `stat[].stat_value`는 숫자가 아닌 문자열입니다.
- `guild_name`은 가입한 문파 이름입니다. 문파에 가입하지 않은 캐릭터는 `null`일 수 있습니다.
- 경험치(`character_exp`)와 레벨(`character_level`)은 버프나 아이템 효과 때문에 게임 화면의 값과 다를 수 있습니다.

<details>
<summary>NEXON Open API 경로</summary>

| SDK 메서드                    | NEXON Open API 경로                       |
| ----------------------------- | ----------------------------------------- |
| `getOcid`                     | `GET /baram/v1/id`                        |
| `character.getBasic`          | `GET /baram/v1/character/basic`           |
| `character.getTitle`          | `GET /baram/v1/character/title`           |
| `character.getTitleEquipment` | `GET /baram/v1/character/title-equipment` |
| `character.getItemEquipment`  | `GET /baram/v1/character/item-equipment`  |
| `character.getStat`           | `GET /baram/v1/character/stat`            |
| `character.getGuild`          | `GET /baram/v1/character/guild`           |

</details>

## 만들기 예제

- **장비 비교 페이지:** 두 캐릭터의 이름과 서버로 식별자를 받은 다음, 같은 장착 부위끼리 아이템을 나란히 보여 줍니다.
- **문파 디스코드 프로필:** 문파 이름, 직업, 레벨을 카드에 표시하고, 장착한 칭호를 함께 붙입니다.

## 참고

- 에러와 문제 해결: [FAQ](./faq.md)
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
