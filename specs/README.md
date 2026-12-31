# NEXON Open API 스펙 (specs/)

SDK 구현의 원천 자료다. NEXON Open API 포털이 카테고리마다 공개하는 **OpenAPI 3.0.3 YAML**을 그대로 받아 git으로 관리한다.
포털에서 손으로 복사해 붙이는 절차는 더 이상 쓰지 않는다.

npm 패키지에는 포함되지 않는다 (`package.json`의 `files`가 `dist`만 배포).

## 디렉터리 구조

```
specs/
├── README.md                      # 이 문서
├── _template.md                   # 게임별 구현 노트 템플릿 (선택)
├── drift-baseline.json            # 사유가 확인된 의도적 SDK 차이
├── notices.json                   # 마지막으로 확인한 포털 공지의 공개 시각과 ID
└── openapi/                       # 생성물이라 손으로 고치지 않는다
    ├── index.json                 # manifest: 게임, 카테고리, 오퍼레이션 목록
    ├── .gitattributes             # YAML 원문 바이트 보존 (줄바꿈 정규화 금지)
    └── {slug}/{categoryId}.yaml   # 포털 원문 그대로
```

- `{slug}`는 포털 주소의 게임 식별자다 (`https://openapi.nexon.com/ko/game/{slug}/`). 예: `maplestory`, `heroes`, `kartrush`, `baramy`.
- `{categoryId}`는 포털 카테고리 id다 (`?id={categoryId}`).
- 언어가 여러 개면 `ko → en → zh-cht → 그 외` 순서로 하나만 저장한다. 고른 언어와 제공 언어 목록은 `index.json`에 있다.
- 던전앤파이터(`df`)와 사이퍼즈(`cyphers`)는 네오플 개발자센터로 연결되는 외부 API라 YAML이 없다. `index.json`에 `external: true`와 주소만 기록한다.

### `openapi/index.json`

```jsonc
{
  "schemaVersion": 1,
  "source": "https://openapi.nexon.com/ko/game/{slug}/",
  "games": [
    {
      "slug": "mabinogi",
      "name": "마비노기",
      "nameEng": "Mabinogi",
      "external": false, // true면 externalUrl만 있고 categories는 비어 있다
      "externalUrl": null,
      "categories": [
        {
          "id": 34,
          "name": "거대한 외침의 뿔피리 내역 조회",
          "language": "ko", // 저장한 YAML의 언어
          "availableLanguages": ["ko"],
          "file": "mabinogi/34.yaml", // specs/openapi/ 기준
          "fileUrl": "https://openapi.nexon.com/static/api/mabinogi/37_ko_script20241017040929.yaml",
          "timestamp": "20241017040929", // 파일명의 script{YYYYMMDDHHMMSS} = 포털 마지막 수정 시각
          "sha256": "…", // YAML 원문 해시
          "servers": ["https://open.api.nexon.com"],
          "operations": [
            {
              "method": "GET",
              "path": "/mabinogi/v1/horn-bugle-world/history",
              "operationId": "mabinogi_get_horn_bugle_world_history",
              "summary": "거대한 외침의 뿔피리 내역 조회",
            },
          ],
        },
      ],
    },
  ],
}
```

게임은 slug, 카테고리는 id, 오퍼레이션은 path와 method 순으로 정렬하고 객체 키도 정렬한다. 수집 시각 같은 가변 값은 넣지 않는다.
그래서 포털이 변하지 않았으면 다시 받아도 git diff가 없다.

`timestamp`가 `00000000000000`인 파일은 포털이 수정 시각을 주지 않은 것이다. 이런 파일의 변경은 `sha256`으로 감지한다.

## 명령

| 명령                               | 하는 일                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------- |
| `yarn specs:fetch`                 | 포털에서 전 게임 YAML을 받아 `specs/openapi/`를 갱신한다                  |
| `yarn specs:check`                 | 커밋된 `index.json`과 현재 포털을 비교해 변경 보고서를 낸다 (파일 무변경) |
| `yarn specs:coverage`              | 포털 오퍼레이션과 SDK(`src/games/**`)가 호출하는 경로를 대조한다          |
| `yarn specs:coverage --game tfd`   | 한 게임만                                                                 |
| `yarn specs:coverage --json`       | JSON 출력                                                                 |
| `yarn specs:check --manifest <p>`  | 다른 기준 manifest와 비교 (테스트용)                                      |
| `yarn specs:check --current <p>`   | 포털에 재요청하지 않고 이미 수집한 manifest와 비교                        |
| `yarn specs:check --report <path>` | Markdown 보고서 저장 위치 지정                                            |
| `yarn specs:diff`                  | Git HEAD와 작업 트리의 오퍼레이션, 파라미터, 응답 스키마 비교             |
| `yarn specs:diff --base <git-ref>` | 기준 커밋 지정                                                            |
| `yarn specs:diff --live`           | 포털 스냅샷을 임시 디렉터리에 수집하고 기준 커밋과 비교                   |
| `yarn specs:drift --game <slug>`   | 현재 SDK 코드와 Git HEAD에 커밋된 응답 스키마, 쿼리 비교                  |
| `yarn specs:drift --summary`       | 게임별 집계만 표시                                                        |
| `yarn specs:notices --report <p>`  | 마지막으로 확인한 공지 이후의 새 공지를 저장하고 공지 기준 갱신           |

로그인과 API Key는 필요 없다. 포털에는 요청을 하나씩 차례로 보낸다 (전체 60여 건, 30초 안팎).
`specs:diff`와 `specs:drift` 모두 `--json`을 지원한다. `specs:diff --json`은 `counts`, `changes`(SEMVER 등급이 있는 변경), `notes`(등급이 없는 참고 항목)를 낸다. `specs:drift --json`은 게임별 `findings`(`reason`이 없으면 baseline 외 drift), `deprecated`, `unresolved`, `hints`(확인 필요)와 전체 `staleBaseline`(낡은 baseline)을 낸다.

### 종료 코드

| 명령             | 0                           | 1                                                     |
| ---------------- | --------------------------- | ----------------------------------------------------- |
| `specs:fetch`    | 수집과 저장 성공            | 네트워크나 파싱 실패. **기존 파일은 건드리지 않는다** |
| `specs:check`    | 수집 성공 (변경이 있어도 0) | 수집 실패 또는 기준 manifest 없음. 변경 감지가 아니다 |
| `specs:coverage` | 정상                        | manifest 없음, 잘못된 인자                            |
| `specs:diff`     | 비교 성공 (변경이 있어도 0) | 기준 커밋, YAML 파싱 또는 수집 실패                   |
| `specs:drift`    | 분석 성공                   | 분석 실패 또는 `--strict`에서 baseline 외 drift 확인  |
| `specs:notices`  | 공지 수집 성공              | 네트워크나 파싱 실패                                  |

`specs:check`의 변경 여부는 표준 출력의 `changes_detected=true|false`와, GitHub Actions에서는 step output
(`changes_detected`, `changes_count`, `report_path`, `fingerprint`)으로 확인한다.
`specs:diff`는 `major_count`, `deprecate_count`, `minor_count`, `note_count`를 step output에 쓴다. `note_count`는 참고 항목 수이고 앞의 세 건수에 들어가지 않는다.
`specs:drift --strict`의 종료 코드는 baseline 외 drift만 본다. 확인 필요, 분석 불가, 낡은 baseline은 보고서와 GitHub Actions 경고 주석에 건수가 나오지만 종료 코드를 바꾸지 않는다.

### Semver 분류

분류는 [SEMVER.md](../SEMVER.md)의 SDK 공개 계약을 기준으로 한다.

| 분류      | 포털의 변경                                                                                                                 | SDK 반영                                                                      |
| --------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| MINOR     | 오퍼레이션, 응답 필드, 선택 파라미터 추가                                                                                   | 새 메서드를 추가하고 새 필드와 파라미터를 optional로 노출                     |
| MINOR     | 타입의 합집합 확장, enum 값 추가나 제한 해제, 파라미터 필수 해제, 응답 필수화, 입력의 null 제약 완화, 응답의 null 제약 강화 | 호환되는 범위에서 타입을 조정                                                 |
| DEPRECATE | 오퍼레이션, 응답 필드 또는 파라미터 삭제                                                                                    | MINOR에서 `@deprecated`와 optional 또는 메서드 호출 경고, 다음 MAJOR에서 제거 |
| DEPRECATE | `deprecated: true` 표시 추가                                                                                                | `@deprecated`만 붙인다. 필드는 계속 오므로 optional로 바꾸지 않는다           |
| MAJOR     | 호환되지 않는 타입이나 format 변경(배열↔객체 포함), enum 값 삭제나 제한 도입                                                | 공개 타입과 호출 계약 변경을 검토                                             |
| MAJOR     | 필수 파라미터 추가, 선택→필수, 응답 필수 해제, 응답에 null 허용 또는 입력에서 null 제외                                     | 영향 범위와 마이그레이션 검토                                                 |
| MINOR     | 오퍼레이션에 200 응답 스키마 추가                                                                                           | 새 응답 계약을 검토                                                           |
| MAJOR     | 오퍼레이션의 200 응답 스키마 제거, 배열 원소 스키마 지정 여부 변경                                                          | 응답 계약 변경을 검토                                                         |

diff는 200 응답의 미디어 유형별로 배열 원소와 중첩 속성까지 비교한다. 같은 YAML의 `#/components/…` 참조를 해석한다.
예제, 요청 본문, 합성 스키마(`oneOf`, `allOf` 등) 자체의 변경은 manifest 보고서에서 확인한다.
같은 게임에 동일한 method와 path가 여러 카테고리에 나오면 파일 경로순 첫 문서를 사용한다.

오퍼레이션, 파라미터, 응답 필드의 설명(`description`)과 요약(`summary`), 파일 전체 안내문(`info.description`. 경로는 `info`, 오퍼레이션 자리에는 파일 이름), 값 범위(`minimum`, `maximum`), 기본값(`default`) 변경과 `deprecated` 표시 삭제는 SEMVER 등급 없이 보고서의 "참고" 절에 나온다. 포털은 구조를 그대로 두고 설명 문장으로만 미사용이나 null 응답을 알리기도 하므로(2026-12-17 메이플스토리 유니온 아티팩트) 이 절도 읽는다. 안내가 SDK에 반영됐는지는 drift의 "확인 필요"가 알려 준다.

drift는 직접 HTTP 호출이 있는 SDK 메서드를 JSON 200 응답과 비교한다. 의도적으로 변환하는 반환 타입은 JSON 결과의 `operation`, `path`, `kind` 값을 복사하고 확인한 `reason`을 필수로 작성한다.

```json
[
  {
    "operation": "GET /example/v1/items",
    "path": "response",
    "kind": "type-mismatch",
    "reason": "SDK는 단일 응답을 목록으로 정규화한다."
  }
]
```

baseline 항목은 `operation`, `path`, `kind`로 drift와 맞춘다. `type-mismatch`와 `enum-mismatch`처럼 값이 있는 항목에는 JSON 결과의 `spec`, `sdk` 값을 함께 적을 수 있다. 값을 적으면 그 값까지 같을 때만 인정하므로, 포털이나 SDK 타입이 사유와 다른 값으로 바뀌면 다시 baseline 외 drift로 드러난다.

```json
{
  "operation": "GET /example/v1/meta/enchant",
  "path": "response.enchant_grade",
  "kind": "type-mismatch",
  "spec": "number",
  "sdk": "string",
  "reason": "2026-11-24 실 API 응답은 포털에 적힌 number가 아니라 string이다."
}
```

drift 보고서에는 baseline 외 drift 말고도 세 가지가 따로 나온다. 셋 다 `--strict`를 실패시키지 않는다.

- **확인 필요:** 사람이 스펙 설명을 읽고 판단할 항목이다. 반영하거나, 의도한 차이면 같은 `operation`, `path`, `kind`로 baseline에 올린다.
  - `retirement-notice`: 설명이 미사용이나 삭제 예정을 알렸는데 SDK에 `@deprecated`가 없다. 한국어, 영어, 번체 중국어의 정해진 표현만 찾는다.
  - `null-notice`: 설명이 null 응답을 말하는데 SDK 타입이 null을 받지 않는다.
  - `enum-mismatch`: 목록 밖의 값도 받는 타입(`'연' | (string & {})`)의 자동 완성 후보가 스펙 enum과 다르다.
- **분석 불가:** 합성 스키마, 유니온 타입, 동적 URL처럼 도구가 비교하지 못한 곳이다. 스펙과 타입을 직접 대조한다.
- **낡은 baseline:** 지금의 어떤 drift와도 맞지 않는 항목이다. 포털이 표기를 고쳐 차이가 사라졌으면 항목과 그 차이를 설명하던 SDK 주석을 지운다. 값만 달라졌으면 사유를 다시 확인한다.

drift가 비교하는 범위는 다음과 같다.

- 응답 필드는 타입 이름, null 허용 여부, `deprecated: true` 표시(`missing-sdk-deprecation`)를 비교한다. `format`, `enum`, `required`는 비교하지 않는다.
- 쿼리는 키, 필수 여부, enum 값을 비교하고 path 파라미터는 enum 값만 비교한다. SDK 타입이 정해진 값만 받으면 스펙 enum과 다를 때 drift(`enum-mismatch`)다. header 파라미터, 쿼리 타입, 값 범위, 직렬화는 비교하지 않는다.
- 한쪽이 단일 객체이고 다른 쪽이 목록이면 `type-mismatch`를 보고한 뒤에도 객체와 목록 원소의 필드를 계속 비교한다 (원소 경로는 `[]`).
- 한쪽에만 있는 객체(`missing-sdk-field`, `missing-spec-field`)의 하위 필드는 비교하지 않는다. 이런 항목을 baseline에 올렸으면 포털이 바뀔 때 그 아래를 직접 확인한다. 지금은 퍼스트 디센던트 `GET /static/tfd/meta/{language_code}/core-type.json`의 `available_item_option`이 해당한다.
- 응답 객체의 단일 문자열 필드를 그대로 돌려주는 메서드(`getOcid` 등)는 그 필드와 반환 타입을 비교한다.
- `http.get`에 적은 원응답 타입은 비교하지 않는다. 마비노기 영웅전 랭킹이나 EA SPORTS FC 온라인 `getSeasonMeta`처럼 원응답을 바꿔 반환 타입이 스펙과 같아지는 차이는 보고되지 않으므로 baseline 대신 코드 주석에 실측 날짜와 함께 남긴다.
- `HttpClient`를 직접 호출하지 않는 공개 메서드는 대상에서 빠진다.

런타임 shape(`shapes.ts`)가 응답 타입의 최상위 키와 맞는지는 `yarn test`(`tests/unit/specs/response-shapes.test.ts`)가 확인한다.

## 포털 변경 대응 절차

1. 월요일 00:00 UTC의 **API Monitor** 실행 요약과 `specs/auto-update` → `main` PR을 확인한다. PR을 만들거나 갱신하지 못했으면 `api-change` 이슈에서 보고서와 비교 링크를 확인한다. 공지 목록은 [NEXON Open API 공지](https://openapi.nexon.com/ko/support/notice/) 페이지가 사용하는 공개 JSON으로 수집한다.
2. PR 본문의 `specs:diff` 결과를 심각도별로 읽는다. 로컬에서 재검토할 때는 `yarn specs:diff --base origin/main`을 실행한다. "참고" 절의 설명 변경도 읽고 미사용 안내, JSDoc의 코드값 설명, SDK 입력 검증 범위를 맞춘다. 참고 항목만 있는 변경에도 SDK Auto Update가 실행된다. 오타 수정처럼 SDK에서 고칠 내용이 없으면 커밋 없이 PR 코멘트에 이유만 남는다. 공지 목록이나 예제처럼 diff가 비교하지 않는 부분만 바뀌어 네 건수가 모두 0이면 실행되지 않는다.
3. 스펙 갱신 커밋이 있는 브랜치에서 `yarn specs:drift --game <slug>`로 SDK 반영 대상을 확인한다. `yarn specs:coverage`로 누락된 엔드포인트를 점검한다. 보고서의 "확인 필요"는 설명을 읽고 반영하고, "낡은 baseline"에 나온 항목은 `specs/drift-baseline.json`에서 지운다.
4. SDK Auto Update가 제안한 MINOR, DEPRECATE, 설명 수정을 검토한다. MAJOR와 새 게임의 공용 진입점 변경은 직접 판단하고 수정한다.
5. `CHANGELOG.md`와 [SEMVER.md](../SEMVER.md)에 따른 버전을 검토하고 사람이 머지한다.

CI의 **Spec Drift** 게이트는 커밋된 스펙과 SDK 코드를 로컬에서 읽어 `yarn specs:drift --strict`를 실행한다. 새 drift는 수정하거나 의도적인 차이의 사유를 `specs/drift-baseline.json`에 기록해야 한다. 응답 타입에서 스펙보다 넓게 `null`을 허용하는 경우는 허용한다. 포털에서 제거됐거나 그 경로에 명세되지 않았지만 공개 타입 호환을 위해 `@deprecated`로 유지하는 필드, 쿼리, 오퍼레이션도 허용하고 보고서에서 따로 집계한다 (다음 MAJOR에서 삭제). 도구는 `@deprecated` 표시만 보고 그 필드가 예전 스펙에 있었는지는 확인하지 않는다. 그러므로 넓은 타입을 다시 쓰면서 딸려 온 새 필드를 `@deprecated`로 내보내지 말고 `Omit`으로 뺀다.

### 워크플로 운영

- Settings → Actions → General → Workflow permissions에서 **Allow GitHub Actions to create and approve pull requests**를 켠다. 모니터는 스펙 커밋에서 type-check, test, drift를 직접 실행해 결과를 PR에 기록한다. 봇이 만든 PR의 이벤트 기반 CI는 사람의 실행 승인이 필요할 수 있다. [GitHub 토큰의 워크플로 트리거 규칙](https://docs.github.com/en/actions/concepts/security/github_token#when-github_token-triggers-workflow-runs)
- Claude 구독 토큰은 `claude setup-token`으로 만들고 `gh secret set CLAUDE_CODE_OAUTH_TOKEN`에 입력한다. Anthropic API 키를 사용할 때는 `gh secret set ANTHROPIC_API_KEY`에 입력한다. 둘 다 있으면 OAuth 토큰을 사용한다. 시크릿이 없으면 스펙 PR에 건너뛴 이유를 남긴다.
- repository variable `SDK_AUTO_IMPLEMENT=false`로 SDK 자동 수정을 끈다. `CLAUDE_MODEL`과 `CLAUDE_MAX_TURNS`로 기본값 `claude-sonnet-5-5`, `300`을 바꿀 수 있다. `claude-code-action`은 성공한 실행도 턴 수가 이 값을 넘으면 실패로 처리하므로 넉넉히 둔다(필드 80여 개를 반영한 2026-12-21 실행이 97턴). 열린 스펙 PR의 번호로 **SDK Auto Update**를 수동 실행해 재시도한다.
- Claude는 포털 콘텐츠를 데이터로 읽고, 쓰기 권한이 없는 검증 job에서 지정 경로와 명령만 사용한다. 게시 job은 별도 runner에서 허용 경로의 패치만 커밋한다. 통과한 경우 `ci.yml`을 명시적으로 실행한 뒤 PR에 결과를 남긴다. 실패하거나 MAJOR가 남으면 PR에서 사람이 처리한다. 자동 머지와 배포는 하지 않는다.
- **Claude의 Bash 샌드박스**: Claude는 네트워크가 없고 작업 폴더에만 쓸 수 있는 샌드박스(bubblewrap + seccomp)에서 검사 명령을 실행하고, 실패를 직접 고친다.
  - GitHub 호스팅 runner(Ubuntu 26.04)는 AppArmor의 `bwrap-userns-restrict` 프로필로 bwrap이 실행한 프로세스의 capability를 모두 막는다. 이 프로필이 남아 있으면 샌드박스가 `apply-seccomp: write /proc/self/setgroups ... Permission denied` 로 시작되지 않아 Claude가 명령을 하나도 실행하지 못한다. 2026-11-24 ~ 12-21 실행이 이 상태였다. 그래서 Claude가 손으로 맞춘 서식(12-07)과 `llms-full.txt`(12-14)가 게이트에서 걸려 자동 반영이 실패했다.
  - 그래서 준비 단계가 `kernel.apparmor_restrict_unprivileged_userns=0` 설정과 함께 이 프로필을 내린다(`apparmor_parser -R`). 둘 다 job마다 새로 만들어지는 runner VM의 호스트 정책이고, 샌드박스가 거는 제한은 그대로다. 2026-12-24에 runner에서 네트워크, 작업 폴더 밖 쓰기, user namespace 생성이 계속 막히는 것을 확인했다.
  - 샌드박스를 약하게 만드는 설정(`allowAllUnixSockets`, `enableWeakerNestedSandbox`, 샌드박스 끄기)은 쓰지 않는다. Docker 소켓 등을 통한 샌드박스 탈출과 OAuth 토큰 노출 위험이 있기 때문이다.
  - 샌드박스에서 도는 명령은 `type-check`, `lint`, `test`, `build`, `examples:check`, `prose:check`, `specs:drift`, `specs:coverage` 다. `tsx` CLI는 IPC용 Unix 소켓을 열어 샌드박스에서 실패하므로, Claude가 실행하는 스크립트(`docs:llms`, `prose:check`, `specs:coverage`, `specs:drift`)는 `package.json` 에서 `node --import tsx` 로 실행한다.
  - Prettier(`format`, `format:check`)와 `check:exports` 는 샌드박스에서 돌지 않는다. Prettier는 샌드박스가 작업 폴더에 만드는 보호용 파일(`.bashrc`, `.mcp.json` 등)을 읽지 못하고, `check:exports` 의 `npm pack` 은 홈 디렉터리에 쓴다. 이 둘과 `llms-full.txt` 재생성은 워크플로가 맡는다.
  - `~/.gitconfig` 는 Read deny 규칙에 넣지 않는다. `claude-code-action` 이 세션 직전에 이 파일을 만드는데(`safe.bareRepository`), deny 규칙이 있으면 샌드박스에서 파일을 열 수 없게 가려진다. git은 전역 설정을 열지 못하면 모든 명령을 중단하므로, Claude가 `git status` 와 `specs:drift`(git으로 스펙 스냅샷을 읽는다)를 쓰지 못했다(2026-12-24). Claude 설정의 `env` 로 `GIT_CONFIG_GLOBAL` 을 넘기는 방법은 샌드박스의 git에 전달되지 않았다. 이 job의 `~/.gitconfig` 에는 action이 쓴 `safe.bareRepository` 만 있고, 토큰은 checkout(`persist-credentials: false`)과 action(credential helper) 모두 git 설정에 남기지 않는다.
  - Claude의 Bash는 허용 목록의 검사 명령과 읽기 전용 명령만 실행한다. 파일을 지우는 명령이 없으므로 Claude가 만들다 만 임시 파일은 남는다. 워크플로는 게이트 전에 SDK 파일 종류(`src/games/**/*.ts`, `tests/**/*.ts`, `docs/**/*.md`, `examples/` 의 `.ts`, `.mjs`, `.cjs`, `.md`)가 아닌 새 파일을 지우고 PR 코멘트의 "패치에서 제외한 파일"에 적는다. 2026-12-24 실행에서 `tests/.tmp-apply.py` 가 그대로 게시된 뒤 추가했다.
  - Claude 편집이 끝나면 비밀값이 없는 단계에서 워크플로가 `docs:llms` 와 `format` 으로 생성물을 다시 만들고, 9개 게이트를 독립적으로 실행해 통과한 패치만 게시한다. Claude 단계가 실패로 끝나도(턴 수 초과 판정 등) 요약 파일을 남겼으면 게이트 결과로 게시 여부를 정하고, PR 코멘트에 그 사실을 적는다.
  - 게이트의 `specs:drift` 는 실행되는지만 본다. baseline 밖 drift가 남아도 반영한 부분은 게시하고 PR 코멘트의 "남은 drift"에 항목을 적는다. 이때 CI의 Spec Drift(`--strict`)는 실패하므로, 남은 항목(보류한 MAJOR나 Claude가 놓친 항목)을 사람이 마무리한다. 여러 오퍼레이션이 함께 쓰는 타입에 필드를 추가하면 다른 오퍼레이션에 `missing-spec-field` 가 새로 생기는 경우가 대표적이다.
  - 준비 단계는 샌드박스 조건을 미리 확인해, 시작할 수 없으면 실행 요약에 경고를 남긴다. 이때 Claude는 편집만 하고 게이트가 검증한다. runner 이미지가 바뀌어 다시 실패하면 이 경고와 Claude 요약의 "검증 결과"에서 먼저 드러난다.
  - 이전에 Claude 단계가 바로 끝났던 원인은 MCP 설정 형식(`{"mcpServers":{}}`)과 `.git/**` deny 규칙이었고 둘 다 고쳤다.
- 모니터는 실행이 끝날 때 REST API로 자기 워크플로를 활성화한다. 이미 비활성화된 경우 Actions에서 먼저 **Enable workflow**를 선택한다. GitHub는 active 상태에서 호출할 때 60일 타이머 갱신을 공식 보장하지 않는다. [GitHub schedule 및 비활성화 규칙](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
- 검증할 때는 오래된 포털 스냅샷을 가진 테스트 브랜치에서 **API Monitor**의 `dry_run`을 선택한다. 실행 요약의 diff, 공지와 검증 결과를 확인한 뒤 `main`에 통합하고 실제 수동 실행으로 PR, SDK 코멘트와 `ci.yml` 실행을 확인한다. 모니터가 새 스냅샷을 감지하면 롤링 브랜치를 갱신하므로 검토자가 작업한 별도 수정은 별도 브랜치에서 관리한다.

## 구현할 때 스펙 읽는 법

1. `specs/openapi/index.json`에서 게임 → 카테고리 → 오퍼레이션 목록을 찾는다.
2. 해당 `specs/openapi/{slug}/{categoryId}.yaml`의 `paths`(파라미터)와 `components.schemas`(응답 필드)를 읽는다.
3. YAML은 들여쓰기가 파일마다 다르다(2칸/4칸 혼재). 정규식이 아니라 YAML 파서로 읽는다.

알아 둘 한계:

- YAML에는 필드 단위 `example`만 드문드문 있고 완성된 예시 응답 JSON은 없다. fixture는 스키마에서 합성해야 한다.
- 스펙과 실제 응답이 다를 수 있다. 실제 응답을 확인하려면 게임별 API Key가 필요하다.
- 정적 메타데이터(`/static/{slug}/meta/...`)는 API Key 없이도 실제 데이터가 내려온다.

## 커버리지 표의 한계

`yarn specs:coverage`는 소스를 정규식으로 훑는 휴리스틱이다. 한계는 실행할 때마다 출력 끝의 "한계" 절에 나온다. 요약하면:

- 리터럴 URL, `buildUrl('리터럴')`, `BASE`류 상수, `endpoints.ts` 객체만 인식한다.
- "구현"은 경로가 소스에 있다는 뜻이지 타입이 스펙과 맞는다는 뜻이 아니다.
- HTTP 메서드, 호스트, 경로 변수 이름은 매칭에 쓰지 않는다.

## 이전 방식에서 바뀐 것

- `specs/maplestory-sea.md`(포털 화면을 손으로 복사한 10,444줄)는 삭제했다. 같은 내용의 원본이
  `specs/openapi/maplestorysea/45.yaml`(캐릭터), `46.yaml`(유니온), `47.yaml`(길드)에 있다.
  예전 파일이 필요하면 `git show v0.1.1:specs/maplestory-sea.md`로 볼 수 있다.
- `specs/_template.md`는 API 스펙을 옮겨 적는 양식에서, 스펙에 없는 구현 결정만 적는 노트 양식으로 바뀌었다.
- `scripts/api-monitor.ts`와 `scripts/api-snapshot.json`은 `yarn specs:check`와 `specs/openapi/index.json`으로 대체했다.
