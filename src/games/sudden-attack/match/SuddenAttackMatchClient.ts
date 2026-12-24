import { assertNonEmptyString, assertOneOf } from '../../../core/validation/input.js';
import type { HttpClient } from '../../../core/http/HttpClient.js';
import { SUDDEN_ATTACK_ENDPOINTS } from '../endpoints.js';
import { SUDDEN_ATTACK_MATCH_LIST_SHAPE, SUDDEN_ATTACK_MATCH_DETAIL_SHAPE } from '../shapes.js';
import { SUDDEN_ATTACK_MATCH_MODES, SUDDEN_ATTACK_MATCH_TYPES } from './types.js';
import type {
  SuddenAttackMatchListRequest,
  SuddenAttackMatchList,
  SuddenAttackMatchDetail,
} from './types.js';

/**
 * 서든어택 매치 클라이언트. `client.suddenAttack.match` 로 쓴다.
 *
 * 모드와 유형으로 매치 목록을 찾고, 고른 매치의 맵과 참가자별 전적을 조회할 수 있다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 전적 검색기에 최근 데스매치 결과를 표시할 때
 * const ouid = await client.suddenAttack.getOuid('닉네임');
 * const { match } = await client.suddenAttack.match.getList({ ouid, match_mode: '데스매치' });
 * for (const m of match) {
 *   console.log(m.date_match, m.kill, m.death, m.assist);
 * }
 * ```
 */
export class SuddenAttackMatchClient {
  constructor(private readonly http: HttpClient) {}

  /**
   * 유저의 최근 매치 목록을 게임 모드와 매치 유형으로 골라 조회한다.
   *
   * 매치는 최대 1,000개까지 조회할 수 있다.
   *
   * @param params - `ouid` 에는 `getOuid()` 로 찾은 계정 식별자를, `match_mode` 에는 폭파미션 같은 게임 모드를 넣는다. 일반전이나 클랜전처럼 매치 유형을 고르려면 `match_type` 도 넣는다
   * @throws {NexonBadRequestError} `ouid` 가 비어 있거나, `match_mode` 또는 `match_type` 이 목록에 없는 값일 때
   * @throws {NexonNotFoundError} 유효하지 않은 식별자일 때. 게임 콘텐츠 변경으로 ouid가 바뀌었을 수 있으니 `getOuid()` 로 다시 조회한다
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
   * // 폭파미션 일반전 전적을 모아 볼 때
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * const page = await client.suddenAttack.match.getList({
   *   ouid,
   *   match_mode: '폭파미션',
   *   match_type: '일반전',
   * });
   * console.log(page.match);
   * ```
   */
  async getList(params: SuddenAttackMatchListRequest): Promise<SuddenAttackMatchList> {
    // 타입 검사 없이 쓰는 JavaScript 호출이 요청 객체를 통째로 빠뜨려도 아래 검증이 입력을 안내하도록,
    // 매개변수 자리가 아니라 본문에서 나눈다.
    const { ouid, match_mode, match_type } = params ?? {};
    assertNonEmptyString(
      ouid,
      'ouid',
      'client.suddenAttack.getOuid(닉네임)으로 얻은 계정 식별자를 넣어 주세요.',
    );
    assertOneOf(
      match_mode,
      SUDDEN_ATTACK_MATCH_MODES,
      'match_mode',
      "예를 들어 '폭파미션'을 넣어 주세요.",
    );
    if (match_type !== undefined) {
      assertOneOf(
        match_type,
        SUDDEN_ATTACK_MATCH_TYPES,
        'match_type',
        "예를 들어 '일반전'을 넣어 주세요.",
      );
    }

    return this.http.get(
      SUDDEN_ATTACK_ENDPOINTS.MATCH,
      { ouid, match_mode, match_type },
      SUDDEN_ATTACK_MATCH_LIST_SHAPE,
    );
  }

  /**
   * 매치 한 판의 맵과 참가자별 킬, 데스, 어시스트 등 전적을 조회한다.
   *
   * @param matchId - `match.getList()` 로 찾은 매치 식별자(`match_id`)
   * @throws {NexonBadRequestError} `matchId` 가 비어 있거나, 넥슨이 파라미터 오류(`OPENAPI00004`)로 응답했을 때
   * @throws {NexonNotFoundError} 유효하지 않은 매치 식별자일 때. `match.getList()` 의 `match_id` 를 다시 확인한다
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
   * // 전적표에서 선택한 매치의 참가자 기록을 표시할 때
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * const { match } = await client.suddenAttack.match.getList({ ouid, match_mode: '폭파미션' });
   * const firstMatch = match[0];
   * if (firstMatch) console.log(await client.suddenAttack.match.getDetail(firstMatch.match_id));
   * ```
   */
  async getDetail(matchId: string): Promise<SuddenAttackMatchDetail> {
    assertNonEmptyString(
      matchId,
      'matchId',
      'client.suddenAttack.match.getList() 로 찾은 match_id를 넣어 주세요.',
    );

    return this.http.get(
      SUDDEN_ATTACK_ENDPOINTS.MATCH_DETAIL,
      { match_id: matchId },
      SUDDEN_ATTACK_MATCH_DETAIL_SHAPE,
    );
  }
}
