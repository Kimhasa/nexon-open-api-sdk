// GET /heroes/v2/meta/enchant

/** 접두 인챈트인지 접미 인챈트인지. 숫자가 아닌 문자열이다 (`'0'`: 접두 인챈트, `'1'`: 접미 인챈트). */
export type HeroesEnchantType = '0' | '1';

/** 조회할 인챈트를 고르는 요청. `client.mabinogiHeroes.meta.getEnchant()` 에 넣는다. */
export interface HeroesEnchantMetaRequest {
  /** 접두 인챈트면 `'0'`, 접미 인챈트면 `'1'` */
  readonly enchant_type: HeroesEnchantType;
  /** 장비나 스크롤에 표시되는 인챈트 이름 */
  readonly enchant_name: string;
}

/** 인챈트의 등급, 적용 부위, 능력치. `client.mabinogiHeroes.meta.getEnchant()` 의 응답이다. */
export interface HeroesEnchantMeta {
  /** 인챈트 등급. 포털 스펙에는 숫자로 적혀 있지만 실제 응답은 문자열이다 (2026-11-24 실측). */
  readonly enchant_grade: string;
  /** 인챈트할 수 있는 부위 */
  readonly enchant_available_slot_name: readonly string[];
  /** 인챈트 능력치. 능력치 설명이 한 줄씩 담긴다. */
  readonly enchant_stat: readonly string[];
}
