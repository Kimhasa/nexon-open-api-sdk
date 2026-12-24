# MapleStorySEA

> `client.maplestorySEA`로 부르는 API 26개, [넥슨 공식 문서](https://openapi.nexon.com/ko/game/maplestorysea/)

동남아 서버인 MapleStorySEA 캐릭터의 스탯, 장비, 스킬, 유니온과 길드 정보를 가져옵니다. 캐릭터 검색 사이트, 길드 디스코드 봇, 장비 비교 도구 같은 것을 만들 때 씁니다.

## 시작하기

캐릭터 이름으로 **캐릭터 식별자**(ocid)를 조회한 다음, 해당 식별자로 캐릭터 정보를 조회합니다. 사용법은 [한국 메이플스토리](./maplestory.md)와 같습니다.

```js
import { NexonClient, NexonNotFoundError } from 'nexon-open-api';

// API Key는 코드에 적지 말고 환경 변수로 읽는다
const apiKey = process.env.NEXON_API_KEY;
if (!apiKey) throw new Error('NEXON_API_KEY 환경 변수에 MapleStorySEA API Key를 설정해 주세요.');

const client = new NexonClient({ apiKey });

try {
  // 1. 캐릭터 이름 → 캐릭터 식별자(ocid)
  const ocid = await client.maplestorySEA.getOcid('CharacterName');

  // 2. 기본 정보와 무릉도장(Mu Lung Garden) 최고 기록
  const basic = await client.maplestorySEA.character.getBasic({ ocid });
  const dojang = await client.maplestorySEA.character.getDojang({ ocid });

  console.log(`${basic.character_name} (${basic.world_name})`);
  console.log(`Lv.${basic.character_level} ${basic.character_class}`);
  console.log(`Mu Lung Garden: ${dojang.dojang_best_floor}F`);
  // 출력 예시
  // CharacterName (Aquila)
  // Lv.270 Night Lord
  // Mu Lung Garden: 55F
} catch (err) {
  if (err instanceof NexonNotFoundError) {
    console.log('그런 캐릭터가 없습니다. 이름을 다시 확인해 주세요.');
  } else {
    throw err;
  }
}
```

실행: 위 코드를 `index.mjs`로 저장하고, 같은 폴더의 `.env` 파일에 `NEXON_API_KEY=발급받은키`를 적은 뒤 `node --env-file=.env index.mjs`를 실행합니다 (Node.js 20.6 이상). 맨 바깥에서 `await`를 쓰려면 파일 확장자가 `.mjs`여야 합니다.

API Key는 게임별로 발급됩니다. 한국 메이플스토리용 API Key로 MapleStorySEA를 조회할 수 없습니다. API Key 발급과 설치 방법은 [시작 가이드](./getting-started.md)를 참고해 주세요.

> 이 문서의 짧은 코드 조각은 위 예제의 `client`와 `ocid`가 이미 있다고 가정합니다.

## 한국 메이플스토리와 다른 점

| 항목               | 한국 메이플스토리                                                                                                                                      | MapleStorySEA                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| 날짜 기준          | 한국 시간 (KST, UTC+9)                                                                                                                                 | **싱가포르 시간 (SGT, UTC+8)**                                      |
| 데이터 제공 시작   | 2023년 12월 21일                                                                                                                                       | **2025년 4월 20일** (유니온 챔피언은 2025년 12월 18일)              |
| 월드 이름          | 스카니아, 루나 등                                                                                                                                      | Aquila, Bootes, Cassiopeia, Draco, Burning                          |
| 응답의 값          | 한국 서버 표기                                                                                                                                         | SEA 서버 표기 (직업과 옵션 이름 등이 SEA 서버에서 쓰는 이름으로 옴) |
| 조회할 수 있는 것  | 56개                                                                                                                                                   | 캐릭터 19개, 유니온 4개, 길드 2개, 캐릭터 찾기 1개                  |
| 한국에만 있는 조회 | 계정 식별자(`getOuid()`, `getLegacyOuid()`), 업적(`getAchievement()`), 내 캐릭터 목록, 강화 기록, 랭킹, 공지, 연무장, 스케줄러, 기타 능력치, 특수 반지 | 없음                                                                |

SEA에도 있는 메서드와 필드는 한국 메이플스토리와 이름이 같습니다. 다만 같은 필드라도 값의 뜻이 다르거나, SEA 응답에는 아예 없는 필드가 있습니다. [메이플스토리 문서](./maplestory.md#카테고리별-사용법)의 필드 설명을 볼 때는 아래 두 표를 함께 확인해 주세요. SEA 쪽 내용은 넥슨의 MapleStorySEA 문서를 따랐습니다.

### 값의 뜻이 다른 필드

| 게임에서 부르는 이름                     | 필드                                                   | 한국 메이플스토리                      | MapleStorySEA                                                                                  |
| ---------------------------------------- | ------------------------------------------------------ | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 놀라운 장비 강화 주문서 사용 여부        | `starforce_scroll_flag`                                | `"1"` 사용, `"0"` 미사용               | **`"true"` 사용, `"false"` 미사용**                                                            |
| 황금 망치 재련 적용 여부                 | `golden_hammer_flag`                                   | `"1"` 적용, 그 밖의 값은 미적용        | **`"true"` 적용, `"false"` 미적용**                                                            |
| 해방 퀘스트 완료 여부                    | `liberation_quest_clear`                               | `"0"`부터 `"3"`까지                    | `"0"` 미완료, `"1"` 제네시스 무기 해방, `"2"` 데스티니 무기 1차 해방 (`"3"`은 SEA 문서에 없음) |
| 캐시 장비의 스킬                         | `skills`, `skill_info`                                 | `skills`에 스킬 이름                   | `skill_info`에 스킬 이름과 레벨. `skills`는 넥슨이 제거를 예고함                               |
| V매트릭스의 슬롯 레벨과 코어 스킬        | `slot_level`, `v_core_skill_1`~`3`                     | 2025년 12월 18일 점검 이후 쓰이지 않음 | 쓰이지 않는다는 안내 없음                                                                      |
| 보유 아티팩트 포인트, 크리스탈 유효 기간 | `union_artifact_point`, `validity_flag`, `date_expire` | 2026년 12월 17일 점검 이후 쓰이지 않음 | 쓰이지 않는다는 안내 없음                                                                      |

`starforce_scroll_flag`와 `golden_hammer_flag`의 `"true"`, `"false"`는 넥슨 문서에 적힌 값이고 실제 응답에서는 확인하지 못했습니다. 값을 비교하는 코드를 쓰기 전에 받은 값을 한 번 출력해 보세요.

### SEA 응답에 없는 필드

| 조회                               | 한국 메이플스토리에만 있는 값                                                                                                                                                                                                                        |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `character.getItemEquipment()`     | 칭호 프리셋(`title_preset1`~`3`), 소울 잠재능력(`soul_potential_*`, `soul_pad`, `soul_mad`, `soul_active`)                                                                                                                                           |
| `character.getCashItemEquipment()` | 월드 공유 마스터라벨(`world_share_master_label_*`), 이펙트 프리즘(`cash_item_effect_prism`), 표정 합성(`emotion_name`), 커스텀 오리진(`custom_origin`)                                                                                               |
| `character.getSymbolEquipment()`   | 어센틱 스펙트럼(`symbol_authentic_spectrum`), 심볼 부가 효과 설명(`symbol_other_effect_description`)                                                                                                                                                 |
| `character.getPetEquipment()`      | 활성화된 펫 유형(`pet_activate_flag`), 월드 공유 펫(`world_share_pet_*`), 월드 링크 펫(`world_link_pet_*`), 펫 외형 슬롯(`pet_look_*`, `pet_1_look`~`pet_3_look`), 루나 쁘띠 펫 스킬(`petite_luna_pet_skill`), 펫 장비 만료 시간(`item_date_expire`) |
| `character.getSkill()`             | 컷인 이펙트(`cutin_*`)                                                                                                                                                                                                                               |
| `character.getVMatrix()`           | V코어 프리셋(`character_v_core_equipment_preset_1`~`5`)                                                                                                                                                                                              |
| `character.getHexaMatrix()`        | 코어 이벤트 레벨(`hexa_core_event_level`)                                                                                                                                                                                                            |
| `character.getHexaMatrixStat()`    | HEXA 스탯 IV(`character_hexa_stat_core_4`, `preset_hexa_stat_core_4`)                                                                                                                                                                                |
| `union.getRaider()`                | 유니온 스탯 효과(`union_state_stat`, `union_state_stat_preset`), 총 유니온 포인트(`union_max_point`)                                                                                                                                                 |
| `union.getArtifact()`              | 아티팩트 프리셋(`use_preset_no`, `union_artifact_preset_1`~`3`)                                                                                                                                                                                      |
| `guild.getBasic()`                 | 길드원 수(`guild_user_count`)                                                                                                                                                                                                                        |

반대로 스탯의 `mentorship_stat`(사제 시스템 스탯, Mentorship)과 캐시 장비의 `skill_info`는 한국 메이플스토리에는 없고 SEA에는 있습니다.

## 게임 용어 ↔ SDK 대응표

메서드 이름 앞의 `client.maplestorySEA.`는 생략했습니다. SEA 명칭은 넥슨 공식 문서의 표기입니다.

### 캐릭터 찾기 (1개)

| 게임에서 부르는 이름     | SEA 명칭             | SDK 메서드                 | 주요 응답 필드     |
| ------------------------ | -------------------- | -------------------------- | ------------------ |
| 캐릭터 식별자(ocid) 조회 | Character identifier | `getOcid('CharacterName')` | 캐릭터 식별자 반환 |

### 캐릭터 정보 (19개)

| 게임에서 부르는 이름            | SEA 명칭             | SDK 메서드                                            | 주요 응답 필드                                                        |
| ------------------------------- | -------------------- | ----------------------------------------------------- | --------------------------------------------------------------------- |
| 캐릭터 기본 정보                | Basic information    | `character.getBasic({ ocid })`                        | `character_level`, `character_class`, `world_name`, `character_image` |
| 인기도                          | Popularity           | `character.getPopularity({ ocid })`                   | `popularity`                                                          |
| 스탯 (종합 능력치)              | Comprehensive stats  | `character.getStat({ ocid })`                         | `final_stat` (스탯 이름과 값 목록), `mentorship_stat`                 |
| 하이퍼 스탯                     | Hyper Stat           | `character.getHyperStat({ ocid })`                    | `use_preset_no`, `hyper_stat_preset_1`~`3`                            |
| 성향                            | Traits               | `character.getPropensity({ ocid })`                   | `charisma_level`, `insight_level` 등 6종                              |
| 어빌리티                        | Ability              | `character.getAbility({ ocid })`                      | `ability_grade`, `ability_info`                                       |
| 장착 장비 (스타포스, 잠재능력)  | Equipment            | `character.getItemEquipment({ ocid })`                | `item_equipment`, `item_equipment_preset_1`~`3`, `title`              |
| 캐시 장비                       | Cash items           | `character.getCashItemEquipment({ ocid })`            | `cash_item_equipment_base`                                            |
| 심볼                            | Symbols              | `character.getSymbolEquipment({ ocid })`              | `symbol` (심볼 이름, 레벨, `symbol_force`)                            |
| 세트 효과                       | Set item effects     | `character.getSetEffect({ ocid })`                    | `set_effect`                                                          |
| 헤어, 성형, 피부                | Hair, face, and skin | `character.getBeautyEquipment({ ocid })`              | `character_hair`, `character_face`, `character_skin`                  |
| 안드로이드                      | Android              | `character.getAndroidEquipment({ ocid })`             | `android_name`, `android_cash_item_equipment`                         |
| 펫                              | Pets                 | `character.getPetEquipment({ ocid })`                 | `pet_1_name`, `pet_1_equipment`                                       |
| 스킬 (전직 차수별)              | Skills, Hyper Skills | `character.getSkill({ ocid, character_skill_grade })` | `character_skill`                                                     |
| 링크 스킬                       | Link Skills          | `character.getLinkSkill({ ocid })`                    | `character_link_skill`, `character_owned_link_skill`                  |
| V매트릭스 (5차)                 | V Matrix, Nodes      | `character.getVMatrix({ ocid })`                      | `character_v_core_equipment`                                          |
| HEXA 매트릭스 (6차) > HEXA 코어 | HEXA Nodes           | `character.getHexaMatrix({ ocid })`                   | `character_hexa_core_equipment`                                       |
| HEXA 매트릭스 > HEXA 스탯       | HEXA Stats           | `character.getHexaMatrixStat({ ocid })`               | `character_hexa_stat_core`                                            |
| 무릉도장 최고 기록              | Mu Lung Garden       | `character.getDojang({ ocid })`                       | `dojang_best_floor`, `dojang_best_time` (초)                          |

### 유니온 (4개)

| 게임에서 부르는 이름 | SEA 명칭       | SDK 메서드                    | 주요 응답 필드                                            |
| -------------------- | -------------- | ----------------------------- | --------------------------------------------------------- |
| 유니온 레벨과 등급   | Union          | `union.getUnion({ ocid })`    | `union_level`, `union_grade`                              |
| 유니온 공격대 배치   | Union Raider   | `union.getRaider({ ocid })`   | `union_block`, `union_raider_stat`, `union_occupied_stat` |
| 유니온 아티팩트      | Union Artifact | `union.getArtifact({ ocid })` | `union_artifact_effect`, `union_artifact_crystal`         |
| 유니온 챔피언        | Union Champion | `union.getChampion({ ocid })` | `union_champion`, `champion_badge_total_info`             |

### 길드 (2개)

| 게임에서 부르는 이름        | SEA 명칭          | SDK 메서드                           | 주요 응답 필드                                     |
| --------------------------- | ----------------- | ------------------------------------ | -------------------------------------------------- |
| 길드 식별자(oguild_id) 조회 | Guild identifier  | `guild.getId('GuildName', 'Aquila')` | 길드 식별자 반환                                   |
| 길드 정보                   | Guild information | `guild.getBasic({ oguild_id })`      | `guild_level`, `guild_master_name`, `guild_member` |

## 알아두기

- **캐릭터 식별자(ocid):** `getOcid('CharacterName')`으로 받습니다. 넥슨은 게임 콘텐츠가 바뀌면 ocid가 바뀔 수 있다고 안내합니다. 저장해 둔 식별자로 조회가 실패하면 캐릭터 이름으로 식별자를 다시 받아 주세요.
- **길드 식별자(oguild_id):** 길드 이름과 월드 이름으로 `guild.getId()`에서 받습니다.
- **날짜(`date`):** 싱가포르 시간(UTC+8) 기준 `'YYYY-MM-DD'` 문자열입니다. `Date` 객체로 만들려면 `toNexonDate()`를 씁니다. 어제 날짜는 `toNexonDate(new Date(Date.now() - 86_400_000), 480)`이고, 480은 UTC+8을 분으로 나타낸 값입니다.
- **데이터 반영:** 게임에서 바뀐 내용은 약 15분 뒤에 조회됩니다. `date`를 생략하면 가장 최근 데이터를 받습니다. 날짜를 넣으면 그날 하루(0시~24시)의 데이터이고, 지난 날짜의 데이터는 다음날 오전 2시(SGT)부터 조회됩니다.
- **응답의 기준일:** 날짜를 생략하고 받은 캐릭터, 유니온, 길드의 최신 데이터에서는 `date`가 `null`일 수 있습니다.
- **조회 범위:** 캐릭터, 유니온, 길드는 2025-04-20부터, 유니온 챔피언은 2025-12-18부터 어제까지 조회할 수 있습니다. 형식이 잘못되었거나 조회 범위를 벗어난 날짜는 SDK가 요청 전에 `NexonBadRequestError` (`OPENAPI00004`)로 알려 줍니다.
- **월드 이름:** Aquila, Bootes, Cassiopeia, Draco, Burning. 넥슨 공식 문서에 적힌 이름이며 `guild.getId()`의 두 번째 인자로 넣습니다.
- **스킬 차수(`character_skill_grade`):** `'0'`(0차, 제로 공용), `'1'`, `'1.5'`, `'2'`, `'2.5'`, `'3'`, `'4'`(제로 알파/베타 포함), `'hyperpassive'`(하이퍼 패시브), `'hyperactive'`(하이퍼 액티브), `'5'`(5차), `'6'`(6차)
- **필수 값이 비어 있으면 요청을 보내지 않습니다.** 캐릭터 이름, 길드 이름, 월드 이름과 `ocid`, `oguild_id`, `character_skill_grade`를 요청 전에 확인합니다. 비어 있으면 `NexonBadRequestError` (`OPENAPI00004`)로 고치는 방법을 알려 줍니다.
- **숫자와 참/거짓이 문자열로 올 때가 많습니다.** 스타포스(`starforce`), 스탯 값(`stat_value`) 등은 문자열이므로 계산하려면 `Number()`로 바꿔 주세요.
- **더 이상 권장하지 않는 필드**
  - 캐릭터 기본 정보의 `liberation_quest_clear_flag`: 해방 퀘스트 완료 여부는 `liberation_quest_clear`에서 읽어 주세요. 넥슨은 2026년 1월 이후 이 필드를 제거한다고 안내합니다.
  - 캐시 장비의 `skills`: 스킬 이름과 레벨은 `skill_info`에서 읽어 주세요. 넥슨은 앞으로 이 필드를 제거한다고 안내합니다.
  - 에반 드래곤 장비와 메카닉 장비의 잠재능력 필드와 `item_exceptional_option.exceptional_upgrade`: 넥슨 문서에 없는 필드라 값이 없을 수 있습니다.
- **없을 수도 있는 필드:** 스탯의 `mentorship_stat`과 캐시 장비의 `skill_info`는 넥슨이 값을 줄 때만 들어 있습니다.
- **응답 확인:** 응답 모양이 넥슨 문서와 달라졌는지 확인하고 싶으면 클라이언트를 `new NexonClient({ apiKey, responseValidation: true })`로 만들어 주세요. 다른 점이 있으면 경고로 알려 주고, 요청은 그대로 성공합니다.

## 카테고리별 사용법

### 캐릭터 장비와 스탯

```js
// 장비 비교 도구: 부위별 장비와 Star Force, Potential
const equip = await client.maplestorySEA.character.getItemEquipment({ ocid });
for (const item of equip.item_equipment) {
  console.log(`[${item.item_equipment_part}] ${item.item_name} ★${item.starforce}`);
  if (item.potential_option_1 !== null) {
    console.log(`  Potential (${item.potential_option_grade ?? '-'}): ${item.potential_option_1}`);
  }
}

// 특정 날짜의 스탯 (싱가포르 시간 기준)
const stat = await client.maplestorySEA.character.getStat({ ocid, date: '2026-11-01' });
for (const s of stat.final_stat) console.log(`${s.stat_name}: ${s.stat_value}`);
```

- `item_equipment[]`: 장착 장비 목록. 스타포스는 `starforce`, 잠재능력은 `potential_option_1`~`3`, 에디셔널 잠재능력은 `additional_potential_option_1`~`3`, 최종 옵션은 `item_total_option`에 있습니다. 잠재능력 줄에 값이 없으면 `null`입니다.
- `starforce_scroll_flag`, `golden_hammer_flag`: 놀라운 장비 강화 주문서를 썼는지, 황금 망치로 재련했는지 여부. 그런 장비면 `"true"`입니다 (넥슨 문서 기준). 한국 메이플스토리의 `"1"`과 다릅니다.
- `title`: 장착한 칭호. 칭호가 없으면 `null`입니다. 훈장 외형 `medal_shape`도 정보가 없으면 `null`일 수 있습니다.
- `title.date_option_expire`: 칭호 옵션 유효 기간. 만료되면 날짜 대신 `"expired"`가 오고, 무제한이면 `null`입니다. `new Date()`에 넣기 전에 두 경우를 먼저 확인해 주세요.
- `scroll_upgradeable_count`: 장착 장비와 프리셋 장비의 업그레이드 가능 횟수. 문자열로 오고, 없을 수도 있습니다.
- `item_equipment_slot`: 프리셋 장비의 슬롯. 프리셋 장비에는 잠재능력 봉인 상태 `potential_option_flag`, `additional_potential_option_flag`도 올 수 있습니다. 세 필드 모두 문자열이고, 없을 수도 있습니다.
- `dragon_equipment`, `mechanic_equipment`: 에반 드래곤 장비와 메카닉 장비. 슬롯과 업그레이드 가능 횟수는 넥슨 문서에 적힌 필드 이름과 다른 장비의 실제 응답에서 확인한 이름이 서로 다릅니다. `item.item_equipment_slot ?? item.equipment_slot`, `item.scroll_upgradeable_count ?? item.scroll_upgradable_count`처럼 둘 다 확인해 주세요. 장비 설명과 소울 등은 값이 없으면 `null`일 수 있습니다.
- `final_stat[]`: `{ stat_name, stat_value }` 목록. 원하는 스탯은 이름으로 찾습니다.
- 6차 스킬은 `character.getSkill({ ocid, character_skill_grade: '6' })`, HEXA 코어는 `character.getHexaMatrix({ ocid })`로 조회합니다. 6차 전직 전처럼 HEXA 매트릭스 정보가 없으면 `character_hexa_core_equipment` 값은 `null`입니다.
- HEXA 스탯은 I, II, III 세 가지이고 `character.getHexaMatrixStat({ ocid })`로 조회합니다. 차례대로 `character_hexa_stat_core`, `character_hexa_stat_core_2`, `character_hexa_stat_core_3`이며, 프리셋은 `preset_hexa_stat_core`, `preset_hexa_stat_core_2`, `preset_hexa_stat_core_3`입니다. HEXA 스탯 II와 III는 값이 없으면 `null`입니다.
- 펫은 캐릭터가 장착한 1번부터 3번까지 `pet_1_*`, `pet_2_*`, `pet_3_*`로 옵니다. 펫을 장착하지 않은 칸은 `null`이고, 펫만 있고 펫 장비가 없으면 `pet_1_equipment.item_name` 같은 펫 장비 값이 `null`일 수 있습니다.
- 해방 퀘스트 완료 여부는 `character.getBasic({ ocid })`의 `liberation_quest_clear`입니다. `"0"` 미완료, `"1"` 제네시스 무기 해방, `"2"` 데스티니 무기 1차 해방입니다.
- `character.getBasic({ ocid })`의 `character_image`는 캐릭터 외형 이미지 주소입니다. 넥슨 안내에 따르면 주소 뒤에 쿼리 파라미터를 붙여 동작, 감정표현, 무기 모션을 바꿀 수 있습니다.
- 외형 이미지의 크기와 캐릭터 위치도 정할 수 있습니다. `width`와 `height`는 이미지의 너비와 높이(96~1000, 기본 96)이고, `x`와 `y`는 이미지 안의 캐릭터 위치입니다. `x`는 0보다 크고 `width`보다 작게, `y`는 0보다 크고 `height`보다 작게 넣습니다.

동작, 감정표현, 무기 모션은 `characterImageUrl()`로 바꾸고, 크기와 위치는 주소에 직접 붙입니다.

```js
import { characterImageUrl } from 'nexon-open-api';

// 프로필 카드용 이미지: 웃으면서 점프하는 모습을 300 x 300 크기로
const { character_image } = await client.maplestorySEA.character.getBasic({ ocid });
const profile = new URL(characterImageUrl(character_image, { action: 'A06', emotion: 'E02' }));
profile.searchParams.set('width', '300');
profile.searchParams.set('height', '300');
console.log(profile.toString());
```

### 유니온

```js
// 유니온 요약
const union = await client.maplestorySEA.union.getUnion({ ocid });
const raider = await client.maplestorySEA.union.getRaider({ ocid });

console.log(`Union Lv.${union.union_level} (${union.union_grade})`);
console.log(raider.union_raider_stat); // 공격대원 효과
console.log(raider.union_occupied_stat); // 공격대 점령 효과
```

블록 좌표(`union_block[].block_position`)를 읽는 법은 [메이플스토리 문서의 유니온](./maplestory.md#유니온)과 같습니다.

유니온 아티팩트는 `union.getArtifact({ ocid })`로 조회합니다. SEA에는 아티팩트 프리셋이 없고, 적용 중인 아티팩트 한 벌만 옵니다.

- `union_artifact_effect`: 아티팩트 효과 이름과 레벨
- `union_artifact_crystal`: 크리스탈 이름, 등급(`level`), 옵션 3개. `validity_flag`는 능력치가 유효하면 `"0"`, 유효하지 않으면 `"1"`이고, `date_expire`는 능력치 유효 기간(SGT)입니다.
- `union_artifact_remain_ap`: 남은 아티팩트 AP. `union.getUnion()`의 `union_artifact_point`(보유 아티팩트 포인트)와는 다른 값입니다.

### 길드

```js
// 길드 소개
const guildId = await client.maplestorySEA.guild.getId('GuildName', 'Aquila');
const guild = await client.maplestorySEA.guild.getBasic({ oguild_id: guildId });

console.log(`${guild.guild_name} Lv.${guild.guild_level} (Master: ${guild.guild_master_name})`);
console.log(`${guild.guild_member_count} members:`, guild.guild_member.join(', '));
```

`guild_member`는 길드원 캐릭터 이름 목록이고 `guild_member_count`는 그 수입니다. 길드원의 레벨과 직업은 이름마다 `getOcid()` → `character.getBasic()`을 다시 조회해야 합니다. 길드 스킬은 `guild_skill`, 노블레스 스킬은 `guild_noblesse_skill`에 들어 있습니다.

<details><summary>NEXON Open API 경로</summary>

모든 경로 앞에 `https://open.api.nexon.com`이 붙습니다.

| SDK 메서드                       | 경로                                                 |
| -------------------------------- | ---------------------------------------------------- |
| `getOcid`                        | `GET /maplestorysea/v1/id`                           |
| `character.getBasic`             | `GET /maplestorysea/v1/character/basic`              |
| `character.getPopularity`        | `GET /maplestorysea/v1/character/popularity`         |
| `character.getStat`              | `GET /maplestorysea/v1/character/stat`               |
| `character.getHyperStat`         | `GET /maplestorysea/v1/character/hyper-stat`         |
| `character.getPropensity`        | `GET /maplestorysea/v1/character/propensity`         |
| `character.getAbility`           | `GET /maplestorysea/v1/character/ability`            |
| `character.getItemEquipment`     | `GET /maplestorysea/v1/character/item-equipment`     |
| `character.getCashItemEquipment` | `GET /maplestorysea/v1/character/cashitem-equipment` |
| `character.getSymbolEquipment`   | `GET /maplestorysea/v1/character/symbol-equipment`   |
| `character.getSetEffect`         | `GET /maplestorysea/v1/character/set-effect`         |
| `character.getBeautyEquipment`   | `GET /maplestorysea/v1/character/beauty-equipment`   |
| `character.getAndroidEquipment`  | `GET /maplestorysea/v1/character/android-equipment`  |
| `character.getPetEquipment`      | `GET /maplestorysea/v1/character/pet-equipment`      |
| `character.getSkill`             | `GET /maplestorysea/v1/character/skill`              |
| `character.getLinkSkill`         | `GET /maplestorysea/v1/character/link-skill`         |
| `character.getVMatrix`           | `GET /maplestorysea/v1/character/vmatrix`            |
| `character.getHexaMatrix`        | `GET /maplestorysea/v1/character/hexamatrix`         |
| `character.getHexaMatrixStat`    | `GET /maplestorysea/v1/character/hexamatrix-stat`    |
| `character.getDojang`            | `GET /maplestorysea/v1/character/dojang`             |
| `union.getUnion`                 | `GET /maplestorysea/v1/user/union`                   |
| `union.getRaider`                | `GET /maplestorysea/v1/user/union-raider`            |
| `union.getArtifact`              | `GET /maplestorysea/v1/user/union-artifact`          |
| `union.getChampion`              | `GET /maplestorysea/v1/user/union-champion`          |
| `guild.getId`                    | `GET /maplestorysea/v1/guild/id`                     |
| `guild.getBasic`                 | `GET /maplestorysea/v1/guild/basic`                  |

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
    const ocid = await client.maplestorySEA.getOcid(characterName);
    const [basic, union, dojang] = await Promise.all([
      client.maplestorySEA.character.getBasic({ ocid }),
      client.maplestorySEA.union.getUnion({ ocid }),
      client.maplestorySEA.character.getDojang({ ocid }),
    ]);
    return [
      `**${basic.character_name}** (${basic.world_name})`,
      `Lv.${basic.character_level} ${basic.character_class}`,
      `Guild: ${basic.character_guild_name ?? '-'}`,
      `Union Lv.${union.union_level} (${union.union_grade})`,
      `Mu Lung Garden: ${dojang.dojang_best_floor}F`,
    ].join('\n');
  } catch (err) {
    if (err instanceof NexonNotFoundError) return `Character '${characterName}' not found.`;
    throw err;
  }
}

console.log(await summarize('CharacterName'));
// 출력 예시
// **CharacterName** (Aquila)
// Lv.270 Night Lord
// Guild: GuildName
// Union Lv.8000 (Grand Master Union III)
// Mu Lung Garden: 55F
```

### 2. 일주일 레벨 변화 기록

과거 날짜를 넣어 하루씩 조회하면 성장 그래프를 그릴 수 있습니다.

```js
import { NexonClient, toNexonDate } from 'nexon-open-api';

const apiKey = process.env.NEXON_API_KEY;
if (!apiKey) throw new Error('NEXON_API_KEY 환경 변수를 설정해 주세요.');
const client = new NexonClient({ apiKey });

const ocid = await client.maplestorySEA.getOcid('CharacterName');
const DAY = 24 * 60 * 60 * 1000;

for (let i = 7; i >= 1; i--) {
  // 480 = 싱가포르 시간(UTC+8)
  const date = toNexonDate(new Date(Date.now() - i * DAY), 480);
  const basic = await client.maplestorySEA.character.getBasic({ ocid, date });
  console.log(`${date}: Lv.${basic.character_level} (${basic.character_exp_rate}%)`);
}
// 출력 예시
// 2026-11-17: Lv.270 (12.345%)
// 2026-11-18: Lv.270 (15.678%)
```

두 예제 모두 `index.mjs`로 저장하고 `node --env-file=.env index.mjs`로 실행합니다. 더 많은 예제는 [examples](../examples/README.md)에 있습니다.

## 참고

- 에러와 문제 해결: [FAQ](./faq.md)
- 필드 설명이 더 자세한 기준 문서: [메이플스토리](./maplestory.md). SEA에서 다른 값은 [한국 메이플스토리와 다른 점](#한국-메이플스토리와-다른-점)을 확인해 주세요.
- 이 문서의 API는 NEXON Open API 포털 공식 스펙을 기준으로 구현했습니다 ([실서버 검증 현황](../README.md#실서버-검증-현황)).
