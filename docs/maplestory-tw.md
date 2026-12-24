# MapleStoryTaiwan

> `client.maplestoryTW`로 부르는 API 27개, [넥슨 공식 문서](https://openapi.nexon.com/ko/game/maplestorytw/)

대만 서버(楓之谷) 캐릭터의 스탯, 장비, 스킬, 유니온(戰地)과 길드(公會) 정보를 가져옵니다. 패밀리어(萌獸) 조회는 MapleStoryTaiwan에만 있습니다. 대만 서버 유저를 위한 캐릭터 검색 사이트, 길드 디스코드 봇, 패밀리어 옵션 정리 도구 같은 것을 만들 때 씁니다.

## 시작하기

캐릭터 이름으로 **캐릭터 식별자**(ocid)를 조회한 다음, 해당 식별자로 캐릭터 정보를 조회합니다. 사용법은 [한국 메이플스토리](./maplestory.md)와 같습니다.

```js
import { NexonClient, NexonNotFoundError } from 'nexon-open-api';

// API Key는 코드에 적지 말고 환경 변수로 읽는다
const apiKey = process.env.NEXON_API_KEY;
if (!apiKey) throw new Error('NEXON_API_KEY 환경 변수에 MapleStoryTaiwan API Key를 설정해 주세요.');

const client = new NexonClient({ apiKey });

try {
  // 1. 캐릭터 이름 → 캐릭터 식별자(ocid)
  const ocid = await client.maplestoryTW.getOcid('CharacterName');

  // 2. 기본 정보와 패밀리어(萌獸)
  const basic = await client.maplestoryTW.character.getBasic({ ocid });
  const familiar = await client.maplestoryTW.character.getFamiliar({ ocid });

  console.log(`${basic.character_name} (${basic.world_name})`);
  console.log(`Lv.${basic.character_level} ${basic.character_class}`);
  console.log(`萌獸 ${familiar.familiar_info.length}마리`);
  // 출력 예시
  // CharacterName (艾麗亞)
  // Lv.270 夜使者
  // 萌獸 12마리
} catch (err) {
  if (err instanceof NexonNotFoundError) {
    console.log('그런 캐릭터가 없습니다. 이름을 다시 확인해 주세요.');
  } else {
    throw err;
  }
}
```

실행: 위 코드를 `index.mjs`로 저장하고, 같은 폴더의 `.env` 파일에 `NEXON_API_KEY=발급받은키`를 적은 뒤 `node --env-file=.env index.mjs`를 실행합니다 (Node.js 20.6 이상). 맨 바깥에서 `await`를 쓰려면 파일 확장자가 `.mjs`여야 합니다.

API Key는 게임별로 발급됩니다. 한국 메이플스토리용 API Key로 MapleStoryTaiwan을 조회할 수 없습니다. API Key 발급과 설치 방법은 [시작 가이드](./getting-started.md)를 참고해 주세요.

> 이 문서의 짧은 코드 조각은 위 예제의 `client`와 `ocid`가 이미 있다고 가정합니다.

## 한국 메이플스토리와 다른 점

| 항목               | 한국 메이플스토리                                                                                                                                      | MapleStoryTaiwan                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| 날짜 기준          | 한국 시간 (KST, UTC+9)                                                                                                                                 | **대만 시간 (TST, UTC+8)**                                                            |
| 날짜 형식          | `'YYYY-MM-DD'` 문자열                                                                                                                                  | `'YYYY-MM-DD'` 문자열 또는 `Date` 객체                                                |
| 데이터 제공 시작   | 2023년 12월 21일                                                                                                                                       | 캐릭터와 길드 **2025년 10월 15일**, 유니온 **10월 14일**, 유니온 챔피언 **12월 18일** |
| 월드 이름          | 스카니아, 루나 등                                                                                                                                      | 艾麗亞, 普力特, 琉德, 優依娜, 愛麗西亞, 米特拉, 挑戰者, 殺人鯨, 賽蓮                  |
| 대만에만 있는 조회 | 없음                                                                                                                                                   | 패밀리어(萌獸) `character.getFamiliar()`                                              |
| 한국에만 있는 조회 | 계정 식별자(`getOuid()`, `getLegacyOuid()`), 업적(`getAchievement()`), 내 캐릭터 목록, 강화 기록, 랭킹, 공지, 연무장, 스케줄러, 기타 능력치, 특수 반지 | 없음                                                                                  |

메서드 이름은 한국 메이플스토리와 같고, 응답 필드 이름도 대부분 같습니다. 이 문서에 없는 필드 설명은 [메이플스토리 문서](./maplestory.md#카테고리별-사용법)에서 확인할 수 있습니다. 다만 아래에 적은 필드는 대만 서버에서 값이 다르게 오거나 아예 오지 않으니 이 문서의 설명을 따라 주세요.

### 값의 뜻이나 표기가 다른 필드

| 항목                              | 필드                       | 한국 메이플스토리               | MapleStoryTaiwan                                                                 |
| --------------------------------- | -------------------------- | ------------------------------- | -------------------------------------------------------------------------------- |
| 놀라운 장비 강화 주문서 사용 여부 | `starforce_scroll_flag`    | `"1"` 사용, `"0"` 미사용        | `"true"` 사용, `"false"` 미사용                                                  |
| 황금 망치 재련 적용 여부          | `golden_hammer_flag`       | `"1"` 적용, 그 밖의 값은 미적용 | `"true"` 적용, `"false"` 미적용                                                  |
| 해방 퀘스트 완료 여부             | `liberation_quest_clear`   | `"0"`, `"1"`, `"2"`, `"3"`      | `"0"` 미완료, `"1"` 제네시스 무기 해방, `"2"` 데스티니 무기 1차 해방             |
| 유니온 블록 모양                  | `union_block[].block_type` | 전사, 마법사 등 한국어 이름     | 戰士(전사), 法師(마법사), 弓箭手(궁수), 盜賊(도적), 海盜(해적), 混合(하이브리드) |
| 캐시 장비의 스킬                  | `skills`, `skill_info`     | `skills` (스킬 이름 목록)       | `skill_info` (`skill_name`, `skill_level`). `skills`는 제거 예정                 |
| 응답에 들어 있는 날짜와 시간      | `date`, `date_expire` 등   | 한국 시간 (`+09:00`)            | 대만 시간 (`+08:00`)                                                             |

- 강화 주문서와 황금 망치는 `item.starforce_scroll_flag === 'true'`처럼 비교합니다. 한국 메이플스토리용 코드의 `=== '1'`을 그대로 쓰면 맞지 않습니다. `"true"`와 `"false"`는 넥슨 문서에 적힌 값이고 실제 응답에서는 확인하지 못했으니, 비교하는 코드를 쓰기 전에 받은 값을 한 번 출력해 보세요.
- 메이플스토리 문서에는 V매트릭스의 `slot_level`, `v_core_skill_1`~`3`, 유니온의 `union_artifact_point`, 아티팩트 크리스탈의 `validity_flag`, `date_expire`를 더 이상 쓰지 않는다는 안내가 있습니다. 한국 메이플스토리에만 해당하며, 넥슨의 MapleStoryTaiwan 문서에는 그런 안내가 없습니다. 대만의 `validity_flag`는 `"0"` 유효, `"1"` 무효입니다.

### 대만에는 없는 필드

메이플스토리 문서나 한국 서버 응답에는 있지만, 넥슨의 MapleStoryTaiwan 문서에는 없는 필드입니다.

| 조회          | 없는 필드                                                                                                                                                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 장착 장비     | 소울 잠재능력(`soul_potential_*`), `soul_pad`, `soul_mad`, `soul_active`, 칭호 프리셋(`title_preset1`~`3`)                                                                                                                                           |
| 캐시 장비     | 프리즘 적용 여부(`coloring_prism_flag`, `effect_prism_flag`), 이펙트 프리즘(`cash_item_effect_prism`), 표정 합성(`emotion_name`), 커스텀 오리진(`custom_origin`), `black_inclusive_flag`, 월드 공유 마스터라벨(`world_share_master_label_*`)         |
| 심볼          | 심볼 부가 효과 설명(`symbol_other_effect_description`), 어센틱 스펙트럼(`symbol_authentic_spectrum`)                                                                                                                                                 |
| 펫            | 월드 공유 펫(`world_share_pet_*`), 월드 링크 펫(`world_link_pet_*`), 활성화된 펫 유형(`pet_activate_flag`), 펫 외형 슬롯(`pet_look_*`, `pet_1_look`~`pet_3_look`), 루나 쁘띠 펫 스킬(`petite_luna_pet_skill`), 펫 장비 만료 시간(`item_date_expire`) |
| 스킬          | 컷인(`cutin_*`)                                                                                                                                                                                                                                      |
| V매트릭스     | V코어 프리셋(`character_v_core_equipment_preset_*`)                                                                                                                                                                                                  |
| HEXA 매트릭스 | 코어 이벤트 레벨(`hexa_core_event_level`), HEXA 스탯 IV(`character_hexa_stat_core_4`, `preset_hexa_stat_core_4`)                                                                                                                                     |
| 유니온        | 유니온 스탯 효과(`union_state_stat`, `union_state_stat_preset`), 총 유니온 포인트(`union_max_point`), 아티팩트 프리셋(`union.getArtifact()`의 `use_preset_no`, `union_artifact_preset_1`~`3`)                                                        |
| 길드          | 길드원 수(`guild_user_count`)                                                                                                                                                                                                                        |

### 대만에만 있는 필드

- 스탯의 `mentorship_stat`: 사제 시스템(師徒系統) 스탯
- 장비의 소울웨폰(靈魂武器) 정보: 등급은 `soul_weapon_grade`, 레벨은 `soul_weapon_level`, 각인 속성(烙印屬性)은 `soul_weapon_option`, 공명 효과(共鳴效果)는 `soul_weapon_power_increase`에 있습니다. 장착 장비와 프리셋 장비에서 값이 없으면 `null`입니다.
- 캐시 장비의 `skill_info`: 스킬 이름과 레벨
- 펫 잠재능력 `pet_1_potential`~`pet_3_potential`: 읽는 법은 [장비 사용법](#캐릭터-장비-스탯-스킬)에 있습니다.

## 게임 용어 ↔ SDK 대응표

메서드 이름 앞의 `client.maplestoryTW.`는 생략했습니다. 대만 명칭은 넥슨 공식 문서의 표기입니다.

### 캐릭터 찾기 (1개)

| 게임에서 부르는 이름     | 대만 명칭         | SDK 메서드                 | 주요 응답 필드     |
| ------------------------ | ----------------- | -------------------------- | ------------------ |
| 캐릭터 식별자(ocid) 조회 | 角色辨識器 (OCID) | `getOcid('CharacterName')` | 캐릭터 식별자 반환 |

### 캐릭터 정보 (20개)

| 게임에서 부르는 이름            | 대만 명칭        | SDK 메서드                                            | 주요 응답 필드                                                        |
| ------------------------------- | ---------------- | ----------------------------------------------------- | --------------------------------------------------------------------- |
| 캐릭터 기본 정보                | 基本資訊         | `character.getBasic({ ocid })`                        | `character_level`, `character_class`, `world_name`, `character_image` |
| 인기도                          | 名聲             | `character.getPopularity({ ocid })`                   | `popularity`                                                          |
| 스탯 (종합 능력치)              | 綜合能力值       | `character.getStat({ ocid })`                         | `final_stat` (스탯 이름과 값 목록)                                    |
| 하이퍼 스탯                     | 極限屬性         | `character.getHyperStat({ ocid })`                    | `use_preset_no`, `hyper_stat_preset_1`~`3`                            |
| 성향                            | 性向             | `character.getPropensity({ ocid })`                   | `charisma_level`, `insight_level` 등 6종                              |
| 어빌리티                        | 能力             | `character.getAbility({ ocid })`                      | `ability_grade`, `ability_info`                                       |
| 장착 장비 (스타포스, 잠재능력)  | 已裝備道具       | `character.getItemEquipment({ ocid })`                | `item_equipment`, `item_equipment_preset_1`~`3`, `title`              |
| 캐시 장비                       | 已裝備現金道具   | `character.getCashItemEquipment({ ocid })`            | `cash_item_equipment_base`                                            |
| 심볼                            | 符文             | `character.getSymbolEquipment({ ocid })`              | `symbol` (심볼 이름, 레벨, `symbol_force`)                            |
| 세트 효과                       | 套裝效果         | `character.getSetEffect({ ocid })`                    | `set_effect`                                                          |
| 헤어, 성형, 피부                | 髮型、臉型與膚色 | `character.getBeautyEquipment({ ocid })`              | `character_hair`, `character_face`, `character_skin`                  |
| 안드로이드                      | 機器人           | `character.getAndroidEquipment({ ocid })`             | `android_name`, `android_cash_item_equipment`                         |
| 펫                              | 寵物             | `character.getPetEquipment({ ocid })`                 | `pet_1_name`, `pet_1_equipment`                                       |
| 스킬 (전직 차수별)              | 技能、超技能     | `character.getSkill({ ocid, character_skill_grade })` | `character_skill`                                                     |
| 링크 스킬                       | 連結技能         | `character.getLinkSkill({ ocid })`                    | `character_link_skill`, `character_owned_link_skill`                  |
| V매트릭스 (5차)                 | V 矩陣、V 核心   | `character.getVMatrix({ ocid })`                      | `character_v_core_equipment`                                          |
| HEXA 매트릭스 (6차) > HEXA 코어 | HEXA 核心        | `character.getHexaMatrix({ ocid })`                   | `character_hexa_core_equipment`                                       |
| HEXA 매트릭스 > HEXA 스탯       | HEXA 屬性        | `character.getHexaMatrixStat({ ocid })`               | `character_hexa_stat_core`                                            |
| 무릉도장 최고 기록              | 武陵道場         | `character.getDojang({ ocid })`                       | `dojang_best_floor`, `dojang_best_time` (초)                          |
| 패밀리어                        | 萌獸             | `character.getFamiliar({ ocid })`                     | `familiar_info` (패밀리어 목록), `familiar_link_slot`                 |

### 유니온 (4개)

| 게임에서 부르는 이름 | 대만 명칭  | SDK 메서드                    | 주요 응답 필드                                            |
| -------------------- | ---------- | ----------------------------- | --------------------------------------------------------- |
| 유니온 레벨과 등급   | 戰地       | `union.getUnion({ ocid })`    | `union_level`, `union_grade`                              |
| 유니온 공격대 배치   | 戰地攻擊隊 | `union.getRaider({ ocid })`   | `union_block`, `union_raider_stat`, `union_occupied_stat` |
| 유니온 아티팩트      | 戰地神器   | `union.getArtifact({ ocid })` | `union_artifact_effect`, `union_artifact_crystal`         |
| 유니온 챔피언        | 聯盟冠軍   | `union.getChampion({ ocid })` | `union_champion`, `champion_badge_total_info`             |

### 길드 (2개)

| 게임에서 부르는 이름        | 대만 명칭    | SDK 메서드                           | 주요 응답 필드                                     |
| --------------------------- | ------------ | ------------------------------------ | -------------------------------------------------- |
| 길드 식별자(oguild_id) 조회 | 公會識別碼   | `guild.getId('GuildName', '艾麗亞')` | 길드 식별자 반환                                   |
| 길드 정보                   | 公會基本資訊 | `guild.getBasic({ oguild_id })`      | `guild_level`, `guild_master_name`, `guild_member` |

## 알아두기

- **캐릭터 식별자(ocid):** `getOcid('CharacterName')`으로 받습니다. 넥슨은 게임 콘텐츠가 바뀌면 ocid가 바뀔 수 있다고 안내합니다. 저장해 둔 식별자로 조회가 실패하면 캐릭터 이름으로 식별자를 다시 받아 주세요.
- **길드 식별자(oguild_id):** 길드 이름과 월드 이름으로 `guild.getId()`에서 받습니다.
- **날짜(`date`):** 대만 시간(UTC+8) 기준입니다. `'2026-11-01'` 같은 날짜 문자열이나 `Date` 객체를 넣을 수 있고, `Date` 객체는 SDK가 대만 시간의 달력 날짜로 바꿔 보냅니다.
- **데이터 반영:** 게임에서 바뀐 내용은 평균 15분 뒤에 조회됩니다. `date`를 생략하면 가장 최근 데이터를 받습니다. 날짜를 넣으면 그날 하루(0시~24시)의 데이터이고, 지난 날짜의 데이터는 다음날 오전 2시(대만 시간)부터 조회됩니다.
- **응답의 기준일:** 날짜를 생략하고 받은 캐릭터, 유니온, 길드의 최신 데이터에서는 `date`가 `null`일 수 있습니다.
- **조회 범위:** 캐릭터와 길드는 2025-10-15부터, 유니온은 2025-10-14부터, 유니온 챔피언은 2025-12-18부터 어제까지 조회할 수 있습니다. 형식이 잘못되었거나 조회 범위를 벗어난 날짜는 SDK가 요청 전에 `NexonBadRequestError` (`OPENAPI00004`)로 알려 줍니다.
- **월드 이름:** 艾麗亞, 普力特, 琉德, 優依娜, 愛麗西亞, 米特拉, 挑戰者, 殺人鯨, 賽蓮. `guild.getId()`는 이 이름만 받습니다.
- **스킬 차수(`character_skill_grade`):** `'0'`(0차, 제로 공용), `'1'`, `'1.5'`, `'2'`, `'2.5'`, `'3'`, `'4'`(제로 알파/베타 포함), `'hyperpassive'`(하이퍼 패시브), `'hyperactive'`(하이퍼 액티브), `'5'`(5차), `'6'`(6차)
- **숫자와 참/거짓이 문자열로 올 때가 많습니다.** 스타포스(`starforce`), 스탯 값(`stat_value`), 패밀리어 연결 슬롯의 활성화 여부(`active_flag: "true"`) 등은 문자열입니다. 계산하려면 `Number()`로 바꾸고, 참/거짓은 `=== 'true'`로 비교해 주세요.
- **더 이상 권장하지 않는 필드:** 캐시 장비의 `skills`는 넥슨이 앞으로 제거한다고 안내한 필드입니다. 스킬 이름과 레벨은 `skill_info`에서 읽어 주세요.
- **값이 없으면 `null`로 올 수 있는 필드가 있습니다.** 화면에 그리기 전에 `null`인지 확인해 주세요.
  - 장비, 헤어, 성형의 프리스타일 쿠폰 적용 여부(`freestyle_flag`)
  - 안드로이드 프리셋의 설명(`android_description`), 펫 버프 자동 스킬(`skill_1`, `skill_2`와 아이콘)
  - 스킬의 전직 차수(`character_skill_grade`), 링크 스킬과 V매트릭스의 직업(`character_class`)
  - 잔여 매트릭스 강화 포인트(`character_v_matrix_remain_slot_upgrade_point`), 잔여 아티팩트 AP(`union_artifact_remain_ap`)

## 카테고리별 사용법

### 패밀리어 (萌獸)

대만 서버에만 있는 조회입니다.

```js
// 패밀리어 옵션 정리: 패밀리어 목록과 옵션
const familiar = await client.maplestoryTW.character.getFamiliar({ ocid });

for (const f of familiar.familiar_info) {
  console.log(`${f.familiar_name} Lv.${f.familiar_level} (${f.familiar_grade ?? '-'})`);
  for (const opt of f.option) console.log(`  ${opt.option_name} ${opt.option_value}`);
}

// 연결 슬롯 (1, 2, 3, vip)
for (const slot of familiar.familiar_link_slot) {
  console.log(`슬롯 ${slot.slot_id}: ${slot.familiar_name ?? '비어 있음'}`);
}
```

- `familiar_info[]`: 패밀리어 목록. 등급은 `familiar_grade`, 레벨은 `familiar_level`, 가진 스킬은 `skill_name`, 옵션은 `option[]`에 있습니다. 등급이나 스킬은 값이 없으면 `null`입니다.
- `familiar_info[].slot_id`: 연결된 슬롯 (`"1"`, `"2"`, `"3"`, `"vip"`). 연결하지 않은 패밀리어는 `"not link"`입니다.
- `familiar_link_slot[]`: 연결 슬롯 목록. `familiar_name`이 `null`이면 빈 슬롯이고, `active_flag`가 `"true"`면 활성화된 슬롯입니다.

### 캐릭터 장비, 스탯, 스킬

```js
// 장비 요약
const equip = await client.maplestoryTW.character.getItemEquipment({ ocid });
for (const item of equip.item_equipment) {
  console.log(`[${item.item_equipment_part}] ${item.item_name} ★${item.starforce}`);
}

// 대만 시간 기준 어제의 종합 능력치
const yesterday = new Date(Date.now() - 86_400_000);
const stat = await client.maplestoryTW.character.getStat({ ocid, date: yesterday });
for (const s of stat.final_stat) console.log(`${s.stat_name}: ${s.stat_value}`);

// 2.5차 스킬
const skill = await client.maplestoryTW.character.getSkill({ ocid, character_skill_grade: '2.5' });
console.log(skill.character_skill.map((s) => s.skill_name));
```

- `item_equipment[]`: 장착 장비 목록. 스타포스는 `starforce`, 잠재능력은 `potential_option_1`~`3`, 에디셔널 잠재능력은 `additional_potential_option_1`~`3`, 최종 옵션은 `item_total_option`에 있습니다. 잠재능력 줄에 값이 없으면 `null`입니다.
- `starforce_scroll_flag`, `golden_hammer_flag`: 놀라운 장비 강화 주문서를 썼는지, 황금 망치로 재련했는지 여부. 그런 장비면 `"true"`입니다 (넥슨 문서 기준). 한국 메이플스토리의 `"1"`과 다릅니다.
- `freestyle_flag`: 프리스타일 쿠폰 적용 여부. 한국 메이플스토리처럼 `"1"` 적용, `"0"` 미적용입니다.
- `title`: 장착한 칭호. 칭호가 없으면 `null`입니다. 훈장 외형 `medal_shape`도 정보가 없으면 `null`일 수 있습니다.
- `title.date_option_expire`: 칭호 옵션 유효 기간. 만료되면 날짜 대신 `"expired"`가 오고, 무제한이면 `null`입니다. `new Date()`에 넣기 전에 두 경우를 먼저 확인해 주세요.
- `scroll_upgradeable_count`: 장착 장비와 프리셋 장비의 업그레이드 가능 횟수. 문자열로 오고, 없을 수도 있습니다.
- `item_equipment_slot`: 프리셋 장비의 슬롯. 프리셋 장비에는 잠재능력 봉인 상태 `potential_option_flag`, `additional_potential_option_flag`도 올 수 있습니다. 세 필드 모두 문자열이고, 없을 수도 있습니다.
- `dragon_equipment`, `mechanic_equipment`: 에반 드래곤 장비와 메카닉 장비. 프리셋 장비에서 슬롯과 업그레이드 가능 횟수의 필드 이름이 넥슨 문서와 실제 응답에서 서로 달랐기 때문에, 이 장비도 어느 이름으로 올지 확실하지 않습니다. `item.item_equipment_slot ?? item.equipment_slot`, `item.scroll_upgradeable_count ?? item.scroll_upgradable_count`처럼 둘 다 확인해 주세요.
- `pet_1_potential`~`pet_3_potential`: 펫 잠재능력 목록. `potential_step`은 단계(`"1"`~`"3"`)이고 `"0"`이면 비활성 상태입니다. 증가량은 `potential_increase1`과 `potential_increase2`에 문자열로 오고, 값이 없을 수도 있습니다. 두 값의 뜻은 종류(`potential_type`)에 따라 다릅니다.
  - 공격력/마력: `potential_increase1`이 공격력, `potential_increase2`가 마력
  - 최대 HP/최대 MP: `potential_increase1`이 최대 HP, `potential_increase2`가 최대 MP
  - 공격력/마력이 아닌 종류는 증가량이 퍼센트(%) 값입니다.
- `final_stat[]`: `{ stat_name, stat_value }` 목록. 원하는 스탯은 이름으로 찾습니다.
- HEXA 코어는 `character.getHexaMatrix({ ocid })`로 조회합니다. 표시할 코어 정보가 없으면 `character_hexa_core_equipment` 값은 `null`입니다. `character.getHexaMatrixStat({ ocid })`의 HEXA 스탯 II와 III(`character_hexa_stat_core_2`, `character_hexa_stat_core_3`)도 `null`일 수 있습니다.
- `character.getBasic({ ocid })`의 `character_image`는 캐릭터 외형 이미지 주소입니다. 넥슨 안내에 따르면 주소 뒤에 쿼리 파라미터를 붙여 동작, 감정표현, 무기 모션을 바꿀 수 있습니다.
- 외형 이미지의 크기와 캐릭터 위치도 정할 수 있습니다. `width`와 `height`는 이미지의 너비와 높이(96~1000, 기본 96)이고, `x`와 `y`는 이미지 안의 캐릭터 위치입니다. `x`는 0보다 크고 `width`보다 작게, `y`는 0보다 크고 `height`보다 작게 넣습니다.

동작, 감정표현, 무기 모션은 `characterImageUrl()`로 바꾸고, 크기와 위치는 주소에 직접 붙입니다.

```js
import { characterImageUrl } from 'nexon-open-api';

// 프로필 카드용 이미지: 웃으면서 점프하는 모습을 300 x 300 크기로
const { character_image } = await client.maplestoryTW.character.getBasic({ ocid });
const profile = new URL(characterImageUrl(character_image, { action: 'A06', emotion: 'E02' }));
profile.searchParams.set('width', '300');
profile.searchParams.set('height', '300');
console.log(profile.toString());
```

### 유니온 (戰地)

```js
// 유니온 챔피언은 2025-12-18 데이터부터 있다
const champion = await client.maplestoryTW.union.getChampion({ ocid, date: '2025-12-18' });
for (const c of champion.union_champion) {
  console.log(`${c.champion_name} (${c.champion_class}): ${c.champion_grade}`);
}

const union = await client.maplestoryTW.union.getUnion({ ocid });
console.log(`戰地 Lv.${union.union_level} (${union.union_grade})`);
```

블록 좌표(`union_block[].block_position`)를 읽는 법은 [메이플스토리 문서의 유니온](./maplestory.md#유니온)과 같습니다. 블록 모양(`block_type`)은 넥슨의 MapleStoryTaiwan 문서에 戰士, 法師, 弓箭手, 盜賊, 海盜, 混合으로 적혀 있습니다. 실제 응답의 표기는 확인하지 못했으니 받은 값을 먼저 출력해 보세요.

### 길드 (公會)

```js
// 길드 소개
const guildId = await client.maplestoryTW.guild.getId('GuildName', '艾麗亞');
const guild = await client.maplestoryTW.guild.getBasic({ oguild_id: guildId });

console.log(`${guild.guild_name} Lv.${guild.guild_level} (會長: ${guild.guild_master_name})`);
console.log(guild.guild_member.join(', '));
```

`guild_member`는 길드원 캐릭터 이름 목록입니다. 길드원의 레벨과 직업은 이름마다 `getOcid()` → `character.getBasic()`을 다시 조회해야 합니다.

<details><summary>NEXON Open API 경로</summary>

모든 경로 앞에 `https://open.api.nexon.com`이 붙습니다.

| SDK 메서드                       | 경로                                                |
| -------------------------------- | --------------------------------------------------- |
| `getOcid`                        | `GET /maplestorytw/v1/id`                           |
| `character.getBasic`             | `GET /maplestorytw/v1/character/basic`              |
| `character.getPopularity`        | `GET /maplestorytw/v1/character/popularity`         |
| `character.getStat`              | `GET /maplestorytw/v1/character/stat`               |
| `character.getHyperStat`         | `GET /maplestorytw/v1/character/hyper-stat`         |
| `character.getPropensity`        | `GET /maplestorytw/v1/character/propensity`         |
| `character.getAbility`           | `GET /maplestorytw/v1/character/ability`            |
| `character.getItemEquipment`     | `GET /maplestorytw/v1/character/item-equipment`     |
| `character.getCashItemEquipment` | `GET /maplestorytw/v1/character/cashitem-equipment` |
| `character.getSymbolEquipment`   | `GET /maplestorytw/v1/character/symbol-equipment`   |
| `character.getSetEffect`         | `GET /maplestorytw/v1/character/set-effect`         |
| `character.getBeautyEquipment`   | `GET /maplestorytw/v1/character/beauty-equipment`   |
| `character.getAndroidEquipment`  | `GET /maplestorytw/v1/character/android-equipment`  |
| `character.getPetEquipment`      | `GET /maplestorytw/v1/character/pet-equipment`      |
| `character.getSkill`             | `GET /maplestorytw/v1/character/skill`              |
| `character.getLinkSkill`         | `GET /maplestorytw/v1/character/link-skill`         |
| `character.getVMatrix`           | `GET /maplestorytw/v1/character/vmatrix`            |
| `character.getHexaMatrix`        | `GET /maplestorytw/v1/character/hexamatrix`         |
| `character.getHexaMatrixStat`    | `GET /maplestorytw/v1/character/hexamatrix-stat`    |
| `character.getDojang`            | `GET /maplestorytw/v1/character/dojang`             |
| `character.getFamiliar`          | `GET /maplestorytw/v1/character/familiar`           |
| `union.getUnion`                 | `GET /maplestorytw/v1/user/union`                   |
| `union.getRaider`                | `GET /maplestorytw/v1/user/union-raider`            |
| `union.getArtifact`              | `GET /maplestorytw/v1/user/union-artifact`          |
| `union.getChampion`              | `GET /maplestorytw/v1/user/union-champion`          |
| `guild.getId`                    | `GET /maplestorytw/v1/guild/id`                     |
| `guild.getBasic`                 | `GET /maplestorytw/v1/guild/basic`                  |

</details>

나머지 응답 필드는 편집기 자동완성에서 확인할 수 있습니다.

## 만들기 예제

### 1. 디스코드 봇 응답용 캐릭터 요약

```js
import { NexonClient, NexonNotFoundError } from 'nexon-open-api';

const apiKey = process.env.NEXON_API_KEY;
if (!apiKey) throw new Error('NEXON_API_KEY 환경 변수를 설정해 주세요.');
const client = new NexonClient({ apiKey });

async function summarize(characterName) {
  try {
    const ocid = await client.maplestoryTW.getOcid(characterName);
    const [basic, union, dojang] = await Promise.all([
      client.maplestoryTW.character.getBasic({ ocid }),
      client.maplestoryTW.union.getUnion({ ocid }),
      client.maplestoryTW.character.getDojang({ ocid }),
    ]);
    return [
      `**${basic.character_name}** (${basic.world_name})`,
      `Lv.${basic.character_level} ${basic.character_class}`,
      `公會: ${basic.character_guild_name ?? '-'}`,
      `戰地 Lv.${union.union_level} (${union.union_grade})`,
      `武陵道場: ${dojang.dojang_best_floor}F`,
    ].join('\n');
  } catch (err) {
    if (err instanceof NexonNotFoundError) return `'${characterName}' 캐릭터를 찾지 못했습니다.`;
    throw err;
  }
}

console.log(await summarize('CharacterName'));
// 출력 예시
// **CharacterName** (艾麗亞)
// Lv.270 夜使者
// 公會: GuildName
// 戰地 Lv.8000 (...)
// 武陵道場: 55F
```

### 2. 길드원 레벨표

```js
import { NexonClient, NexonError } from 'nexon-open-api';

const apiKey = process.env.NEXON_API_KEY;
if (!apiKey) throw new Error('NEXON_API_KEY 환경 변수를 설정해 주세요.');
const client = new NexonClient({ apiKey });

const guildId = await client.maplestoryTW.guild.getId('GuildName', '艾麗亞');
const guild = await client.maplestoryTW.guild.getBasic({ oguild_id: guildId });

for (const name of guild.guild_member) {
  try {
    const ocid = await client.maplestoryTW.getOcid(name);
    const basic = await client.maplestoryTW.character.getBasic({ ocid });
    console.log(`Lv.${basic.character_level} ${name} (${basic.character_class})`);
  } catch (err) {
    // 조회에 실패한 길드원은 건너뛴다
    if (!(err instanceof NexonError)) throw err;
  }
}
// 출력 예시
// Lv.275 Member1 (夜使者)
// Lv.270 Member2 (主教)
```

두 예제 모두 `index.mjs`로 저장하고 `node --env-file=.env index.mjs`로 실행합니다. 더 많은 예제는 [examples](../examples/README.md)에 있습니다.

## 참고

- 에러와 문제 해결: [FAQ](./faq.md)
- 필드 설명이 더 자세한 기준 문서: [메이플스토리](./maplestory.md). 대만 서버와 다른 필드는 [한국 메이플스토리와 다른 점](#한국-메이플스토리와-다른-점)을 확인해 주세요.
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
