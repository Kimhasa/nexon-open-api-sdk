import { assertRankingDate } from '../../_base/maple-date.js';
import {
  assertInteger,
  assertNonEmptyString,
  invalidInput,
} from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { M_RANKING_SHAPE } from '../shapes.js';
import type {
  MRankingBaseRequest,
  MLevelRanking,
  MLevelRankingRequest,
  MDojangRanking,
  MDojangRankingRequest,
  MRootOfTimeRanking,
  MRootOfTimeRankingRequest,
  MUnionRanking,
  MUnionRankingRequest,
  MCombatPowerRanking,
  MCombatPowerRankingRequest,
  MKerningMTowerRanking,
  MKerningMTowerRankingRequest,
  MAchievementRanking,
  MAchievementRankingRequest,
  MSharenianBattlefieldRanking,
  MSharenianBattlefieldRankingRequest,
  MSharenianWaterwayRanking,
  MSharenianWaterwayRankingRequest,
} from './types.js';

/**
 * 메이플스토리M 랭킹. 캐릭터 랭킹 7종(레벨, 무릉도장, 시간의 근원, 유니온, 전투력, 커닝M타워, 업적)과
 * 길드 랭킹 2종(샤레니안의 전장, 샤레니안의 지하수로)을 조회한다.
 *
 * @example
 * ```ts
 * const level = await client.maplestorym.ranking.getLevel({ date: '2026-11-23' });
 * const dojang = await client.maplestorym.ranking.getDojang({ date: '2026-11-23' });
 * ```
 */
export class MapleStoryMRankingClient {
  private static readonly BASE = 'https://open.api.nexon.com/maplestorym/v1';

  constructor(private readonly http: HttpClient) {}

  /**
   * 레벨 랭킹을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 레벨 순위표를 만들 때
   * const level = await client.maplestorym.ranking.getLevel({ date: '2026-11-23' });
   * for (const r of level.ranking) {
   *   console.log(`#${r.ranking} ${r.character_name} Lv.${r.character_level}`);
   * }
   * ```
   */
  async getLevel(params: MLevelRankingRequest): Promise<MLevelRanking> {
    this.validateParams(params);
    return this.http.get<MLevelRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/level`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 무릉도장 랭킹(클리어한 최고 층수)을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 무릉도장 순위표를 만들 때
   * const dojang = await client.maplestorym.ranking.getDojang({ date: '2026-11-23' });
   * for (const r of dojang.ranking) {
   *   console.log(`#${r.ranking} ${r.character_name} ${r.dojang_floor}층`);
   * }
   * ```
   */
  async getDojang(params: MDojangRankingRequest): Promise<MDojangRanking> {
    this.validateParams(params);
    return this.http.get<MDojangRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/dojang`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 시간의 근원 랭킹(최고 데미지)을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 시간의 근원 데미지 순위표를 만들 때
   * const rot = await client.maplestorym.ranking.getRootOfTime({ date: '2026-11-23' });
   * for (const r of rot.ranking) {
   *   console.log(`#${r.ranking} ${r.character_name} 최대데미지:${r.max_damage}`);
   * }
   * ```
   */
  async getRootOfTime(params: MRootOfTimeRankingRequest): Promise<MRootOfTimeRanking> {
    this.validateParams(params);
    return this.http.get<MRootOfTimeRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/root-of-time`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 유니온 랭킹(유니온 등급, 유니온 레벨)을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 유니온 레벨 순위표를 만들 때
   * const union = await client.maplestorym.ranking.getUnion({ date: '2026-11-23' });
   * for (const r of union.ranking) {
   *   console.log(`#${r.ranking} ${r.character_name} 유니온Lv.${r.union_level}`);
   * }
   * ```
   */
  async getUnion(params: MUnionRankingRequest): Promise<MUnionRanking> {
    this.validateParams(params);
    return this.http.get<MUnionRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/union`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 전투력 랭킹을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 전투력 순위표를 만들 때
   * const cp = await client.maplestorym.ranking.getCombatPower({ date: '2026-11-23' });
   * for (const r of cp.ranking) {
   *   console.log(`#${r.ranking} ${r.character_name} 전투력:${r.character_combat_power}`);
   * }
   * ```
   */
  async getCombatPower(params: MCombatPowerRankingRequest): Promise<MCombatPowerRanking> {
    this.validateParams(params);
    return this.http.get<MCombatPowerRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/combat-power`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 커닝M타워 랭킹(최고 도달 층)을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 커닝M타워 순위표를 만들 때
   * const tower = await client.maplestorym.ranking.getKerningMTower({ date: '2026-11-23' });
   * for (const r of tower.ranking) {
   *   console.log(`#${r.ranking} ${r.character_name} ${r.tower_floor}층`);
   * }
   * ```
   */
  async getKerningMTower(params: MKerningMTowerRankingRequest): Promise<MKerningMTowerRanking> {
    this.validateParams(params);
    return this.http.get<MKerningMTowerRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/kerning-m-tower`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 업적 랭킹(업적 점수, 업적 등급)을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 캐릭터의 순위만 볼 때 넣는 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 업적 점수 순위표를 만들 때
   * const achievement = await client.maplestorym.ranking.getAchievement({ date: '2026-11-23' });
   * for (const r of achievement.ranking) {
   *   console.log(`#${r.ranking} ${r.character_name} ${r.achievement_grade_name} ${r.achievement_score}점`);
   * }
   * ```
   */
  async getAchievement(params: MAchievementRankingRequest): Promise<MAchievementRanking> {
    this.validateParams(params);
    return this.http.get<MAchievementRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/achievement`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 샤레니안의 전장 길드 랭킹(시즌 점수)을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 길드의 순위만 볼 때 넣는 길드 마스터의 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 샤레니안의 전장 길드 순위를 길드 채널에 알릴 때
   * const bf = await client.maplestorym.ranking.getSharenianBattlefield({ date: '2026-11-23' });
   * for (const r of bf.ranking) {
   *   console.log(`#${r.ranking} ${r.guild_name} ${r.season_score}점`);
   * }
   * ```
   */
  async getSharenianBattlefield(
    params: MSharenianBattlefieldRankingRequest,
  ): Promise<MSharenianBattlefieldRanking> {
    this.validateParams(params);
    return this.http.get<MSharenianBattlefieldRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/sharenian-battlefield`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  /**
   * 샤레니안의 지하수로 길드 랭킹(시즌 점수)을 조회한다.
   *
   * 랭킹은 매일 오전 2시 30분경에 하루 한 번 집계되며, 전체 월드 랭킹 기준 1만 등까지 제공된다.
   *
   * @param params.date - 랭킹 기준일 (필수, 한국 시간, YYYY-MM-DD). 2025-11-27부터 오늘까지의 날짜 중 최근 2년 이내를 넣는다. 오늘 랭킹은 집계가 끝난 뒤 조회할 수 있다
   * @param params.world_name - 그 월드의 랭킹만 볼 때 넣는 월드 이름 (선택, 예: '스카니아'). `ocid` 와 함께 넣을 수 없다
   * @param params.ocid - 특정 길드의 순위만 볼 때 넣는 길드 마스터의 캐릭터 식별자 (선택). `world_name` 과 함께 넣을 수 없다
   * @param params.page - 페이지 번호 (선택). 한 페이지에 200개씩 온다
   * @throws {NexonBadRequestError} 랭킹 기준일이 빠졌거나 조회할 수 없는 날짜일 때, 월드 이름과 캐릭터 식별자를 함께 넣었거나 빈 값을 넣었을 때, 페이지 번호가 정수가 아닐 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때 (`ocid` 를 넣은 경우)
   * @throws {NexonError} 그 밖의 이유로 NEXON Open API 요청이 실패했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   *
   * // 샤레니안의 지하수로 길드 순위를 길드 채널에 알릴 때
   * const ww = await client.maplestorym.ranking.getSharenianWaterway({ date: '2026-11-23' });
   * for (const r of ww.ranking) {
   *   console.log(`#${r.ranking} ${r.guild_name} ${r.season_score}점`);
   * }
   * ```
   */
  async getSharenianWaterway(
    params: MSharenianWaterwayRankingRequest,
  ): Promise<MSharenianWaterwayRanking> {
    this.validateParams(params);
    return this.http.get<MSharenianWaterwayRanking>(
      `${MapleStoryMRankingClient.BASE}/ranking/sharenian-waterway`,
      {
        date: params.date,
        world_name: params.world_name,
        ocid: params.ocid,
        page: params.page,
      },
      M_RANKING_SHAPE,
    );
  }

  private validateParams(
    params: MRankingBaseRequest & { readonly world_name?: string | undefined },
  ): void {
    assertRankingDate(params?.date, '2025-11-27');
    if (params.world_name !== undefined && params.ocid !== undefined) {
      invalidInput(
        'world_name과 ocid가 함께 지정되었습니다.',
        'world_name과 ocid 중 하나만 입력해 주세요.',
      );
    }
    if (params.world_name !== undefined) {
      assertNonEmptyString(
        params.world_name,
        'world_name',
        '조회할 월드명을 입력하거나 생략해 주세요.',
      );
    }
    if (params.ocid !== undefined) {
      assertNonEmptyString(
        params.ocid,
        'ocid',
        'maplestorym.getOcid()로 캐릭터 식별자를 조회하거나 생략해 주세요.',
      );
    }
    if (params.page !== undefined) {
      assertInteger(params.page, 'page');
    }
  }
}
