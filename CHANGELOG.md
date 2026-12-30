# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

See [SEMVER.md](SEMVER.md) for versioning rules specific to this API wrapper SDK.

엔드포인트 개수는 SDK의 공개 API 메서드 수를 기준으로 셉니다 (메서드 1개 = 넥슨 API 경로 1개).

## [Unreleased]

## [0.3.1] - 2026-12-30

코드와 타입은 0.3.0과 같다. npm에 표시되는 문서와 설명만 바꿨다.

### Changed

- README를 짧게 다시 썼다. 게임별 진입점으로 가져오는 방법은 시작 가이드로, 재시도 대기 시간과 읽을 수 없는 응답의 설명은 FAQ로 옮겼다
- npm 패키지 설명을 한국어로 바꿨다

### Fixed

- README의 설정 옵션 표에서 `logger` 를 함수라고 적은 설명을 고쳤다. `logger` 는 `{ onRequest, onResponse }` 처럼 함수를 담은 객체이며, 함수를 바로 넣으면 아무 일도 일어나지 않는다

## [0.3.0] - 2026-12-28

### Added

- **마비노기** 포털 스펙 변경(2026-12-11) 반영 (API 5개 → 8개). 포털 스펙 기준이며 실 API는 아직 확인하지 않았다.
  - 내 캐릭터 목록 `character.getList()`
  - 던전 개인 보상 획득 내역 `dungeon.listRewards()`
  - 던전 공용 상자 분배 보상 획득 내역 `dungeon.listSharedRewards()`
  - 새 메서드를 담은 sub-client `client.mabinogi.character`(`MabinogiCharacterClient`)와 `client.mabinogi.dungeon`(`MabinogiDungeonClient`)
  - 새 타입 `MabinogiCharacterSummary`, `MabinogiCharacterAccount`, `MabinogiCharacterList`, `MabinogiDungeonRewardRequest`, `MabinogiDungeonRewardItem`, `MabinogiDungeonRewardEntry`, `MabinogiDungeonReward`, `MabinogiDungeonSharedRewardEntry`, `MabinogiDungeonSharedReward`
  - 마비노기 전용 식별자 타입 `MabinogiOCID`. 캐릭터 목록이 돌려주는 `ocid` 와 던전 보상 조회에 넣는 `ocid` 가 이 타입이다. 메이플스토리의 `OCID` 와는 다른 타입이라 서로 바꿔 넣을 수 없다
  - 던전 보상 조회는 `date` 와 `cursor` 를 요청 전에 검사한다. `date` 는 달력에 있는 `YYYY-MM-DD` 날짜여야 하고, 스펙이 조회 시작일로 적은 2026-12-10보다 이르면 안 된다. 빈 문자열인 `date` 나 `cursor` 도 `NexonBadRequestError`(`OPENAPI00004`)로 알린다
  - 실 API 스크립트 `yarn test:mabinogi` 가 새 메서드 3개를 함께 호출한다
- **메이플스토리** 포털 스펙 변경(2026-12-17) 반영. 새 필드는 모두 optional이라 기존 코드는 그대로 동작한다. 포털 스펙 기준이며 실 API는 아직 확인하지 않았다.
  - 장착 펫 `character.getPetEquipment()`: 월드 링크 펫 `world_link_pet_1_*` ~ `world_link_pet_3_*`, `world_link_pet_equipment_preset`, `world_link_petite_luna_pet_skill`, 펫 외형 슬롯 `pet_look_slot_activate_flag`, `pet_look_apply_flag`, `pet_1_look` ~ `pet_3_look`
  - HEXA 스탯 `character.getHexaMatrixStat()`: HEXA 스탯 IV 코어 `character_hexa_stat_core_4`, `preset_hexa_stat_core_4`
  - 장착 심볼 `character.getSymbolEquipment()`: 어센틱 스펙트럼 `symbol_authentic_spectrum`
  - 유니온 아티팩트 `union.getArtifact()`: 적용 중인 프리셋 번호 `use_preset_no`, 프리셋 정보 `union_artifact_preset_1` ~ `_3`
  - 연무장 `battlePractice.getCharacterInfo()`: 월드 링크 펫 `world_link_pet_*`, `world_link_petite_luna_pet_skill`, HEXA 스탯 IV 코어 `character_hexa_stat_core_4`
  - 새 타입 `PetLookSlot`, `SymbolAuthenticSpectrum`, `CharacterSymbolInfo`, `UnionArtifactPreset`, `UnionArtifactPresetCrystal`
  - `world_link_pet_equipment_preset` 은 객체와 배열을 모두 받는다. 포털 스펙은 객체로 적지만, 스펙 정의가 같은 `world_share_pet_equipment_preset` 이 2026-11-24 실측에서 배열로 왔기 때문이다. `null` 이 아니면 `Array.isArray()` 로 구분한다
  - `pet_activate_flag` 설명에 코드값 `"2"`(월드 링크 펫)를 추가했다
  - 새 필드를 런타임 응답 shape 검증(`responseValidation`)과 테스트 fixture에 반영했다
- **메이플스토리M** 포털 스펙 변경(2026-12-03) 반영. 모두 optional 필드라 기존 코드는 그대로 동작한다. 포털 스펙 기준이며 실 API는 아직 확인하지 않았다.
  - 장착 장비 `character.getItemEquipment()`: 스타포스 추가효과 `starforce_bonus_option` (장비 프리셋 포함)
  - 장착 펫 `character.getPetEquipment()`: 월드 공유 펫 여부 `pet_1_world_share` ~ `pet_3_world_share`
- **루트 진입점** `nexon-open-api` 가 게임별 진입점의 공개 이름을 모두 다시 내보낸다. 이전에는 이름을 따로 나열해 일부가 루트에서 빠져 있었다. 기존 이름은 그대로다
  - 메이플스토리: sub-client 클래스 8개(`MapleStoryCharacterClient`, `MapleStoryUnionClient` 등), 요청 타입 `OcidRequest`, `OcidDateRequest`, `GuildIdRequest`, `GuildIdDateRequest`, 응답 타입 `ClassItemExceptionalOption`, `BattlePracticeSkillInfo`, 새로 공개한 타입 `ClassItemEquipment`(에반 드래곤 장비, 메카닉 장비), `AndroidCashItemColoringPrism`, `EquippedLinkSkillInfo`. 새로 공개한 타입은 `nexon-open-api/maplestory` 에서도 가져올 수 있다
  - 메이플스토리M: sub-client 클래스 5개와 응답에 중첩된 타입 23개(`MGuildMember`, `MSkillInfo`, `MHexaStatCore`, `MUnionBattleMap` 등)
  - MapleStorySEA: sub-client 클래스 3개, 새 타입 `SEASkillGrade`, `SEAWorldName`, `SEAClassItemExceptionalOption`
  - HTTP 로그 정보 타입 `HttpRequestInfo`, `HttpResponseInfo`, `HttpRetryInfo`. 직접 만든 `logger` 함수의 인자 타입으로 쓴다
- **게임별 진입점**에 빠져 있던 이름을 추가했다
  - `nexon-open-api/maplestory-m`: 위의 sub-client 와 중첩 타입, `OCID`, `GuildId`, `NexonDate`
  - `nexon-open-api/maplestory-sea`: 위의 sub-client 와 새 타입, `OCID`, `GuildId`, `NexonDate`, `OcidDateRequest`, `GuildIdDateRequest`
  - `nexon-open-api/maplestory-tw`: `OCID`, `GuildId`, 날짜 변환 함수 타입 `TWFormatQueryDate`
  - `nexon-open-api/fconline`: 계정 식별자 타입 `OUID`
- 봇의 선택지처럼 실행 중에도 쓸 수 있는 값 목록을 내보낸다. 마비노기 `MABINOGI_SERVERS`, `MABINOGI_NPC_NAMES`, `MABINOGI_AUCTION_ITEM_CATEGORIES`, 서든어택 `SUDDEN_ATTACK_MATCH_MODES`, `SUDDEN_ATTACK_MATCH_TYPES`, MapleStoryTaiwan `TW_SKILL_GRADES`, `TW_WORLD_NAMES`
  - 퍼스트 디센던트 `TFD_PLATFORM_TYPES`, `TFD_LEADERBOARD_TYPES`, `TFD_LEADERBOARD_SQUAD_USER_COUNTS`, `TFD_LEADERBOARD_VOID_INTERCEPT_BATTLE_CONTENTS_TYPES`, `TFD_RECOMMENDATION_PERIODS`, EA SPORTS FC 온라인 `FC_TRADE_TYPES` 도 내보낸다
- **메이플스토리** 종합 랭킹과 무릉도장 랭킹의 직업 조건 `class` 를 편집기가 자동완성한다. 값 목록은 새 타입 `RankingClass`(98개)이고, 목록에 없는 문자열도 그대로 받는다
- **메이플스토리M** 샤레니안 랭킹 항목 타입에 랭킹별 이름 `MSharenianBattlefieldRankingItem`, `MSharenianWaterwayRankingItem` 을 붙였다
- **MapleStorySEA** `character.getSkill()` 의 전직 차수와 `guild.getId()` 의 월드 이름을 편집기가 자동완성한다. 목록에 없는 문자열도 그대로 받는다
- **MapleStoryTaiwan** `MapleStoryTWCharacterClient`, `MapleStoryTWUnionClient`, `MapleStoryTWGuildClient` 의 두 번째 생성자 인자 `formatDate` 를 생략할 수 있다. 생략하면 대만 시간 기준의 기본 변환을 쓴다
- 선택 입력 타입이 `undefined` 를 받는다. `exactOptionalPropertyTypes` 를 켠 프로젝트에서 `getBasic({ ocid, date: maybeDate })` 나 `new NexonClient({ apiKey, timeoutMs: maybeTimeout })` 이 컴파일된다. 대상은 `OcidDateRequest.date`, `GuildIdDateRequest.date`, `SkillRequest.date`, `NexonClient` 의 선택 옵션 6개, `CursorPageRequest` 와 `AutoPaginationOptions` 의 선택 필드다
- `HttpClient.get()` 의 쿼리 값이 `null` 을 받는다. `undefined` 와 똑같이 요청에서 뺀다
- 포털 변경 분석 도구
  - `yarn specs:diff` 가 필드 설명, 값 범위, 기본값의 변경을 SEMVER 등급 없는 "참고" 항목으로 보고한다
  - `yarn specs:drift` 가 파라미터의 enum 값과 `deprecated` 표시를 비교한다. 스펙 설명 문장으로만 알린 미사용과 null 응답은 "확인 필요"로, 지금의 차이와 맞지 않는 baseline 항목은 "낡은 baseline"으로 보고한다
  - `yarn test:deep` 이 응답을 확인하지 못한 공개 메서드를 게임별로 출력한다

### Changed

- 에러 메시지, 사용 중단 경고, JSDoc, 문서의 문장을 다시 다듬었다. 가운뎃점과 줄표를 없애고 요청하는 말을 "~해 주세요"로 통일했다. 에러의 종류와 `code` 는 그대로다. 메시지 문장을 비교하는 코드가 있다면 에러 클래스나 `code` 로 바꿔 구분해야 한다
- 식별자를 받는 메서드의 JSDoc에 `NexonNotFoundError` 를 적었다. 동작은 그대로다
- **동작 변경 (모든 게임)** JavaScript에서 인자를 통째로 빠뜨리고 부르면 `TypeError` 대신 요청 전에 `NexonBadRequestError`(`OPENAPI00004`)를 던지고 무엇을 넣어야 하는지 알려 준다. 넥슨이 제공을 끝낸 EA SPORTS FC 온라인 `getAllMatchList()` 는 제외다
- **동작 변경 (메이플스토리)** 아래 입력을 요청 전에 확인하고, 맞지 않으면 `NexonBadRequestError`(`OPENAPI00004`)를 던진다. 숫자를 넣는 자리에 `'0'` 이나 `'123'` 같은 숫자 문자열을 넣던 코드는 이제 에러가 나므로 `Number()` 로 바꿔야 한다
  - 캐릭터와 유니온 조회의 `ocid`, `guild.getBasic()` 의 `oguild_id`: 비어 있지 않은 문자열
  - `character.getSkill()` 의 전직 차수 `character_skill_grade`: 포털 스펙의 11개 값
  - 강화 기록 4개(`history.getStarforce()`, `getPotential()`, `getCube()`, `getSoulPotential()`)의 `count`: 10부터 1000까지의 정수. 이전에는 `getSoulPotential()` 만 확인했다
  - `ranking.getGuild()` 의 `ranking_type`: 숫자 0, 1, 2
  - `ranking.getDojang()` 의 `difficulty`: 숫자 0, 1
  - 공지 본문 4개(`notice.getDetail()`, `getUpdateDetail()`, `getEventDetail()`, `getCashshopDetail()`)의 공지 식별자: 정수
- **동작 변경 (메이플스토리)** 장비 도우미 `summarizeItemOptions()`, `sumItemTotalOptions()`, `getItemStarforce()` 에 메이플스토리M 장비, 장비 목록이 아닌 값, 장비가 아닌 값을 넣으면 0이나 빈 합계, `TypeError` 대신 `NexonBadRequestError` 를 던지고 읽을 필드를 안내한다. 함수의 타입은 그대로다
- **메이플스토리** 아래 응답 필드가 `null` 을 허용한다. strict 모드에서 이 값을 바로 쓰던 코드는 `null` 검사가 필요하다. 실 API로 직접 확인하지 못했고, 공개된 다른 라이브러리의 응답 기록과 타입을 근거로 넓혔다
  - 기본 정보 `character_guild_name`, 스탯 `final_stat[].stat_value`, 무릉도장 `date_dojang_record`
  - 어빌리티 `preset_no`, `ability_preset_1` ~ `ability_preset_3`
  - 장착 장비 `title`, `preset_no`, 캐시 장비 `preset_no`, 장비와 헤어와 성형의 `freestyle_flag`
  - 에반 드래곤 장비와 메카닉 장비의 `@deprecated` 잠재능력 필드 8개 (같은 타입의 다른 필드와 맞춘 변경)
  - 안드로이드 `android_name`, `android_nickname`, `android_icon`, `android_description`(프리셋 포함), `android_gender`, `android_grade`, `android_non_humanoid_flag`, `android_shop_usable_flag`, `android_hair`, `android_face`, `preset_no`
  - 펫 1~3번의 `name`, `nickname`, `icon`, `description`, `pet_type`, `appearance`, `appearance_icon`, `equipment` (예: `pet_1_name`, `pet_1_equipment`)
  - 스킬 `character_skill[].skill_effect`, `character_skill_grade`, 링크 스킬 `character_owned_link_skill`(프리셋 1~3 포함). 장착 중인 링크 스킬의 `skill_effect` 는 `string` 그대로다
  - V매트릭스 `v_core_name`, `v_core_type`, `character_v_matrix_remain_slot_upgrade_point`
  - HEXA 코어 `character_hexa_core_equipment`, HEXA 스탯 II와 III 코어(프리셋 포함)
  - 링크 스킬, V매트릭스, HEXA 스탯 응답의 `character_class`
  - 유니온 아티팩트 `union_artifact_remain_ap`, 연무장 `special_ring_reserve_level`
  - 캐시샵 공지 본문 `date_sale_start`, `date_sale_end`. 상시 판매 공지의 목록 응답에서 `null` 을 확인해 본문 타입에도 반영했다
- **MapleStorySEA** 응답 타입 보정. 이 값을 `string` 으로 바로 쓰던 코드는 컴파일 오류가 날 수 있다. 실 API로 직접 확인하지 못했고, 공개된 다른 라이브러리의 응답 기록을 근거로 했다
  - 에반 드래곤 장비와 메카닉 장비 `SEAClassItemEquipment`: 장비 설명, 성별, 소울, 프리스타일 여부와 `@deprecated` 잠재능력 필드 8개가 프리셋 장비처럼 `null` 을 허용한다. `equipment_slot` 과 `scroll_upgradable_count` 는 필수에서 선택으로 바뀌고, 선택 필드 `item_equipment_slot` 과 `scroll_upgradeable_count` 가 추가된다
  - 훈장 외형 설명 `SEAMedalShape.medal_shape_changed_description`
  - 펫 장비 `SEAPetEquipmentInfo` 의 `item_name`, `item_icon`, `item_description`, `item_shape`, `item_shape_icon` (펫은 있고 펫 장비가 없는 경우)
- **MapleStorySEA** `SEAGuildIdResponse.oguild_id` 가 `GuildId | null` 이다. 없는 길드에 넥슨이 `null` 을 주기 때문이다. `guild.getId()` 는 지금처럼 `GuildId` 를 돌려주고, 없는 길드는 `NexonNotFoundError` 로 알린다
- **MapleStoryTaiwan** 응답 타입 보정. strict 모드에서는 `null` 이나 `undefined` 검사가 필요할 수 있다. 실 API로 직접 확인하지 못했고, 공개된 다른 라이브러리의 응답 기록을 근거로 했다
  - `null` 허용: 장비와 헤어와 성형의 `freestyle_flag`, 안드로이드 프리셋 `android_description`, 펫 자동 스킬 `skill_1`, `skill_1_icon`, `skill_2`, `skill_2_icon`, 스킬 `character_skill_grade`, 링크 스킬과 V매트릭스의 `character_class`, `character_v_matrix_remain_slot_upgrade_point`, 유니온 아티팩트 `union_artifact_remain_ap`
  - 드래곤 장비와 메카닉 장비 `TWClassItemEquipment`: `item_description`, `item_gender`, `soul_name`, `soul_option` 이 `null` 을 허용한다. `equipment_slot` 과 `scroll_upgradable_count` 는 필수에서 선택으로 바뀌고, 선택 필드 `item_equipment_slot` 과 `scroll_upgradeable_count` 가 추가된다
- **동작 변경 (EA SPORTS FC 온라인)** `getRankerStats()` 가 `players` 를 요청 전에 확인한다. `{ id, po }` 배열이 아니거나 `id` 와 `po` 가 정수가 아니면 `NexonBadRequestError` 를 던진다. JSON 문자열로 바꾸지 말고 배열을 그대로 넣고, `id: '100167680'` 같은 숫자 문자열은 숫자로 바꿔야 한다. 50명 초과는 막지 않는다
- **동작 변경** `toNexonDate()` 가 날짜만 있는 문자열을 실행 기기의 시간대와 관계없이 달력 날짜로 읽는다. `2024/01/15`, `2024.01.15`, `2024. 1. 15.`, `2024-1-15` 와 앞뒤에 공백이 붙은 날짜가 모두 `2024-01-15` 가 된다. 이전에는 기기의 시간대가 게임의 시간대보다 앞서면 하루 전 날짜가 나왔다. 이런 문자열이 달력에 없는 날짜(`2024/02/30`)면 다음 달로 넘기지 않고 `NexonBadRequestError` 를 던진다
- **동작 변경** `debug: true` 와 `logger` 를 함께 주면 `logger` 에 넣은 함수가 해당 로그의 기본 디버그 출력을 대신하고, 넣지 않은 로그는 기본 디버그 출력을 쓴다. 이전에는 `debug: true` 이면 `logger` 가 통째로 무시되었다
- 에러의 `nexonMessage` 는 넥슨이 원문 메시지를 주지 않았으면 항상 `undefined` 다. 이전에는 `OPENAPI00004` 와 응답코드 표에 없는 응답에서 대체 문구 `'Unknown error'` 가 들어갔다. `message` 의 표기는 그대로다
- 에러 안내 문구 보강 (에러 종류와 코드는 그대로)
  - 메이플스토리 `character.getRingExchangeSkillEquipment()` 에 2026-03-19 이후 날짜를 넣으면 제공 기간과 `character.getRingReserveSkillEquipment()` 를 안내한다
  - MapleStorySEA 의 `ocid` 와 `oguild_id` 가 비었을 때 값을 얻는 방법을 안내한다
  - MapleStoryTaiwan 의 식별자와 캐릭터 이름, 길드 이름 안내를 영어에서 한국어로 바꿨다
  - 메이플스토리 랭킹, 강화 기록, 스케줄러 조회에서 범위를 벗어난 날짜를 안내하는 문장을 다듬었다. 안내하는 날짜와 기간은 그대로다
- 응답 구조 검사(`responseValidation`)
  - 메이플스토리의 어빌리티 프리셋, 추가 헤어와 성형과 피부, 안드로이드 정보, 외형 모드, 유니온 공격대 프리셋 1~5번 키가 응답에서 빠지면 알린다
  - 퍼스트 디센던트 `leaderboard.getVoidErosionPurgeChallenge()` 의 `leaderboard` 가 배열이 아니면 알린다
  - 불일치 정보의 `actual` 이 `null` 을 `'object'` 가 아니라 `'null'` 로 알린다. 객체를 기대한 응답에 배열이 오면 `(root)` 한 건으로 알린다
- **메이플스토리** 유니온의 두 필드가 `null` 을 허용한다. `Union.union_artifact_point` 는 `number` 에서 `number | null` 로, `UnionArtifactCrystal.validity_flag` 는 `string` 에서 `string | null` 로 바뀐다. 포털 스펙(2026-12-17)에 따르면 2026년 12월 17일 점검 이후 데이터에서는 이 값이 `null` 로 온다. TypeScript에서 이 값을 숫자나 문자열로 바로 쓰던 코드는 `null` 검사가 필요하다. 포털 스펙 기준이며 실 API는 아직 확인하지 않았다.

### Deprecated

- **메이플스토리** 유니온 `union.getUnion()` 의 `union_artifact_point`, 유니온 아티팩트 `union.getArtifact()` 의 크리스탈 필드 `validity_flag` 와 `date_expire`. 포털 스펙에 따르면 2026년 12월 17일 점검 이후 사용하지 않는 항목이다. 12월 17일 이전 데이터에는 그때 쌓인 값이 오고, 이후 데이터에는 `null` 이 온다. `date_expire` 는 이후 데이터에서 항상 `null` 이므로 `null` 을 무제한으로 읽으면 안 된다 (JSDoc `@deprecated` 표시, 런타임 경고 없음).
- **EA SPORTS FC 온라인** `getSeasonIdMeta()` 가 조회하는 `/static/fconline/meta/seasonid.json` 이 2026-12-10 포털 스펙에서 빠졌다. 2026-12-24에는 파일이 아직 응답했다. 메서드와 `FcSeasonIdMeta` 타입은 `@deprecated` 로 유지하며, 런타임 경고 문구가 메서드 이름을 함께 알려 준다. 선수 클래스는 `getClassMeta()`, 공식경기 시즌은 `getSeasonMeta()` 로 조회한다
- **MapleStoryTaiwan** 캐시 장비의 `skills`. 스킬 이름과 레벨은 `skill_info` 에서 읽는다. 필드는 필수로 남고 런타임 경고는 없다

### Fixed

- HTTP 200 응답의 본문을 읽지 못한 경우에도 `NexonError` 를 던진다. 이전에는 `SyntaxError` 나 `DOMException` 이 그대로 나와 `err instanceof NexonError` 분기를 지나쳤다
  - 본문이 비었거나 JSON이 아니면 `status`(예: 200)와 `cause` 를 담는다
  - 본문 전송이 `timeoutMs` 를 넘기면 타임아웃 안내를, 전송 중에 연결이 끊기면 네트워크 오류 안내를 담는다
- `Retry-After` 헤더를 초 단위 숫자와 HTTP 날짜 형식 모두 읽는다. 읽을 수 없는 값이면 기본 대기 시간으로 재시도하고 `NexonRateLimitError.retryAfterMs` 는 `undefined` 다. 이전에는 대기 시간이 `NaN` 이 되어 기다리지 않고 재시도 횟수를 다 썼다
- **동작 변경** 서버가 `Retry-After` 로 60초보다 길게 기다리라고 하면 재시도하지 않고 바로 에러를 던진다. 호출량 초과(429)면 `NexonRateLimitError.retryAfterMs` 로 기다릴 시간을 알 수 있다. 이전에는 1시간을 기다리라는 응답이 오면 조회가 1시간 동안 끝나지 않았다
- 쿼리 값이 `null` 이면 문자열 `"null"` 을 보내던 문제
- 응답의 deprecated 필드 경고를 API 경로별로 한 번씩 낸다. 이전에는 필드 이름만으로 중복을 걸러 다른 API의 같은 이름 필드 경고가 묻힐 수 있었다
- EA SPORTS FC 온라인 `getSeasonMeta()` 가 시즌 번호의 이름(`seasonid`, `seasonId`)과 형식(문자열, 숫자)에 관계없이 숫자 `seasonId` 로 맞춘다. 시즌 번호가 없는 행은 받은 그대로 돌려준다
- 응답 구조 검사(`responseValidation`)의 잘못된 경고
  - 메이플스토리의 마법의 시간이 무제한인 펫 `pet_1_date_expire` 와 위에서 `null` 을 허용한 필드
  - 메이플스토리M 장착 펫의 `pet_1_world_share` ~ `pet_3_world_share`
- MapleStorySEA 캐시 장비 응답에 `skills` 가 있으면 한 번 나오던 런타임 경고를 없앴다. 포털 스펙에 남아 있는 필드라서 `@deprecated` 표시만 유지한다
- JSDoc과 문서 정정 (동작과 타입은 그대로)
  - 이름으로 식별자를 찾는 메서드는 없는 이름에 `NexonNotFoundError` 를 던진다고 고쳤다 (바람의나라, 바람의나라: 연, 히트2, V4, 카트라이더 러쉬플러스, 퍼스트 디센던트)
  - 메이플스토리 `liberation_quest_clear` 의 `"3"`(데스티니 무기 2차 초월), 만료일의 `"expired"` 값, 외형 모드 `character_look_mode` 의 코드값을 설명한다. 메이플스토리M의 `character_look_mode` 는 `"0"` 과 `"3"` 이 일반 모드, `"1"` 과 `"4"` 가 드레스 업 모드다
  - MapleStorySEA `golden_hammer_flag`, `starforce_scroll_flag` 의 값은 `"1"` 과 `"0"` 이 아니라 포털 스펙대로 `"true"` 와 `"false"` 다
  - 퍼스트 디센던트 도감의 용어를 포털 표기로 맞췄다 (코어 타입, 비정형 물질 오픈 보상, 변이 세포 소켓 타입, 커스터마이징 아이템)
  - EA SPORTS FC 온라인 문서의 시작하기 예제가 볼타 최고 등급을 볼타 등급표에서 찾는다. 이전 예제는 공식경기 등급 이름으로 잘못 출력했다
  - FAQ의 데이터 갱신 시점 표에 빠져 있던 게임과 조회를 추가했다
- 0.2.0 변경 기록의 정정
  - 최상위 배열 응답의 구조 검사 대상은 서든어택과 퍼스트 디센던트의 메타데이터 35개와 EA SPORTS FC 온라인이다. 마비노기 영웅전은 대상이 아니며, 랭킹 2개는 실제 응답인 `{ ranking: [...] }` 객체로 검사한다
  - MapleStorySEA `skills` 를 포털 스펙에서 사라진 필드로 적었지만 스펙에 남아 있고, 넥슨이 제거를 예고한 필드다
  - 없는 이름을 `NexonNotFoundError` 로 알리는 이름 조회는 14개 게임이 아니라 13개 게임에 있다. 마비노기에는 이름으로 식별자를 찾는 API가 없다

## [0.2.0] - 2026-11-25

### Added

- **NEXON Open API 포털 전체 지원**: 신규 게임 클라이언트 11개를 추가해 포털의 API 270개를 모두 지원한다 (14개 게임 + NEXON Open API 공지). 괄호 안의 수는 API 수다
  - MapleStoryTaiwan (27): `client.maplestoryTW`, `nexon-open-api/maplestory-tw`
  - 퍼스트 디센던트 (42): `client.firstDescendant`, `nexon-open-api/first-descendant`
  - 마비노기 영웅전 (19): `client.mabinogiHeroes`, `nexon-open-api/mabinogi-heroes`
  - 서든어택 (11): `client.suddenAttack`, `nexon-open-api/sudden-attack`
  - 카트라이더 러쉬플러스 (9): `client.kartrider`, `nexon-open-api/kartrider`
  - 바람의나라 (7): `client.baram`, `nexon-open-api/baram`
  - 마비노기 (5): `client.mabinogi`, `nexon-open-api/mabinogi`
  - 바람의나라: 연 (4): `client.baramYeon`, `nexon-open-api/baram-yeon`
  - V4 (4): `client.v4`, `nexon-open-api/v4`
  - 히트2 (2): `client.hit2`, `nexon-open-api/hit2`
  - NEXON Open API 공지 (1): `client.platform`, `nexon-open-api/platform`
- 신규 게임 E2E 스크립트 `yarn test:{game}` 11개 (실제 API Key 필요, `.env.example` 참고)
- 모든 게임 sub-path 진입점(`nexon-open-api/{sub-path}`)이 `HttpClient` 와 `HttpClientConfig` 타입을 내보낸다. sub-path만 import해도 `new MapleStoryClient(new HttpClient({ apiKey }))` 처럼 게임 클라이언트를 만들 수 있으며, 루트의 `HttpClient` 와 같은 클래스다 (CJS와 ESM 모두)
- `yarn test:live`: API Key 없이 실제 넥슨 서버로 확인한다
  - 공개 정적 메타데이터 44개: 실제 응답과 SDK 타입을 중첩 필드까지 대조
  - EA SPORTS FC 온라인 이미지 CDN
  - 15개 게임의 인증 오류 처리
  - 2026-11-24 결과: 44/44 통과, 타입 불일치 0건
- `yarn test:package`: npm tarball을 오프라인으로 설치해 CJS와 ESM 실호출, TypeScript(Node16, Bundler) 타입 해석을 확인한다
- `NexonMaintenanceError`: 게임 점검 중(`OPENAPI00010`)과 NEXON Open API 점검 중(`OPENAPI00011`)을 알린다. `NexonServerError` 를 상속하므로 기존 처리도 그대로 동작하고, 봇에서는 "점검 중" 안내를 따로 보여 줄 수 있다
- `NEXON_ERROR_CODES` 에 포털 응답코드 표의 의미를 따른 키: `INVALID_API_KEY`(00005), `INVALID_GAME_OR_PATH`(00006), `GAME_MAINTENANCE`(00010), `API_MAINTENANCE`(00011)
- 모든 에러 클래스가 넥슨 서버의 원문 메시지를 `nexonMessage` 로 담는다 (이전에는 `NexonBadRequestError` 와 분류되지 않은 응답만)
- 창작자용 문서
  - `docs/getting-started.md`: 설치, API Key 발급, `.env`, 첫 실행, 디스코드 봇 형태, CommonJS와 TypeScript
  - `docs/faq.md`: "캐릭터를 못 찾아요", "오늘 데이터가 안 나와요", "점검 중이래요" 같은 상황별 증상 → 원인 → 해결
  - `CONTRIBUTING.md`: 개발 환경, 스펙 기반 개발, 포털 변경 자동 대응, CI, 릴리즈, 문서와 주석 작성 원칙
- `examples/`: 창작 시나리오 예제 10개
  - 디스코드 봇 `!정보 캐릭터명` 카드, 메이플스토리 랭킹 TOP 10, EA SPORTS FC 온라인 최근 공식경기 전적
  - 마비노기 경매장 시세와 거대한 외침의 뿔피리
  - API Key 없이 실행하는 설치 확인과 퍼스트 디센던트 계승자 도감
  - 봇 에러 안내, CommonJS, TypeScript
- `yarn examples:check`: 빌드된 패키지로 예제를 타입 검사한다 (CI Examples 게이트, SDK 자동 반영 게이트)
- `yarn test:deep`: 실 API E2E를 돌리며 호출된 모든 public 메서드의 반환값을 SDK 응답 타입과 중첩 필드까지 대조한다 (`scripts/lib/deep-check.ts`). 예상하지 못한 `null`, 타입에 없는 필드, 응답에 없는 필수 필드, 타입 차이를 메서드와 경로별로 출력한다 (`.env` 에 게임별 API Key 필요)
- 식별자 마스킹 `maskIdentifier()` 와 `maskIdentifiers()`: 넥슨이 주는 식별자(ocid, ouid, 길드)는 뒤 32자가 API Key 뒤 32자와 같을 수 있어(넥슨 AI 에이전트 가이드) 로그에 원문을 남기면 안 된다. `debug: true` 의 기본 로거는 이제 식별자를 앞 8자만 보여 주고, 직접 만든 `logger` 에서도 이 함수로 가릴 수 있다
- AI 코딩 도구용 `llms.txt` 와 `llms-full.txt` (npm 패키지에 포함): 코드 생성 규칙과 15개 게임 공개 메서드 시그니처를 소스에서 자동 생성한다 (`yarn docs:llms`, CI LLM Docs 게이트). 창작자용 [`docs/ai-guide.md`](docs/ai-guide.md)에는 AI 도구에 넣을 지침, 요청 예, 생성된 코드 점검표가 있다
- [`docs/why.md`](docs/why.md): 직접 fetch한 코드와의 비교, 넥슨 AI 에이전트 가이드 항목별로 SDK가 처리하는 것과 창작자 몫, 다른 라이브러리와의 비교
- [`docs/service-checklist.md`](docs/service-checklist.md): 서비스 공개 전 체크리스트 (호출 허용량, 캐시, 출처 표기 "Data based on NEXON Open API", 30일 갱신 의무, 식별자 노출 금지)
- 메이플스토리 도우미 함수 (`nexon-open-api` 와 `nexon-open-api/maplestory` 에서 import, 넥슨 호출 없음)
  - `characterImageUrl()`: 캐릭터 외형 이미지에 동작(A00~A41), 감정표현(E00~E24), 무기 모션(W00~W04)과 프레임을 입힌다. 코드와 프레임 범위는 스펙 표대로 검증하고, 코드 표는 `MAPLE_CHARACTER_ACTIONS`, `MAPLE_CHARACTER_EMOTIONS`, `MAPLE_WEAPON_MOTIONS` 로 제공한다 (실제 이미지 응답 확인)
  - `parseItemOption()` 과 `summarizeItemOptions()`: 잠재능력과 에디셔널 잠재능력 한 줄("STR +12%", "캐릭터 기준 9레벨 당 DEX +1")을 옵션명, 수치, 단위로 나누고 장비 전체를 같은 옵션끼리 합산한다. 실제 옵션 문자열 151종을 테스트에 넣었고, 확률 효과 같은 문장형은 버리지 않고 원문으로 남긴다
  - `sumItemTotalOptions()` 와 `getItemStarforce()`: 장비 옵션 묶음(최종, 기본, 추가, 기타, 스타포스)의 숫자 문자열을 항목별로 합산하고 스타포스를 숫자로 읽는다
- [`docs/recipes/`](docs/recipes/): 환산 계산기 같은 장비 분석 도구의 재료 모으기, 메애기처럼 코디 카드 만들기. 예제는 `examples/maplestory-equipment-summary.mjs` 와 `maplestory-coordi-card.mjs` 다
- **실 API 검증 (2026-11-24, 게임별 개발 단계 API Key)**: 직업, 레벨, 월드가 다른 공개 캐릭터 42명(게임별 2~6명)으로 HTTP 메서드 263/267개를 불러 응답을 SDK 타입과 대조했다. 처음 600종이 넘던 차이를 아래 Fixed와 Changed 항목으로 정정해 0건이 됐다. 부르지 못한 메서드는 다음과 같다
  - EA SPORTS FC 온라인 `getTradeList`: API Key를 발급받은 계정 본인의 거래 기록만 나온다
  - 메이플스토리 `getLegacyOuid`: 구 개발자센터 API Key가 필요하다
  - EA SPORTS FC 온라인 `getAllMatchList`: 제공이 종료됐다
  - EA SPORTS FC 온라인 `getSeasonIdMeta`: 정적 파일은 `test:live` 로 확인했다
- 실제 응답에만 있는 필드를 선택 필드로 추가했다 (포털 스펙에 없음, 근거는 `specs/drift-baseline.json`)
  - 메이플스토리: 칭호 프리셋 `title_preset1~3`, 프리셋 장비의 `potential_option_flag` 와 `additional_potential_option_flag`, 공지 `thumbnail_url`
  - 서든어택 매치 상세 `guild_name` 등

- 포털 OpenAPI 스펙 저장소: `yarn specs:fetch` 가 포털의 카테고리별 OpenAPI YAML을 `specs/openapi/{slug}/{categoryId}.yaml` 로 수집하고 `specs/openapi/index.json` 색인을 만든다 (2026-11-24 기준 15개 게임, 270개 오퍼레이션)
- `yarn specs:check`: 저장된 스펙과 포털을 비교해 게임, 카테고리, 오퍼레이션의 추가와 삭제, YAML 수정(시각과 해시)을 감지한다
- `yarn specs:coverage`: SDK가 호출하는 경로와 스펙 경로를 게임별로 대조한다
- `yarn check:exports`: 빌드된 패키지의 sub-path별 CJS/ESM 타입 해석을 검사한다 (`@arethetypeswrong/cli`)
- 메이플스토리 `GuildBasic.guild_user_count` (포털 스펙 반영, optional)
- `API_METADATA` 에 `fconline` 엔트리
- 메이플스토리: 포털 신규 API 8개 (48 → 56)
  - 연무장 `battlePractice.getReplayId()`, `getResult()`, `getSkillTimeline()`, `getCharacterInfo()`
  - 스케줄러 `scheduler.getCharacterState()`
  - `history.getSoulPotential()`, `character.getRingReserveSkillEquipment()`
  - `getLegacyOuid(legacyApiKey)`: 구 개발자센터 API Key로 ouid 조회
- 메이플스토리M: `union.getStat()` 유니온 스탯 (37 → 38)
- EA SPORTS FC 온라인: `getSeasonMeta()` 공식경기 시즌, `getClassMeta()` 선수 클래스 메타데이터 (16 → 18)
- MapleStorySEA 응답 shape 검증 (`responseValidation`). 이제 구현된 모든 게임에 적용된다
- 메이플스토리, 메이플스토리M, MapleStorySEA, EA SPORTS FC 온라인 응답 타입에 2026-11 포털 스펙의 새 필드를 optional로 추가
- `HttpClient.get()` 의 4번째 인자 `HttpRequestOptions`: 요청별 헤더를 추가하거나 덮어쓰고, `undefined` 로 기본 헤더를 제거한다
- EA SPORTS FC 온라인 매치 상세 `matchInfo[].division` (optional)
- 포털 변경 분석 도구
  - `yarn specs:diff`: 두 스펙 스냅샷을 오퍼레이션, 파라미터, 응답 필드 단위로 비교하고 SEMVER 기준(MINOR / DEPRECATE / MAJOR)으로 분류한다
  - `yarn specs:drift`: SDK 타입과 커밋된 스펙을 필드 단위로 대조한다. `--strict` 는 baseline(`specs/drift-baseline.json`) 밖의 drift가 있으면 실패한다
  - `yarn specs:notices`: NEXON Open API 공지에서 새 공지를 수집한다
- API 변경 자동 대응 (GitHub Actions)
  - 주간 모니터가 포털 변경을 감지하면 `specs/auto-update` 브랜치에 스펙을 갱신하고 PR을 연다. 본문에는 분류된 diff, drift, 공지를 넣는다
  - `sdk-auto-update.yml`: Claude Code가 MINOR와 DEPRECATE 변경을 SDK에 반영한다. 권한은 읽기 전용이고 샌드박스에서 실행된다. 독립 검증 게이트를 통과한 변경만 워크플로가 커밋한 뒤 CI를 실행하고 PR에 요약을 단다. MAJOR는 사람 판단으로 남긴다
  - 모니터가 매 실행마다 자신을 다시 활성화해 60일 비활동 비활성화를 방지한다

### Fixed

- CommonJS(`require`) TypeScript 소비자가 패키지 타입을 해석하지 못하던 문제 (TS1471). `exports` 에 조건별 `types` (`.d.ts` / `.d.cts`)를 지정했다
- 메이플스토리 `GuildBasic.guild_member_count` 설명 정정 (길드원 수 → 길드 캐릭터 전체 수)
- 테스트 파일이 타입 검사에서 빠져 있던 문제 (`tsconfig.test.json` 이 상속한 `exclude`) 와 그로 인해 숨어 있던 테스트 타입 오류 16개
- Windows(`core.autocrlf=true`) 체크아웃에서 `format:check` 가 실패하던 문제. `.gitattributes` 로 LF를 고정했다
- API 모니터가 2026-04부터 실패하던 문제. 원인은 존재하지 않는 `api-change` 라벨, 잘못된 slug 4개, lockfile 미사용, 같은 변경의 반복 보고였고 `specs:check` 기반으로 재작성했다
- CI가 이미 게시된 버전을 다시 `npm publish` 하려다 실패하던 문제. 게시 전에 버전이 이미 있는지 확인한다
- EA SPORTS FC 온라인 이미지 URL 헬퍼(`getActionShotUrl`, `getPlayerImageUrl`)가 HTTP 400을 돌려주는 `open.api.nexon.com` 을 가리키던 문제. 포털 스펙의 CDN `fco.dn.nexoncdn.co.kr` 로 변경했다 (실측 200)
- 메이플스토리, 메이플스토리M, MapleStorySEA, EA SPORTS FC 온라인 응답 타입을 현재 포털 스펙과 대조해 누락 필드와 nullable 정정
- `toNexonDate()` 가 유효하지 않은 `Date` 객체를 `NaN-NaN-NaN` 으로, 달력에 없는 날짜(예: `2026-02-30`)를 그대로 넘기던 문제. 이제 `NexonBadRequestError`(`OPENAPI00004`)로 거부한다. MapleStoryTaiwan 날짜 조회도 이 공용 검증을 사용한다
- SDK 자동 반영 워크플로에서 Claude Code가 시작 직후 종료되던 문제 (MCP 설정 형식, 샌드박스 거부 규칙). 2026-11-24 실제 실행으로 검증했다
- 에러 코드 해석을 NEXON Open API 포털 [응답코드 표](https://openapi.nexon.com/ko/guide/request-api/)에 맞췄다 (2026-11-24 확인)
  - **동작 변경** `OPENAPI00010` 은 "데이터 준비 중"이 아니라 "게임 점검 중"이다. 이제 `NexonDataNotReadyError` 대신 `NexonMaintenanceError` 로 알린다. `NexonDataNotReadyError` 는 `OPENAPI00009`(데이터 준비 중)만 받는다
  - `OPENAPI00011` 은 "서버 과부하"가 아니라 "API 점검 중"으로 안내한다 (`NexonMaintenanceError`, 계속 `NexonServerError` 이기도 하다)
  - 코드별 안내 문구를 포털 의미에 맞게 고쳤다: 00002 이 API Key로 쓸 수 없는 API, 00005 잘못된 API Key, 00006 게임이나 API 주소 오류
  - "익일 오전 1시" 안내를 스펙 문구로 정정했다: 메이플스토리 지난 날짜 데이터는 다음날 오전 2시, 오늘의 랭킹은 오전 9시 30분경부터
- 메이플스토리, MapleStorySEA, MapleStoryTaiwan `date` 설명 정정. 생략하면 전일이 아니라 가장 최근 데이터(평균 15분 뒤 반영)를 조회한다 (포털 스펙)
- `nexon-open-api/maplestory-m` sub-path가 응답 타입 일부(4개)만 내보내던 문제. 루트와 같은 메이플스토리M 타입 84개를 내보낸다
- JSDoc 예제 오류: 메이플스토리 클래스 예제의 없는 메서드 `union.get`(→ `union.getUnion`), 필수 인자가 빠진 `ranking.getGuild` 와 `getDojang` 예제, 조회 범위를 벗어난 예제 날짜
- **동작 변경** 없는 이름 조회가 `NexonNotFoundError` 로 알려진다. 대상은 14개 게임의 `getOcid`, `getOuid`, `getOuidInfo` 와 메이플스토리 계열 4종의 `guild.getId` 다
  - 넥슨은 없는 캐릭터, 계정, 길드 이름에 `OPENAPI00003` 이 아니라 `OPENAPI00004`(파라미터 오류)를 돌려준다 (14개 게임 실측). 그래서 문서대로 `instanceof NexonNotFoundError` 로 "캐릭터를 찾을 수 없어요"를 안내하는 코드가 동작하지 않았다
  - 이제 이름 조회에서 온 `OPENAPI00004` 를 `NexonNotFoundError` 로 바꾸고, 메시지로 무엇을 확인할지 안내한다. `code` 와 `nexonMessage` 는 넥슨 값 그대로다
- 메이플스토리, MapleStorySEA, MapleStoryTaiwan `guild.getId()` 가 없는 길드에 `null` 을 길드 식별자처럼 돌려주던 버그를 고쳤다. 넥슨이 200과 `oguild_id: null` 을 준다. 이제 `NexonNotFoundError` 를 던진다. 메이플스토리는 빈 길드명과 월드명도 요청 전에 검증한다
- 마비노기 영웅전 `ranking.getHallOfHonor()` 와 `getRealTime()` 이 배열 대신 응답 객체를 돌려줘 `list[0]`, `list.length` 가 비던 버그를 고쳤다. 실제 응답은 `{ ranking: [...] }` 이다. 선언대로 배열을 돌려준다
- 퍼스트 디센던트 리더보드: 서버가 거부하는 요청(400)을 요청 전에 알린다
  - 솔로(`leaderboard_type: 'Solo'`)에 `descendant_id` 가 없거나, 스쿼드에 `squad_user_count` 가 없으면 넥슨이 400을 돌려준다
  - 이제 요청 타입에서 둘을 필수로 받고, SDK가 `NexonBadRequestError` 로 먼저 알린다
- 응답 타입의 `null` 허용 누락 500여 곳을 실측에 맞춰 넓혔다 (장착하지 않은 펫 장비, 날짜를 생략한 최신 조회의 `date`, 세트 효과가 없는 프리셋 등)
- 실제 응답과 이름이 다른 필드에 실제 이름을 선택 필드로 추가했다. 포털 이름도 선택 필드로 남겨 두었다
  - 메이플스토리, MapleStorySEA, MapleStoryTaiwan 장비: 업그레이드 가능 횟수 `scroll_upgradable_count` → 실제 `scroll_upgradeable_count`, 프리셋 장착 슬롯 `equipment_slot` → 실제 `item_equipment_slot`
  - 메이플스토리M: `use_preset_no` → `use_prest_no`, 길드 `world_create_date` → `guild_create_date`, 안드로이드 캐시 아이템 `android_item_gender` → `cash_item_gender`
  - EA SPORTS FC 온라인 매치 상세와 랭커 통계: `OffsideCount` → `offsideCount`, `ballPossesionSuc` → `ballPossesionSuccess`, `assistSpI` → `assistSpId`, `spId` → `spid`
  - MapleStoryTaiwan 펫 잠재능력: `potential_increase_1/2` → `potential_increase1/2`
  - 마비노기 영웅전 골드 거래소 TOP 30: `total_buy_gold` → `buy_gold`, `total_sell_gold` → `sell_gold`
  - 히트2: `character_last_login` → `character_date_last_login`, `character_last_logout` → `character_date_last_logout`
- 메이플스토리 연무장 `getCharacterInfo()`: 리플레이 스냅숏에 없는 필드를 선택 필드로 바꿨다 (소울, 월드 공유 펫, 유니온 상태 스탯 등). 스킬 효과 `null` 은 새 `BattlePracticeSkillInfo` 로 따로 표현한다
- 메이플스토리M 레벨 랭킹 `guild_name`(길드 미가입 시 null), 연무장 리플레이 유니온의 `union_occupied_stat`(없을 수 있음). 2026-11-25에 실측했다
- 실 API E2E 스크립트
  - 메이플스토리 강화 기록과 랭킹이 최근 2년 밖인 고정 날짜를 쓰던 문제
  - 스케줄러를 다른 계정 캐릭터로 부르던 문제 (API Key를 발급받은 계정 본인의 캐릭터만 조회됨)
  - EA SPORTS FC 온라인 선수 이미지 URL 검사가 엉뚱한 번호를 찾던 문제
- `.env` 에서 `#` 뒤가 주석으로 잘려 퍼스트 디센던트 닉네임(`닉네임#1234`)이 깨지던 문제. `.env.example` 과 문서에 큰따옴표로 감싸라는 안내를 추가했다

### Changed

- **동작 변경** 에러 메시지와 JSDoc, 문서의 표기를 NEXON Open API 포털 표기로 통일했다 (`API Key`, `NEXON Open API`, `식별자`, `호출 허용량`, 포털 카탈로그 게임명). 에러 메시지 문자열과 `getApiMetadata()` 의 `game` 표시 이름이 바뀐다. 에러 클래스와 에러 코드는 그대로다
- **BREAKING** EA SPORTS FC 온라인 `getMaxDivision()` 반환 타입 `FcMaxDivision` → `readonly FcMaxDivision[]`. 역대 최고 등급은 매치 종류별로 존재하며, 응답이 단일 객체여도 배열로 정규화한다
- **동작 변경** 메이플스토리, 메이플스토리M, MapleStorySEA, MapleStoryTaiwan의 날짜를 요청 전에 검사한다 (날짜를 받는 조회 96개). 넥슨 AI 에이전트 가이드의 실측 규칙을 따른다
  - 날짜가 선택인 조회(캐릭터, 유니온, 길드 등)는 오늘과 미래 날짜, 서비스 개시 이전 날짜를 막는다. 넥슨은 오늘과 미래 날짜에 400을, 개시 이전 날짜에는 200과 전부 null인 응답을 준다. 최신 데이터는 date를 생략한다
  - 랭킹(날짜 필수)은 오늘을 허용하고 미래와 조회 가능 범위 밖(최근 2년, 첫 제공일 이전)만 막는다. 강화 기록과 스케줄러는 각자의 범위를 따른다
  - 기준 시간대는 메이플스토리와 메이플스토리M이 KST, MapleStorySEA와 MapleStoryTaiwan이 UTC+8이다. MapleStoryTaiwan은 이제 `today` 문자열과 YYYY-MM-DD가 아닌 날짜 문자열도 거부한다
  - 예비 특수 반지는 2026-03-19부터(그 전 날짜는 넥슨이 반지 정보를 null로 준다, 실측), 링 익스체인지는 2025-08-21 ~ 2026-03-18
- **동작 변경** 다른 게임용 API Key로 부를 때 오는 `OPENAPI00006` 을 `NexonBadRequestError` 대신 `NexonAuthError` 로 알리고, 안내에 게임 이름을 넣는다 (예: "이 API Key로는 메이플스토리 API를 부를 수 없습니다"). 넥슨 AI 에이전트 가이드에 따르면 다른 게임의 API Key는 이 코드로 온다
- 재시도 범위를 429와 503에서 429와 5xx(500~599)로 넓혔다. 넥슨 가이드는 서버 내부 오류(`OPENAPI00001`, 500)를 백오프 후 재시도하라고 안내한다. 400대(00003, 00004, 00006 등)는 여전히 재시도하지 않는다
- README 첫 화면을 "무엇, 누구, 왜, 어떻게" 순서로 다시 짰다 (360줄 → 240줄대). 한 줄 설명, 첫 코드, 왜 직접 fetch하거나 AI가 짠 코드 대신 쓰는지(실측 근거), 만들 수 있는 것과 시작점을 담았다
- **BREAKING** 실제 응답과 타입이 달랐던 필드를 실제 타입으로 바꿨다 (2026-11-24 실측)
  - 메이플스토리 `CharacterPetEquipment.world_share_pet_equipment_preset`: 객체 → 배열
  - 메이플스토리M: `MCashItemEquipmentItem.cash_item_gender` 숫자 → 문자열. `MEmblemInfo.emblem_level`, `MLinkSkillInfo.skill_level`, `MEquipmentSkill.equipment_skill_set`, 지하 수로 랭킹 `season_score` 는 문자열 → 숫자
  - 마비노기 영웅전: 인챈트 `enchant_grade` 숫자 → 문자열, 장착 장비의 `power_infusion_preset_1/2` 배열 → `{ stat_name, stat_value } | null`
  - 서든어택 `solo_rank_match_tier` 와 `party_rank_match_tier`: 숫자 → 문자열
  - 카트라이더 러쉬플러스 `ouid_info[].racer_level`: 문자열 → 숫자
  - 메이플스토리, MapleStorySEA, MapleStoryTaiwan 장비의 `scroll_upgradable_count`, 프리셋의 `equipment_slot`: 필수 → 선택 (실제 이름은 Fixed 참고)
  - 퍼스트 디센던트 리더보드 요청: 솔로는 `descendant_id`, 스쿼드는 `squad_user_count` 가 필수
- SDK 입력 검증 실패를 모든 게임에서 `NexonBadRequestError`(code `OPENAPI00004`, status 400)로 통일했다. 오류 메시지는 유효한 값이나 조회 방법을 안내한다. 이전에 `toNexonDate()` 가 파싱할 수 없는 날짜 문자열에 던지던 `Error` 도 이 에러로 바뀐다. `NexonBadRequestError` 는 `Error` 의 하위 클래스이므로 `catch (e)` / `instanceof Error` 처리는 그대로 동작한다
- 런타임 응답 shape 검증(`responseValidation`)이 최상위 배열 응답에도 적용된다 (`arrayOf()` 사용). 대상은 서든어택, 마비노기 영웅전, 퍼스트 디센던트 메타데이터 등 37개다
- CI에 `specs:drift --strict` 게이트를 추가했다. SDK 타입이 커밋된 포털 스펙에서 벗어나면 실패한다 (nullable 넓힘과 `@deprecated` 유지는 허용)
- 에러 클래스 JSDoc과 문서의 HTTP 상태 설명을 실제 동작에 맞췄다 (동작 변경 없음). `NexonAuthError` 는 HTTP 상태가 아니라 에러 코드(`OPENAPI00002`, `OPENAPI00005`)로 분류하며, 실제 서버는 잘못된 API Key에 HTTP 400과 `OPENAPI00005` 를 돌려준다
- `apiKey` 가 없거나 공백뿐이면 `NexonClient` 와 `HttpClient` 생성 시 `NexonBadRequestError`(`OPENAPI00004`)를 던지고 `.env` 설정 방법을 안내한다. 이전에는 `NexonClient` 만 일반 `Error` 를 던졌고 공백뿐인 API Key는 서버까지 갔다. `Error` 의 하위 클래스이므로 기존 `catch` 는 그대로 동작한다
- 문서와 주석을 게임을 잘 아는 창작자(팬사이트, 디스코드 봇, 전적 검색기) 기준으로 다시 썼다
  - README: 무엇을 만들 수 있나요, 시작하기 3단계, 이름 → 식별자 → 정보, 상황별 에러 표와 봇 응답 예제, API Key 보안. 관리자용 내용은 `CONTRIBUTING.md` 로 옮겼다. 동작하지 않던 codecov 배지를 제거했다
  - 15개 게임 문서를 "게임 용어 ↔ SDK 대응표" 중심으로 재구성했다 (예: 유니온 공격대 배치 → `union.getRaider()`, 선수 카드 → `spid`)
  - 공개 메서드와 주요 응답 필드의 JSDoc을 게임 용어로 다듬었다. 코드값에는 게임 속 의미를 붙였다 (동작 변경 없음)
- npm 패키지 `description` 과 `keywords` 를 지원 범위(14개 게임 + NEXON Open API 공지)에 맞게 갱신

- CI: GitHub Actions 메이저 버전 갱신(Node 24 런타임), 테스트 매트릭스 Node 22/24/26 (`engines` 는 `>=18` 유지), npm Trusted Publishing(OIDC와 provenance) 준비
- `yarn type-check` 가 `tests`, `scripts` 까지, `yarn lint` 가 `scripts` 까지 검사
- 문서(CLAUDE.md, README, docs, CHANGELOG)의 게임 목록, path prefix, 엔드포인트 수를 실제와 일치시켰다. 크레이지 아케이드는 포털에서 삭제되어 뺐고, `platform` 을 추가했고, 던전앤파이터와 사이퍼즈는 네오플 API라 범위 외로 표기했다

### Deprecated

- EA SPORTS FC 온라인 `getAllMatchList()`: 넥슨이 2026-07-07 `/fconline/v1/match` 제공을 종료했다. 개별 계정 기록은 `getMatchList()` 를 사용한다
- EA SPORTS FC 온라인 `getSeasonIdMeta()`: 넥슨이 2026-11-19 이후 제공 종료를 공지했다. 선수 클래스는 `getClassMeta()`, 공식경기 시즌은 `getSeasonMeta()` 를 사용한다
- 메이플스토리 `ranking.getGuild({ ocid })` 의 `ocid`: 포털 스펙에서 제거됐다. 입력해도 서버로 보내지 않고 한 번 경고한다. 특정 길드는 `guild_name` 으로 조회한다
- 메이플스토리 `character.getRingExchangeSkillEquipment()`: 포털 안내에 따라 2025-08-21 ~ 2026-03-18 데이터만 제공된다. 이후 날짜는 `character.getRingReserveSkillEquipment()`(예비 특수 반지)를 사용한다 (JSDoc 표시만, 런타임 경고 없음)
- `NEXON_ERROR_CODES` 의 이름이 포털 의미와 다른 키. 값은 그대로라 기존 비교는 계속 동작한다
  - `FORBIDDEN` → `INVALID_API_KEY`
  - `INVALID_PARAM` → `INVALID_GAME_OR_PATH`
  - `DATA_PREPARING` → `GAME_MAINTENANCE`
  - `SERVER_OVERLOAD` → `API_MAINTENANCE`
  - `MAINTENANCE`(`OPENAPI00008`, 포털 표에 없는 코드)
- 포털 스펙에서 사라진 응답 필드를 `@deprecated` 와 optional로 전환했다 (다음 MAJOR에서 삭제)
  - 메이플스토리: `CashItemEquipmentItem.cash_item_skills` 등, 직업 전용 장비(`dragon_equipment[]`, `mechanic_equipment[]`)의 잠재능력과 에디셔널 잠재능력 필드(등급과 옵션) 8개 (일반 장비 프리셋은 기존 계약 유지)
  - 메이플스토리M: V코어 `slot_id`, `slot_level`, `vcore_name`, `vcore_skill_name_1~3`, 유니온 공격대 `use_preset_no`, `use_union_occupied_option`, `battle_map`
  - MapleStorySEA: `skills`, 직업 전용 장비(Dragon/Mechanic)의 잠재능력 필드

### Removed

- `scripts/api-monitor.ts`, `scripts/api-snapshot.json` → `yarn specs:check` 와 `specs/openapi/index.json` 으로 대체
- `specs/maplestory-sea.md` (포털 화면 복사본) → `specs/openapi/maplestorysea/` 로 대체

## [0.1.1] - 2026-03-18

### Added

- EA SPORTS FC 온라인 클라이언트 (`client.fcOnline`), 16개 메서드
  - 계정 정보 (5): `getOuid`, `getBasic`, `getMaxDivision`, `getMatchList`, `getTradeList`
  - 매치 (2): `getAllMatchList`, `getMatchDetail`
  - 랭커 (1): `getRankerStats`
  - 메타데이터 (6): `getMatchTypeMeta`, `getSpidMeta`, `getSeasonIdMeta`, `getSpPositionMeta`, `getDivisionMeta`, `getDivisionVoltaMeta`
  - 이미지 URL 헬퍼 (2): `getActionShotUrl`, `getPlayerImageUrl`
- 메이플스토리M 클라이언트 (`client.maplestorym`), 37개 메서드
  - `getOcid` (1), character (17), union (2), guild (2), ranking (9), notice (6)
- MapleStorySEA 클라이언트 (`client.maplestorySEA`), 26개 메서드
  - `getOcid` (1), character (19), union (4), guild (2)
- Sub-path export: `nexon-open-api/fconline`, `nexon-open-api/maplestory-m`, `nexon-open-api/maplestory-sea`
- Branded type: `OUID` (EA SPORTS FC 온라인 계정 식별자)
- `AbstractGameClient` base class: 메이플스토리 계열이 아닌 게임도 지원하는 공통 기반
- API 메타데이터: `getApiMetadata()` 로 게임별 API 검증 일자를 조회한다
- 런타임 응답 shape 검증: `responseValidation` 옵션 (opt-in, warn-only). 메이플스토리, 메이플스토리M, EA SPORTS FC 온라인에 shape descriptor를 적용했다 (MapleStorySEA는 미적용)
- Deprecation 유틸리티: `emitDeprecation()` 이 런타임 deprecation 경고를 출력한다
- `CHANGELOG.md`, `SEMVER.md`, `docs/` 게임별 API 레퍼런스
- CI/CD 파이프라인 (GitHub Actions: lint, type-check, test, build, 태그 push 시 npm publish)
- 넥슨 API 포털 변경 감지 모니터링 워크플로우 (`scripts/api-monitor.ts`, 주간 실행)
- husky + lint-staged pre-commit hook

### Changed

- README 개편: 지원 게임 그리드, 게임별 레퍼런스를 `docs/`로 분리
- 날짜 유틸을 `core/types/date.ts` 에서 `games/_base/maple-date.ts` 로 이동 (public export 변경 없음)

### Fixed

- npm 패키지 메타데이터: `homepage`, `bugs` 추가, `files` 에 `README.md` 와 `LICENSE` 포함 (npm 페이지에 README 표시)
- lint 에러와 prettier 포맷 일괄 수정

## [0.1.0] - 2026-03-04

### Added

- 초기 릴리즈
- 메이플스토리(KMS) 클라이언트 (`client.maplestory`), 48개 메서드
  - `getOcid`, `getOuid`, `getAchievement` (3), character (22), union (4), guild (2), ranking (6), history (3), notice (8)
- `NexonClient` 메인 진입점 (lazy getter 패턴)
- `HttpClient`: native fetch, retry (429/503), timeout, interceptors
- Branded types: `OCID`, `GuildId`, `NexonDate`
- 에러 분류: 6개 서브클래스 (`NexonRateLimitError`, `NexonAuthError`, etc.)
- CJS + ESM 듀얼 출력 (tsup)
- Sub-path export: `nexon-open-api/maplestory`
- MSW 기반 단위 테스트 (67개)

[Unreleased]: https://github.com/Kimhasa/nexon-open-api-sdk/compare/v0.3.1...HEAD
[0.3.1]: https://github.com/Kimhasa/nexon-open-api-sdk/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/Kimhasa/nexon-open-api-sdk/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/Kimhasa/nexon-open-api-sdk/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/Kimhasa/nexon-open-api-sdk/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Kimhasa/nexon-open-api-sdk/releases/tag/v0.1.0
