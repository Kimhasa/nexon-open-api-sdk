import { assertInteger, assertOneOf } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { HEROES_RANKING_SHAPE } from '../shapes.js';
import type {
  HeroesHallOfHonorRankingRequest,
  HeroesRankingEntry,
  HeroesRealTimeRankingRequest,
} from './types.js';

const RANKING_TYPE_HINT = "'0' 은 공격력, '1' 은 마법 공격력 기준 순위입니다.";

/** 넥슨이 실제로 보내는 형태. 포털 스펙에는 배열로 적혀 있지만 실제 응답은 `ranking` 에 담겨 온다 (2026-11-24 실측). */
interface HeroesRankingEnvelope {
  readonly ranking: HeroesRankingEntry[];
}

/** 실제 응답(`{ ranking: [...] }`)이 오든 스펙대로 배열이 오든 순위 목록 배열로 맞춘다. */
function toRankingEntries(
  response: HeroesRankingEnvelope | HeroesRankingEntry[],
): HeroesRankingEntry[] {
  if (Array.isArray(response)) return response;
  // 받은 쪽에서 .length 나 [0] 을 바로 쓰므로, ranking 이 빠진 응답이 와도 빈 배열을 돌려준다
  return Array.isArray(response.ranking) ? response.ranking : [];
}

/**
 * 마비노기 영웅전 랭킹 클라이언트. `client.mabinogiHeroes.ranking` 으로 쓴다.
 *
 * 두 메서드 모두 순위 목록을 배열로 돌려준다. 넥슨 응답은 `{ ranking: [...] }` 객체지만 SDK가 배열만 꺼낸다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 랭킹 페이지에 명예의 전당과 실시간 랭킹을 나란히 표시할 때
 * const honor = await client.mabinogiHeroes.ranking.getHallOfHonor({ ranking_type: '0' });
 * const realTime = await client.mabinogiHeroes.ranking.getRealTime({ ranking_type: '0', page_no: 1 });
 * ```
 */
export class MabinogiHeroesRankingClient {
  private static readonly BASE = 'https://open.api.nexon.com/heroes/v2';

  constructor(private readonly http: HttpClient) {}

  /**
   * 명예의 전당에서 공격력 또는 마법 공격력 순위를 조회한다.
   *
   * 매일 오전 9시의 실시간 랭킹 순위를 기준으로 반영된다.
   * 공격력은 200위까지, 마법 공격력은 100위까지 조회할 수 있다.
   *
   * @param params.ranking_type - 공격력 순위면 `'0'`, 마법 공격력 순위면 `'1'` (숫자가 아닌 문자열)
   * @throws {NexonBadRequestError} `ranking_type` 이 `'0'` 이나 `'1'` 이 아닐 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 길드 디스코드에 명예의 전당 순위를 표시할 때
   * const ranking = await client.mabinogiHeroes.ranking.getHallOfHonor({ ranking_type: '0' });
   * for (const entry of ranking.slice(0, 10)) {
   *   console.log(`${entry.ranking}위 ${entry.character_name} (${entry.score})`);
   * }
   * ```
   */
  async getHallOfHonor(params: HeroesHallOfHonorRankingRequest): Promise<HeroesRankingEntry[]> {
    assertOneOf(
      (params as HeroesHallOfHonorRankingRequest | undefined)?.ranking_type,
      ['0', '1'],
      'ranking_type',
      RANKING_TYPE_HINT,
    );
    const response = await this.http.get<HeroesRankingEnvelope | HeroesRankingEntry[]>(
      `${MabinogiHeroesRankingClient.BASE}/ranking/hall-of-honor`,
      { ranking_type: params.ranking_type },
      HEROES_RANKING_SHAPE,
    );
    return toRankingEntries(response);
  }

  /**
   * 실시간 랭킹에서 공격력 또는 마법 공격력 순위를 한 페이지 조회한다.
   *
   * 1시간마다 반영되고, 한 페이지에 최대 500명이 나온다.
   * 공격력은 4,000위(8페이지)까지, 마법 공격력은 2,000위(4페이지)까지 조회할 수 있다.
   *
   * @param params.ranking_type - 공격력 순위면 `'0'`, 마법 공격력 순위면 `'1'` (숫자가 아닌 문자열)
   * @param params.page_no - 페이지 번호. 1부터 시작한다
   * @throws {NexonBadRequestError} `ranking_type` 이 `'0'` 이나 `'1'` 이 아니거나, `page_no` 가 1 이상의 정수가 아닐 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * import { NexonClient } from 'nexon-open-api';
   *
   * const apiKey = process.env['NEXON_API_KEY'];
   * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
   * const client = new NexonClient({ apiKey });
   *
   * // 랭킹 위젯에 첫 페이지의 실시간 순위를 표시할 때
   * const page1 = await client.mabinogiHeroes.ranking.getRealTime({ ranking_type: '1', page_no: 1 });
   * console.log(page1[0]?.character_name, page1[0]?.score);
   *
   * const page2 = await client.mabinogiHeroes.ranking.getRealTime({ ranking_type: '1', page_no: 2 });
   * console.log(page2.length);
   * ```
   */
  async getRealTime(params: HeroesRealTimeRankingRequest): Promise<HeroesRankingEntry[]> {
    const request = params as HeroesRealTimeRankingRequest | undefined;
    assertOneOf(request?.ranking_type, ['0', '1'], 'ranking_type', RANKING_TYPE_HINT);
    assertInteger(request?.page_no, 'page_no', {
      min: 1,
      hint: "첫 페이지는 { ranking_type: '0', page_no: 1 } 처럼 1을 넣어 주세요.",
    });
    const response = await this.http.get<HeroesRankingEnvelope | HeroesRankingEntry[]>(
      `${MabinogiHeroesRankingClient.BASE}/ranking/real-time`,
      { ranking_type: params.ranking_type, page_no: params.page_no },
      HEROES_RANKING_SHAPE,
    );
    return toRankingEntries(response);
  }
}
