# nexon-open-api

[NEXON Open API](https://openapi.nexon.com/)를 JavaScript와 TypeScript에서 쓸 수 있게 만든 비공식 라이브러리입니다. 메이플스토리, EA SPORTS FC 온라인, 마비노기 등 14개 게임의 캐릭터, 전적, 랭킹을 조회합니다.

[![npm version](https://img.shields.io/npm/v/nexon-open-api.svg)](https://www.npmjs.com/package/nexon-open-api) [![CI](https://github.com/Kimhasa/nexon-open-api-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/Kimhasa/nexon-open-api-sdk/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) [![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org/)

- 포털 문서와 실제 응답이 다른 곳은 타입을 실제 응답에 맞췄습니다. ([검증 현황](#실서버-검증-현황))
- 없는 캐릭터, 점검, 호출량 초과를 에러 종류로 구분합니다.
- 호출량 초과(429)와 서버 오류(5xx)는 자동으로 재시도합니다.
- 의존성이 없고, `import`와 `require`를 모두 지원합니다.

## 시작하기

Node.js 18 이상이 필요합니다. 개발이 처음이라면 [시작 가이드](docs/getting-started.md)를 따라 해 주세요.

프로젝트 폴더에서 설치합니다.

```bash
npm install nexon-open-api
```

[NEXON Open API](https://openapi.nexon.com/)에서 메이플스토리 애플리케이션을 등록하고, 발급된 API Key를 프로젝트 폴더의 `.env` 파일에 적습니다. ([발급 방법](docs/getting-started.md#2-api-key-발급받기))

```dotenv
NEXON_API_KEY=발급받은_API_Key
```

같은 폴더에 아래 코드를 `index.mjs`로 저장하고, `캐릭터명`을 조회할 캐릭터 이름으로 바꿉니다.

```js
import { NexonClient } from 'nexon-open-api';

const client = new NexonClient({ apiKey: process.env.NEXON_API_KEY ?? '' });

// 이름으로 식별자(ocid)를 찾고, 식별자로 캐릭터 정보를 조회한다
const ocid = await client.maplestory.getOcid('캐릭터명');
const basic = await client.maplestory.character.getBasic({ ocid });

console.log(`${basic.character_name} Lv.${basic.character_level} ${basic.character_class}`);
```

실행합니다. Node.js가 20.6보다 낮으면 `--env-file`을 쓸 수 없으니 [시작 가이드](docs/getting-started.md#3-env-파일로-api-key-관리하기)를 참고해 주세요.

```bash
node --env-file=.env index.mjs
```

```text
캐릭터명 Lv.275 아크메이지(불,독)
```

API Key는 게임마다 따로 발급됩니다. 여러 게임을 조회하려면 `NexonClient`도 게임마다 만듭니다.

## 지원 게임

2026년 12월 기준으로 NEXON Open API의 14개 게임과 공지, API 272개를 모두 지원합니다. 게임 이름을 누르면 문서로 이동합니다.

<!-- 아이콘 파일: docs/assets/games/{game}.png -->
<!-- prettier-ignore-start -->
<table width="100%">
<tr>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/maplestory.png" alt="메이플스토리" height="64"><br><br><b><a href="docs/maplestory.md">메이플스토리</a></b><br><sub>캐릭터, 장비, 유니온, 길드, 랭킹, 스타포스와 큐브 기록</sub><br><br><code>client.maplestory</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/maplestory-m.png" alt="메이플스토리M" height="64"><br><br><b><a href="docs/maplestory-m.md">메이플스토리M</a></b><br><sub>캐릭터, 장비, 유니온, 길드, 랭킹</sub><br><br><code>client.maplestorym</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/fc-online.png" alt="EA SPORTS FC 온라인" height="64"><br><br><b><a href="docs/fc-online.md">EA SPORTS FC 온라인</a></b><br><sub>매치 기록, 역대 최고 등급, 거래 기록, 선수 이미지</sub><br><br><code>client.fcOnline</code><br><br></td>
</tr>
<tr>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/maplestory-sea.png" alt="MapleStorySEA" height="64"><br><br><b><a href="docs/maplestory-sea.md">MapleStorySEA</a></b><br><sub>캐릭터, 유니온, 길드</sub><br><br><code>client.maplestorySEA</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/maplestory-taiwan.png" alt="MapleStoryTaiwan" height="64"><br><br><b><a href="docs/maplestory-tw.md">MapleStoryTaiwan</a></b><br><sub>캐릭터, 유니온, 길드</sub><br><br><code>client.maplestoryTW</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/first-descendant.png" alt="퍼스트 디센던트" height="64"><br><br><b><a href="docs/first-descendant.md">퍼스트 디센던트</a></b><br><sub>계승자와 무기 도감, 장착 정보, 리더보드</sub><br><br><code>client.firstDescendant</code><br><br></td>
</tr>
<tr>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/mabinogi.png" alt="마비노기" height="64"><br><br><b><a href="docs/mabinogi.md">마비노기</a></b><br><sub>경매장, NPC 상점, 뿔피리, 캐릭터 목록, 던전 보상</sub><br><br><code>client.mabinogi</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/mabinogi-heroes.png" alt="마비노기 영웅전" height="64"><br><br><b><a href="docs/mabinogi-heroes.md">마비노기 영웅전</a></b><br><sub>캐릭터, 장비, 거래소, 명예의 전당</sub><br><br><code>client.mabinogiHeroes</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/sudden-attack.png" alt="서든어택" height="64"><br><br><b><a href="docs/sudden-attack.md">서든어택</a></b><br><sub>계급, 티어, 최근 동향, 매치 기록</sub><br><br><code>client.suddenAttack</code><br><br></td>
</tr>
<tr>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/kartrider-rush-plus.png" alt="카트라이더 러쉬플러스" height="64"><br><br><b><a href="docs/kartrider.md">카트라이더 러쉬플러스</a></b><br><sub>라이더 정보, 장착 칭호, 공지</sub><br><br><code>client.kartrider</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/baram-nara.png" alt="바람의나라" height="64"><br><br><b><a href="docs/baram.md">바람의나라</a></b><br><sub>캐릭터, 장비, 칭호, 길드</sub><br><br><code>client.baram</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/baram-yeon.png" alt="바람의나라: 연" height="64"><br><br><b><a href="docs/baram-yeon.md">바람의나라: 연</a></b><br><sub>캐릭터, 칭호</sub><br><br><code>client.baramYeon</code><br><br></td>
</tr>
<tr>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/v4.png" alt="V4" height="64"><br><br><b><a href="docs/v4.md">V4</a></b><br><sub>캐릭터, 명예</sub><br><br><code>client.v4</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><img src="docs/assets/games/hit2.png" alt="히트2" height="64"><br><br><b><a href="docs/hit2.md">히트2</a></b><br><sub>캐릭터</sub><br><br><code>client.hit2</code><br><br></td>
<td align="center" valign="middle" width="33%"><br><b><a href="docs/platform.md">NEXON Open API 공지</a></b><br><sub>점검과 API 변경 공지</sub><br><br><code>client.platform</code><br><br></td>
</tr>
</table>
<!-- prettier-ignore-end -->

던전앤파이터와 사이퍼즈는 [네오플 Developers](https://developers.neople.co.kr/)에서 따로 제공하므로 지원하지 않습니다.

## 에러 처리

조회에 실패하면 아래 표의 에러를 던집니다. 모두 `NexonError`에 속하고, 원인과 해결 방법은 `message`에 있습니다.

```js
import { NexonNotFoundError } from 'nexon-open-api';

// client는 시작하기에서 만든 것을 쓴다
try {
  const ocid = await client.maplestory.getOcid('캐릭터명');
  console.log(await client.maplestory.character.getBasic({ ocid }));
} catch (err) {
  if (err instanceof NexonNotFoundError) console.log('캐릭터를 찾을 수 없어요.');
  else throw err;
}
```

| 에러                     | 상황                                                          |
| ------------------------ | ------------------------------------------------------------- |
| `NexonNotFoundError`     | 캐릭터, 계정, 길드를 찾을 수 없음                             |
| `NexonBadRequestError`   | 이름이나 API Key가 비었거나, 날짜와 서버명 같은 입력이 잘못됨 |
| `NexonDataNotReadyError` | 데이터가 아직 준비되지 않음                                   |
| `NexonAuthError`         | API Key가 잘못됐거나 다른 게임의 API Key임                    |
| `NexonRateLimitError`    | 호출 허용량을 넘음                                            |
| `NexonMaintenanceError`  | 게임이나 NEXON Open API가 점검 중임                           |
| `NexonServerError`       | 넥슨 서버 오류                                                |
| `NexonError`             | 네트워크 오류, 응답 시간 초과 등                              |

점검을 따로 안내하려면 `NexonMaintenanceError`를 `NexonServerError`보다 먼저 검사해 주세요. 상황별 해결 방법은 [FAQ](docs/faq.md)에 있습니다.

## 설정 옵션

`new NexonClient({ ... })`에 넣습니다. `apiKey`만 필수입니다.

| 옵션                 | 기본값  | 설명                                                                  |
| -------------------- | ------- | --------------------------------------------------------------------- |
| `apiKey`             | 없음    | 발급받은 API Key                                                      |
| `timeoutMs`          | `10000` | 응답을 기다리는 시간(밀리초)                                          |
| `maxRetries`         | `3`     | 자동 재시도 횟수                                                      |
| `retryBaseDelayMs`   | `500`   | 첫 재시도 전 대기 시간(밀리초). 재시도할 때마다 두 배로 늘어남        |
| `debug`              | `false` | 요청과 응답 로그를 콘솔에 출력. 식별자는 가림                         |
| `responseValidation` | `false` | 응답 구조가 타입과 다르면 로그로 알림. `debug`나 `logger`와 함께 사용 |
| `logger`             | 없음    | 로그를 직접 처리할 함수 묶음. 예: `{ onRequest, onResponse }`         |

`logger`의 함수가 받는 값에는 API Key와 식별자가 들어 있으니 그대로 출력하지 말아 주세요.

## 서비스를 공개할 때

- API Key는 서버에만 둡니다. 브라우저 코드나 GitHub에 올리지 않습니다.
- 개발 단계 API Key는 초당 5건, 1일 1,000건까지 호출할 수 있습니다. 공개할 때는 서비스 단계 애플리케이션을 새로 등록합니다.
- 화면에 출처 `Data based on NEXON Open API`를 표시합니다.
- 캐시, 30일 이내 데이터 갱신, 식별자 관리는 [서비스 공개 체크리스트](docs/service-checklist.md)에서 확인해 주세요.

## 문서

- [시작 가이드](docs/getting-started.md): 설치, API Key 발급, 디스코드 봇, CommonJS와 TypeScript
- [실행 예제](examples/README.md): 캐릭터 카드, 랭킹, 전적, 경매장 시세
- [레시피](docs/recipes/README.md): 환산 계산기에 쓸 장비 옵션 모으기, 코디 카드
- [FAQ](docs/faq.md): 자주 겪는 상황과 해결
- [서비스 공개 체크리스트](docs/service-checklist.md): 호출 허용량, 캐시, 출처 표기
- [AI 코딩 도구 사용 안내](docs/ai-guide.md): AI에게 이 라이브러리를 알려 주는 방법
- [라이브러리 기능 및 비교](docs/why.md): 직접 호출하는 코드, 다른 라이브러리와의 차이
- [변경 이력](CHANGELOG.md)

## 실서버 검증 현황

2026년 11월 24일에 공개 캐릭터 42명으로 당시 조회 메서드 267개 중 263개를 호출했고, 응답과 타입이 다른 곳을 모두 고쳤습니다.

12월에 추가한 마비노기 API 3개와 메이플스토리, 메이플스토리M의 새 항목은 포털 문서를 보고 만들었습니다. 실제 응답과는 아직 대조하지 못했습니다.

검증 방법과 검증하지 못한 항목은 [실서버 검증 내용](docs/why.md#실서버-검증-내용)에 있습니다.

## 문의와 기여

오류와 제안은 [GitHub 이슈](https://github.com/Kimhasa/nexon-open-api-sdk/issues)에 남겨 주세요. 오류는 라이브러리 버전, 실행한 코드, 오류 메시지를 함께 적고, API Key와 식별자, 실제 캐릭터명, 닉네임은 빼 주세요. 코드를 고치려면 [기여 가이드](CONTRIBUTING.md)를 참고해 주세요.

## 라이선스

소스 코드는 [MIT 라이선스](LICENSE)를 따릅니다.

넥슨과 제휴하지 않았고 승인도 받지 않은 비공식 라이브러리입니다. 게임명, 로고, 데이터의 권리는 넥슨과 각 권리자에게 있습니다. 데이터를 무단으로 복제하거나 재배포하는 것과 넥슨의 승낙 없이 영리 목적으로 쓰는 것은 [NEXON Open API 이용약관](https://openapi.nexon.com/ko/support/terms/)에 따라 제한됩니다.
