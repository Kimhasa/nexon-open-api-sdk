import type { MabinogiOCID } from '../types.js';

/**
 * 던전 보상 내역을 찾는 요청. `client.mabinogi.dungeon` 의 메서드에 넣는다.
 *
 * `date` 와 `cursor` 중 하나 이상은 반드시 넣어야 한다.
 */
export interface MabinogiDungeonRewardRequest {
  /** `client.mabinogi.character.getList()` 로 얻은 캐릭터 식별자 */
  readonly ocid: MabinogiOCID;
  /** 한 페이지에 받을 결과 개수 (10~1000) */
  readonly count: number;
  /** 조회 기준일 (KST, `YYYY-MM-DD`). 2026-12-10 데이터부터 조회할 수 있다. */
  readonly date?: string | undefined;
  /** 다음 페이지를 열 때 넣는 값. 이전 응답의 `next_cursor` 를 그대로 넣는다. */
  readonly cursor?: string | undefined;
}

// GET /mabinogi/v1/history/dungeon-reward

/** 개인 보상으로 얻은 아이템 한 종류 */
export interface MabinogiDungeonRewardItem {
  /** 보상 아이템 종류 */
  readonly item_type: string;
  /** 보상 아이템 이름. 새로 추가된 아이템은 일정 기간 동안 `"Unknown"` 으로 나올 수 있다. */
  readonly item_name: string;
  /** 보상 아이템 수량 */
  readonly item_count: number;
}

/** 던전 개인 보상을 얻은 내역 한 건 */
export interface MabinogiDungeonRewardEntry {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 서버 이름 */
  readonly world_name: string;
  /** 보상을 얻은 시각 (KST, 예: `"2026-10-27T12:34:56.000+09:00"`) */
  readonly date_create: string;
  /** 던전 이름 */
  readonly dungeon_name: string;
  /** 던전 난이도(단계) */
  readonly dungeon_difficulty: string;
  /** 얻은 아이템 목록 */
  readonly reward_info: readonly MabinogiDungeonRewardItem[];
}

/** 던전 개인 보상 내역 한 페이지. `client.mabinogi.dungeon.listRewards()` 의 응답이다. */
export interface MabinogiDungeonReward {
  /** 결과 건수 */
  readonly count: number;
  /** 다음 페이지를 열 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
  /** 던전 개인 보상 내역 */
  readonly dungeon_reward_history: readonly MabinogiDungeonRewardEntry[];
}

// GET /mabinogi/v1/history/dungeon-shared-reward

/** 공용 상자 분배로 보상을 얻은 내역 한 건. 개인 보상과 달리 아이템 하나가 한 건이다. */
export interface MabinogiDungeonSharedRewardEntry {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 서버 이름 */
  readonly world_name: string;
  /** 보상을 얻은 시각 (KST, 예: `"2026-10-27T12:34:56.000+09:00"`) */
  readonly date_create: string;
  /** 던전 이름 */
  readonly dungeon_name: string;
  /** 던전 난이도(단계) */
  readonly dungeon_difficulty: string;
  /** 보상 아이템 이름. 새로 추가된 아이템은 일정 기간 동안 `"Unknown"` 으로 나올 수 있다. */
  readonly item_name: string;
  /** 보상 아이템 수량 */
  readonly item_count: number;
}

/** 던전 공용 상자 분배 보상 내역 한 페이지. `client.mabinogi.dungeon.listSharedRewards()` 의 응답이다. */
export interface MabinogiDungeonSharedReward {
  /** 결과 건수 */
  readonly count: number;
  /** 다음 페이지를 열 때 `cursor` 에 넣는 값. 마지막 페이지면 null */
  readonly next_cursor: string | null;
  /** 던전 공용 상자 분배 보상 내역 */
  readonly dungeon_shared_reward_history: readonly MabinogiDungeonSharedRewardEntry[];
}
