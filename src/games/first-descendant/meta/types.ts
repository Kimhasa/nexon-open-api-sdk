/**
 * 퍼스트 디센던트 게임 도감(정적 메타데이터)의 응답 타입.
 *
 * 도감 조회는 모두 배열을 돌려주며, 아래 `Tfd*Meta` 타입은 그 배열의 항목이다.
 * 포털 스펙(`specs/openapi/tfd/21.yaml`)과 API Key 없이 받을 수 있는 실데이터(2026-11-24, ko)를 대조해 만들었다.
 * 둘이 다르면 실데이터를 따랐고, 다른 곳은 필드 주석에 적었다.
 * `| null` 은 실데이터에서 null이 나온 필드다 (스펙은 null 여부를 표시하지 않는다).
 * 예시로 적은 값은 2026-12-25 실데이터(ko)에서 옮겼으며, 게임 업데이트로 늘어날 수 있다.
 */

// GET /static/tfd/meta/{language_code}/descendant.json

/** 계승자 도감의 계승자 한 명. `client.firstDescendant.meta.getDescendant()` 응답 배열의 항목이다. */
export interface TfdDescendantMeta {
  /** 계승자 번호. 장착 계승자나 리더보드 기록의 번호를 이름과 이미지로 바꿀 때 쓴다 */
  readonly descendant_id: string;
  /** 계승자 이름 */
  readonly descendant_name: string;
  /** 계승자 그룹 번호 (`meta.getDescendantGroup()` 참고). 얼티밋 계승자는 원래 계승자와 같은 그룹이다 */
  readonly descendant_group_id: string;
  /** 계승자 이미지 주소 */
  readonly descendant_image_url: string;
  /** 레벨별 능력치 */
  readonly descendant_stat: readonly TfdDescendantMetaStat[];
  /** 액티브 스킬과 패시브 스킬 목록 */
  readonly descendant_skill: readonly TfdDescendantMetaSkill[];
}

/** 계승자의 한 레벨에서의 능력치 */
export interface TfdDescendantMetaStat {
  /** 계승자 레벨 */
  readonly level: number;
  /** 이 레벨의 스탯 목록 */
  readonly stat_detail: readonly TfdDescendantMetaStatDetail[];
}

/** 스탯 하나와 그 값 */
export interface TfdDescendantMetaStatDetail {
  /** 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 스탯 값 */
  readonly stat_value: number;
}

/** 계승자 스킬 하나 */
export interface TfdDescendantMetaSkill {
  /** 스킬 유형. 코드값이 아니라 요청한 언어의 표시 문자열이다 (ko: "액티브 스킬", "패시브 스킬", en: "Active Skill", "Passive Skill") */
  readonly skill_type: string;
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 속성. 요청한 언어의 표시 문자열이다 (ko: "화염", "냉기", "전기", "독성", "무 속성"). 포털 스펙에는 "스킬 유형"으로 적혀 있다 */
  readonly element_type: string;
  /** 스킬의 아르케 유형. 요청한 언어의 표시 문자열이다 (ko: "특이", "차원", "공학", "융합"). 유형이 없는 패시브 스킬은 null */
  readonly arche_type: string | null;
  /** 스킬 아이콘 이미지 주소 */
  readonly skill_image_url: string;
  /** 스킬 설명 */
  readonly skill_description: string;
}

// GET /static/tfd/meta/{language_code}/weapon.json

/** 무기 도감의 무기 한 개. `client.firstDescendant.meta.getWeapon()` 응답 배열의 항목이다. */
export interface TfdWeaponMeta {
  /** 무기 이름 */
  readonly weapon_name: string;
  /** 무기 번호. 장착 무기의 번호를 이름과 이미지로 바꿀 때 쓴다 */
  readonly weapon_id: string;
  /** 무기 이미지 주소 */
  readonly image_url: string;
  /** 무기 유형. 요청한 언어의 표시 문자열이다 (ko: "권총", "돌격소총"). `meta.getWeaponType()` 의 `weapon_type_name` 과 같은 값이다 */
  readonly weapon_type: string;
  /** 무기 구분의 코드값 (`RangedWeapon`: 원거리, `MeleeWeapon`: 근접) */
  readonly weapon_category: string;
  /** 무기 등급 번호 (`meta.getTier()` 참고) */
  readonly weapon_tier_id: string;
  /** 탄환 유형. 요청한 언어의 표시 문자열이다 (ko: "일반탄", "특수탄", "충격탄", "고위력탄") */
  readonly weapon_rounds_type: string;
  /** 열 수 있는 코어 슬롯의 번호 목록 (`meta.getCoreSlot()` 참고). 코어 슬롯이 없으면 빈 배열이다 */
  readonly available_core_slot: readonly string[];
  /** 발사 속도, 약점 배율 같은 기본 제원 */
  readonly base_stat: readonly TfdWeaponMetaBaseStat[];
  /** 레벨별 총기 공격력 */
  readonly firearm_atk: readonly TfdWeaponMetaFirearmAtk[];
  /** 고유 능력 이름. 고유 능력이 없는 무기는 null */
  readonly weapon_perk_ability_name: string | null;
  /** 고유 능력 설명. 고유 능력이 없는 무기는 null */
  readonly weapon_perk_ability_description: string | null;
  /** 고유 능력 아이콘 이미지 주소. 고유 능력이 없는 무기는 null */
  readonly weapon_perk_ability_image_url: string | null;
}

/** 무기 기본 제원 하나 */
export interface TfdWeaponMetaBaseStat {
  /** 제원의 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 제원 값 */
  readonly stat_value: number;
}

/** 무기의 한 레벨에서의 공격력 */
export interface TfdWeaponMetaFirearmAtk {
  /** 총기 레벨 */
  readonly level: number;
  /** 이 레벨의 공격력. 속성 공격력이 있는 무기는 항목이 여러 개다 */
  readonly firearm: readonly TfdWeaponMetaFirearmAtkFirearm[];
}

/** 공격력 하나와 그 값 */
export interface TfdWeaponMetaFirearmAtkFirearm {
  /** 공격력 유형의 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 (예: 총기 공격력, 화염 속성 공격력) */
  readonly firearm_atk_type: string;
  /** 공격력 값 */
  readonly firearm_atk_value: number;
}

// GET /static/tfd/meta/{language_code}/module.json

/** 모듈 도감의 모듈 한 개. `client.firstDescendant.meta.getModule()` 응답 배열의 항목이다. */
export interface TfdModuleMeta {
  /** 모듈 이름 */
  readonly module_name: string;
  /** 모듈 번호. 장착 모듈이나 추천 모듈의 번호를 이름과 효과로 바꿀 때 쓴다 */
  readonly module_id: string;
  /** 모듈 이미지 주소 */
  readonly image_url: string;
  /** 모듈 유형. 요청한 언어의 표시 문자열이다 (ko: "공격", "체력", "거신 공학"). 유형이 없는 모듈은 null */
  readonly module_type: string | null;
  /** 모듈 등급 번호 (`meta.getTier()` 참고) */
  readonly module_tier_id: string;
  /** 소켓 유형. 요청한 언어의 표시 문자열이다 (ko: "세룰리안", "알만딘", "말라카이트", "크산틱", "루틸"). 유형이 없는 모듈은 null */
  readonly module_socket_type: string | null;
  /** 모듈 클래스. 계승자용이면 "계승자", 무기용이면 탄환 유형이며 요청한 언어로 온다 (ko: "계승자", "일반탄", "특수탄") */
  readonly module_class: string;
  /** 장착할 수 있는 무기 유형의 코드값 목록 (`meta.getWeaponType()` 의 `weapon_type` 과 같다). 유형이 지정되지 않은 모듈은 빈 배열이다 */
  readonly available_weapon_type: readonly string[];
  /** 장착할 수 있는 계승자의 번호 목록 (`meta.getDescendant()` 참고). 계승자가 지정되지 않은 모듈은 빈 배열이다 */
  readonly available_descendant_id: readonly string[];
  /** 장착할 수 있는 계승자 모듈 슬롯의 코드값 목록 (`Main`, `Sub`, `Skill`, `Trigger`). 무기용 모듈은 빈 배열이다 */
  readonly available_module_slot_type: readonly string[];
  /** 강화 단계별 수용량과 효과 */
  readonly module_stat: readonly TfdModuleMetaStat[];
}

/** 모듈의 한 강화 단계에서의 수용량과 효과 */
export interface TfdModuleMetaStat {
  /** 모듈 강화 단계 (0부터) */
  readonly level: number;
  /** 모듈이 차지하는 수용량. 값이 없으면 null (트리거 모듈에서 확인했다) */
  readonly module_capacity: number | null;
  /** 모듈 효과를 적은 문구 (예: "스킬 위력 계수 +19%[+]"). 값이 없으면 null */
  readonly value: string | null;
}

// GET /static/tfd/meta/{language_code}/reactor.json

/** 반응로 도감의 반응로 한 개. `client.firstDescendant.meta.getReactor()` 응답 배열의 항목이다. */
export interface TfdReactorMeta {
  /** 반응로 번호. 장착 반응로의 번호를 이름과 이미지로 바꿀 때 쓴다 */
  readonly reactor_id: string;
  /** 반응로 이름 */
  readonly reactor_name: string;
  /** 반응로 이미지 주소 */
  readonly image_url: string;
  /** 반응로 등급 번호 (`meta.getTier()` 참고) */
  readonly reactor_tier_id: string;
  /** 레벨별 스킬 위력 */
  readonly reactor_skill_power: readonly TfdReactorMetaSkillPower[];
  /** 최적화 조건 유형. 2026-12-25 실데이터에서는 모든 반응로가 null이다 */
  readonly optimized_condition_type: string | null;
}

/** 반응로의 한 레벨에서의 스킬 위력과 강화 효과 */
export interface TfdReactorMetaSkillPower {
  /** 반응로 레벨 */
  readonly level: number;
  /** 스킬 위력 */
  readonly skill_atk_power: number;
  /** 보조공격 위력. 2026-12-25 실데이터에서는 모든 반응로가 null이다 */
  readonly sub_skill_atk_power: number | null;
  /** 속성이나 아르케 유형별 스킬 위력 증가율 */
  readonly skill_power_coefficient: readonly TfdReactorMetaSkillPowerCoefficient[];
  /** 이 레벨에서 강화 단계마다 붙는 효과 */
  readonly enchant_effect: readonly TfdReactorMetaSkillPowerEnchantEffect[];
}

/** 스킬 위력 증가율 하나와 그 값 */
export interface TfdReactorMetaSkillPowerCoefficient {
  /** 증가율의 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 (예: 화염 속성 스킬 위력 증가율) */
  readonly coefficient_stat_id: string;
  /** 증가율 값 */
  readonly coefficient_stat_value: number;
}

/** 반응로 강화 단계 하나의 효과 */
export interface TfdReactorMetaSkillPowerEnchantEffect {
  /** 반응로 강화 단계 */
  readonly enchant_level: number;
  /** 강화 효과의 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 강화 효과 값 */
  readonly value: number;
}

// GET /static/tfd/meta/{language_code}/external-component.json

/** 외장 부품 도감의 부품 한 개. `client.firstDescendant.meta.getExternalComponent()` 응답 배열의 항목이다. */
export interface TfdExternalComponentMeta {
  /** 외장 부품 번호. 장착 외장 부품의 번호를 이름과 이미지로 바꿀 때 쓴다 */
  readonly external_component_id: string;
  /** 외장 부품 이름 */
  readonly external_component_name: string;
  /** 외장 부품 이미지 주소 */
  readonly image_url: string;
  /** 착용 부위. 요청한 언어의 표시 문자열이다 (ko: "보조 전원", "센서", "메모리", "처리 장치") */
  readonly external_component_equipment_type: string;
  /** 외장 부품 등급 번호 (`meta.getTier()` 참고) */
  readonly external_component_tier_id: string;
  /** 열 수 있는 코어 슬롯의 번호 목록 (`meta.getCoreSlot()` 참고). 코어 슬롯이 없으면 빈 배열이다 */
  readonly available_core_slot: readonly string[];
  /** 레벨별 기본 효과 */
  readonly base_stat: readonly TfdExternalComponentMetaBaseStat[];
  /** 세트 효과. 세트가 아닌 부품은 빈 배열이다 */
  readonly set_option_detail: readonly TfdExternalComponentMetaSetOptionDetail[];
}

/** 외장 부품의 한 레벨에서의 기본 효과 */
export interface TfdExternalComponentMetaBaseStat {
  /** 외장 부품 레벨 */
  readonly level: number;
  /** 기본 효과의 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 (예: 방어력, 최대 실드) */
  readonly stat_id: string;
  /** 기본 효과 값 */
  readonly stat_value: number;
}

/** 외장 부품 세트 효과 하나 */
export interface TfdExternalComponentMetaSetOptionDetail {
  /** 세트 이름 */
  readonly set_option: string;
  /** 효과를 받는 데 필요한 부품 수 (예: 2, 4) */
  readonly set_count: number;
  /** 세트 효과를 적은 문구 (예: "방어력 25%[x]") */
  readonly set_option_effect: string;
}

// GET /static/tfd/meta/{language_code}/reward.json

/** 난이도 보상 도감의 지역 한 곳. `client.firstDescendant.meta.getReward()` 응답 배열의 항목이다. */
export interface TfdRewardMeta {
  /** 지역 번호. 이름이 같은 지역이 여러 개 있으므로 번호로 구분한다 */
  readonly map_id: string;
  /** 지역 이름 */
  readonly map_name: string;
  /** 지역 안의 전장 목록. 전장 정보가 없는 지역은 빈 배열이다 */
  readonly battle_zone: readonly TfdRewardMetaBattleZone[];
}

/** 전장 한 곳과 회차별 보상 */
export interface TfdRewardMetaBattleZone {
  /** 전장 번호 */
  readonly battle_zone_id: string;
  /** 전장 이름 */
  readonly battle_zone_name: string;
  /** 회차별 보상 목록. 보상 정보가 없는 전장은 빈 배열이다 */
  readonly reward: readonly TfdRewardMetaBattleZoneReward[];
}

/** 한 회차의 난이도 보상 */
export interface TfdRewardMetaBattleZoneReward {
  /** 보상 회차 */
  readonly rotation: number;
  /** 보상 유형. 요청한 언어의 표시 문자열이다 (ko: "반응로", "메모리", "센서", "보조 전원", "처리 장치") */
  readonly reward_type: string;
  /** 반응로의 스킬 속성. 요청한 언어의 표시 문자열이다 (ko: "화염", "냉기", "전기", "독성", "무 속성"). 보상이 반응로가 아니면 null. 포털 스펙에는 "반응로 스킬 유형"으로 적혀 있다 */
  readonly reactor_element_type: string | null;
  /** 무기 탄환 유형. 2026-12-25 실데이터에서는 모든 보상이 null이다 */
  readonly weapon_rounds_type: string | null;
  /** 반응로의 아르케 유형. 요청한 언어의 표시 문자열이다 (ko: "특이", "차원", "공학", "융합"). 보상이 반응로가 아니면 null */
  readonly arche_type: string | null;
}

// GET /static/tfd/meta/{language_code}/stat.json

/** 스탯 도감의 스탯 하나. `client.firstDescendant.meta.getStat()` 응답 배열의 항목이다. */
export interface TfdStatMeta {
  /** 스탯 번호. 다른 도감의 `stat_id` 를 이름으로 바꿀 때 쓴다 */
  readonly stat_id: string;
  /** 스탯 이름 (예: "최대 체력") */
  readonly stat_name: string;
  /** 정렬 순서 (오름차순). 순서가 없는 스탯은 null */
  readonly stat_order_no: number | null;
}

// GET /static/tfd/meta/{language_code}/void-battle.json

/** 보이드 요격전 도감의 요격전 하나. `client.firstDescendant.meta.getVoidBattle()` 응답 배열의 항목이다. */
export interface TfdVoidBattleMeta {
  /** 보이드 요격전 번호. 이름이 같은 요격전이 여러 개 있으므로 번호로 구분한다 */
  readonly void_battle_id: string;
  /** 보이드 요격전 이름 (예: "그레이브 워커") */
  readonly void_battle_name: string;
}

// GET /static/tfd/meta/{language_code}/title.json

/** 타이틀 도감의 타이틀 하나. `client.firstDescendant.meta.getTitle()` 응답 배열의 항목이다. */
export interface TfdTitleMeta {
  /** 타이틀 번호. 프로필의 접두 칭호와 접미 칭호 번호를 이름으로 바꿀 때 쓴다 */
  readonly title_id: string;
  /** 타이틀 이름 */
  readonly title_name: string;
}

// GET /static/tfd/meta/descendant-level-detail.json

/** 계승자의 레벨 하나와 필요 경험치. `client.firstDescendant.meta.getDescendantLevelDetail()` 응답 배열의 항목이다. */
export interface TfdDescendantLevelDetailMeta {
  /** 계승자 레벨 */
  readonly descendant_level: number;
  /** 다음 레벨로 오르는 데 필요한 경험치. 마지막 레벨은 0이다 */
  readonly exp_per_level: number;
}

// GET /static/tfd/meta/mastery-rank-level-detail.json

/** 마스터리 랭크 하나와 필요 경험치. `client.firstDescendant.meta.getMasteryRankLevelDetail()` 응답 배열의 항목이다. */
export interface TfdMasteryRankLevelDetailMeta {
  /** 마스터리 랭크. 포털 스펙에 적힌 이름이지만 실데이터에는 없다. 값은 `mastery_level` 로 온다 (2026-11-24 실측) */
  readonly mastery_rank_level?: number | undefined;
  /** 다음 랭크로 오르는 데 필요한 경험치. 마지막 랭크는 0이다 */
  readonly exp_per_level: number;
  /** 마스터리 랭크. 실데이터에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `mastery_rank_level` 로 적혀 있다 */
  readonly mastery_level: number;
}

// GET /static/tfd/meta/{language_code}/consumable-material.json

/** 소비 아이템 도감의 아이템 한 개. `client.firstDescendant.meta.getConsumableMaterial()` 응답 배열의 항목이다. */
export interface TfdConsumableMaterialMeta {
  /** 소비 아이템 번호. 연구 재료나 보상의 번호를 이름으로 바꿀 때 쓴다 */
  readonly consumable_material_id: string;
  /** 소비 아이템 이미지 주소. 이미지가 없으면 null */
  readonly image_url: string | null;
  /** 소비 아이템 이름 */
  readonly consumable_material_name: string;
  /** 요구하는 마스터리 랭크. 요구 조건이 없으면 null */
  readonly required_mastery_rank_level: number | null;
  /** 재료 타입의 코드값 (예: `ResearchMaterial`, `AmorphousMaterial`: 비정형 물질, `ShapeStabilizer`: 형태 안정제) */
  readonly material_type: string;
  /** 획득처 번호 목록 (`meta.getAcquisitionDetail()` 참고). 획득처 정보가 없으면 빈 배열이다 */
  readonly acquisition_detail: readonly string[];
  /** 비정형 물질을 열었을 때의 보상 번호 목록 (`meta.getAmorphousReward()` 참고). 비정형 물질이 아니면 빈 배열이다 */
  readonly amorphous_reward: readonly string[];
}

// GET /static/tfd/meta/{language_code}/research.json

/** 연구 도감의 연구 하나. `client.firstDescendant.meta.getResearch()` 응답 배열의 항목이다. */
export interface TfdResearchMeta {
  /** 연구 번호 */
  readonly research_id: string;
  /** 연구 이름. 연구로 얻는 계승자, 무기, 재료의 이름과 같다 */
  readonly research_name: string;
  /** 반복해서 할 수 있는 연구면 true */
  readonly repeatable_research: boolean;
  /** 연구 유형의 코드값 (예: `Character`: 계승자, `Equipment`: 장비, `Fellow`: 조력자, `Vehicle`: 탈것) */
  readonly research_type: string;
  /** 연구가 완료되기까지 걸리는 시간(초) */
  readonly research_time: number;
  /** 연구 비용 */
  readonly research_cost: readonly TfdResearchMetaCost[];
  /** 연구 가속 비용 */
  readonly research_boost_cost: readonly TfdResearchMetaBoostCost[];
  /** 연구로 얻는 아이템 */
  readonly research_result: readonly TfdResearchMetaResult[];
  /** 연구에 들어가는 재료 */
  readonly research_material: readonly TfdResearchMetaMaterial[];
  /** 연구 가능 개수의 목록 (예: `[1, 4, 20]`). 값이 없으면 null */
  readonly available_research_count: readonly number[] | null;
}

/** 연구에 드는 재화 */
export interface TfdResearchMetaCost {
  /** 재화의 코드값 (예: `Gold`) */
  readonly currency_type: string;
  /** 재화 수량 */
  readonly currency_value: number;
}

/** 연구 가속에 드는 재화 */
export interface TfdResearchMetaBoostCost {
  /** 재화의 코드값 (예: `RedCash`) */
  readonly currency_type: string;
  /** 재화 수량 */
  readonly currency_value: number;
}

/** 연구로 얻는 아이템 한 종류 */
export interface TfdResearchMetaResult {
  /** 아이템이 실린 도감. 그 도감의 번호 필드 이름으로 온다 (예: `descendant_id`, `weapon_id`, `consumable_material_id`) */
  readonly meta_type: string;
  /** 아이템 번호. `meta_type` 이 가리키는 도감에서 찾는다 */
  readonly meta_id: string;
  /** 얻는 수량 */
  readonly result_count: number;
}

/** 연구 재료 한 종류 */
export interface TfdResearchMetaMaterial {
  /** 재료가 실린 도감. 그 도감의 번호 필드 이름으로 온다 (예: `consumable_material_id`) */
  readonly meta_type: string;
  /** 재료 번호. `meta_type` 이 가리키는 도감에서 찾는다 */
  readonly meta_id: string;
  /** 필요한 수량 */
  readonly material_count: number;
  /** 재료의 연구 번호 목록 (`meta.getResearch()` 참고). 재료를 먼저 연구해야 하는 제작 단계를 이어 그릴 때 쓴다. 연구가 없는 재료는 빈 배열이다 */
  readonly research_id: readonly string[];
}

// GET /static/tfd/meta/amorphous-reward.json

/** 비정형 물질 오픈 보상 하나. `client.firstDescendant.meta.getAmorphousReward()` 응답 배열의 항목이다. */
export interface TfdAmorphousRewardMeta {
  /** 비정형 물질 오픈 보상 번호. 소비 아이템 도감의 `amorphous_reward` 와 이어진다 */
  readonly amorphous_reward_id: string;
  /** 보상 구분별 오픈 보상 */
  readonly open_reward: readonly TfdAmorphousRewardMetaOpenReward[];
}

/** 보상 구분 하나의 오픈 보상 */
export interface TfdAmorphousRewardMetaOpenReward {
  /** 보상 구분의 코드값. 포털 스펙은 `Default`, `Upgrade` 로 적는다. 2026-12-25 실데이터에는 `Default` 만 있다 */
  readonly reward_type: string;
  /** 업그레이드에 필요한 형태 안정제 번호 (`meta.getConsumableMaterial()` 참고). 필요하지 않으면 null이며, 2026-12-25 실데이터에서는 모두 null이다 */
  readonly required_stabilizer: string | null;
  /** 나올 수 있는 아이템과 확률 */
  readonly reward_item: readonly TfdAmorphousRewardMetaOpenRewardItem[];
}

/** 비정형 물질을 열었을 때 나올 수 있는 아이템 하나 */
export interface TfdAmorphousRewardMetaOpenRewardItem {
  /** 아이템이 실린 도감. 그 도감의 번호 필드 이름으로 온다 (예: `consumable_material_id`) */
  readonly meta_type: string;
  /** 아이템 번호. `meta_type` 이 가리키는 도감에서 찾는다 */
  readonly meta_id: string;
  /** 비정형 물질을 열었을 때 이 아이템이 나올 확률(%) */
  readonly rate: number;
}

// GET /static/tfd/meta/{language_code}/acquisition-detail.json

/** 획득처 도감의 획득처 한 곳. `client.firstDescendant.meta.getAcquisitionDetail()` 응답 배열의 항목이다. */
export interface TfdAcquisitionDetailMeta {
  /** 획득처 번호. 소비 아이템 도감의 `acquisition_detail` 과 이어진다. 다른 번호와 달리 `QS:630100267` 처럼 문자가 섞여 있다 */
  readonly acquisition_detail_id: string;
  /** 획득처 이름 (예: "[ 새로운 국면 ] 퀘스트") */
  readonly acquisition_detail_name: string;
}

// GET /static/tfd/meta/{language_code}/weapon-type.json

/** 무기 유형 하나. `client.firstDescendant.meta.getWeaponType()` 응답 배열의 항목이다. */
export interface TfdWeaponTypeMeta {
  /** 무기 유형의 코드값 (예: `WeaponHandGun`). 모듈 도감의 `available_weapon_type` 과 이어진다. 모든 무기를 뜻하는 `All` 도 있다 */
  readonly weapon_type: string;
  /** 무기 유형 이름 (예: "권총"). 무기 도감의 `weapon_type` 에는 이 이름이 온다 */
  readonly weapon_type_name: string;
}

// GET /static/tfd/meta/{language_code}/fellow.json

/** 조력자 도감의 조력자 하나. `client.firstDescendant.meta.getFellow()` 응답 배열의 항목이다. */
export interface TfdFellowMeta {
  /** 조력자 번호 */
  readonly fellow_id: string;
  /** 조력자 이름 */
  readonly fellow_name: string;
  /** 조력자 등급 번호 (`meta.getTier()` 참고) */
  readonly fellow_tier_id: string;
  /** 레벨별 검색 반경과 부가 효과 */
  readonly fellow_detail: readonly TfdFellowMetaDetail[];
}

/** 조력자의 한 레벨에서의 검색 반경과 부가 효과 */
export interface TfdFellowMetaDetail {
  /** 조력자 레벨 */
  readonly fellow_level: number;
  /** 조력자가 아이템을 찾는 반경. 2026-12-25 실데이터에서는 모든 조력자가 null이다 */
  readonly search_radius_value: number | null;
  /** 이 레벨의 부가 효과 */
  readonly stat_effect: readonly TfdFellowMetaDetailStatEffect[];
}

/** 조력자의 부가 효과 하나 */
export interface TfdFellowMetaDetailStatEffect {
  /** 연산 구분 (`Add`: 합산). 포털 스펙에는 있지만 실데이터에는 없다 (2026-11-24 실측) */
  readonly operator_type?: string | undefined;
  /** 부가 효과의 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 부가 효과 값 */
  readonly stat_value: number;
}

// GET /static/tfd/meta/fellow-level-detail.json

/** 조력자의 레벨 하나와 필요 경험치. `client.firstDescendant.meta.getFellowLevelDetail()` 응답 배열의 항목이다. */
export interface TfdFellowLevelDetailMeta {
  /** 조력자 레벨 */
  readonly fellow_level: number;
  /** 다음 레벨로 오르는 데 필요한 경험치. 마지막 레벨은 0이다 */
  readonly exp_per_level: number;
}

// GET /static/tfd/meta/{language_code}/tier.json

/** 등급 하나. `client.firstDescendant.meta.getTier()` 응답 배열의 항목이다. */
export interface TfdTierMeta {
  /** 등급 번호 (예: `Tier1`). 다른 도감의 `..._tier_id` 와 이어진다. 모든 등급을 뜻하는 `All` 도 있다 */
  readonly tier_id: string;
  /** 등급 이름 (예: "일반", "희귀", "궁극", "초월") */
  readonly tier_name: string;
}

// GET /static/tfd/meta/core-slot.json

/** 코어 슬롯 하나. `client.firstDescendant.meta.getCoreSlot()` 응답 배열의 항목이다. */
export interface TfdCoreSlotMeta {
  /** 코어 슬롯 번호. 장착 무기와 외장 부품의 `core_slot_id` 와 이어진다 */
  readonly core_slot_id: string;
  /** 이 코어 슬롯을 열 수 있는 무기 번호 목록 (`meta.getWeapon()` 참고) */
  readonly available_weapon_id: readonly string[];
  /** 이 코어 슬롯을 열 수 있는 외장 부품 번호 목록 (`meta.getExternalComponent()` 참고) */
  readonly available_external_component_id: readonly string[];
  /** 이 코어 슬롯에 지정된 코어 타입 번호 목록 (`meta.getCoreType()` 참고) */
  readonly available_core_type_id: readonly string[];
}

// GET /static/tfd/meta/{language_code}/core-type.json

/** 코어 타입 하나와 붙을 수 있는 옵션. `client.firstDescendant.meta.getCoreType()` 응답 배열의 항목이다. */
export interface TfdCoreTypeMeta {
  /** 코어 타입 번호. 이름이 같은 코어 타입이 여러 개 있으므로 번호로 구분한다 */
  readonly core_type_id: string;
  /** 코어 타입 이름. 요청한 언어로 온다 (ko: "화력 증강", "방어 증강") */
  readonly core_type: string;
  /** 이 코어 타입의 옵션 목록 */
  readonly core_option: readonly TfdCoreTypeMetaCoreOption[];
}

/** 코어 옵션 하나 */
export interface TfdCoreTypeMetaCoreOption {
  /** 코어 옵션 번호 */
  readonly core_option_id: string;
  /** 사용하는 코어 아이템별 옵션 후보 */
  readonly detail: readonly TfdCoreTypeMetaCoreOptionDetail[];
}

/** 코어 아이템 하나를 썼을 때 붙을 수 있는 옵션 후보 */
export interface TfdCoreTypeMetaCoreOptionDetail {
  /** 코어 옵션 등급. 높을수록 더 좋은 효과 값이 부여될 수 있다. 2026-12-25 실데이터에서는 모두 null이며, 등급은 옵션마다 `option_grade` 로 온다 */
  readonly core_option_grade: number | null;
  /** 필요한 코어 아이템 */
  readonly required_core_item: TfdCoreTypeMetaCoreOptionDetailRequiredCoreItem;
  /** 붙을 수 있는 옵션 후보. 포털 스펙에는 `core_option` 바로 아래에 있지만 실데이터에서는 여기에 있다 (2026-11-24 실측) */
  readonly available_item_option: readonly TfdCoreTypeMetaCoreOptionDetailAvailableItemOption[];
}

/** 옵션을 붙이는 데 필요한 코어 아이템 */
export interface TfdCoreTypeMetaCoreOptionDetailRequiredCoreItem {
  /** 코어 아이템이 실린 도감. 그 도감의 번호 필드 이름으로 온다 (예: `consumable_material_id`) */
  readonly meta_type: string;
  /** 코어 아이템 번호. `meta_type` 이 가리키는 도감에서 찾는다 */
  readonly meta_id: string;
  /** 필요한 수량 */
  readonly count: number;
}

/** 붙을 수 있는 옵션 후보 하나 */
export interface TfdCoreTypeMetaCoreOptionDetailAvailableItemOption {
  /** 옵션 이름 (예: "총기 공격력") */
  readonly item_option: string;
  /** 옵션 구분의 코드값. 2026-12-25 실데이터에는 `Core` 만 있다 */
  readonly option_type: string;
  /**
   * 옵션 등급. 높을수록 더 좋은 효과 값이 부여될 수 있다.
   * 포털 스펙은 문자열로 적지만 실데이터는 숫자다 (2026-11-24 실측).
   */
  readonly option_grade: number;
  /** 옵션이 올려 주는 스탯과 값의 범위 */
  readonly option_effect: TfdCoreTypeMetaCoreOptionDetailAvailableItemOptionEffect;
  /** 옵션 등장 확률. 스펙에 단위가 없고, 한 `detail` 안의 값을 모두 더해도 100이 되지 않는다 (2026-12-25 실측) */
  readonly rate: number;
}

/** 코어 옵션이 올려 주는 스탯과 값의 범위 */
export interface TfdCoreTypeMetaCoreOptionDetailAvailableItemOptionEffect {
  /** 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 스탯 연산 구분 (`Add`: 합 연산, `Multiply`: 곱 연산) */
  readonly operator_type: string;
  /** 최소 수치 */
  readonly min_stat_value: number;
  /** 최대 수치 */
  readonly max_stat_value: number;
}

// GET /static/tfd/meta/{language_code}/descendant-group.json

/** 계승자 그룹 하나. `client.firstDescendant.meta.getDescendantGroup()` 응답 배열의 항목이다. */
export interface TfdDescendantGroupMeta {
  /** 계승자 그룹 번호. 아르케 조율을 조회할 때 넣는다 */
  readonly descendant_group_id: string;
  /** 계승자 그룹 이름 (예: "계승자 그룹: 레픽") */
  readonly descendant_group_name: string;
}

// GET /static/tfd/meta/adapt-level.json

/** 적응도 레벨 하나와 필요 경험치. `client.firstDescendant.meta.getAdaptLevel()` 응답 배열의 항목이다. */
export interface TfdAdaptLevelMeta {
  /** 적응도 레벨 */
  readonly level: number;
  /** 다음 레벨로 오르는 데 필요한 경험치. 마지막 레벨은 0이다 */
  readonly exp_per_level: number;
}

// GET /static/tfd/meta/arche-tuning-board-group.json

/** 계승자 그룹과 아르케 조율 보드의 연결 하나. `client.firstDescendant.meta.getArcheTuningBoardGroup()` 응답 배열의 항목이다. */
export interface TfdArcheTuningBoardGroupMeta {
  /** 아르케 조율 보드 그룹 번호 */
  readonly arche_tuning_board_group_id: string;
  /** 계승자 그룹 번호 (`meta.getDescendantGroup()` 참고) */
  readonly descendant_group_id: string;
  /** 이 계승자 그룹이 쓰는 아르케 조율 보드 번호 (`meta.getArcheTuningBoard()` 참고) */
  readonly arche_tuning_board_id: string;
}

// GET /static/tfd/meta/arche-tuning-board.json

/** 아르케 조율 보드 하나의 크기와 노드 배치. `client.firstDescendant.meta.getArcheTuningBoard()` 응답 배열의 항목이다. */
export interface TfdArcheTuningBoardMeta {
  /** 아르케 조율 보드 번호 */
  readonly arche_tuning_board_id: string;
  /** 보드의 행 수 */
  readonly row_size: number;
  /** 보드의 열 수 */
  readonly column_size: number;
  /** 보드에 놓인 노드 목록 */
  readonly node: readonly TfdArcheTuningBoardMetaNode[];
}

/** 보드에 놓인 노드와 그 좌표 */
export interface TfdArcheTuningBoardMetaNode {
  /** 노드 번호. `meta.getArcheTuningNode()` 에서 이름과 효과를 찾는다 */
  readonly node_id: string;
  /** 노드의 행 좌표 (0부터) */
  readonly position_row: number;
  /** 노드의 열 좌표 (0부터) */
  readonly position_column: number;
}

// GET /static/tfd/meta/{language_code}/arche-tuning-node.json

/** 아르케 조율 노드 하나. `client.firstDescendant.meta.getArcheTuningNode()` 응답 배열의 항목이다. */
export interface TfdArcheTuningNodeMeta {
  /** 노드 번호. 조율 보드의 노드를 이름과 효과로 바꿀 때 쓴다 */
  readonly node_id: string;
  /** 노드 이름 */
  readonly node_name: string;
  /** 노드 이미지 주소 */
  readonly node_image_url: string;
  /** 노드 구분의 코드값 (`Start`: 조율 시작점, `Connect`: 조율 연결점, `Hole`: 변이 세포 슬롯, `Normal`: 효과가 있는 노드) */
  readonly node_type: string;
  /** 노드 등급 번호 (`meta.getTier()` 참고). 등급이 없는 노드는 문자열 `None` 이며 등급 도감에는 없는 값이다 */
  readonly tier_id: string;
  /** 노드를 활성화하는 데 필요한 포인트 */
  readonly required_tuning_point: number;
  /** 노드 효과. 조율 시작점, 조율 연결점, 변이 세포 슬롯처럼 효과가 없는 노드는 빈 배열이다 */
  readonly node_effect: readonly TfdArcheTuningNodeMetaEffect[];
}

/** 아르케 조율 노드의 효과 하나 */
export interface TfdArcheTuningNodeMetaEffect {
  /** 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 스탯 효과 수치 */
  readonly stat_value: number;
  /** 스탯 연산 구분 (`Add`: 합 연산, `Multiply`: 곱 연산) */
  readonly operator_type: string;
}

// GET /static/tfd/meta/{language_code}/customizing-item.json

/** 커스터마이징 아이템 도감의 아이템 한 개. `client.firstDescendant.meta.getCustomizingItem()` 응답 배열의 항목이다. */
export interface TfdCustomizingItemMeta {
  /** 커스터마이징 아이템 번호. 장착 계승자의 커스터마이징과 염색 번호를 이름으로 바꿀 때 쓴다 */
  readonly customizing_item_id: string;
  /** 커스터마이징 아이템 이름 */
  readonly customizing_item_name: string;
  /** 커스터마이징 아이템 유형의 코드값 (예: `CharacterBodySkin`, `CharacterHeadSkin`, `Paint`) */
  readonly customizing_item_type: string;
  /** 커스터마이징 아이템 등급 번호 (`meta.getTier()` 참고). 등급이 없으면 null */
  readonly customizing_item_tier_id: string | null;
  /** 커스터마이징 아이템 설명 */
  readonly customizing_item_description: string;
  /** 커스터마이징 아이템 이미지 주소. 이미지가 없으면 null */
  readonly customizing_item_image_url: string | null;
  /** 진화 단계별 이미지. 진화 단계가 없는 아이템은 빈 배열이다 */
  readonly customizing_item_evolution_stage: readonly TfdCustomizingItemMetaEvolutionStage[];
  /** 적용할 수 있는 계승자 번호 목록 (`meta.getDescendant()` 참고). 염색처럼 계승자가 지정되지 않은 아이템은 빈 배열이다 */
  readonly available_descendant: readonly string[];
}

/** 커스터마이징 아이템의 진화 단계 하나 */
export interface TfdCustomizingItemMetaEvolutionStage {
  /** 진화 단계 */
  readonly stage: number;
  /** 이 단계의 이미지 주소 */
  readonly customizing_item_image_url: string;
}

// GET /static/tfd/meta/{language_code}/medal.json

/** 훈장 도감의 훈장 하나. `client.firstDescendant.meta.getMedal()` 응답 배열의 항목이다. */
export interface TfdMedalMeta {
  /** 훈장 번호. 프로필의 `medal_id` 를 이름과 이미지로 바꿀 때 쓴다 */
  readonly medal_id: string;
  /** 단계별 이름, 등급, 이미지 */
  readonly medal_detail: readonly TfdMedalMetaDetail[];
}

/** 훈장의 한 단계 */
export interface TfdMedalMetaDetail {
  /** 훈장 단계. 프로필의 `medal_level` 과 맞춰 본다 */
  readonly medal_level: number;
  /** 이 단계의 훈장 이름 (예: "1성 알비온 명예 훈장") */
  readonly medal_name: string;
  /** 훈장 등급 번호 (`meta.getTier()` 참고) */
  readonly medal_tier_id: string;
  /** 이 단계의 훈장 이미지 주소 */
  readonly medal_image_url: string;
}

// GET /static/tfd/meta/{language_code}/vehicle.json

/** 탈것 도감의 탈것 하나. `client.firstDescendant.meta.getVehicle()` 응답 배열의 항목이다. */
export interface TfdVehicleMeta {
  /** 탈것 번호 */
  readonly vehicle_id: string;
  /** 탈것 이름 */
  readonly vehicle_name: string;
  /** 탈것 설명 */
  readonly vehicle_description: string;
  /** 탈것 등급 번호 (`meta.getTier()` 참고) */
  readonly vehicle_tier_id: string;
  /** 탈것 이미지 주소 */
  readonly image_url: string;
  /** 레벨과 상관없는 성능 (예: 선회력, 부스트 소모량) */
  readonly stat_effect: readonly TfdVehicleMetaStatEffect[];
  /** 레벨에 따라 달라지는 성능 (예: 최고속도, 가속도) */
  readonly stat_effect_per_level: readonly TfdVehicleMetaStatEffectPerLevel[];
}

/** 레벨과 상관없는 탈것 성능 하나 */
export interface TfdVehicleMetaStatEffect {
  /** 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 스탯 값 */
  readonly stat_value: number;
}

/** 탈것의 한 레벨에서의 성능 */
export interface TfdVehicleMetaStatEffectPerLevel {
  /** 탈것 레벨 */
  readonly vehicle_level: number;
  /** 이 레벨의 스탯 목록 */
  readonly stat_effect: readonly TfdVehicleMetaStatEffectPerLevelStatEffect[];
}

/** 탈것 레벨에 따라 달라지는 스탯 하나 */
export interface TfdVehicleMetaStatEffectPerLevelStatEffect {
  /** 스탯 번호. `meta.getStat()` 에서 이름을 찾는다 */
  readonly stat_id: string;
  /** 스탯 값 */
  readonly stat_value: number;
}

// GET /static/tfd/meta/{language_code}/collectible-item.json

/** 수집형 아이템 도감의 아이템 한 개. `client.firstDescendant.meta.getCollectibleItem()` 응답 배열의 항목이다. */
export interface TfdCollectibleItemMeta {
  /** 수집형 아이템 번호 */
  readonly collectible_item_id: string;
  /** 수집형 아이템 이름 */
  readonly collectible_item_name: string;
  /** 수집형 아이템 설명 */
  readonly collectible_item_description: string;
  /** 수집형 아이템에 얽힌 스토리 */
  readonly collectible_item_narrative: string;
  /** 수집형 아이템 등급 번호 (`meta.getTier()` 참고) */
  readonly collectible_item_tier_id: string;
  /** 라운지에 놓을 때의 크기 코드값 (예: `Size2`). 모션처럼 크기가 없는 아이템은 null */
  readonly collectible_item_lounge_size: string | null;
  /** 수집 구분의 코드값 (예: `Figure`, `Diorama`, `PoseMotion`, `Trophy`) */
  readonly collect_type: string;
  /** 분해 가능 여부. 문자열 `"0"` 은 분해 불가, `"1"` 은 분해 가능이다 */
  readonly decomposition_flag: string;
  /** 분해하면 얻는 보상. 분해할 수 없는 아이템은 null */
  readonly decomposition_reward: readonly TfdCollectibleItemMetaDecompositionReward[] | null;
}

/** 분해하면 얻는 아이템 한 종류 */
export interface TfdCollectibleItemMetaDecompositionReward {
  /** 아이템 번호. `item_type` 이 가리키는 도감에서 찾는다 */
  readonly item_id: string;
  /** 아이템이 실린 도감. 그 도감의 번호 필드 이름으로 온다 (예: `consumable_material_id`) */
  readonly item_type: string;
  /** 얻는 수량 */
  readonly count: number;
}

// GET /static/tfd/meta/{language_code}/node-item.json

/** 변이 세포 도감의 변이 세포 한 개. `client.firstDescendant.meta.getNodeItem()` 응답 배열의 항목이다. */
export interface TfdNodeItemMeta {
  /** 변이 세포 번호 */
  readonly node_item_id: string;
  /** 변이 세포 이름 */
  readonly node_item_name: string;
  /** 변이 세포 이미지 주소 */
  readonly node_item_image_url: string;
  /** 발동 조건과 효과를 적은 설명 */
  readonly node_item_description: string;
  /**
   * 변이 세포 소켓 타입의 코드값 (예: `SocketType_A`).
   * 소켓 이름은 `meta.getNodeSocketType()` 의 같은 필드로 찾는다.
   */
  readonly node_item_socket_type: string;
  /** 변이 세포 장착 효과 */
  readonly node_item_effect: readonly TfdNodeItemMetaEffect[];
}

/** 변이 세포 장착 효과 하나 */
export interface TfdNodeItemMetaEffect {
  /** 효과 이름 */
  readonly node_item_effect_name: string;
  /** 지속시간과 수치를 적은 효과 설명 */
  readonly node_item_effect_description: string;
}

// GET /static/tfd/meta/{language_code}/node-socket-type.json

/** 변이 세포 소켓 타입 하나. `client.firstDescendant.meta.getNodeSocketType()` 응답 배열의 항목이다. */
export interface TfdNodeSocketTypeMeta {
  /**
   * 변이 세포 소켓 타입의 코드값. 소켓 이름(ko)과 다음처럼 짝을 이룬다.
   * `SocketType_A`: 세룰리안, `SocketType_B`: 알만딘, `SocketType_C`: 말라카이트,
   * `SocketType_D`: 크산틱, `SocketType_E`: 루틸, `All`: 자유.
   * `All` 은 스펙 목록에는 없고 실데이터에 있으며, 그 항목의 `node_item_socket_image_url` 은 null이다 (2026-12-24 확인).
   */
  readonly node_item_socket_type: string;
  /** 변이 세포 소켓 이름 */
  readonly node_item_socket_name: string;
  /** 변이 세포 소켓 이미지 주소. 이미지가 없으면 null */
  readonly node_item_socket_image_url: string | null;
}
