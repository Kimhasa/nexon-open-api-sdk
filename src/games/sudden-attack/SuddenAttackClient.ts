import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractGameClient } from '../_base/AbstractGameClient.js';
import { SUDDEN_ATTACK_ENDPOINTS } from './endpoints.js';
import { SuddenAttackMatchClient } from './match/SuddenAttackMatchClient.js';
import { SuddenAttackMetadataClient } from './metadata/SuddenAttackMetadataClient.js';
import { SUDDEN_ATTACK_OUID_SHAPE } from './shapes.js';
import type { SuddenAttackOuid, SuddenAttackOuidResponse } from './types.js';
import { SuddenAttackUserClient } from './user/SuddenAttackUserClient.js';

/**
 * 서든어택 클라이언트. `client.suddenAttack` 으로 쓴다.
 *
 * - 게임 데이터는 평균 10분 후 확인할 수 있다.
 * - 2025년 1월 24일 이후 데이터를 조회할 수 있다.
 *
 * 포털 문서: https://openapi.nexon.com/ko/game/suddenattack/ (스펙 원문: `specs/openapi/suddenattack/`)
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const apiKey = process.env['NEXON_API_KEY'];
 * if (!apiKey) throw new Error('NEXON_API_KEY를 설정해 주세요.');
 * const client = new NexonClient({ apiKey });
 *
 * // 클랜 디스코드 봇의 !계급 닉네임 에 답할 때
 * const ouid = await client.suddenAttack.getOuid('닉네임');
 * const rank = await client.suddenAttack.user.getRank(ouid);
 * console.log(`${rank.user_name} ${rank.grade} ${rank.season_grade}`);
 * ```
 */
export class SuddenAttackClient extends AbstractGameClient {
  protected readonly pathPrefix = 'suddenattack';

  private _user: SuddenAttackUserClient | undefined;
  private _match: SuddenAttackMatchClient | undefined;
  private _metadata: SuddenAttackMetadataClient | undefined;

  /** 유저의 프로필, 계급, 랭크전 티어, 최근 동향을 조회하는 메서드 모음. */
  get user(): SuddenAttackUserClient {
    return (this._user ??= new SuddenAttackUserClient(this.http));
  }

  /** 최근 매치 목록과 참가자별 전적을 조회하는 메서드 모음. */
  get match(): SuddenAttackMatchClient {
    return (this._match ??= new SuddenAttackMatchClient(this.http));
  }

  /** 서든어택 로고와 계급, 랭크전 티어 배지의 이미지 주소를 조회하는 메서드 모음. */
  get metadata(): SuddenAttackMetadataClient {
    return (this._metadata ??= new SuddenAttackMetadataClient(this.http));
  }

  /**
   * 닉네임으로 계정 식별자(ouid)를 조회한다.
   *
   * 게임 콘텐츠 변경으로 ouid가 바뀔 수 있으므로, 저장해 둔 값으로 조회가 실패하면 닉네임으로 다시 조회한다.
   *
   * @param userName - 조회할 서든어택 닉네임
   * @throws {NexonBadRequestError} `userName` 이 비어 있을 때
   * @throws {NexonNotFoundError} 그런 닉네임의 계정이 없을 때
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
   * // 클랜원 검색에 입력한 닉네임을 식별자로 바꿀 때
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * console.log(ouid);
   * ```
   */
  async getOuid(userName: string): Promise<SuddenAttackOuid> {
    assertNonEmptyString(userName, 'userName', '조회할 서든어택 닉네임을 넣어 주세요.');

    const notFound = {
      message: `'${userName}' 계정을 찾을 수 없습니다.`,
      hint: '서든어택 닉네임을 확인해 주세요. 닉네임을 바꿨다면 새 닉네임으로 조회해 주세요.',
    };
    const response = await lookupByName(
      () =>
        this.http.get<SuddenAttackOuidResponse>(
          SUDDEN_ATTACK_ENDPOINTS.ID,
          { user_name: userName },
          SUDDEN_ATTACK_OUID_SHAPE,
        ),
      notFound,
    );
    return response.ouid;
  }
}
