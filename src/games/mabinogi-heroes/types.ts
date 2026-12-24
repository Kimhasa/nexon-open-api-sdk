import type { Brand } from '../../core/types/branded.js';

/**
 * 마비노기 영웅전 캐릭터 식별자(ocid). `client.mabinogiHeroes.getOcid()` 로 얻는다.
 *
 * 마비노기 영웅전 전용이라 다른 게임의 ocid와 섞어 쓸 수 없다.
 * 게임 콘텐츠 변경으로 값이 바뀔 수 있으므로, 오래 저장해 두고 쓸 때는 주기적으로 다시 조회한다.
 */
export type HeroesOCID = Brand<string, 'HeroesOCID'>;

/** 조회할 캐릭터를 고르는 요청. `client.mabinogiHeroes.character` 의 메서드에 넣는다. */
export interface HeroesOcidRequest {
  /** `client.mabinogiHeroes.getOcid()` 로 얻은 캐릭터 식별자 */
  readonly ocid: HeroesOCID;
}

/** 능력치 한 개. 캐릭터 능력치, 타이틀, 연마, 정령합성, 팔찌 보석이 같은 형태를 쓴다. */
export interface HeroesStatValue {
  /** 능력치 이름 */
  readonly stat_name: string;
  /** 능력치 값 또는 증가량. 숫자가 아닌 문자열로 온다. */
  readonly stat_value: string;
}
