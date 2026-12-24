import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { FirstDescendantLeaderboardClient } from './leaderboard/FirstDescendantLeaderboardClient.js';
import { FirstDescendantMetaClient } from './meta/FirstDescendantMetaClient.js';
import { FirstDescendantRecommendationClient } from './recommendation/FirstDescendantRecommendationClient.js';
import { TFD_OUID_SHAPE } from './shapes.js';
import type { TfdOuid } from './types.js';
import { FirstDescendantUserClient } from './user/FirstDescendantUserClient.js';

/**
 * 퍼스트 디센던트의 계정 정보, 게임 도감, 추천 모듈, 리더보드를 조회하는 클라이언트.
 *
 * 닉네임으로 계정 식별자(ouid)를 먼저 받고, 그 값으로 장착 계승자와 장비를 조회한다.
 * 계승자, 무기, 모듈은 번호로 오므로 `meta` 의 도감에서 이름을 찾아 바꾼다.
 *
 * @see https://openapi.nexon.com/ko/game/tfd/
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * const ouid = await client.firstDescendant.getOuid('닉네임#1234');
 * const basic = await client.firstDescendant.user.getBasic({ ouid });
 * const descendants = await client.firstDescendant.meta.getDescendant('ko');
 * ```
 */
export class FirstDescendantClient extends AbstractGameClient {
  protected readonly pathPrefix = 'tfd';

  private _user: FirstDescendantUserClient | undefined;
  private _meta: FirstDescendantMetaClient | undefined;
  private _recommendation: FirstDescendantRecommendationClient | undefined;
  private _leaderboard: FirstDescendantLeaderboardClient | undefined;

  /**
   * 닉네임과 태그로 계정 식별자(ouid)를 조회한다.
   *
   * 닉네임은 대소문자를 구분하며 `#` 뒤 태그까지 포함해야 한다.
   * 게임 콘텐츠 변경으로 ouid가 바뀔 수 있으므로 오래 보관한 값은 다시 조회한다.
   *
   * @param userName - 대소문자와 태그를 맞춘 닉네임 (예: `'닉네임#1234'`)
   * @throws {NexonBadRequestError} userName이 비어 있을 때. 요청 전에 막는다
   * @throws {NexonNotFoundError} 그런 닉네임의 계정이 없을 때. 태그를 빠뜨렸거나 대소문자가 다를 때도 같다 (넥슨의 `OPENAPI00004` 를 SDK가 바꿔 알리며 `code` 는 `'OPENAPI00004'` 그대로다)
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
   * // 빌드 검색에서 입력한 닉네임으로 계정을 찾을 때
   * const ouid = await client.firstDescendant.getOuid('닉네임#1234');
   * const basic = await client.firstDescendant.user.getBasic({ ouid });
   * ```
   */
  async getOuid(userName: string): Promise<TfdOuid> {
    assertNonEmptyString(
      userName,
      'userName',
      "게임에서 쓰는 닉네임을 태그까지 넣어 주세요. 예: getOuid('닉네임#1234'). 대소문자를 구분합니다.",
    );
    const notFound = {
      message: `'${userName}' 계정을 찾을 수 없습니다.`,
      hint: "닉네임은 '#' 뒤 태그까지 대소문자를 맞춰 넣어 주세요 (예: '닉네임#1234'). .env에서 읽었다면 값을 큰따옴표로 감쌌는지 확인해 주세요. 감싸지 않으면 '#' 뒤가 주석으로 잘립니다.",
    };
    const response = await lookupByName(
      () =>
        this.http.get<{ ouid: string }>(
          this.buildUrl('id'),
          { user_name: userName },
          TFD_OUID_SHAPE,
        ),
      notFound,
    );
    return response.ouid as TfdOuid;
  }

  /** 프로필, 장착 계승자, 장비, 아르케 조율을 조회하는 메뉴. */
  get user(): FirstDescendantUserClient {
    this._user ??= new FirstDescendantUserClient(this.http);
    return this._user;
  }

  /** 계승자, 무기, 모듈 같은 번호를 이름으로 바꾸는 게임 도감. */
  get meta(): FirstDescendantMetaClient {
    this._meta ??= new FirstDescendantMetaClient(this.http);
    return this._meta;
  }

  /** 보이드 요격전 성공 기록으로 추천 모듈을 찾는 메뉴. */
  get recommendation(): FirstDescendantRecommendationClient {
    this._recommendation ??= new FirstDescendantRecommendationClient(this.http);
    return this._recommendation;
  }

  /** 보이드 요격전과 보이드 침식 정화(도전)의 순위를 보는 메뉴. */
  get leaderboard(): FirstDescendantLeaderboardClient {
    this._leaderboard ??= new FirstDescendantLeaderboardClient(this.http);
    return this._leaderboard;
  }
}
