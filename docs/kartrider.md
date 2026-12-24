# 카트라이더 러쉬플러스

> `client.kartrider`로 부르는 API 9개, [넥슨 공식 문서](https://openapi.nexon.com/ko/game/kartrush/)

라이더 레벨과 장착 칭호를 보여 주는 검색기나, 시즌 알림판과 이벤트&대회의 새 글을 알려 주는 봇을 만들 수 있습니다.

## 시작하기

처음이라면 [시작 가이드](./getting-started.md)를 따라 API Key를 발급받고 패키지를 설치해 주세요.

```js
import { NexonClient } from 'nexon-open-api';

const apiKey = process.env['NEXON_API_KEY'];
if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
const client = new NexonClient({ apiKey });

try {
  const { kartrider } = client;
  const { ouid_info } = await kartrider.getOuidInfo(process.argv[2] ?? '라이더명');
  const rider = ouid_info[0];
  if (ouid_info.length === 1 && rider) {
    const basic = await kartrider.user.getBasic({ ouid: rider.ouid });
    console.log(`${basic.racer_name} Lv.${basic.racer_level}`);
    // 예시 출력: 라이더명 Lv.30
  } else if (ouid_info.length > 1) {
    console.table(ouid_info);
  } else {
    console.log('라이더를 찾을 수 없습니다.');
  }
} catch (error) {
  console.error('조회 실패', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
```

위 코드를 `index.mjs`(ES 모듈)로 저장하고, 같은 폴더의 `.env`에 `NEXON_API_KEY`를 적습니다. Node.js 20.6 이상에서 `node --env-file=.env index.mjs '라이더명'`으로 실행합니다. `라이더명` 자리에는 조회할 라이더명을 넣어 주세요.

## 게임 용어 ↔ SDK 대응표

메서드는 `client.kartrider`에서 호출합니다.

| 게임에서 부르는 이름        | SDK 메서드                         | 주요 응답 필드                                                                         |
| --------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------- |
| 라이더명으로 계정 후보 찾기 | `getOuidInfo(racerName)`           | `ouid_info` (계정 후보별 식별자(ouid), 레벨, 생성 시각)                                |
| 라이더 프로필               | `user.getBasic({ ouid })`          | `racer_name` (라이더명), `racer_level` (레벨), `racer_date_last_login` (마지막 로그인) |
| 라이더의 장착 칭호          | `user.getTitleEquipment({ ouid })` | `title_equipment` (장착 칭호)                                                          |
| 공지사항 목록               | `notice.getList()`                 | `notice` (공지 제목과 게시글 번호)                                                     |
| 공지사항 본문               | `notice.getDetail(noticeId)`       | `contents` (공지 본문)                                                                 |
| 시즌 알림판 목록            | `notice.getSeasonList()`           | `season_notice` (시즌 알림판 게시글)                                                   |
| 시즌 알림판 본문            | `notice.getSeasonDetail(noticeId)` | `contents` (시즌 알림판 본문)                                                          |
| 이벤트&대회 목록            | `notice.getEventList()`            | `event_notice` (이벤트&대회 게시글)                                                    |
| 이벤트&대회 본문            | `notice.getEventDetail(noticeId)`  | `contents` (이벤트&대회 본문)                                                          |

## 알아두기

- **계정 식별자(ouid):** 라이더 계정마다 부여되는 값이며, `getOuidInfo()`에 라이더명을 넣어 받습니다. 게임 콘텐츠가 바뀌면 식별자가 달라질 수 있으므로, 저장한 식별자로 조회가 실패하면 라이더명으로 다시 받아 주세요.
- **계정 후보가 여러 개일 때:** 한 라이더명에 계정이 여러 개 나올 수 있어 `getOuidInfo()`는 `ouid_info` 배열을 돌려줍니다. 후보가 둘 이상이면 레벨과 생성 시각을 비교해 조회할 계정을 골라 주세요.
- **없는 라이더명:** `getOuidInfo()`에 없는 라이더명을 넣으면 `NexonNotFoundError`가 발생합니다. 라이더명을 확인해 주세요.
- **라이더명의 `|`:** NEXON Open API 규칙에 맞춰 SDK가 `_`로 바꿔 보냅니다. `|카러플라이더|`처럼 게임에 보이는 그대로 넣으면 `_카러플라이더_`로 조회합니다.
- **데이터 반영 시점:** 게임 데이터는 평균 10분 뒤에 볼 수 있습니다. 2022년 1월 1일 이후 데이터를 제공하며, 2022년 1월 이전에 발생한 데이터는 응답 결과에 포함되지 않을 수 있습니다. 응답의 시각은 UTC 기준입니다.
- **입력이 잘못됐을 때:** 라이더명이나 식별자(ouid)가 비어 있거나, 게시글 번호가 정수가 아니거나 너무 크면 요청을 보내지 않고 `NexonBadRequestError`(`OPENAPI00004`)로 알려 줍니다.

## 카테고리별 사용법

아래 코드 조각은 시작 예제의 `try` 블록 안에 하나씩 붙여 실행합니다. 나머지 응답 필드는 편집기의 자동완성으로 확인할 수 있습니다.

### 라이더 레벨과 장착 칭호

시작 예제에서 만든 `client`, `ouid_info`, `rider`를 사용합니다. 후보가 하나일 때 실행합니다.

```ts
// 라이더 프로필 카드에 장착한 칭호를 표시할 때
if (ouid_info.length === 1 && rider) {
  const { title_equipment } = await client.kartrider.user.getTitleEquipment({ ouid: rider.ouid });
  console.log(title_equipment.map((title) => title.title_name).join(', '));
}
```

- `racer_level`은 라이더 레벨이고 숫자로 옵니다.
- `racer_date_create`는 계정 생성 시각, `racer_date_last_login`은 마지막 로그인 시각, `racer_date_last_logout`은 마지막 로그아웃 시각입니다.
- `title_equipment[].title_name`은 장착 칭호 이름입니다. 칭호를 장착하지 않았으면 `null`입니다.

### 공지사항, 시즌 알림판, 이벤트&대회

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 시즌 알림판 위젯에 가장 최근 글의 제목과 본문을 표시할 때
const { notice } = client.kartrider;
const { season_notice } = await notice.getSeasonList();
const latest = season_notice[0];
if (latest) {
  const detail = await notice.getSeasonDetail(latest.notice_id);
  console.log(detail.title, detail.contents);
}
```

- 목록은 게시판마다 최근 등록된 글 20개를 돌려줍니다. 공지사항은 `notice`, 시즌 알림판은 `season_notice`, 이벤트&대회는 `event_notice`에 들어 있습니다.
- 목록에서 받은 `notice_id`를 같은 게시판의 본문 메서드에 넣으면 `contents`로 본문을 받습니다.
- `notice_tag`는 글에 설정된 태그입니다. 태그가 없는 글은 `null`입니다.
- 등록된 글도 수정될 수 있습니다. 볼 때마다 새로 조회하거나, 저장해 둔 글을 하루에 한 번 이상 갱신해 주세요.

<details>
<summary>NEXON Open API 경로</summary>

| SDK 메서드               | NEXON Open API 경로                     |
| ------------------------ | --------------------------------------- |
| `getOuidInfo`            | `GET /kartrush/v1/id`                   |
| `user.getBasic`          | `GET /kartrush/v1/user/basic`           |
| `user.getTitleEquipment` | `GET /kartrush/v1/user/title-equipment` |
| `notice.getList`         | `GET /kartrush/v1/notice`               |
| `notice.getDetail`       | `GET /kartrush/v1/notice/detail`        |
| `notice.getSeasonList`   | `GET /kartrush/v1/notice-season`        |
| `notice.getSeasonDetail` | `GET /kartrush/v1/notice-season/detail` |
| `notice.getEventList`    | `GET /kartrush/v1/notice-event`         |
| `notice.getEventDetail`  | `GET /kartrush/v1/notice-event/detail`  |

</details>

## 만들기 예제

- **라이더 검색기:** 같은 이름으로 나온 계정의 레벨과 생성 시각을 먼저 보여 주고, 고른 라이더의 장착 칭호를 표시합니다.
- **시즌 소식 봇:** 시즌 알림판과 이벤트&대회에서 마지막으로 알린 게시글 번호를 기억해 두고, 새 글의 제목과 링크를 올립니다.

## 참고

- 에러와 문제 해결: [FAQ](./faq.md)
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
