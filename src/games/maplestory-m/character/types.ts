// GET /maplestorym/v1/character/basic

/** 캐릭터 기본 정보. `client.maplestorym.character.getBasic()` 의 응답이다. */
export interface MCharacterBasic {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 월드 이름 */
  readonly world_name: string;
  /** 캐릭터를 만든 일시 (UTC, 한국 시간보다 9시간 늦다). 예: `2023-12-14T08:28:35Z` */
  readonly character_date_create: string;
  /** 마지막으로 접속한 일시 (UTC) */
  readonly character_date_last_login: string;
  /** 마지막으로 접속을 종료한 일시 (UTC) */
  readonly character_date_last_logout: string;
  /**
   * 직업 이름.
   * @deprecated 넥슨이 일정 기간 이후 삭제한다고 안내한 필드다. `character_class` 를 사용한다.
   */
  readonly character_job_name: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 캐릭터 경험치 */
  readonly character_exp: number;
  /** 캐릭터 경험치 비율(%). 문자열로 온다 */
  readonly character_exp_rate: string;
  /** 캐릭터 레벨 */
  readonly character_level: number;
  /**
   * 캐릭터 외형 이미지 주소. 이펙트형 장비를 장착했다면 이펙트를 뺀 외형만 이미지에 나온다.
   *
   * 주소 뒤에 물음표(?)와 쿼리 파라미터를 붙이면 동작, 감정표현, 캔버스 크기를 바꿀 수 있다 (넥슨 안내).
   * 여러 개는 앰퍼샌드(&)로 잇는다. 액션과 감정표현에는 `action=A00.2` 처럼 프레임 번호를 붙일 수 있다.
   * 예: `?action=A00.2&emotion=E00`
   *
   * - `action`: 액션 (A00 ~ A41, 기본값 A00 stand1)
   * - `emotion`: 감정표현 (E00 ~ E24, 기본값 E00)
   * - `wmotion`: 무기 모션 (W00: 무기에 맞는 기본 모션, W01: 한손, W02: 두손, W03: 건, W04: 무기 제외)
   * - `width`, `height`: 캔버스 가로, 세로 크기 (96 ~ 1000)
   * - `x`, `y`: 아바타 발 기준 x축, y축 좌표
   */
  readonly character_image: string;
}

// GET /maplestorym/v1/character/stat

/** 스탯 하나의 이름과 값. `MCharacterStat.stat` 에 담긴다. */
export interface MStat {
  /** 스탯 이름 */
  readonly stat_name: string;
  /** 스탯 값. 문자열로 온다 */
  readonly stat_value: string;
}

/** 캐릭터 스탯. `client.maplestorym.character.getStat()` 의 응답이다. */
export interface MCharacterStat {
  /** 스탯 이름과 값 목록 */
  readonly stat: MStat[];
}

// GET /maplestorym/v1/character/hyper-stat

/** 하이퍼 스탯 한 종류의 레벨과 상승량. `MHyperStatPreset.hyper_stat_info` 에 담긴다. */
export interface MHyperStatInfo {
  /** 스탯 종류 */
  readonly stat_type: string;
  /** 스탯 레벨 */
  readonly stat_level: number;
  /** 스탯 상승량. 문자열로 온다 */
  readonly stat_increase: string;
}

/** 하이퍼 스탯 프리셋 하나. `MCharacterHyperStat.hyper_stat` 에 담긴다. */
export interface MHyperStatPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 이 프리셋의 하이퍼 스탯 목록 */
  readonly hyper_stat_info: MHyperStatInfo[];
}

/** 하이퍼 스탯. `client.maplestorym.character.getHyperStat()` 의 응답이다. */
export interface MCharacterHyperStat {
  /** 보유 프리셋 수 */
  readonly preset_count: number;
  /** 적용 중인 프리셋 번호 */
  readonly use_preset_no: number;
  /** 적용 중인 프리셋의 잔여 하이퍼 스탯 */
  readonly use_preset_remain_hyper_stat: number;
  /** 프리셋별 하이퍼 스탯 */
  readonly hyper_stat: MHyperStatPreset[];
}

// GET /maplestorym/v1/character/guild

/** 캐릭터가 가입한 길드. `client.maplestorym.character.getGuild()` 의 응답이다. */
export interface MCharacterGuild {
  /**
   * 가입한 길드 이름.
   *
   * 길드에 가입하지 않은 캐릭터에 어떤 값이 오는지는 실제 응답으로 확인하지 못했다.
   * `guild_name || '없음'` 처럼 빈 값도 함께 처리하면 안전하다.
   */
  readonly guild_name: string;
}

// GET /maplestorym/v1/character/item-equipment

/** 장비 옵션 하나. 기본 옵션, 추가 옵션, 잠재능력, 에디셔널 잠재능력, 스타포스 추가효과에 함께 쓴다. */
export interface MItemOption {
  /** 옵션 번호 */
  readonly option_no: number;
  /** 옵션 이름 */
  readonly option_name: string;
  /** 옵션 값. 문자열로 온다 */
  readonly option_value: string;
}

/** 장비에 장착한 소울. `MItemEquipment.soul_info` 에 담긴다. */
export interface MSoulInfo {
  /** 소울 이름 */
  readonly soul_name: string;
  /** 소울 옵션 */
  readonly soul_option: string;
}

/** 장비의 문장(엠블렘). `MItemEquipment.emblem_info` 에 담긴다. */
export interface MEmblemInfo {
  /** 문장 이름 */
  readonly emblem_name: string;
  /** 문장 레벨. 포털 스펙에는 문자열로 적혀 있지만 실제 응답은 숫자다 (2026-11-24 실측) */
  readonly emblem_level: number;
  /** 문장 옵션 */
  readonly emblem_option: string;
}

/** 장비 마스터리 레벨과 옵션별 보너스 포인트. `MItemEquipment.mastery_info` 에 담긴다. */
export interface MItemMasteryInfo {
  /** 마스터리 레벨 */
  readonly mastery_level: number;
  /** 마스터리 경험치 */
  readonly mastery_exp: number;
  /** 기본 옵션 보너스 포인트 */
  readonly base_option_point: number;
  /** 잠재 옵션 보너스 포인트 */
  readonly potential_option_point: number;
  /** 추가 옵션 보너스 포인트 */
  readonly additional_option_point: number;
  /** 에디셔널 잠재 옵션 보너스 포인트 */
  readonly additional_potential_option_point: number;
}

/** 장비 한 개. 지금 장착한 장비와 프리셋 장비에 함께 쓴다. */
export interface MItemEquipment {
  /** 아이템 이름 */
  readonly item_name: string;
  /** 아이템 부위 */
  readonly item_equipment_page_name: string;
  /** 아이템 슬롯 위치 */
  readonly item_equipment_slot_name: string;
  /** 아이템 등급 */
  readonly item_grade: string;
  /** 장비 전투력. 값이 없으면 null */
  readonly item_combat_power: number | null;
  /** 스타포스 강화 단계. 문자열로 오며 값이 없으면 null */
  readonly starforce_upgrade: string | null;
  /** 남은 스타포스 확장 수 */
  readonly starforce_remain_count: number;
  /** 스타포스 추가효과. 2026-12-03에 포털 스펙에 추가된 필드이며 실제 응답으로는 아직 확인하지 못했다 */
  readonly starforce_bonus_option?: MItemOption[] | null | undefined;
  /** 착용 가능 레벨 */
  readonly equipment_level: number;
  /** 착용 가능 성별 */
  readonly item_gender: string;
  /** 카르마의 가위를 더 사용할 수 있는 횟수 */
  readonly cuttable_count: number;
  /** 전승 가능 여부. boolean이 아니라 문자열로 온다 */
  readonly transmission_able: string;
  /** 전수 가능 여부. boolean이 아니라 문자열로 온다 */
  readonly todd_able: string;
  /** 추가 옵션 등급 (`"1"`, `"4"`: 파란색, `"2"`: 보라색, `"3"`: 주황색). 추가 옵션이 없으면 null */
  readonly item_additional_option_grade: string | null;
  /** 잠재능력 등급 (`"1"`: 레어, `"2"`: 에픽, `"3"`: 유니크, `"4"`: 레전더리). 잠재능력이 없으면 null */
  readonly item_potential_option_grade: string | null;
  /** 에디셔널 잠재능력 등급 (`"1"`: 레어, `"2"`: 에픽, `"3"`: 유니크, `"4"`: 레전더리). 에디셔널 잠재능력이 없으면 null */
  readonly item_additional_potential_option_grade: string | null;
  /** 아이템 아이콘 주소 */
  readonly item_icon: string;
  /**
   * 기본 옵션. 목록이 아니라 문자열로 온다.
   * @deprecated 넥슨이 향후 제거한다고 안내한 필드다. 같은 내용이 들어 있는 `item_basic_option` 을 사용한다.
   */
  readonly item_option: string;
  /** 기본 옵션 목록 */
  readonly item_basic_option: MItemOption[];
  /** 추가 옵션 목록 */
  readonly item_additional_option: MItemOption[];
  /** 잠재능력 옵션 목록 */
  readonly item_potential_option: MItemOption[];
  /** 에디셔널 잠재능력 옵션 목록 */
  readonly item_additional_potential_option: MItemOption[];
  /** 소울 장착 여부 (`"0"`: 미장착, `"1"`: 장착) */
  readonly soul_equipment_flag: string;
  /** 장착한 소울. 소울이 없으면 null */
  readonly soul_info: MSoulInfo | null;
  /** 장비의 문장(엠블렘). 문장이 없으면 null */
  readonly emblem_info: MEmblemInfo | null;
  /** 프리스타일 쿠폰 적용 여부 (`"0"`: 미적용, `"1"`: 적용). 프리셋 장비에서는 null이 올 수 있다 (2026-11-24 실측) */
  readonly freestyle_coupon_flag?: string | null | undefined;
  /** 마스터리 정보. 값이 없으면 null */
  readonly mastery_info?: MItemMasteryInfo | null | undefined;
}

/** 장비 프리셋 하나. `MCharacterItemEquipment.equipment_preset` 에 담긴다. */
export interface MEquipmentPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 이 프리셋의 장비 목록 */
  readonly item_equipment: MItemEquipment[];
  /** 소울 세트 옵션. 세트 효과가 없는 프리셋이면 null (2026-11-24 실측) */
  readonly soul_set_option: string | null;
}

/** 장착 장비(캐시 아이템 제외). `client.maplestorym.character.getItemEquipment()` 의 응답이다. */
export interface MCharacterItemEquipment {
  /** 직업 이름 */
  readonly character_class: string;
  /** 적용 중인 프리셋 번호 */
  readonly use_preset_no: number;
  /** 지금 장착한 장비 목록 */
  readonly item_equipment: MItemEquipment[];
  /** 적용 중인 소울 세트 옵션 */
  readonly soul_set_option: string;
  /** 프리셋별 장비 목록 */
  readonly equipment_preset: MEquipmentPreset[];
}

// GET /maplestorym/v1/character/cashitem-equipment

/** 캐시 아이템 옵션 하나. `MCashItemEquipmentItem.cash_item_option` 에 담긴다. */
export interface MCashItemOption {
  /** 옵션 이름 */
  readonly option_name: string;
  /** 옵션 값. 문자열로 온다 */
  readonly option_value: string;
}

/** 컬러링프리즘으로 바꾼 색상. 캐릭터와 안드로이드의 캐시 아이템에 담긴다. */
export interface MCashItemColoringPrism {
  /** 컬러링프리즘을 적용한 색상 범위 */
  readonly color_range: string;
  /** 색조 */
  readonly hue: number;
  /** 채도 */
  readonly saturation: number;
  /** 명도 */
  readonly value: number;
}

/** 캐시 아이템(코디) 한 개. 지금 장착한 코디와 프리셋 코디에 함께 쓴다. */
export interface MCashItemEquipmentItem {
  /** 캐시 아이템 부위 */
  readonly cash_item_equipment_page_name: string;
  /** 캐시 아이템 슬롯 위치 */
  readonly cash_item_equipment_slot_name: string;
  /** 캐시 아이템 이름 */
  readonly cash_item_name: string;
  /** 캐시 아이템 아이콘 주소. 컬러링프리즘 효과는 반영되지 않는다 */
  readonly cash_item_icon: string;
  /** 신비의 모루로 입힌 외형 아이템 이름. 모루를 적용하지 않았으면 null */
  readonly miracle_anvil_item_name: string | null;
  /** 신비의 모루로 입힌 외형 아이템 아이콘 주소. 컬러링프리즘 효과는 반영되지 않는다. 모루를 적용하지 않았으면 null */
  readonly miracle_anvil_item_icon: string | null;
  /** 캐시 아이템 설명 */
  readonly cash_item_description: string;
  /** 장착 가능 성별. 포털 스펙에는 숫자로 적혀 있지만 실제 응답은 문자열이다 (2026-11-24 실측) */
  readonly cash_item_gender: string;
  /** 캐시 아이템 옵션 목록 */
  readonly cash_item_option: MCashItemOption[];
  /** 캐시 아이템 유효 기간 (UTC). 무제한이면 null */
  readonly date_expire: string | null;
  /** 캐시 아이템 옵션 유효 기간 (UTC). 무제한이면 null */
  readonly date_option_expire: string | null;
  /** 캐시 아이템 라벨. 라벨이 없으면 null */
  readonly cash_item_label: string | null;
  /** 컬러링프리즘 정보. 컬러링프리즘을 적용하지 않았으면 null */
  readonly cash_item_coloring_prism: MCashItemColoringPrism | null;
  /** 프리스타일 쿠폰 적용 여부 (`"0"`: 미적용, `"1"`: 적용) */
  readonly freestyle_coupon_flag?: string | undefined;
}

/** 코디 프리셋 하나. `MCharacterCashItemEquipment.cash_equipment_preset` 에 담긴다. */
export interface MCashEquipmentPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 이 프리셋의 코디 목록 */
  readonly cash_item_equipment: MCashItemEquipmentItem[];
}

/** 엔젤릭버스터 드레스 업 모드의 코디 프리셋 하나. `MCharacterCashItemEquipment.additional_cash_equipment_preset` 에 담긴다. */
export interface MAdditionalCashEquipmentPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 이 프리셋의 드레스 업 모드 코디 목록 */
  readonly additional_cash_item_equipment: MCashItemEquipmentItem[];
}

/** 장착 캐시 아이템(코디). `client.maplestorym.character.getCashItemEquipment()` 의 응답이다. */
export interface MCharacterCashItemEquipment {
  /** 직업 이름 */
  readonly character_class: string;
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 적용 중인 코디 프리셋 번호 */
  readonly use_preset_no: number;
  /** 적용 중인 드레스 업 모드 코디 프리셋 번호 */
  readonly use_additional_preset_no: number;
  /** 캐릭터 외형 모드 (`"0"`, `"3"`: 일반 모드, `"1"`, `"4"`: 엔젤릭버스터의 드레스 업 모드) */
  readonly character_look_mode: string;
  /** 지금 장착한 코디 목록 */
  readonly cash_item_equipment: MCashItemEquipmentItem[];
  /** 엔젤릭버스터가 드레스 업 모드에 장착한 코디 목록 */
  readonly additional_cash_item_equipment: MCashItemEquipmentItem[];
  /** 프리셋별 코디 목록 */
  readonly cash_equipment_preset: MCashEquipmentPreset[];
  /** 프리셋별 드레스 업 모드 코디 목록 */
  readonly additional_cash_equipment_preset: MAdditionalCashEquipmentPreset[];
}

// GET /maplestorym/v1/character/symbol

/** 심볼 하나. 아케인심볼과 어센틱심볼에 함께 쓴다. */
export interface MSymbolInfo {
  /** 심볼 이름 */
  readonly symbol_name: string;
  /** 심볼 아이콘 주소 */
  readonly symbol_icon: string;
  /** 심볼 레벨 */
  readonly symbol_level: number;
  /** 심볼 성장치 */
  readonly symbol_growth_value: number;
  /** 심볼 옵션 */
  readonly symbol_option: string;
}

/** 장착 심볼(아케인심볼, 어센틱심볼). `client.maplestorym.character.getSymbol()` 의 응답이다. */
export interface MCharacterSymbolEquipment {
  /** 직업 이름 */
  readonly character_class: string;
  /** 장착한 아케인심볼 목록 */
  readonly arcane_symbol: MSymbolInfo[];
  /** 장착한 어센틱심볼 목록 */
  readonly authentic_symbol: MSymbolInfo[];
}

// GET /maplestorym/v1/character/set-effect

/** 세트 효과 하나. `MCharacterSetEffect.set_info` 에 담긴다. */
export interface MSetInfo {
  /** 세트 이름 */
  readonly set_name: string;
  /** 착용 중인 세트 아이템 수 */
  readonly set_count: number;
  /** 세트 옵션 */
  readonly set_option: string;
}

/** 적용 중인 세트 효과. `client.maplestorym.character.getSetEffect()` 의 응답이다. */
export interface MCharacterSetEffect {
  /** 적용 중인 세트 효과 목록 */
  readonly set_info: MSetInfo[];
}

// GET /maplestorym/v1/character/android-equipment

/** 안드로이드가 장착한 캐시 아이템 한 개. `MAndroidEquipmentInfo.android_cash_item_equipment` 에 담긴다. */
export interface MAndroidCashItem {
  /** 캐시 아이템 부위 */
  readonly cash_item_equipment_page_name: string;
  /** 캐시 아이템 슬롯 위치 */
  readonly cash_item_equipment_slot_name: string;
  /** 캐시 아이템 이름 */
  readonly cash_item_name: string;
  /** 캐시 아이템 아이콘 주소 */
  readonly cash_item_icon: string;
  /** 캐시 아이템 설명 */
  readonly cash_item_description: string;
  /** 장착 가능 성별. 포털 스펙에 적힌 이름이지만 실제 응답에는 없다 (2026-11-24 실측). `cash_item_gender` 를 읽는다 */
  readonly android_item_gender?: string | undefined;
  /** 장착 가능 성별. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `android_item_gender` 로 적혀 있다 */
  readonly cash_item_gender?: string | undefined;
  /** 캐시 아이템 라벨. 라벨이 없으면 null */
  readonly cash_item_label: string | null;
  /** 컬러링프리즘 정보. 컬러링프리즘을 적용하지 않았으면 null */
  readonly cash_item_coloring_prism: MCashItemColoringPrism | null;
  /** 프리스타일 쿠폰 적용 여부 (`"0"`: 미적용, `"1"`: 적용) */
  readonly freestyle_coupon_flag?: string | undefined;
}

/** 안드로이드 하나. 지금 장착한 안드로이드와 프리셋 안드로이드에 함께 쓴다. */
export interface MAndroidEquipmentInfo {
  /** 안드로이드 이름 */
  readonly android_name: string;
  /** 안드로이드 닉네임. 닉네임을 정하지 않았으면 null (2026-11-24 실측) */
  readonly android_nickname: string | null;
  /** 안드로이드 아이콘 주소 */
  readonly android_icon: string;
  /** 안드로이드 설명 */
  readonly android_description: string;
  /** 안드로이드 등급 */
  readonly android_grade: string;
  /** 안드로이드 성별 */
  readonly android_gender: string;
  /** 비인간형 안드로이드 여부 (`"0"`: 인간형, `"1"`: 비인간형) */
  readonly android_non_humanoid_flag: string;
  /** 창고 기능 이용 가능 여부 (`"0"`: 불가, `"1"`: 가능) */
  readonly android_warehouse_usable_flag: string;
  /** 이어센서 클립 적용 여부 (`"0"`: 미적용, `"1"`: 적용) */
  readonly android_ear_sensor_clip_flag: string;
  /** 안드로이드가 장착한 캐시 아이템 목록 */
  readonly android_cash_item_equipment: MAndroidCashItem[];
}

/** 기계 심장 한 개. 지금 장착한 기계 심장과 프리셋 기계 심장에 함께 쓴다. */
export interface MHeartEquipment {
  /** 기계 심장 이름 */
  readonly heart_name: string;
  /** 기계 심장 아이콘 주소 */
  readonly heart_icon: string;
  /** 기계 심장 설명 */
  readonly heart_description: string;
  /** 추가 옵션 등급 (`"1"`, `"4"`: 파란색, `"2"`: 보라색, `"3"`: 주황색) */
  readonly item_additional_option_grade: string;
  /** 잠재능력 등급 (`"1"`: 레어, `"2"`: 에픽, `"3"`: 유니크) */
  readonly item_potential_option_grade: string;
  /** 추가 옵션 목록 */
  readonly item_additional_option: MItemOption[];
  /** 잠재능력 옵션 목록 */
  readonly item_potential_option: MItemOption[];
}

/** 안드로이드와 기계 심장 프리셋 하나. `MCharacterAndroidEquipment.android_heart_equipment_preset` 에 담긴다. */
export interface MAndroidHeartPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 이 프리셋의 안드로이드 */
  readonly android_equipment: MAndroidEquipmentInfo;
  /** 이 프리셋의 기계 심장 */
  readonly heart_equipment: MHeartEquipment;
}

/** 장착 안드로이드와 기계 심장. `client.maplestorym.character.getAndroidEquipment()` 의 응답이다. */
export interface MCharacterAndroidEquipment {
  /** 적용 중인 프리셋 번호 */
  readonly use_preset_no: number;
  /** 지금 장착한 안드로이드 */
  readonly android_equipment: MAndroidEquipmentInfo;
  /** 지금 장착한 기계 심장 */
  readonly heart_equipment: MHeartEquipment;
  /** 프리셋별 안드로이드와 기계 심장 */
  readonly android_heart_equipment_preset: MAndroidHeartPreset[];
}

// GET /maplestorym/v1/character/jewel

/** 쥬얼 하나. `MJewelEquipmentPage.jewel_info` 에 담긴다. */
export interface MJewelInfo {
  /** 쥬얼을 장착한 슬롯 번호 */
  readonly slot_no: number;
  /** 쥬얼 이름 */
  readonly jewel_name: string;
  /** 쥬얼 등급 */
  readonly jewel_grade: string;
  /** 쥬얼 색상 */
  readonly jewel_color: string;
  /** 쥬얼 옵션 */
  readonly jewel_option: string;
  /** 쥬얼 아이콘 주소 */
  readonly jewel_icon: string;
}

/** 쥬얼 페이지 하나. `MCharacterJewel.jewel_equipment` 에 담긴다. */
export interface MJewelEquipmentPage {
  /** 쥬얼 페이지 번호 */
  readonly jewel_page_no: number;
  /** 이 페이지에 장착한 쥬얼 목록 */
  readonly jewel_info: MJewelInfo[];
}

/** 장착 쥬얼. `client.maplestorym.character.getJewel()` 의 응답이다. */
export interface MCharacterJewel {
  /** 적용 중인 쥬얼 페이지 번호 */
  readonly use_jewel_page_no: number;
  /** 적용 중인 쥬얼 세트 옵션. 세트 효과가 없으면 null (2026-11-24 실측) */
  readonly use_jewel_set_option: string | null;
  /** 페이지별 장착 쥬얼 */
  readonly jewel_equipment: MJewelEquipmentPage[];
}

// GET /maplestorym/v1/character/beauty-equipment

/** 헤어 이름과 염색 정보. `MCharacterBeautyEquipment` 의 일반 모드와 드레스 업 모드 헤어에 함께 쓴다. */
export interface MHairInfo {
  /** 헤어 이름. 값이 없으면 null */
  readonly hair_name: string | null;
  /** 헤어 베이스 컬러. 값이 없으면 null */
  readonly base_color: string | null;
  /** 헤어 믹스 컬러. 믹스 컬러가 없으면 null */
  readonly mix_color: string | null;
  /** 헤어 믹스 컬러의 염색 비율. 문자열로 오며 값이 없으면 null */
  readonly mix_rate: string | null;
  /** 프리스타일 쿠폰 적용 여부 (`"0"`: 미적용, `"1"`: 적용). 값이 없으면 null */
  readonly freestyle_coupon_flag?: string | null | undefined;
}

/** 성형 이름과 염색 정보. `MCharacterBeautyEquipment` 의 일반 모드와 드레스 업 모드 성형에 함께 쓴다. */
export interface MFaceInfo {
  /** 성형 이름. 값이 없으면 null */
  readonly face_name: string | null;
  /** 성형 베이스 컬러. 값이 없으면 null */
  readonly base_color: string | null;
  /** 성형 믹스 컬러. 믹스 컬러가 없으면 null */
  readonly mix_color: string | null;
  /** 성형 믹스 컬러의 염색 비율. 문자열로 오며 값이 없으면 null */
  readonly mix_rate: string | null;
  /** 프리스타일 쿠폰 적용 여부 (`"0"`: 미적용, `"1"`: 적용). 값이 없으면 null */
  readonly freestyle_coupon_flag?: string | null | undefined;
}

/** 헤어, 성형, 피부. `client.maplestorym.character.getBeautyEquipment()` 의 응답이다. */
export interface MCharacterBeautyEquipment {
  /** 캐릭터 성별 */
  readonly character_gender: string;
  /** 직업 이름 */
  readonly character_class: string;
  /** 헤어 정보. 엔젤릭버스터는 일반 모드의 헤어다 */
  readonly character_hair: MHairInfo;
  /** 성형 정보. 엔젤릭버스터는 일반 모드의 성형이다 */
  readonly character_face: MFaceInfo;
  /** 피부 이름. 엔젤릭버스터는 일반 모드의 피부다 */
  readonly character_skin_name: string;
  /** 엔젤릭버스터가 드레스 업 모드에 적용 중인 헤어 정보 */
  readonly additional_character_hair: MHairInfo;
  /** 엔젤릭버스터가 드레스 업 모드에 적용 중인 성형 정보 */
  readonly additional_character_face: MFaceInfo;
  /** 엔젤릭버스터가 드레스 업 모드에 적용 중인 피부 이름. 드레스 업 외형 정보가 없으면 null */
  readonly additional_character_skin_name: string | null;
}

// GET /maplestorym/v1/character/pet-equipment

/** 창작 펫 세트 효과 하나. `MCharacterPetEquipment.pet_set_option` 에 담긴다. */
export interface MPetSetOption {
  /** 세트 옵션 이름 */
  readonly set_name: string;
  /** 세트 개수 */
  readonly set_count: number;
  /** 세트 옵션 */
  readonly set_option: string;
}

/** 장착 펫(최대 3마리). `client.maplestorym.character.getPetEquipment()` 의 응답이다. */
export interface MCharacterPetEquipment {
  /** 펫1 이름. 펫을 장착하지 않았으면 null */
  readonly pet_1_name: string | null;
  /** 펫1의 원더 펫 종류. 값이 없으면 null */
  readonly pet_1_pet_type: string | null;
  /** 펫1의 마법의 시간 만료 일시 (UTC). 값이 없으면 null */
  readonly pet_1_date_expire: string | null;
  /** 펫1 아이콘 주소. 펫을 장착하지 않았으면 null */
  readonly pet_1_icon: string | null;
  /** 펫1의 월드 공유 펫 여부 (`"0"`: 일반 펫, `"1"`: 월드 공유 펫). 2026-12-03에 포털 스펙에 추가된 필드이며 실제 응답으로는 아직 확인하지 못했다 */
  readonly pet_1_world_share?: string | null | undefined;
  /** 펫2 이름. 펫을 장착하지 않았으면 null */
  readonly pet_2_name: string | null;
  /** 펫2의 원더 펫 종류. 값이 없으면 null */
  readonly pet_2_pet_type: string | null;
  /** 펫2의 마법의 시간 만료 일시 (UTC). 값이 없으면 null */
  readonly pet_2_date_expire: string | null;
  /** 펫2 아이콘 주소. 펫을 장착하지 않았으면 null */
  readonly pet_2_icon: string | null;
  /** 펫2의 월드 공유 펫 여부 (`"0"`: 일반 펫, `"1"`: 월드 공유 펫). 2026-12-03에 포털 스펙에 추가된 필드이며 실제 응답으로는 아직 확인하지 못했다 */
  readonly pet_2_world_share?: string | null | undefined;
  /** 펫3 이름. 펫을 장착하지 않았으면 null */
  readonly pet_3_name: string | null;
  /** 펫3의 원더 펫 종류. 값이 없으면 null */
  readonly pet_3_pet_type: string | null;
  /** 펫3의 마법의 시간 만료 일시 (UTC). 값이 없으면 null */
  readonly pet_3_date_expire: string | null;
  /** 펫3 아이콘 주소. 펫을 장착하지 않았으면 null */
  readonly pet_3_icon: string | null;
  /** 펫3의 월드 공유 펫 여부 (`"0"`: 일반 펫, `"1"`: 월드 공유 펫). 2026-12-03에 포털 스펙에 추가된 필드이며 실제 응답으로는 아직 확인하지 못했다 */
  readonly pet_3_world_share?: string | null | undefined;
  /** 창작 펫 세트 효과 목록 */
  readonly pet_set_option: MPetSetOption[];
}

// GET /maplestorym/v1/character/skill-equipment

/** 장착 스킬 하나. `MSkillInfo.equipment_skill` 에 담긴다. */
export interface MEquipmentSkill {
  /** 현재 사용 중인 스킬 모드 */
  readonly skill_mode: number;
  /** 이 스킬을 장착한 스킬 세팅. 포털 스펙에는 문자열로 적혀 있지만 실제 응답은 숫자다 (2026-11-24 실측) */
  readonly equipment_skill_set: number;
  /** 스킬을 장착한 슬롯 인덱스. 문자열로 온다 */
  readonly slot_id: string;
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 아이콘 주소 */
  readonly skill_icon: string;
  /** 스킬 타입. 값이 없으면 null */
  readonly skill_type: string | null;
  /** 스킬 차수. 스킬 프리셋이면 차수 대신 프리셋 번호가 온다. 값이 없으면 null */
  readonly skill_grade: string | null;
  /** 추가 기능 활성화 여부. boolean이 아니라 문자열로 온다. 값이 없으면 null */
  readonly add_feature_flag: string | null;
}

/** 스킬 프리셋 하나. `MSkillInfo.preset` 에 담긴다. */
export interface MSkillPreset {
  /** 스킬 프리셋 번호 */
  readonly preset_slot_no: number;
  /** 1번 슬롯에 등록한 스킬 이름 */
  readonly skill_name_1: string;
  /** 1번 슬롯에 등록한 스킬 아이콘 주소 */
  readonly skill_icon_1: string;
  /** 2번 슬롯에 등록한 스킬 이름 */
  readonly skill_name_2: string;
  /** 2번 슬롯에 등록한 스킬 아이콘 주소 */
  readonly skill_icon_2: string;
  /** 3번 슬롯에 등록한 스킬 이름. 슬롯이 비어 있으면 null */
  readonly skill_name_3: string | null;
  /** 3번 슬롯에 등록한 스킬 아이콘 주소. 슬롯이 비어 있으면 null */
  readonly skill_icon_3: string | null;
  /** 4번 슬롯에 등록한 스킬 이름. 슬롯이 비어 있으면 null */
  readonly skill_name_4: string | null;
  /** 4번 슬롯에 등록한 스킬 아이콘 주소. 슬롯이 비어 있으면 null */
  readonly skill_icon_4: string | null;
  /** 스킬 프리셋의 커맨드 ON 활성화 여부. boolean이 아니라 문자열로 온다 */
  readonly preset_command_flag: string;
}

/** 팬텀이 탤런트 오브 팬텀시프로 장착한 스킬 하나. `MSkillInfo.steal_skill` 에 담긴다. */
export interface MStealSkill {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 아이콘 주소 */
  readonly skill_icon: string;
  /** 스킬 슬롯 정보 */
  readonly skill_slot: string;
}

/** 시아의 스텔라 메모라이즈에 등록한 스킬 하나. `MSkillInfo.stella_memorize` 에 담긴다. */
export interface MStellaMemorize {
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 아이콘 주소 */
  readonly skill_icon: string;
  /**
   * 이 스킬을 장착한 스킬 세팅.
   *
   * 포털 스펙을 따라 문자열로 두었다. `MEquipmentSkill` 의 같은 이름 필드는 실제 응답에서 숫자였다 (2026-11-24 실측).
   */
  readonly equipment_skill_set: string;
}

/** 장착 스킬, 스킬 프리셋, 직업 전용 스킬. `MCharacterSkillEquipment.skill` 에 담긴다. */
export interface MSkillInfo {
  /** 장착한 스킬 목록 */
  readonly equipment_skill: MEquipmentSkill[];
  /** 스킬 프리셋 목록 */
  readonly preset: MSkillPreset[];
  /** 팬텀이 탤런트 오브 팬텀시프로 장착한 스킬 목록 */
  readonly steal_skill: MStealSkill[];
  /** 시아의 스텔라 메모라이즈에 등록한 스킬 목록 */
  readonly stella_memorize: MStellaMemorize[];
}

/** 장착 스킬. `client.maplestorym.character.getSkillEquipment()` 의 응답이다. */
export interface MCharacterSkillEquipment {
  /** 직업 이름 */
  readonly character_class: string;
  /** 장착 스킬, 스킬 프리셋, 직업 전용 스킬 */
  readonly skill: MSkillInfo;
}

// GET /maplestorym/v1/character/link-skill

/** 링크 스킬 하나. `MLinkSkillPreset.link_skill_info` 에 담긴다. */
export interface MLinkSkillInfo {
  /** 링크 스킬 이름 */
  readonly skill_name: string;
  /** 링크 스킬 레벨. 포털 스펙에는 문자열로 적혀 있지만 실제 응답은 숫자다 (2026-11-24 실측) */
  readonly skill_level: number;
  /** 링크 스킬 설명 */
  readonly skill_description: string;
  /** 현재 레벨의 스킬 효과 */
  readonly skill_effect: string;
  /** 다음 레벨의 스킬 효과 */
  readonly skill_effect_next: string;
  /** 링크 스킬 아이콘 주소 */
  readonly skill_icon: string;
}

/** 링크 스킬 프리셋 하나. `MCharacterLinkSkill.link_skill` 에 담긴다. */
export interface MLinkSkillPreset {
  /** 프리셋 번호 */
  readonly preset_no: number;
  /** 이 프리셋의 링크 스킬 목록 */
  readonly link_skill_info: MLinkSkillInfo[];
}

/** 장착 링크 스킬. `client.maplestorym.character.getLinkSkill()` 의 응답이다. */
export interface MCharacterLinkSkill {
  /** 적용 중인 프리셋 번호. 포털 스펙에 적힌 이름이지만 실제 응답에는 없다 (2026-11-24 실측). `use_prest_no` 를 읽는다 */
  readonly use_preset_no?: number | undefined;
  /** 적용 중인 프리셋 번호. 실제 응답에 오는 이름이다 (2026-11-24 실측). 포털 스펙에는 `use_preset_no` 로 적혀 있다 */
  readonly use_prest_no?: number | undefined;
  /** 프리셋별 링크 스킬 */
  readonly link_skill: MLinkSkillPreset[];
}

// GET /maplestorym/v1/character/vmatrix

/** V코어 하나. `MCharacterVMatrix.character_v_core_equipment` 에 담긴다. */
export interface MVCoreEquipment {
  /**
   * 슬롯 인덱스.
   * @deprecated 현재 포털 스펙에서 제거된 필드다.
   */
  readonly slot_id?: string | undefined;
  /**
   * 슬롯 레벨.
   * @deprecated 현재 포털 스펙에서 제거된 필드다.
   */
  readonly slot_level?: number | undefined;
  /**
   * 코어 이름.
   * @deprecated 현재 포털 스펙에서 제거된 필드다.
   */
  readonly vcore_name?: string | undefined;
  /** 코어 타입 */
  readonly vcore_type: string;
  /** 코어 레벨 */
  readonly vcore_level: number;
  /**
   * 코어에 해당하는 스킬 이름.
   * @deprecated 현재 포털 스펙에서 제거된 필드다. `vcore_skill_name1` 을 사용한다.
   */
  readonly vcore_skill_name_1?: string | undefined;
  /**
   * 강화 코어의 두 번째 스킬 이름.
   * @deprecated 현재 포털 스펙에서 제거된 필드다. `vcore_skill_name2` 를 사용한다.
   */
  readonly vcore_skill_name_2?: string | undefined;
  /**
   * 강화 코어의 세 번째 스킬 이름.
   * @deprecated 현재 포털 스펙에서 제거된 필드다. `vcore_skill_name3` 을 사용한다.
   */
  readonly vcore_skill_name_3?: string | undefined;
  /** 코어 점수 */
  readonly vcore_score?: number | undefined;
  /** 코어의 첫 번째 스킬 이름 */
  readonly vcore_skill_name1?: string | undefined;
  /** 코어의 두 번째 스킬 이름. 두 번째 스킬이 없으면 null */
  readonly vcore_skill_name2?: string | null | undefined;
  /** 코어의 세 번째 스킬 이름. 세 번째 스킬이 없으면 null */
  readonly vcore_skill_name3?: string | null | undefined;
  /** 코어의 네 번째 스킬 이름. 네 번째 스킬이 없으면 null */
  readonly vcore_skill_name4?: string | null | undefined;
  /** 기간제 코어 여부 (`"0"`: 영구, `"1"`: 기간제) */
  readonly vcore_expire_flag?: string | undefined;
  /** 기간제 코어의 만료 일시 (UTC). 영구 코어는 null */
  readonly vcore_expire_date?: string | null | undefined;
  /** 코어 장착 여부 (`"0"`: 미장착, `"1"`: 장착) */
  readonly vcore_equipment_flag?: string | undefined;
}

/** V매트릭스. `client.maplestorym.character.getVMatrix()` 의 응답이다. */
export interface MCharacterVMatrix {
  /** 직업 이름 */
  readonly character_class: string;
  /** V코어 목록. 장착한 코어인지는 `vcore_equipment_flag` 로 구분한다 */
  readonly character_v_core_equipment: MVCoreEquipment[];
  /** V매트릭스 합산 점수 */
  readonly vmatrix_total_score?: number | undefined;
}

// GET /maplestorym/v1/character/hexamatrix-skill

/** HEXA매트릭스 스킬 하나. `MCharacterHexaMatrixSkill.hexamatrix_skill` 에 담긴다. */
export interface MHexaMatrixSkillInfo {
  /** 슬롯 번호 */
  readonly slot_no: number;
  /** 슬롯 레벨 */
  readonly slot_level: number;
  /** 스킬 타입 */
  readonly skill_type: string;
  /** 스킬 이름 */
  readonly skill_name: string;
  /** 스킬 설명 */
  readonly skill_description: string;
  /** 스킬 아이콘 주소 */
  readonly skill_icon: string;
  /** 코어 점수 */
  readonly skill_score?: number | undefined;
}

/** HEXA매트릭스 스킬. `client.maplestorym.character.getHexaMatrixSkill()` 의 응답이다. */
export interface MCharacterHexaMatrixSkill {
  /** 직업 이름 */
  readonly character_class: string;
  /** HEXA매트릭스 스킬 목록 */
  readonly hexamatrix_skill: MHexaMatrixSkillInfo[];
  /** HEXA매트릭스 합산 점수 */
  readonly hexamatrix_total_score?: number | undefined;
}

// GET /maplestorym/v1/character/hexamatrix-stat

/** HEXA 스탯 페이지 하나. `MHexaStatCore.stat_info` 에 담긴다. */
export interface MHexaStatInfo {
  /** 스탯 코어 페이지 번호 */
  readonly page_no: number;
  /** 페이지 활성화 여부. boolean이 아니라 문자열로 온다 */
  readonly activate_flag: string;
  /** 메인 스탯 */
  readonly main_stat: string;
  /** 메인 스탯 강화 레벨 */
  readonly main_stat_level: number;
  /** 첫 번째 서브 스탯 */
  readonly sub_1_stat: string;
  /** 첫 번째 서브 스탯 강화 레벨 */
  readonly sub_1_stat_level: number;
  /** 두 번째 서브 스탯 */
  readonly sub_2_stat: string;
  /** 두 번째 서브 스탯 강화 레벨 */
  readonly sub_2_stat_level: number;
}

/** HEXA 스탯 코어 하나. `MCharacterHexaMatrixStat.hexamatrix_stat` 에 담긴다. */
export interface MHexaStatCore {
  /** 스탯 코어 슬롯 */
  readonly stat_core_slot: number;
  /** 페이지별 메인 스탯과 서브 스탯 */
  readonly stat_info: MHexaStatInfo[];
}

/** HEXA매트릭스의 HEXA 스탯. `client.maplestorym.character.getHexaMatrixStat()` 의 응답이다. */
export interface MCharacterHexaMatrixStat {
  /** 직업 이름 */
  readonly character_class: string;
  /** 스탯 코어별 HEXA 스탯 */
  readonly hexamatrix_stat: MHexaStatCore[];
}
