import type { MabinogiOCID } from '../types.js';

/**
 * 던전 보상 내역 조회 요청.
 *
 * `date` 와 `cursor` 중 하나 이상은 반드시 지정해야 한다.
 */
export interface MabinogiDungeonRewardRequest {
  /** 캐릭터 식별자(ocid). `character.getList()` 로 조회한 값 */
  readonly ocid: MabinogiOCID;
  /** 한 번에 가져올 결과 개수 (10~1000) */
  readonly count: number;
  /** 조회 기준일 (KST, `YYYY-MM-DD`). 2026-12-10 데이터부터 조회할 수 있다 */
  readonly date?: string | undefined;
  /** 다음 페이지를 열 때 쓰는 `next_cursor` 값 */
  readonly cursor?: string | undefined;
}

/** 던전 개인 보상으로 얻은 아이템 한 종류. */
export interface MabinogiDungeonRewardItem {
  /** 보상 아이템 종류 */
  readonly item_type: string;
  /** 보상 아이템 이름. 새로 추가된 아이템은 일정 기간 동안 `"Unknown"` 으로 조회될 수 있다 */
  readonly item_name: string;
  /** 보상 아이템 수량 */
  readonly item_count: number;
}

/** 던전 이용 후 개인 보상 획득 내역 한 건. */
export interface MabinogiDungeonRewardEntry {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 서버 이름 */
  readonly world_name: string;
  /** 획득 일시 (KST) */
  readonly date_create: string;
  /** 던전 이름 */
  readonly dungeon_name: string;
  /** 던전 난이도(단계) */
  readonly dungeon_difficulty: string;
  /** 보상 정보 */
  readonly reward_info: readonly MabinogiDungeonRewardItem[];
}

/** 던전 개인 보상 획득 내역 한 페이지. */
export interface MabinogiDungeonReward {
  /** 결과 건수 */
  readonly count: number;
  /** 다음 페이지를 열 때 쓰는 커서. 다음 페이지가 없으면 null */
  readonly next_cursor: string | null;
  /** 던전 개인 보상 획득 내역 */
  readonly dungeon_reward_history: readonly MabinogiDungeonRewardEntry[];
}

/** 던전 공용 상자 분배로 획득한 보상 한 건 (아이템 한 건의 획득). */
export interface MabinogiDungeonSharedRewardEntry {
  /** 캐릭터 이름 */
  readonly character_name: string;
  /** 서버 이름 */
  readonly world_name: string;
  /** 획득 일시 (KST) */
  readonly date_create: string;
  /** 던전 이름 */
  readonly dungeon_name: string;
  /** 던전 난이도(단계) */
  readonly dungeon_difficulty: string;
  /** 보상 아이템 이름. 새로 추가된 아이템은 일정 기간 동안 `"Unknown"` 으로 조회될 수 있다 */
  readonly item_name: string;
  /** 보상 아이템 수량 */
  readonly item_count: number;
}

/** 던전 공용 상자 분배 보상 획득 내역 한 페이지. */
export interface MabinogiDungeonSharedReward {
  /** 결과 건수 */
  readonly count: number;
  /** 다음 페이지를 열 때 쓰는 커서. 다음 페이지가 없으면 null */
  readonly next_cursor: string | null;
  /** 던전 공용 상자 분배 보상 획득 내역 */
  readonly dungeon_shared_reward_history: readonly MabinogiDungeonSharedRewardEntry[];
}
