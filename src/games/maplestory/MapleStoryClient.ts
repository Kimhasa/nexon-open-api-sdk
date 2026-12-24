import { KST_OFFSET_MINUTES } from '../_base/maple-date.js';
import { assertNonEmptyString } from '../../core/validation/input.js';
import { lookupByName } from '../../core/errors/name-lookup.js';
import { AbstractMapleBaseClient } from '../_base/AbstractMapleStoryBaseClient.js';
import type { OCID } from '../_base/maple-base-types.js';
import { MapleStoryCharacterClient } from './character/MapleStoryCharacterClient.js';
import { MapleStoryUnionClient } from './union/MapleStoryUnionClient.js';
import { MapleStoryGuildClient } from './guild/MapleStoryGuildClient.js';
import { MapleStoryHistoryClient } from './history/MapleStoryHistoryClient.js';
import { MapleStoryRankingClient } from './ranking/MapleStoryRankingClient.js';
import { MapleStoryNoticeClient } from './notice/MapleStoryNoticeClient.js';
import { MapleStoryBattlePracticeClient } from './battle-practice/MapleStoryBattlePracticeClient.js';
import { MapleStorySchedulerClient } from './scheduler/MapleStorySchedulerClient.js';
import { OCID_SHAPE, OUID_SHAPE, ACHIEVEMENT_SHAPE } from './shapes.js';
import type { Achievement } from './user-types.js';

/**
 * 메이플스토리(한국 서버) 정보를 조회하는 클라이언트.
 *
 * 캐릭터 이름으로 캐릭터 식별자(ocid)를 먼저 받고, 그 값으로 캐릭터와 유니온 정보를 조회한다.
 * 날짜는 모두 한국 시간(KST, UTC+9) 기준이다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * const client = new NexonClient({ apiKey: 'your-api-key' });
 *
 * const ocid = await client.maplestory.getOcid('캐릭터명');
 * const basic = await client.maplestory.character.getBasic({ ocid });
 * const union = await client.maplestory.union.getUnion({ ocid });
 * const ranking = await client.maplestory.ranking.getOverall({ date: '2026-11-01' });
 * const state = await client.maplestory.scheduler.getCharacterState({ ocid });
 * const replays = await client.maplestory.battlePractice.getReplayId({ ocid });
 * ```
 */
export class MapleStoryClient extends AbstractMapleBaseClient {
  protected readonly pathPrefix = 'maplestory';
  protected readonly timezoneOffset = KST_OFFSET_MINUTES;

  private _character: MapleStoryCharacterClient | undefined;
  private _union: MapleStoryUnionClient | undefined;
  private _guild: MapleStoryGuildClient | undefined;
  private _history: MapleStoryHistoryClient | undefined;
  private _ranking: MapleStoryRankingClient | undefined;
  private _notice: MapleStoryNoticeClient | undefined;
  private _battlePractice: MapleStoryBattlePracticeClient | undefined;
  private _scheduler: MapleStorySchedulerClient | undefined;

  /** 캐릭터 정보: 스탯, 장비, 스킬, 심볼, 무릉도장 등 (23개) */
  get character(): MapleStoryCharacterClient {
    this._character ??= new MapleStoryCharacterClient(this.http);
    return this._character;
  }

  /** 유니온: 레벨과 등급, 공격대 배치, 아티팩트, 챔피언 (4개) */
  get union(): MapleStoryUnionClient {
    this._union ??= new MapleStoryUnionClient(this.http);
    return this._union;
  }

  /** 길드: 길드 식별자와 길드 기본 정보 (2개) */
  get guild(): MapleStoryGuildClient {
    this._guild ??= new MapleStoryGuildClient(this.http);
    return this._guild;
  }

  /** 내 계정의 강화 기록: 스타포스, 큐브, 잠재능력 재설정, 소울 잠재능력 재설정 (4개) */
  get history(): MapleStoryHistoryClient {
    this._history ??= new MapleStoryHistoryClient(this.http);
    return this._history;
  }

  /** 랭킹: 종합, 유니온, 길드, 무릉도장, 더 시드, 업적 (6개) */
  get ranking(): MapleStoryRankingClient {
    this._ranking ??= new MapleStoryRankingClient(this.http);
    return this._ranking;
  }

  /** 공지: 공지사항, 업데이트, 진행 중 이벤트, 캐시샵 (8개) */
  get notice(): MapleStoryNoticeClient {
    this._notice ??= new MapleStoryNoticeClient(this.http);
    return this._notice;
  }

  /** 연무장: 리플레이별 측정 결과와 스킬 사용 내역 (4개) */
  get battlePractice(): MapleStoryBattlePracticeClient {
    this._battlePractice ??= new MapleStoryBattlePracticeClient(this.http);
    return this._battlePractice;
  }

  /** 스케줄러: 일일, 주간, 보스 콘텐츠 수행 현황 (1개) */
  get scheduler(): MapleStorySchedulerClient {
    this._scheduler ??= new MapleStorySchedulerClient(this.http);
    return this._scheduler;
  }

  /**
   * 캐릭터 이름으로 캐릭터 식별자(ocid)를 조회한다.
   *
   * 캐릭터, 유니온, 연무장, 스케줄러 정보를 조회할 때 이 값을 넣는다.
   * 게임 콘텐츠 변경으로 ocid가 바뀔 수 있으니, 저장해 둔 값으로 조회가 실패하면 이름으로 다시 조회한다.
   *
   * @param characterName - 게임에서 쓰는 캐릭터 이름
   *
   * @throws {NexonBadRequestError} 캐릭터 이름이 비어 있을 때 (요청 전에 던진다)
   * @throws {NexonNotFoundError} 그런 이름의 캐릭터가 없을 때
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 디스코드 봇 명령에서 받은 캐릭터 이름을 식별자로 바꿀 때
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * ```
   */
  async getOcid(characterName: string): Promise<OCID> {
    assertNonEmptyString(
      characterName,
      'characterName',
      "조회할 캐릭터명을 넣어 주세요. 예: client.maplestory.getOcid('캐릭터명')",
    );
    const url = this.buildUrl('id');
    const notFound = {
      message: `'${characterName}' 캐릭터를 찾을 수 없습니다.`,
      hint: '캐릭터 이름의 띄어쓰기와 대소문자를 확인해 주세요. 닉네임을 바꿨다면 새 이름으로 조회해 주세요.',
    };
    const response = await lookupByName(
      () => this.http.get<{ ocid: string }>(url, { character_name: characterName }, OCID_SHAPE),
      notFound,
    );
    return response.ocid as OCID;
  }

  /**
   * API Key를 발급받은 넥슨 계정의 식별자(ouid)를 조회한다.
   *
   * 이전 API Key의 계정 식별자(ouid)가 필요하면 {@link getLegacyOuid} 를 쓴다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 지금 쓰는 API Key가 어느 계정의 것인지 확인할 때
   * const ouid = await client.maplestory.getOuid();
   * ```
   */
  async getOuid(): Promise<string> {
    const url = this.buildUrl('ouid');
    const response = await this.http.get<{ ouid: string }>(url, undefined, OUID_SHAPE);
    return response.ouid;
  }

  /**
   * 이전 개발자센터에서 발급받은 API Key로 계정 식별자(ouid)를 조회한다.
   *
   * `GET /maplestory/legacy/ouid` 를 호출한다. {@link getOuid} (`/maplestory/v1/ouid`)와 응답 형태(`{ ouid }`)는 같지만
   * 인증 방식이 다르다. `getOuid` 는 현재 NEXON Open API에서 발급받은 API Key를 `x-nxopen-api-key` 헤더로 보내고,
   * 이 메서드는 이전 API Key를 `x-nxopen-legacy-api-key` 헤더로 보낸다.
   * 그래서 `NexonClient` 의 `apiKey` 가 아니라 인자로 받은 API Key를 쓴다.
   *
   * `NexonClient` 에 설정한 `timeoutMs`, `maxRetries`, `logger` 와 인터셉터는 다른 요청과 똑같이 적용된다.
   *
   * @param legacyApiKey - 이전 개발자센터에서 발급받은 API Key
   *
   * @throws {NexonBadRequestError} legacyApiKey가 비어 있을 때 (요청 전에 던진다)
   * @throws {NexonAuthError} 이전 API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 이전 API Key로 쓰던 서비스의 계정 식별자를 확인할 때
   * const client = new NexonClient({ apiKey: 'your-api-key' });
   * const legacyOuid = await client.maplestory.getLegacyOuid('your-legacy-api-key');
   * ```
   */
  async getLegacyOuid(legacyApiKey: string): Promise<string> {
    assertNonEmptyString(
      legacyApiKey,
      'legacyApiKey',
      '이전 개발자센터에서 발급받은 API Key를 넣어 주세요. 현재 API Key의 계정 식별자(ouid)는 getOuid()로 조회합니다.',
    );
    const url = this.buildUrl('ouid', 'legacy');
    // 이전 API Key 전용 경로라 현재 API Key(x-nxopen-api-key)는 보내지 않는다
    const response = await this.http.get<{ ouid: string }>(url, undefined, OUID_SHAPE, {
      headers: { 'x-nxopen-api-key': undefined, 'x-nxopen-legacy-api-key': legacyApiKey },
    });
    return response.ouid;
  }

  /**
   * API Key를 발급받은 계정이 달성한 업적 목록을 조회한다.
   *
   * API Key로 계정을 구분하므로 캐릭터 식별자(ocid)는 필요 없다.
   *
   * @throws {NexonAuthError} API Key가 유효하지 않을 때
   * @throws {NexonRateLimitError} 호출 허용량을 초과했을 때
   *
   * @example
   * ```ts
   * // 내 계정이 달성한 업적을 모두 나열할 때
   * const achievement = await client.maplestory.getAchievement();
   * for (const account of achievement.account_list) {
   *   for (const a of account.achievement_achieve) {
   *     console.log(`${a.achievement_name}: ${a.achievement_description}`);
   *   }
   * }
   * ```
   */
  async getAchievement(): Promise<Achievement> {
    const url = this.buildUrl('user/achievement');
    return this.http.get<Achievement>(url, undefined, ACHIEVEMENT_SHAPE);
  }
}
