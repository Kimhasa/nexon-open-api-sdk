import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { KartriderNoticeClient } from './notice/KartriderNoticeClient.js';
import { KARTRIDER_OUID_LOOKUP_SHAPE } from './shapes.js';
import { KartriderUserClient } from './user/KartriderUserClient.js';
import type { KartriderOuidLookup } from './user/types.js';

/**
 * 카트라이더 러쉬플러스 클라이언트. `client.kartrider` 로 쓴다.
 *
 * - 게임 데이터는 평균 10분 후 확인할 수 있다.
 * - 2022년 1월 1일 이후 데이터를 조회할 수 있다. 2022년 1월 이전에 발생한 데이터는 응답 결과에 포함되지 않을 수 있다.
 *
 * 포털 문서: https://openapi.nexon.com/ko/game/kartrush/ (스펙 원문: `specs/openapi/kartrush/`)
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 디스코드 봇의 !라이더 라이더명 에 답할 때
 * const { ouid_info } = await client.kartrider.getOuidInfo('라이더명');
 * const ouid = ouid_info[0]?.ouid;
 * if (ouid) {
 *   const basic = await client.kartrider.user.getBasic({ ouid });
 *   console.log(`${basic.racer_name} Lv.${basic.racer_level}`);
 * }
 *
 * // 최근 공지사항을 함께 보여 줄 때
 * const notices = await client.kartrider.notice.getList();
 * ```
 */
export class KartriderClient extends AbstractGameClient {
  protected readonly pathPrefix = 'kartrush';

  private _user: KartriderUserClient | undefined;
  private _notice: KartriderNoticeClient | undefined;

  /** 라이더의 프로필과 장착 칭호를 조회하는 메서드 모음. */
  get user(): KartriderUserClient {
    this._user ??= new KartriderUserClient(this.http);
    return this._user;
  }

  /** 공지사항, 시즌 알림판, 이벤트&대회 게시판을 조회하는 메서드 모음. */
  get notice(): KartriderNoticeClient {
    this._notice ??= new KartriderNoticeClient(this.http);
    return this._notice;
  }

  /**
   * 라이더명으로 계정 후보의 식별자(ouid), 레벨, 생성 시각을 조회한다.
   *
   * 한 라이더명에 계정이 여러 개 나올 수 있어 `ouid_info` 배열로 돌려준다.
   * 후보가 둘 이상이면 레벨과 생성 시각을 비교해 조회할 계정을 고른다.
   * 게임 콘텐츠 변경으로 ouid가 바뀔 수 있으므로, 저장해 둔 값으로 조회가 실패하면 라이더명으로 다시 조회한다.
   *
   * @param racerName - 조회할 라이더명. 이름에 든 `|` 는 NEXON Open API 규칙에 맞춰 SDK가 `_` 로 바꿔 보내므로 게임에 보이는 그대로 넣는다 (예: `|카러플라이더|`)
   * @throws {NexonBadRequestError} `racerName` 이 비어 있을 때
   * @throws {NexonNotFoundError} 그런 이름의 라이더가 없을 때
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
   * // 라이더 검색에서 동명이인 계정 후보를 보여 줄 때
   * const { ouid_info } = await client.kartrider.getOuidInfo('라이더명');
   * for (const info of ouid_info) {
   *   console.log(info.ouid, info.racer_level, info.racer_date_create);
   * }
   * ```
   */
  async getOuidInfo(racerName: string): Promise<KartriderOuidLookup> {
    assertNonEmptyString(
      racerName,
      'racerName',
      "client.kartrider.getOuidInfo('라이더명') 처럼 조회할 라이더명을 넣어 주세요.",
    );
    const notFound = {
      message: `'${racerName}' 라이더를 찾을 수 없습니다.`,
      hint: "라이더명을 확인해 주세요. 이름의 '|' 는 SDK가 '_' 로 바꿔 보냅니다.",
    };
    return lookupByName(
      () =>
        this.http.get<KartriderOuidLookup>(
          this.buildUrl('id'),
          // 포털 안내: 라이더명의 '|' 는 '_' 로 바꿔 보내야 조회된다
          { racer_name: racerName.replaceAll('|', '_') },
          KARTRIDER_OUID_LOOKUP_SHAPE,
        ),
      notFound,
    );
  }
}
