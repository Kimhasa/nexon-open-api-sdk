import type { Brand } from '../../core/types/branded.js';

/**
 * 퍼스트 디센던트 계정 식별자(ouid).
 *
 * `client.firstDescendant.getOuid()` 에 닉네임을 넣어 받는다.
 * 게임 콘텐츠 변경으로 값이 바뀔 수 있으므로 오래 보관한 ouid는 주기적으로 다시 조회한다.
 */
export type TfdOuid = Brand<string, 'TfdOuid'>;

/** 도감과 장비 옵션의 이름을 받을 수 있는 언어 코드 목록. 대소문자를 구분한다. */
export const TFD_LANGUAGE_CODES = [
  'ko',
  'en',
  'de',
  'fr',
  'ja',
  'zh-CN',
  'zh-TW',
  'it',
  'pl',
  'pt',
  'ru',
  'es',
] as const;

/** 도감과 장비 옵션의 이름을 받을 언어 코드. */
export type TfdLanguageCode = (typeof TFD_LANGUAGE_CODES)[number];

/** 리더보드에서 고를 수 있는 플랫폼 목록. `All` 은 모든 플랫폼이다. */
export const TFD_PLATFORM_TYPES = ['All', 'Pc', 'PlayStation', 'Xbox'] as const;

/** 리더보드에서 고르는 플랫폼. */
export type TfdPlatformType = (typeof TFD_PLATFORM_TYPES)[number];
