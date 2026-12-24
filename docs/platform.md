# NEXON Open API 공지

> `client.platform`으로 부르는 API 1개, [넥슨 공식 문서](https://openapi.nexon.com/ko/game/platform/)

API 점검이나 업데이트 공지가 새로 올라오면 디스코드에 알리거나, 서비스 상태 페이지에 관련 공지를 모아 보여 줄 수 있습니다.

## 시작하기

처음이라면 [시작 가이드](./getting-started.md)를 따라 API Key를 발급받고 패키지를 설치해 주세요. 캐릭터나 계정 식별자 없이 바로 조회할 수 있습니다.

```js
import { NexonClient } from 'nexon-open-api';

const apiKey = process.env['NEXON_API_KEY'];
if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
const client = new NexonClient({ apiKey });

try {
  const { notice } = await client.platform.getNoticeList();
  for (const entry of notice) {
    console.log(`[${entry.game_name}] ${entry.title}`);
  }
  // 예시 출력: [공통] NEXON Open API 점검 안내
} catch (error) {
  console.error('조회 실패', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
```

위 코드를 `index.mjs`(ES 모듈)로 저장하고, 같은 폴더의 `.env`에 `NEXON_API_KEY`를 적습니다. Node.js 20.6 이상에서 `node --env-file=.env index.mjs`로 실행합니다.

## 게임 용어 ↔ SDK 대응표

메서드는 `client.platform`에서 호출합니다.

| 게임에서 부르는 이름            | SDK 메서드                     | 주요 응답 필드                                        |
| ------------------------------- | ------------------------------ | ----------------------------------------------------- |
| NEXON Open API 공지 목록과 본문 | `getNoticeList({ game_name })` | `notice` (공지 목록), `notice[].contents` (공지 본문) |

## 알아두기

- **공지 개수:** 최근 등록된 NEXON Open API 공지를 최대 10개 돌려줍니다. 등록 시각은 UTC 기준입니다.
- **게임별로 보기:** `game_name`에 게임 이름을 넣으면 그 게임의 공지만 조회합니다. 생략하거나 빈 문자열을 넣으면 전체 공지를 조회합니다.
- **넣을 수 있는 이름:** `공통`, `메이플스토리`, `EA SPORTS FC 온라인`, `바람의나라`, `바람의나라:연`, `카트라이더 러쉬플러스`, `히트2`, `V4`, `마비노기 영웅전`, `메이플스토리M`, `크레이지 아케이드`, `플랫폼`입니다. TypeScript에서는 `PlatformGameName` 타입이 이 이름을 자동완성해 주고, 게임이 추가되면 새 이름도 그대로 넣을 수 있습니다.

## 카테고리별 사용법

아래 코드 조각은 시작 예제의 `try` 블록 안에 하나씩 붙여 실행합니다. 나머지 응답 필드는 편집기의 자동완성으로 확인할 수 있습니다.

### API 점검과 업데이트 공지

시작 예제에서 만든 `client`를 사용합니다.

```ts
// 서비스 상태 페이지에 메이플스토리 관련 최신 공지를 표시할 때
const { notice: mapleNotices } = await client.platform.getNoticeList({ game_name: '메이플스토리' });
const latest = mapleNotices[0];
if (latest) console.log(latest.title, latest.url, latest.contents);
```

- `title`과 `url`은 공지 제목과 링크입니다.
- `contents`는 공지 본문입니다. 목록에 함께 오므로 따로 조회하지 않아도 됩니다.
- `notice_tag`는 공지에 설정된 태그입니다. 태그가 없는 공지는 `null`입니다.

<details>
<summary>NEXON Open API 경로</summary>

| SDK 메서드      | NEXON Open API 경로               |
| --------------- | --------------------------------- |
| `getNoticeList` | `GET /platform/openapi/v1/notice` |

</details>

## 만들기 예제

- **디스코드 공지 봇:** 마지막에 올린 공지의 링크를 기억해 두고, 새 글이 생기면 제목과 링크를 올립니다.
- **서비스 상태 페이지:** 공지의 태그와 등록 시각을 보고 관련 점검과 업데이트를 골라 보여 줍니다.

## 참고

- 에러와 문제 해결: [FAQ](./faq.md)
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
