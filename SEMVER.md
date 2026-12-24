# Semver Policy

이 SDK는 [Semantic Versioning 2.0.0](https://semver.org/)을 따르며,
**서드파티 API 래퍼**에 특화된 버전 정책을 적용합니다.

## 버전 규칙

### MAJOR (breaking)

- public 클래스, 메서드, 타입의 제거 또는 이름 변경
- 메서드 반환 타입에서 필드 삭제 (narrowing)
- 필수 파라미터 변경
- Node.js 최소 버전 상향 (예: 18 → 20)
- 게임 클라이언트 제거

### MINOR (feature, non-breaking)

- 새 메서드, sub-client, 게임 클라이언트 추가
- 기존 응답 타입에 optional 필드 추가
- 기존 메서드에 optional 파라미터 추가
- 새 에러 서브클래스 추가
- 기존 API의 deprecation 표시 (메서드는 런타임 경고도 추가)

### PATCH (fix, non-breaking)

- URL 구성, 날짜 포맷, 에러 분류 등의 버그 수정
- 응답 타입 수정 (필드 제거 없이 타입 보정)
- 문서 개선
- 내부 리팩토링 (public API 변경 없음)
- devDependencies 업데이트

## 넥슨 API 변경 시 대응

이 SDK는 넥슨이 통제하는 API를 래핑하므로, API 측 변경에 대한 대응 규칙이 필요합니다.

### 넥슨이 응답 필드를 추가한 경우

→ **MINOR**: SDK 타입에 optional 필드로 추가합니다. 기존 코드는 그대로 동작합니다.

```ts
// before
interface CharacterBasic {
  character_name: string;
  character_level: number;
}

// after (MINOR)
interface CharacterBasic {
  character_name: string;
  character_level: number;
  new_field?: string;
}
```

### 넥슨이 응답 필드를 삭제한 경우

→ **MINOR**: 해당 필드에 `@deprecated` 를 붙이고 optional로 바꿉니다. 삭제된 필드가 응답에 아직 올 때는 필요에 따라 런타임 경고를 추가합니다 (예: 메이플스토리M V코어의 `slot_id`).
→ **다음 MAJOR**: deprecated 필드를 타입에서 제거합니다.

제거를 예고했지만 포털 스펙에 아직 남아 있는 필드(예: MapleStoryTaiwan 캐시 장비 `skills`)는 응답에 계속 오므로 `@deprecated` 만 붙입니다. optional로 바꾸거나 런타임 경고를 넣지 않습니다.

```ts
// 1단계 (MINOR): deprecated 표시
interface CharacterBasic {
  /** @deprecated 넥슨 API에서 제거됨 (v0.3.0). 다음 major 버전에서 삭제 예정. */
  removed_field?: string;
}

// 2단계 (MAJOR): 타입에서 삭제
interface CharacterBasic {
  // removed_field 삭제
}
```

### 넥슨이 필드 타입을 변경한 경우

→ **MAJOR**: SDK 타입을 바꿀 수밖에 없는 경우입니다.
→ **MINOR**: 타입을 확장(widening)할 수 있는 경우입니다 (예: `number` → `number | string`).

### 넥슨이 엔드포인트를 삭제한 경우

→ **MINOR**: 해당 메서드에 `@deprecated` 를 붙이고 런타임 경고를 추가합니다.
→ **다음 MAJOR**: 메서드를 제거합니다.

## 검증 주기

- 게임별 마지막 검증 날짜는 `getApiMetadata(gameId)?.lastVerifiedAt` 으로 확인합니다.
- `responseValidation: true` 옵션을 켜면 응답 구조가 SDK 타입과 달라졌을 때 알 수 있습니다.
- `yarn test:{game}`(`scripts/test-*.ts`)과 `yarn test:deep` 으로 실제 API 응답을 확인합니다.

## Pre-1.0 주의사항

`0.x.y` 버전에서는 MINOR 변경이 breaking을 포함할 수 있습니다.
안정적인 API는 `1.0.0` 부터 보장합니다.
