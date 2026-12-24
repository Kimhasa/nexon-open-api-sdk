import type { OcidDateRequest } from '../../_base/maple-base-types.js';

// GET /maplestorysea/v1/character/basic

/** 캐릭터 기본 정보. `client.maplestorySEA.character.getBasic()` 의 응답이다. */
export interface SEACharacterBasic {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 전직 차수 (문자열) */
  readonly character_class_level: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /** 현재 레벨에서 보유한 경험치 */
  readonly character_exp: number;
  /** 현재 레벨의 경험치 퍼센트 (문자열로 오는 숫자) */
  readonly character_exp_rate: string;
  /** 소속 길드 이름. 가입한 길드가 없으면 null */
  readonly character_guild_name: string | null;
  /**
   * 캐릭터 외형 이미지 URL.
   *
   * 주소 뒤에 쿼리 파라미터를 붙이면 동작과 표정을 바꿀 수 있다.
   * 동작과 표정은 `action=A00.2` 처럼 프레임 번호를 붙여 한 장면만 볼 수도 있다.
   *
   * - `action`: 동작. A00~A41 (기본값 A00, stand1)
   * - `emotion`: 표정. E00~E24 (기본값 E00, default)
   * - `wmotion`: 무기 모션. W00~W04 (기본값 W00, 무기 종류에 맞는 모션)
   * - `width`, `height`: 이미지의 가로와 세로 길이. 96~1000 (기본값 96)
   * - `x`: 캐릭터의 가로 위치. 왼쪽 끝이 0이고 `width` 보다 작아야 한다
   * - `y`: 캐릭터의 세로 위치. 위쪽 끝이 0이고 `height` 보다 작아야 한다
   */
  readonly character_image: string;
  /** 캐릭터 생성일 (싱가포르 시간). 일별 데이터라 시와 분은 0이다 */
  readonly character_date_create: string;
  /** 최근 7일간 접속 여부 ("true": 접속함, "false": 접속하지 않음) */
  readonly access_flag: string;
  /**
   * 해방 퀘스트 완료 여부 ("true": 완료, "false": 미완료).
   *
   * @deprecated 넥슨이 2026년 1월 이후 제거한다고 안내한 필드다. {@link liberation_quest_clear} 를 사용한다.
   */
  readonly liberation_quest_clear_flag: string;
  /** 해방 퀘스트 완료 여부 ("0": 미완료, "1": 제네시스 무기 해방, "2": 데스티니 무기 1차 해방) */
  readonly liberation_quest_clear: string;
}

// GET /maplestorysea/v1/character/popularity

/** 캐릭터 인기도. `client.maplestorySEA.character.getPopularity()` 의 응답이다. */
export interface SEACharacterPopularity {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 인기도 */
  readonly popularity: number;
}

// GET /maplestorysea/v1/character/stat

/** 캐릭터 정보창의 스탯(종합 능력치). `client.maplestorySEA.character.getStat()` 의 응답이다. */
export interface SEACharacterStat {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 현재 스탯의 이름과 값 목록 */
  readonly final_stat: readonly SEAStatDetail[];
  /** 남은 AP */
  readonly remain_ap: number;
  /** 사제 시스템(Mentorship)으로 얻은 스탯 목록 */
  readonly mentorship_stat?: readonly SEAStatDetail[] | undefined;
}

/** 스탯 한 종류의 이름과 값. */
export interface SEAStatDetail {
  /** 스탯 이름 */
  readonly stat_name: string;
  /** 스탯 값 (문자열). 값이 없는 스탯이면 null */
  readonly stat_value: string | null;
}

// GET /maplestorysea/v1/character/hyper-stat

/** 하이퍼 스탯 프리셋. `client.maplestorySEA.character.getHyperStat()` 의 응답이다. */
export interface SEACharacterHyperStat {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 적용 중인 하이퍼 스탯 프리셋 번호 (문자열로 오는 숫자) */
  readonly use_preset_no: string;
  /** 사용할 수 있는 최대 하이퍼 스탯 포인트 */
  readonly use_available_hyper_stat: number;
  /** 하이퍼 스탯 프리셋 1번 */
  readonly hyper_stat_preset_1: readonly SEAHyperStatPreset[];
  /** 프리셋 1번에 남은 하이퍼 스탯 포인트 */
  readonly hyper_stat_preset_1_remain_point: number;
  /** 하이퍼 스탯 프리셋 2번 */
  readonly hyper_stat_preset_2: readonly SEAHyperStatPreset[];
  /** 프리셋 2번에 남은 하이퍼 스탯 포인트 */
  readonly hyper_stat_preset_2_remain_point: number;
  /** 하이퍼 스탯 프리셋 3번 */
  readonly hyper_stat_preset_3: readonly SEAHyperStatPreset[];
  /** 프리셋 3번에 남은 하이퍼 스탯 포인트 */
  readonly hyper_stat_preset_3_remain_point: number;
}

/** 하이퍼 스탯 프리셋에 담긴 스탯 한 종류. */
export interface SEAHyperStatPreset {
  /** 스탯 종류 */
  readonly stat_type: string;
  /** 투자한 하이퍼 스탯 포인트. 투자하지 않은 스탯이면 null */
  readonly stat_point: number | null;
  /** 스탯 레벨 */
  readonly stat_level: number;
  /** 스탯 상승량. 투자하지 않은 스탯이면 null */
  readonly stat_increase: string | null;
}

// GET /maplestorysea/v1/character/propensity

/** 성향 6종의 레벨. `client.maplestorySEA.character.getPropensity()` 의 응답이다. */
export interface SEACharacterPropensity {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 카리스마(Ambition) 레벨 */
  readonly charisma_level: number;
  /** 감성(Empathy) 레벨 */
  readonly sensibility_level: number;
  /** 통찰력(Insight) 레벨 */
  readonly insight_level: number;
  /** 의지(Willpower) 레벨 */
  readonly willingness_level: number;
  /** 손재주(Diligence) 레벨 */
  readonly handicraft_level: number;
  /** 매력(Charm) 레벨 */
  readonly charm_level: number;
}

// GET /maplestorysea/v1/character/ability

/** 어빌리티. `client.maplestorySEA.character.getAbility()` 의 응답이다. */
export interface SEACharacterAbility {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 어빌리티 등급 */
  readonly ability_grade: string;
  /** 어빌리티 옵션 목록 */
  readonly ability_info: readonly SEAAbilityInfo[];
  /** 보유 명성치(Honor EXP) */
  readonly remain_fame: number;
  /** 적용 중인 어빌리티 프리셋 번호. 값이 없으면 null */
  readonly preset_no: number | null;
  /** 어빌리티 프리셋 1번. 값이 없으면 null */
  readonly ability_preset_1: SEAAbilityPreset | null;
  /** 어빌리티 프리셋 2번. 값이 없으면 null */
  readonly ability_preset_2: SEAAbilityPreset | null;
  /** 어빌리티 프리셋 3번. 값이 없으면 null */
  readonly ability_preset_3: SEAAbilityPreset | null;
}

/** 어빌리티 옵션 한 줄. */
export interface SEAAbilityInfo {
  /** 어빌리티 번호 (문자열로 오는 숫자) */
  readonly ability_no: string;
  /** 이 줄의 어빌리티 등급 */
  readonly ability_grade: string;
  /** 어빌리티 옵션과 수치 */
  readonly ability_value: string;
}

/** 어빌리티 프리셋 하나. */
export interface SEAAbilityPreset {
  /** 프리셋의 어빌리티 등급 */
  readonly ability_preset_grade: string;
  /** 프리셋의 어빌리티 옵션 목록 */
  readonly ability_info: readonly SEAAbilityInfo[];
}

// GET /maplestorysea/v1/character/item-equipment

/** 장비 최종 옵션. 모든 옵션을 더한 값이고, 스탯은 문자열로 오는 숫자다. */
export interface SEAItemTotalOption {
  readonly str: string;
  readonly dex: string;
  readonly int: string;
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
  /** 보스 몬스터 공격 시 데미지 증가 (%) */
  readonly boss_damage: string;
  /** 몬스터 방어율 무시 (%) */
  readonly ignore_monster_armor: string;
  /** 올스탯 (%) */
  readonly all_stat: string;
  /** 데미지 (%) */
  readonly damage: string;
  /** 착용 레벨 감소 */
  readonly equipment_level_decrease: number;
  /** 최대 HP (%) */
  readonly max_hp_rate: string;
  /** 최대 MP (%) */
  readonly max_mp_rate: string;
}

/** 장비 기본 옵션. 스탯은 문자열로 오는 숫자다. */
export interface SEAItemBaseOption {
  readonly str: string;
  readonly dex: string;
  readonly int: string;
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
  /** 보스 몬스터 공격 시 데미지 증가 (%) */
  readonly boss_damage: string;
  /** 몬스터 방어율 무시 (%) */
  readonly ignore_monster_armor: string;
  /** 올스탯 (%) */
  readonly all_stat: string;
  /** 최대 HP (%) */
  readonly max_hp_rate: string;
  /** 최대 MP (%) */
  readonly max_mp_rate: string;
  /** 기본 착용 레벨 */
  readonly base_equipment_level: number;
}

/** 익셉셔널 강화로 붙은 옵션. 스탯은 문자열로 오는 숫자다. */
export interface SEAItemExceptionalOption {
  readonly str: string;
  readonly dex: string;
  readonly int: string;
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 익셉셔널 강화 횟수 */
  readonly exceptional_upgrade?: number | undefined;
}

/** 장비 추가 옵션. 스탯은 문자열로 오는 숫자다. */
export interface SEAItemAddOption {
  readonly str: string;
  readonly dex: string;
  readonly int: string;
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
  /** 보스 몬스터 공격 시 데미지 증가 (%) */
  readonly boss_damage: string;
  /** 데미지 (%) */
  readonly damage: string;
  /** 올스탯 (%) */
  readonly all_stat: string;
  /** 착용 레벨 감소 */
  readonly equipment_level_decrease: number;
}

/** 주문서 강화 옵션 또는 스타포스 강화 옵션. 스탯은 문자열로 오는 숫자다. */
export interface SEAItemEtcOption {
  readonly str: string;
  readonly dex: string;
  readonly int: string;
  readonly luk: string;
  /** 최대 HP */
  readonly max_hp: string;
  /** 최대 MP */
  readonly max_mp: string;
  /** 공격력 */
  readonly attack_power: string;
  /** 마력 */
  readonly magic_power: string;
  /** 방어력 */
  readonly armor: string;
  /** 이동속도 */
  readonly speed: string;
  /** 점프력 */
  readonly jump: string;
}

/** 장착 중인 장비 하나. */
export interface SEAItemEquipment {
  /** 장비 부위 이름 */
  readonly item_equipment_part: string;
  /** 장비 슬롯 위치 */
  readonly item_equipment_slot: string;
  /** 장비 이름 */
  readonly item_name: string;
  /** 장비 아이콘 이미지 URL */
  readonly item_icon: string;
  /** 장비 설명. 설명이 없으면 null */
  readonly item_description: string | null;
  /** 장비 외형 이름 */
  readonly item_shape_name: string;
  /** 장비 외형 아이콘 이미지 URL */
  readonly item_shape_icon: string;
  /** 착용할 수 있는 성별. 제한이 없으면 null */
  readonly item_gender: string | null;
  /** 최종 옵션 (모든 옵션의 합계) */
  readonly item_total_option: SEAItemTotalOption;
  /** 기본 옵션 */
  readonly item_base_option: SEAItemBaseOption;
  /** 잠재능력 봉인 여부 ("true": 봉인됨, "false": 봉인되지 않음) */
  readonly potential_option_flag: string;
  /** 에디셔널 잠재능력 봉인 여부 ("true": 봉인됨, "false": 봉인되지 않음) */
  readonly additional_potential_option_flag: string;
  /** 잠재능력 등급. 잠재능력이 없으면 null */
  readonly potential_option_grade: string | null;
  /** 에디셔널 잠재능력 등급. 에디셔널 잠재능력이 없으면 null */
  readonly additional_potential_option_grade: string | null;
  /** 잠재능력 첫 번째 줄. 해당 줄이 없으면 null */
  readonly potential_option_1: string | null;
  /** 잠재능력 두 번째 줄. 해당 줄이 없으면 null */
  readonly potential_option_2: string | null;
  /** 잠재능력 세 번째 줄. 해당 줄이 없으면 null */
  readonly potential_option_3: string | null;
  /** 에디셔널 잠재능력 첫 번째 줄. 해당 줄이 없으면 null */
  readonly additional_potential_option_1: string | null;
  /** 에디셔널 잠재능력 두 번째 줄. 해당 줄이 없으면 null */
  readonly additional_potential_option_2: string | null;
  /** 에디셔널 잠재능력 세 번째 줄. 해당 줄이 없으면 null */
  readonly additional_potential_option_3: string | null;
  /** 착용 레벨 증가 */
  readonly equipment_level_increase: number;
  /** 익셉셔널 강화 옵션 */
  readonly item_exceptional_option: SEAItemExceptionalOption;
  /** 추가 옵션 */
  readonly item_add_option: SEAItemAddOption;
  /** 성장 경험치 */
  readonly growth_exp: number;
  /** 성장 레벨 */
  readonly growth_level: number;
  /** 업그레이드 횟수 (문자열로 오는 숫자) */
  readonly scroll_upgrade: string;
  /** 가위 사용 가능 횟수 (문자열로 오는 숫자). 교환 불가 장비와 가위 횟수가 없는 장비는 "255" */
  readonly cuttable_count: string;
  /** 황금 망치 재련 적용 여부 ("true": 적용, "false": 미적용). 포털 스펙 기준이고 실제 응답 값은 확인하지 못했다 */
  readonly golden_hammer_flag: string;
  /** 복구 가능 횟수 (문자열로 오는 숫자) */
  readonly scroll_resilience_count: string;
  /** 업그레이드 가능 횟수. 포털 스펙에 적힌 이름이지만 실제 응답에는 없고 `scroll_upgradeable_count` 로 온다 (2026-11-24 실측) */
  readonly scroll_upgradable_count?: string | undefined;
  /** 업그레이드 가능 횟수 (문자열로 오는 숫자). 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `scroll_upgradable_count` 로 적혀 있다 */
  readonly scroll_upgradeable_count?: string | undefined;
  /** 장착한 소울 이름. 소울이 없으면 null */
  readonly soul_name: string | null;
  /** 장착한 소울 옵션. 값이 없으면 null */
  readonly soul_option: string | null;
  /** 주문서 강화로 붙은 기타 옵션 */
  readonly item_etc_option: SEAItemEtcOption;
  /** 스타포스 강화 단계 (문자열로 오는 숫자) */
  readonly starforce: string;
  /** 놀라운 장비 강화 주문서(Miraculous Equip Enhancement Scroll) 사용 여부 ("true": 사용, "false": 미사용). 포털 스펙 기준이고 실제 응답 값은 확인하지 못했다 */
  readonly starforce_scroll_flag: string;
  /** 스타포스 강화로 붙은 옵션 */
  readonly item_starforce_option: SEAItemEtcOption;
  /** 특수 스킬 반지 레벨 */
  readonly special_ring_level: number;
  /** 장비 유효 기간 (싱가포르 시간). 기간 제한이 없으면 null */
  readonly date_expire: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용). 적용 정보가 없으면 null */
  readonly freestyle_flag: string | null;
}

/** 장비 프리셋에 등록한 장비 하나. */
export interface SEAPresetItemEquipment extends Omit<
  SEAItemEquipment,
  'item_equipment_slot' | 'potential_option_flag' | 'additional_potential_option_flag'
> {
  /** 장비 슬롯 위치. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `equipment_slot` 으로 적혀 있다 */
  readonly item_equipment_slot?: string | undefined;
  /** 장비 슬롯 위치. 포털 스펙에 적힌 이름이지만 실제 응답에는 없고 `item_equipment_slot` 으로 온다 (2026-11-24 실측) */
  readonly equipment_slot?: string | undefined;
  /** 잠재능력 봉인 여부 ("true": 봉인됨, "false": 봉인되지 않음). 포털 스펙에는 없지만 실제 응답에 온다 (2026-11-24 실측) */
  readonly potential_option_flag?: string | undefined;
  /** 에디셔널 잠재능력 봉인 여부 ("true": 봉인됨, "false": 봉인되지 않음). 포털 스펙에는 없지만 실제 응답에 온다 (2026-11-24 실측) */
  readonly additional_potential_option_flag?: string | undefined;
}

/** 에반의 드래곤 장비와 메카닉 장비의 익셉셔널 강화 옵션. */
export interface SEAClassItemExceptionalOption extends SEAItemExceptionalOption {
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 익셉셔널 강화 횟수가 없다. */
  readonly exceptional_upgrade?: number | undefined;
}

/**
 * 에반의 드래곤 장비 또는 메카닉 장비 하나. `dragon_equipment`, `mechanic_equipment` 의 원소다.
 *
 * 두 직업 전용 장비의 실제 응답은 확인하지 못했다. 프리셋 장비처럼 장비 슬롯과 업그레이드 가능 횟수가 포털 스펙과
 * 다른 이름으로 올 수 있어 두 이름을 모두 선택 필드로 둔다. 읽을 때는 둘 다 확인한다 (예: `item_equipment_slot ?? equipment_slot`).
 */
export interface SEAClassItemEquipment extends Omit<
  SEAPresetItemEquipment,
  | 'potential_option_flag'
  | 'additional_potential_option_flag'
  | 'potential_option_grade'
  | 'additional_potential_option_grade'
  | 'potential_option_1'
  | 'potential_option_2'
  | 'potential_option_3'
  | 'additional_potential_option_1'
  | 'additional_potential_option_2'
  | 'additional_potential_option_3'
> {
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly potential_option_grade?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly additional_potential_option_grade?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly potential_option_1?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly potential_option_2?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly potential_option_3?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly additional_potential_option_1?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly additional_potential_option_2?: string | null | undefined;
  /** @deprecated 포털 스펙의 드래곤 장비와 메카닉 장비에는 잠재능력이 없다. */
  readonly additional_potential_option_3?: string | null | undefined;
  /** 익셉셔널 강화 옵션 */
  readonly item_exceptional_option: SEAClassItemExceptionalOption;
}

/** 장착한 칭호. */
export interface SEATitleInfo {
  /** 칭호 이름 */
  readonly title_name: string;
  /** 칭호 아이콘 이미지 URL */
  readonly title_icon: string;
  /** 칭호 설명 */
  readonly title_description: string;
  /** 칭호 유효 기간 (싱가포르 시간). 값이 없으면 null */
  readonly date_expire: string | null;
  /** 칭호 옵션 유효 기간 (싱가포르 시간). 만료되었으면 날짜 대신 "expired", 무제한이면 null */
  readonly date_option_expire: string | null;
  /** 외형 설정에 등록한 칭호 이름. 값이 없으면 null */
  readonly title_shape_name: string | null;
  /** 외형 설정에 등록한 칭호의 아이콘 이미지 URL. 값이 없으면 null */
  readonly title_shape_icon: string | null;
  /** 외형 설정에 등록한 칭호 설명. 값이 없으면 null */
  readonly title_shape_description: string | null;
}

/** 외형 설정에 등록한 훈장과, 그 훈장에 모루로 적용한 외형. */
export interface SEAMedalShape {
  /** 외형 설정에 등록한 훈장 이름 */
  readonly medal_shape_name: string;
  /** 외형 설정에 등록한 훈장의 아이콘 이미지 URL */
  readonly medal_shape_icon: string;
  /** 외형 설정에 등록한 훈장 설명. 설명이 없으면 null */
  readonly medal_shape_description: string | null;
  /** 모루로 적용한 훈장 이름 */
  readonly medal_shape_changed_name: string;
  /** 모루로 적용한 훈장의 아이콘 이미지 URL */
  readonly medal_shape_changed_icon: string;
  /** 모루로 적용한 훈장 설명. 설명이 없으면 null */
  readonly medal_shape_changed_description: string | null;
}

/** 장착 장비(캐시 장비 제외)와 칭호. `client.maplestorySEA.character.getItemEquipment()` 의 응답이다. */
export interface SEACharacterItemEquipment {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 적용 중인 장비 프리셋 번호. 값이 없으면 null */
  readonly preset_no: number | null;
  /** 장착 중인 장비 목록 */
  readonly item_equipment: readonly SEAItemEquipment[];
  /** 장비 프리셋 1번의 장비 목록 */
  readonly item_equipment_preset_1: readonly SEAPresetItemEquipment[];
  /** 장비 프리셋 2번의 장비 목록 */
  readonly item_equipment_preset_2: readonly SEAPresetItemEquipment[];
  /** 장비 프리셋 3번의 장비 목록 */
  readonly item_equipment_preset_3: readonly SEAPresetItemEquipment[];
  /** 장착한 칭호. 칭호가 없으면 null */
  readonly title: SEATitleInfo | null;
  /** 외형 설정에 등록한 훈장. 값이 없으면 null */
  readonly medal_shape: SEAMedalShape | null;
  /** 에반의 드래곤 장비 목록. 캐릭터가 에반일 때 온다 */
  readonly dragon_equipment: readonly SEAClassItemEquipment[];
  /** 메카닉 장비 목록. 캐릭터가 메카닉일 때 온다 */
  readonly mechanic_equipment: readonly SEAClassItemEquipment[];
}

// GET /maplestorysea/v1/character/cashitem-equipment

/** 캐시 장비에 붙은 옵션 하나. */
export interface SEACashItemOption {
  /** 옵션 종류 */
  readonly option_type: string;
  /** 옵션 값 */
  readonly option_value: string;
}

/** 캐시 장비에 적용한 컬러링 프리즘. */
export interface SEACashItemColoringPrism {
  /** 컬러링 프리즘 색상 범위 */
  readonly color_range: string;
  /** 컬러링 프리즘 색조 */
  readonly hue: number;
  /** 컬러링 프리즘 채도 */
  readonly saturation: number;
  /** 컬러링 프리즘 명도 */
  readonly value: number;
}

/** 캐시 장비가 주는 스킬 하나. */
export interface SEACashItemSkillInfo {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
}

/** 캐시 장비 하나. */
export interface SEACashItemEquipmentItem {
  /** 캐시 장비 부위 이름 */
  readonly cash_item_equipment_part: string;
  /** 캐시 장비 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 장비 이름 */
  readonly cash_item_name: string;
  /** 캐시 장비 아이콘 이미지 URL */
  readonly cash_item_icon: string;
  /** 캐시 장비 설명. 설명이 없으면 null */
  readonly cash_item_description: string | null;
  /** 캐시 장비 옵션 목록 */
  readonly cash_item_option: readonly SEACashItemOption[];
  /** 캐시 장비 유효 기간 (싱가포르 시간). 기간 제한이 없으면 null */
  readonly date_expire: string | null;
  /** 캐시 장비 옵션 유효 기간 (싱가포르 시간, 분은 0). 기간 제한이 없으면 null */
  readonly date_option_expire: string | null;
  /** 캐시 장비 라벨 (예: Special Label, Red Label). 라벨이 없으면 null */
  readonly cash_item_label: string | null;
  /** 적용한 컬러링 프리즘. 적용하지 않았으면 null */
  readonly cash_item_coloring_prism: SEACashItemColoringPrism | null;
  /** 착용할 수 있는 성별. 제한이 없으면 null */
  readonly item_gender: string | null;
  /** @deprecated 넥슨이 앞으로 제거한다고 안내한 필드다. 스킬 이름과 레벨은 `skill_info` 에서 읽는다. */
  readonly skills?: readonly string[] | undefined;
  /** 캐시 장비가 주는 스킬 목록 */
  readonly skill_info?: readonly SEACashItemSkillInfo[] | undefined;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
}

/** 장착 캐시 장비. `client.maplestorySEA.character.getCashItemEquipment()` 의 응답이다. */
export interface SEACharacterCashItemEquipment {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 캐릭터 외형 모드 ("0": 일반 모드, "1": 제로는 베타 모드, 엔젤릭버스터는 드레스업 모드) */
  readonly character_look_mode: string;
  /** 적용 중인 캐시 장비 프리셋 번호. 적용한 프리셋이 없으면 null */
  readonly preset_no: number | null;
  /** 장착 중인 캐시 장비 목록 */
  readonly cash_item_equipment_base: readonly SEACashItemEquipmentItem[];
  /** 캐시 장비 프리셋 1번의 장비 목록 */
  readonly cash_item_equipment_preset_1: readonly SEACashItemEquipmentItem[];
  /** 캐시 장비 프리셋 2번의 장비 목록 */
  readonly cash_item_equipment_preset_2: readonly SEACashItemEquipmentItem[];
  /** 캐시 장비 프리셋 3번의 장비 목록 */
  readonly cash_item_equipment_preset_3: readonly SEACashItemEquipmentItem[];
  /** 제로의 베타 모드 또는 엔젤릭버스터의 드레스업 모드에서 장착 중인 캐시 장비 목록 */
  readonly additional_cash_item_equipment_base: readonly SEACashItemEquipmentItem[];
  /** 제로의 베타 모드 또는 엔젤릭버스터의 드레스업 모드에서 쓰는 캐시 장비 프리셋 1번의 장비 목록 */
  readonly additional_cash_item_equipment_preset_1: readonly SEACashItemEquipmentItem[];
  /** 제로의 베타 모드 또는 엔젤릭버스터의 드레스업 모드에서 쓰는 캐시 장비 프리셋 2번의 장비 목록 */
  readonly additional_cash_item_equipment_preset_2: readonly SEACashItemEquipmentItem[];
  /** 제로의 베타 모드 또는 엔젤릭버스터의 드레스업 모드에서 쓰는 캐시 장비 프리셋 3번의 장비 목록 */
  readonly additional_cash_item_equipment_preset_3: readonly SEACashItemEquipmentItem[];
}

// GET /maplestorysea/v1/character/symbol-equipment

/** 장착한 심볼 하나. */
export interface SEASymbolInfo {
  /** 심볼 이름 */
  readonly symbol_name: string;
  /** 심볼 아이콘 이미지 URL */
  readonly symbol_icon: string;
  /** 심볼 설명 */
  readonly symbol_description: string;
  /** 심볼로 늘어난 수치 (예: 아케인포스). 문자열로 오는 숫자다 */
  readonly symbol_force: string;
  /** 심볼 레벨 */
  readonly symbol_level: number;
  /** 심볼로 늘어난 STR (문자열로 오는 숫자) */
  readonly symbol_str: string;
  /** 심볼로 늘어난 DEX (문자열로 오는 숫자) */
  readonly symbol_dex: string;
  /** 심볼로 늘어난 INT (문자열로 오는 숫자) */
  readonly symbol_int: string;
  /** 심볼로 늘어난 LUK (문자열로 오는 숫자) */
  readonly symbol_luk: string;
  /** 심볼로 늘어난 HP (문자열로 오는 숫자) */
  readonly symbol_hp: string;
  /** 심볼로 늘어난 아이템 드롭률 (%) */
  readonly symbol_drop_rate: string;
  /** 심볼로 늘어난 메소 획득량 (%) */
  readonly symbol_meso_rate: string;
  /** 심볼로 늘어난 경험치 획득량 (%) */
  readonly symbol_exp_rate: string;
  /** 현재 성장치 */
  readonly symbol_growth_count: number;
  /** 다음 레벨에 필요한 성장치 */
  readonly symbol_require_growth_count: number;
}

/** 장착 심볼. `client.maplestorySEA.character.getSymbolEquipment()` 의 응답이다. */
export interface SEACharacterSymbolEquipment {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 장착한 심볼 목록 */
  readonly symbol: readonly SEASymbolInfo[];
}

// GET /maplestorysea/v1/character/set-effect

/** 세트 효과 한 단계. */
export interface SEASetEffectInfo {
  /** 세트 효과 레벨 (장착한 장비 수) */
  readonly set_count: number;
  /** 세트 효과 */
  readonly set_option: string;
}

/** 장비 세트 하나의 세트 효과. */
export interface SEASetEffectDetail {
  /** 세트 효과 이름 */
  readonly set_name: string;
  /** 세트 장비 수 (럭키 아이템 포함) */
  readonly total_set_count: number;
  /** 적용 중인 세트 효과 목록 */
  readonly set_effect_info: readonly SEASetEffectInfo[];
  /** 전체 단계의 세트 효과 목록 */
  readonly set_option_full: readonly SEASetEffectInfo[];
}

/** 적용 중인 세트 효과. `client.maplestorySEA.character.getSetEffect()` 의 응답이다. */
export interface SEACharacterSetEffect {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 세트별 세트 효과 목록 */
  readonly set_effect: readonly SEASetEffectDetail[];
}

// GET /maplestorysea/v1/character/beauty-equipment

/** 헤어 정보. */
export interface SEAHairInfo {
  /** 헤어 이름. 값이 없으면 null */
  readonly hair_name: string | null;
  /** 헤어 기본 색상. 값이 없으면 null */
  readonly base_color: string | null;
  /** 믹스염색 색상. 믹스염색을 하지 않았으면 null */
  readonly mix_color: string | null;
  /** 믹스염색 비율 (문자열로 오는 숫자) */
  readonly mix_rate: string;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용). 적용 정보가 없으면 null */
  readonly freestyle_flag: string | null;
}

/** 성형 정보. */
export interface SEAFaceInfo {
  /** 성형 이름. 값이 없으면 null */
  readonly face_name: string | null;
  /** 컬러렌즈 기본 색상. 값이 없으면 null */
  readonly base_color: string | null;
  /** 믹스 컬러렌즈 색상. 믹스 컬러렌즈가 없으면 null */
  readonly mix_color: string | null;
  /** 믹스 컬러렌즈 비율 (문자열로 오는 숫자) */
  readonly mix_rate: string;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용). 적용 정보가 없으면 null */
  readonly freestyle_flag: string | null;
}

/** 피부 정보. */
export interface SEASkinInfo {
  /** 피부 이름 */
  readonly skin_name: string;
  /** 피부 색상 계열. 색상 보정 정보가 없으면 null */
  readonly color_style: string | null;
  /** 피부 색조. 색상 보정 정보가 없으면 null */
  readonly hue: number | null;
  /** 피부 채도. 색상 보정 정보가 없으면 null */
  readonly saturation: number | null;
  /** 피부 명도. 색상 보정 정보가 없으면 null */
  readonly brightness: number | null;
}

/** 헤어, 성형, 피부. `client.maplestorySEA.character.getBeautyEquipment()` 의 응답이다. */
export interface SEACharacterBeautyEquipment {
  /** 조회 기준일 (싱가포르 시간). 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 헤어. 제로는 알파 모드, 엔젤릭버스터는 일반 모드의 값이다 */
  readonly character_hair: SEAHairInfo;
  /** 성형. 제로는 알파 모드, 엔젤릭버스터는 일반 모드의 값이다 */
  readonly character_face: SEAFaceInfo;
  /** 피부. 제로는 알파 모드, 엔젤릭버스터는 일반 모드의 값이다 */
  readonly character_skin: SEASkinInfo;
  /** 제로의 베타 모드 또는 엔젤릭버스터의 드레스업 모드에 적용한 헤어. 해당 외형이 없으면 null */
  readonly additional_character_hair: SEAHairInfo | null;
  /** 제로의 베타 모드 또는 엔젤릭버스터의 드레스업 모드에 적용한 성형. 해당 외형이 없으면 null */
  readonly additional_character_face: SEAFaceInfo | null;
  /** 제로의 베타 모드 또는 엔젤릭버스터의 드레스업 모드에 적용한 피부. 해당 외형이 없으면 null */
  readonly additional_character_skin: SEASkinInfo | null;
}

// GET /maplestorysea/v1/character/android-equipment

/** 안드로이드가 장착한 캐시 장비 하나. */
export interface SEAAndroidCashItem {
  /** 캐시 장비 부위 이름 */
  readonly cash_item_equipment_part: string;
  /** 캐시 장비 슬롯 위치 */
  readonly cash_item_equipment_slot: string;
  /** 캐시 장비 이름 */
  readonly cash_item_name: string;
  /** 캐시 장비 아이콘 이미지 URL */
  readonly cash_item_icon: string;
  /** 캐시 장비 설명. 설명이 없으면 null */
  readonly cash_item_description: string | null;
  /** 캐시 장비 옵션 목록 */
  readonly cash_item_option: readonly SEACashItemOption[];
  /** 캐시 장비 유효 기간 (싱가포르 시간). 기간 제한이 없으면 null */
  readonly date_expire: string | null;
  /** 캐시 장비 옵션 유효 기간 (싱가포르 시간, 분은 0). 기간 제한이 없으면 null */
  readonly date_option_expire: string | null;
  /** 캐시 장비 라벨 (예: Special Label, Red Label). 라벨이 없으면 null */
  readonly cash_item_label: string | null;
  /** 적용한 컬러링 프리즘. 적용하지 않았으면 null */
  readonly cash_item_coloring_prism: SEACashItemColoringPrism | null;
  /** 착용할 수 있는 안드로이드 성별. 제한이 없으면 null */
  readonly android_item_gender: string | null;
  /** 프리스타일 쿠폰 적용 여부 ("0": 미적용, "1": 적용) */
  readonly freestyle_flag: string;
}

/** 안드로이드 프리셋 하나. */
export interface SEAAndroidPreset {
  /** 안드로이드 이름 */
  readonly android_name: string;
  /** 안드로이드 닉네임 */
  readonly android_nickname: string;
  /** 안드로이드 아이콘 이미지 URL */
  readonly android_icon: string;
  /** 안드로이드 아이템 설명. 설명이 없으면 null */
  readonly android_description: string | null;
  /** 안드로이드 성별 */
  readonly android_gender: string;
  /** 안드로이드 등급 */
  readonly android_grade: string;
  /** 안드로이드 피부. 값이 없으면 null */
  readonly android_skin: SEASkinInfo | null;
  /** 안드로이드 헤어 */
  readonly android_hair: SEAHairInfo;
  /** 안드로이드 성형 */
  readonly android_face: SEAFaceInfo;
  /** 안드로이드 이어센서 클립 적용 여부 (문자열) */
  readonly android_ear_sensor_clip_flag: string;
  /** 비인간형 안드로이드 여부 (문자열) */
  readonly android_non_humanoid_flag: string;
  /** 잡화상점 기능을 쓸 수 있는 안드로이드인지 여부 (문자열) */
  readonly android_shop_usable_flag: string;
}

/** 장착 안드로이드. `client.maplestorySEA.character.getAndroidEquipment()` 의 응답이다. */
export interface SEACharacterAndroidEquipment {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 안드로이드 이름. 안드로이드를 장착하지 않았으면 null */
  readonly android_name: string | null;
  /** 안드로이드 닉네임. 안드로이드를 장착하지 않았으면 null */
  readonly android_nickname: string | null;
  /** 안드로이드 아이콘 이미지 URL. 안드로이드를 장착하지 않았으면 null */
  readonly android_icon: string | null;
  /** 안드로이드 아이템 설명. 값이 없으면 null */
  readonly android_description: string | null;
  /** 안드로이드 헤어 */
  readonly android_hair: SEAHairInfo;
  /** 안드로이드 성형 */
  readonly android_face: SEAFaceInfo;
  /** 안드로이드 피부. 값이 없으면 null */
  readonly android_skin: SEASkinInfo | null;
  /** 안드로이드가 장착한 캐시 장비 목록 */
  readonly android_cash_item_equipment: readonly SEAAndroidCashItem[];
  /** 안드로이드 이어센서 클립 적용 여부 (문자열) */
  readonly android_ear_sensor_clip_flag: string;
  /** 안드로이드 성별. 값이 없으면 null */
  readonly android_gender: string | null;
  /** 안드로이드 등급. 값이 없으면 null */
  readonly android_grade: string | null;
  /** 비인간형 안드로이드 여부 (문자열). 값이 없으면 null */
  readonly android_non_humanoid_flag: string | null;
  /** 잡화상점 기능을 쓸 수 있는 안드로이드인지 여부 (문자열). 값이 없으면 null */
  readonly android_shop_usable_flag: string | null;
  /** 적용 중인 안드로이드 프리셋 번호 */
  readonly preset_no: number;
  /** 안드로이드 프리셋 1번. 값이 없으면 null */
  readonly android_preset_1: SEAAndroidPreset | null;
  /** 안드로이드 프리셋 2번. 값이 없으면 null */
  readonly android_preset_2: SEAAndroidPreset | null;
  /** 안드로이드 프리셋 3번. 값이 없으면 null */
  readonly android_preset_3: SEAAndroidPreset | null;
}

// GET /maplestorysea/v1/character/pet-equipment

/** 펫 장비에 표시된 옵션 하나. */
export interface SEAPetItemOption {
  /** 옵션 종류 */
  readonly option_type: string;
  /** 옵션 값 */
  readonly option_value: string;
}

/** 펫 장비 하나. */
export interface SEAPetEquipmentInfo {
  /** 펫 장비 이름. 펫 장비를 착용하지 않았으면 null */
  readonly item_name: string | null;
  /** 펫 장비 아이콘 이미지 URL. 펫 장비를 착용하지 않았으면 null */
  readonly item_icon: string | null;
  /** 펫 장비 설명. 펫 장비를 착용하지 않았으면 null */
  readonly item_description: string | null;
  /** 펫 장비에 표시된 옵션 목록 */
  readonly item_option: readonly SEAPetItemOption[];
  /** 업그레이드 횟수 */
  readonly scroll_upgrade: number;
  /** 업그레이드 가능 횟수 */
  readonly scroll_upgradable: number;
  /** 펫 장비 외형 이름. 펫 장비를 착용하지 않았으면 null */
  readonly item_shape: string | null;
  /** 펫 장비 외형 아이콘 이미지 URL. 펫 장비를 착용하지 않았으면 null */
  readonly item_shape_icon: string | null;
}

/** 펫 버프 자동스킬. */
export interface SEAPetAutoSkill {
  /** 첫 번째 슬롯에 등록한 자동스킬 이름. 슬롯이 비어 있으면 null */
  readonly skill_1: string | null;
  /** 첫 번째 슬롯에 등록한 자동스킬의 아이콘 이미지 URL. 슬롯이 비어 있으면 null */
  readonly skill_1_icon: string | null;
  /** 두 번째 슬롯에 등록한 자동스킬 이름. 슬롯이 비어 있으면 null */
  readonly skill_2: string | null;
  /** 두 번째 슬롯에 등록한 자동스킬의 아이콘 이미지 URL. 슬롯이 비어 있으면 null */
  readonly skill_2_icon: string | null;
}

/** 장착 펫과 펫 장비, 펫 스킬. `client.maplestorySEA.character.getPetEquipment()` 의 응답이다. */
export interface SEACharacterPetEquipment {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 1번 펫 이름. 펫이 없으면 null */
  readonly pet_1_name: string | null;
  /** 1번 펫 닉네임. 펫이 없으면 null */
  readonly pet_1_nickname: string | null;
  /** 1번 펫 아이콘 이미지 URL. 펫이 없으면 null */
  readonly pet_1_icon: string | null;
  /** 1번 펫 설명. 펫이 없으면 null */
  readonly pet_1_description: string | null;
  /** 1번 펫의 펫 장비. 값이 없으면 null */
  readonly pet_1_equipment: SEAPetEquipmentInfo | null;
  /** 1번 펫의 버프 자동스킬. 값이 없으면 null */
  readonly pet_1_auto_skill: SEAPetAutoSkill | null;
  /** 1번 펫의 원더 펫 종류. 값이 없으면 null */
  readonly pet_1_pet_type: string | null;
  /** 1번 펫이 가진 펫 스킬 목록. 값이 없으면 null */
  readonly pet_1_skill: readonly string[] | null;
  /** 1번 펫의 마법의 시간 (싱가포르 시간, 분은 0). 값이 없으면 null */
  readonly pet_1_date_expire: string | null;
  /** 1번 펫의 외형. 값이 없으면 null */
  readonly pet_1_appearance: string | null;
  /** 1번 펫 외형의 아이콘 이미지 URL. 값이 없으면 null */
  readonly pet_1_appearance_icon: string | null;
  /** 2번 펫 이름. 펫이 없으면 null */
  readonly pet_2_name: string | null;
  /** 2번 펫 닉네임. 펫이 없으면 null */
  readonly pet_2_nickname: string | null;
  /** 2번 펫 아이콘 이미지 URL. 펫이 없으면 null */
  readonly pet_2_icon: string | null;
  /** 2번 펫 설명. 펫이 없으면 null */
  readonly pet_2_description: string | null;
  /** 2번 펫의 펫 장비. 값이 없으면 null */
  readonly pet_2_equipment: SEAPetEquipmentInfo | null;
  /** 2번 펫의 버프 자동스킬. 값이 없으면 null */
  readonly pet_2_auto_skill: SEAPetAutoSkill | null;
  /** 2번 펫의 원더 펫 종류. 값이 없으면 null */
  readonly pet_2_pet_type: string | null;
  /** 2번 펫이 가진 펫 스킬 목록. 값이 없으면 null */
  readonly pet_2_skill: readonly string[] | null;
  /** 2번 펫의 마법의 시간 (싱가포르 시간, 분은 0). 값이 없으면 null */
  readonly pet_2_date_expire: string | null;
  /** 2번 펫의 외형. 값이 없으면 null */
  readonly pet_2_appearance: string | null;
  /** 2번 펫 외형의 아이콘 이미지 URL. 값이 없으면 null */
  readonly pet_2_appearance_icon: string | null;
  /** 3번 펫 이름. 펫이 없으면 null */
  readonly pet_3_name: string | null;
  /** 3번 펫 닉네임. 펫이 없으면 null */
  readonly pet_3_nickname: string | null;
  /** 3번 펫 아이콘 이미지 URL. 펫이 없으면 null */
  readonly pet_3_icon: string | null;
  /** 3번 펫 설명. 펫이 없으면 null */
  readonly pet_3_description: string | null;
  /** 3번 펫의 펫 장비. 값이 없으면 null */
  readonly pet_3_equipment: SEAPetEquipmentInfo | null;
  /** 3번 펫의 버프 자동스킬. 값이 없으면 null */
  readonly pet_3_auto_skill: SEAPetAutoSkill | null;
  /** 3번 펫의 원더 펫 종류. 값이 없으면 null */
  readonly pet_3_pet_type: string | null;
  /** 3번 펫이 가진 펫 스킬 목록. 값이 없으면 null */
  readonly pet_3_skill: readonly string[] | null;
  /** 3번 펫의 마법의 시간 (싱가포르 시간, 분은 0). 값이 없으면 null */
  readonly pet_3_date_expire: string | null;
  /** 3번 펫의 외형. 값이 없으면 null */
  readonly pet_3_appearance: string | null;
  /** 3번 펫 외형의 아이콘 이미지 URL. 값이 없으면 null */
  readonly pet_3_appearance_icon: string | null;
}

// GET /maplestorysea/v1/character/skill

/**
 * 스킬을 조회할 전직 차수 또는 하이퍼 스킬 종류.
 *
 * - `'0'`: 0차 스킬과 제로 공용 스킬
 * - `'1'`, `'1.5'`, `'2'`, `'2.5'`, `'3'`: 해당 차수의 스킬
 * - `'4'`: 4차 스킬과 제로 알파/베타 스킬
 * - `'hyperpassive'`, `'hyperactive'`: 하이퍼 패시브 스킬, 하이퍼 액티브 스킬
 * - `'5'`, `'6'`: 5차 스킬, 6차 스킬
 */
export type SEASkillGrade =
  | '0'
  | '1'
  | '1.5'
  | '2'
  | '2.5'
  | '3'
  | '4'
  | 'hyperpassive'
  | 'hyperactive'
  | '5'
  | '6';

/** 스킬 조회에 넣는 값. `client.maplestorySEA.character.getSkill()` 의 요청이다. */
export interface SEASkillRequest extends OcidDateRequest {
  /** 전직 차수 또는 하이퍼 스킬 종류. 값마다의 뜻은 {@link SEASkillGrade} 에 있다 */
  readonly character_skill_grade: SEASkillGrade | (string & {});
}

/** 스킬 하나. */
export interface SEASkillInfo {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 현재 레벨의 스킬 효과 */
  readonly skill_effect: string;
  /** 다음 레벨의 스킬 효과. 다음 레벨 효과가 없으면 null */
  readonly skill_effect_next: string | null;
  /** 스킬 아이콘 이미지 URL */
  readonly skill_icon: string;
}

/** 전직 차수별 스킬. `client.maplestorySEA.character.getSkill()` 의 응답이다. */
export interface SEACharacterSkill {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 스킬의 전직 차수. 값이 없으면 null */
  readonly character_skill_grade: string | null;
  /** 스킬 목록 */
  readonly character_skill: readonly SEASkillInfo[];
}

// GET /maplestorysea/v1/character/link-skill

/** 장착 중인 링크 스킬 하나. */
export interface SEALinkSkillInfo {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 현재 레벨의 스킬 효과 */
  readonly skill_effect: string;
  /** 다음 레벨의 스킬 효과. 다음 레벨 효과가 없으면 null */
  readonly skill_effect_next: string | null;
  /** 스킬 아이콘 이미지 URL */
  readonly skill_icon: string;
}

/** 프리셋에 등록한 링크 스킬 또는 내 링크 스킬 하나. 다음 레벨 효과는 오지 않는다. */
export interface SEALinkSkillPresetInfo {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 레벨 */
  readonly skill_level: number;
  /** 현재 레벨의 스킬 효과 */
  readonly skill_effect: string;
  /** 스킬 아이콘 이미지 URL */
  readonly skill_icon: string;
}

/** 링크 스킬. `client.maplestorySEA.character.getLinkSkill()` 의 응답이다. */
export interface SEACharacterLinkSkill {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업. 값이 없으면 null */
  readonly character_class: string | null;
  /** 장착 중인 링크 스킬 목록 */
  readonly character_link_skill: readonly SEALinkSkillInfo[];
  /** 링크 스킬 프리셋 1번의 스킬 목록 */
  readonly character_link_skill_preset_1: readonly SEALinkSkillPresetInfo[];
  /** 링크 스킬 프리셋 2번의 스킬 목록 */
  readonly character_link_skill_preset_2: readonly SEALinkSkillPresetInfo[];
  /** 링크 스킬 프리셋 3번의 스킬 목록 */
  readonly character_link_skill_preset_3: readonly SEALinkSkillPresetInfo[];
  /** 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill: SEALinkSkillPresetInfo | null;
  /** 프리셋 1번의 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill_preset_1: SEALinkSkillPresetInfo | null;
  /** 프리셋 2번의 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill_preset_2: SEALinkSkillPresetInfo | null;
  /** 프리셋 3번의 내 링크 스킬. 값이 없으면 null */
  readonly character_owned_link_skill_preset_3: SEALinkSkillPresetInfo | null;
}

// GET /maplestorysea/v1/character/vmatrix

/** V매트릭스 슬롯 하나와 거기에 장착한 V코어(Node). */
export interface SEAVCoreInfo {
  /** 슬롯 인덱스 (문자열로 오는 숫자) */
  readonly slot_id: string;
  /** 슬롯 레벨 */
  readonly slot_level: number;
  /** V코어 이름. 슬롯에 코어가 없으면 null */
  readonly v_core_name: string | null;
  /** V코어 종류. 슬롯에 코어가 없으면 null */
  readonly v_core_type: string | null;
  /** V코어 레벨 */
  readonly v_core_level: number;
  /** V코어에 해당하는 스킬 이름. 스킬이 없으면 null */
  readonly v_core_skill_1: string | null;
  /** 강화 코어의 두 번째 스킬 이름. 스킬이 없으면 null */
  readonly v_core_skill_2: string | null;
  /** 강화 코어의 세 번째 스킬 이름. 스킬이 없으면 null */
  readonly v_core_skill_3: string | null;
}

/** V매트릭스(5차). `client.maplestorySEA.character.getVMatrix()` 의 응답이다. */
export interface SEACharacterVMatrix {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업. 값이 없으면 null */
  readonly character_class: string | null;
  /** V매트릭스 슬롯과 V코어 목록 */
  readonly character_v_core_equipment: readonly SEAVCoreInfo[];
  /** 남은 매트릭스 강화 포인트. 값이 없으면 null */
  readonly character_v_matrix_remain_slot_upgrade_point: number | null;
}

// GET /maplestorysea/v1/character/hexamatrix

/** HEXA 코어에 연결된 스킬 하나. */
export interface SEAHexaLinkedSkill {
  /** 연결된 HEXA 스킬 이름. 필드 이름은 id지만 스킬 이름이 온다 */
  readonly hexa_skill_id: string;
}

/** HEXA 코어(HEXA Node) 하나. */
export interface SEAHexaCoreInfo {
  /** HEXA 코어 이름 */
  readonly hexa_core_name: string;
  /** HEXA 코어 레벨 */
  readonly hexa_core_level: number;
  /** HEXA 코어 종류 */
  readonly hexa_core_type: string;
  /** 연결된 스킬 목록 */
  readonly linked_skill: readonly SEAHexaLinkedSkill[];
}

/** HEXA 매트릭스(6차)의 HEXA 코어. `client.maplestorySEA.character.getHexaMatrix()` 의 응답이다. */
export interface SEACharacterHexaMatrix {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 장착한 HEXA 코어 목록. HEXA 매트릭스 정보가 없으면 null */
  readonly character_hexa_core_equipment: readonly SEAHexaCoreInfo[] | null;
}

// GET /maplestorysea/v1/character/hexamatrix-stat

/** HEXA 스탯 코어 하나. */
export interface SEAHexaStatCoreInfo {
  /** 슬롯 인덱스 (문자열로 오는 숫자) */
  readonly slot_id: string;
  /** 메인 스탯 이름. 선택한 스탯이 없으면 null */
  readonly main_stat_name: string | null;
  /** 첫 번째 서브 스탯 이름. 선택한 스탯이 없으면 null */
  readonly sub_stat_name_1: string | null;
  /** 두 번째 서브 스탯 이름. 선택한 스탯이 없으면 null */
  readonly sub_stat_name_2: string | null;
  /** 메인 스탯 레벨 */
  readonly main_stat_level: number;
  /** 첫 번째 서브 스탯 레벨 */
  readonly sub_stat_level_1: number;
  /** 두 번째 서브 스탯 레벨 */
  readonly sub_stat_level_2: number;
  /** HEXA 스탯 코어 등급 */
  readonly stat_grade: number;
}

/** HEXA 스탯. `client.maplestorySEA.character.getHexaMatrixStat()` 의 응답이다. */
export interface SEACharacterHexaMatrixStat {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업. 값이 없으면 null */
  readonly character_class: string | null;
  /** HEXA 스탯 코어 I */
  readonly character_hexa_stat_core: readonly SEAHexaStatCoreInfo[];
  /** HEXA 스탯 코어 II. 값이 없으면 null */
  readonly character_hexa_stat_core_2: readonly SEAHexaStatCoreInfo[] | null;
  /** HEXA 스탯 코어 III. 값이 없으면 null */
  readonly character_hexa_stat_core_3: readonly SEAHexaStatCoreInfo[] | null;
  /** 프리셋의 HEXA 스탯 코어 I */
  readonly preset_hexa_stat_core: readonly SEAHexaStatCoreInfo[];
  /** 프리셋의 HEXA 스탯 코어 II. 값이 없으면 null */
  readonly preset_hexa_stat_core_2: readonly SEAHexaStatCoreInfo[] | null;
  /** 프리셋의 HEXA 스탯 코어 III. 값이 없으면 null */
  readonly preset_hexa_stat_core_3: readonly SEAHexaStatCoreInfo[] | null;
}

// GET /maplestorysea/v1/character/dojang

/** 무릉도장 최고 기록. `client.maplestorySEA.character.getDojang()` 의 응답이다. */
export interface SEACharacterDojang {
  /** 조회 기준일 (싱가포르 시간). 일별 데이터라 시와 분은 0이고, 날짜를 생략한 최신 조회에서는 null일 수 있다 */
  readonly date: string | null;
  /** 캐릭터 직업 */
  readonly character_class: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 무릉도장 최고 기록 층수 */
  readonly dojang_best_floor: number;
  /** 무릉도장 최고 기록을 세운 날짜 (싱가포르 시간). 기록이 없으면 null */
  readonly date_dojang_record: string | null;
  /** 최고 기록 층을 클리어하는 데 걸린 시간 (초) */
  readonly dojang_best_time: number;
}
