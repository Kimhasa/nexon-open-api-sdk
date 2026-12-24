import { HttpClient } from './core/http/HttpClient.js';
import type { HttpClientConfig } from './core/http/http-types.js';
import { MapleStoryClient } from './games/maplestory/MapleStoryClient.js';
import { FcOnlineClient } from './games/fc-online/FcOnlineClient.js';
import { MapleStoryMClient } from './games/maplestory-m/MapleStoryMClient.js';
import { MapleStorySEAClient } from './games/maplestory-sea/MapleStorySEAClient.js';
import { MapleStoryTWClient } from './games/maplestory-tw/MapleStoryTWClient.js';
import { FirstDescendantClient } from './games/first-descendant/FirstDescendantClient.js';
import { MabinogiHeroesClient } from './games/mabinogi-heroes/MabinogiHeroesClient.js';
import { SuddenAttackClient } from './games/sudden-attack/SuddenAttackClient.js';
import { KartriderClient } from './games/kartrider/KartriderClient.js';
import { BaramClient } from './games/baram/BaramClient.js';
import { MabinogiClient } from './games/mabinogi/MabinogiClient.js';
import { BaramYeonClient } from './games/baram-yeon/BaramYeonClient.js';
import { V4Client } from './games/v4/V4Client.js';
import { Hit2Client } from './games/hit2/Hit2Client.js';
import { PlatformClient } from './games/platform/PlatformClient.js';

/** `new NexonClient({ ... })` 에 넣는 설정. `apiKey` 만 필수다. */
export type NexonClientOptions = HttpClientConfig;

/**
 * 게임별 조회를 시작하는 클라이언트. `client.maplestory` 처럼 게임을 골라 조회한다.
 *
 * API Key는 게임마다 따로 발급되므로, 여러 게임을 조회하려면 게임마다 그 게임의 API Key로 클라이언트를 만든다.
 * 게임 클라이언트는 처음 쓸 때 만들어지므로 쓰지 않는 게임은 비용이 들지 않는다.
 *
 * @example
 * ```ts
 * import { NexonClient } from 'nexon-open-api';
 *
 * // 디스코드 봇의 !정보 캐릭터명 에 답할 때
 * const client = new NexonClient({ apiKey: 'YOUR_API_KEY' });
 * const ocid = await client.maplestory.getOcid('캐릭터명');
 * const basic = await client.maplestory.character.getBasic({ ocid });
 * console.log(`${basic.character_name} Lv.${basic.character_level}`);
 * ```
 */
export class NexonClient {
  private readonly http: HttpClient;

  private _maplestory: MapleStoryClient | undefined;
  private _fcOnline: FcOnlineClient | undefined;
  private _maplestorym: MapleStoryMClient | undefined;
  private _maplestorySEA: MapleStorySEAClient | undefined;
  private _maplestoryTW: MapleStoryTWClient | undefined;
  private _firstDescendant: FirstDescendantClient | undefined;
  private _mabinogiHeroes: MabinogiHeroesClient | undefined;
  private _suddenAttack: SuddenAttackClient | undefined;
  private _kartrider: KartriderClient | undefined;
  private _baram: BaramClient | undefined;
  private _mabinogi: MabinogiClient | undefined;
  private _baramYeon: BaramYeonClient | undefined;
  private _v4: V4Client | undefined;
  private _hit2: Hit2Client | undefined;
  private _platform: PlatformClient | undefined;

  /**
   * @param options - API Key와 타임아웃, 재시도, 로그 설정
   * @throws {NexonBadRequestError} `apiKey` 가 없거나 공백뿐일 때 (`OPENAPI00004`)
   */
  constructor(options: NexonClientOptions) {
    // sub-path로 게임 클라이언트를 직접 만들 때와 같은 안내가 나오도록 apiKey 검증은 HttpClient 생성자가 한다
    this.http = new HttpClient(options);
  }

  /**
   * 메이플스토리(KMS)의 캐릭터, 유니온, 길드, 랭킹, 강화 기록, 연무장, 스케줄러, 공지를 조회한다.
   * 날짜는 한국 시간(UTC+9) 기준이다.
   *
   * @example
   * ```ts
   * const ocid = await client.maplestory.getOcid('캐릭터명');
   * const basic = await client.maplestory.character.getBasic({ ocid });
   * const state = await client.maplestory.scheduler.getCharacterState({ ocid });
   * const replays = await client.maplestory.battlePractice.getReplayId({ ocid });
   * ```
   */
  get maplestory(): MapleStoryClient {
    this._maplestory ??= new MapleStoryClient(this.http);
    return this._maplestory;
  }

  /**
   * EA SPORTS FC 온라인의 구단주 정보, 매치 기록, 랭커 통계, 메타데이터를 조회한다.
   *
   * @example
   * ```ts
   * const ouid = await client.fcOnline.getOuid('닉네임');
   * const basic = await client.fcOnline.getBasic(ouid);
   * ```
   */
  get fcOnline(): FcOnlineClient {
    this._fcOnline ??= new FcOnlineClient(this.http);
    return this._fcOnline;
  }

  /**
   * 메이플스토리M의 캐릭터, 유니온, 길드, 랭킹, 공지를 조회한다.
   * 날짜는 한국 시간(UTC+9) 기준이다.
   *
   * @example
   * ```ts
   * const ocid = await client.maplestorym.getOcid('스카니아', '캐릭터명');
   * const basic = await client.maplestorym.character.getBasic({ ocid });
   * ```
   */
  get maplestorym(): MapleStoryMClient {
    this._maplestorym ??= new MapleStoryMClient(this.http);
    return this._maplestorym;
  }

  /**
   * MapleStorySEA의 캐릭터, 유니온, 길드를 조회한다.
   * 날짜는 싱가포르 시간(UTC+8) 기준이다.
   *
   * @example
   * ```ts
   * const ocid = await client.maplestorySEA.getOcid('CharacterName');
   * const basic = await client.maplestorySEA.character.getBasic({ ocid });
   * ```
   */
  get maplestorySEA(): MapleStorySEAClient {
    this._maplestorySEA ??= new MapleStorySEAClient(this.http);
    return this._maplestorySEA;
  }

  /**
   * MapleStoryTaiwan의 캐릭터, 유니온, 길드를 조회한다.
   * 날짜는 대만 시간(UTC+8) 기준이다.
   *
   * @example
   * ```ts
   * const ocid = await client.maplestoryTW.getOcid('CharacterName');
   * const basic = await client.maplestoryTW.character.getBasic({ ocid });
   * ```
   */
  get maplestoryTW(): MapleStoryTWClient {
    this._maplestoryTW ??= new MapleStoryTWClient(this.http);
    return this._maplestoryTW;
  }

  /**
   * 퍼스트 디센던트(The First Descendant)의 계정 정보, 도감, 추천 모듈, 순위를 조회한다.
   *
   * @example
   * ```ts
   * const ouid = await client.firstDescendant.getOuid('닉네임#1234');
   * const basic = await client.firstDescendant.user.getBasic({ ouid });
   * const descendants = await client.firstDescendant.meta.getDescendant('ko');
   * ```
   */
  get firstDescendant(): FirstDescendantClient {
    this._firstDescendant ??= new FirstDescendantClient(this.http);
    return this._firstDescendant;
  }

  /**
   * 마비노기 영웅전의 캐릭터, 인챈트, 게시판 공지, 거래소, 랭킹을 조회한다.
   *
   * @example
   * ```ts
   * const ocid = await client.mabinogiHeroes.getOcid('캐릭터명');
   * const basic = await client.mabinogiHeroes.character.getBasic({ ocid });
   * const ranking = await client.mabinogiHeroes.ranking.getHallOfHonor({ ranking_type: '0' });
   * const history = await client.mabinogiHeroes.marketplace.listHistory({ item_name: '인챈트 스크롤' });
   * ```
   */
  get mabinogiHeroes(): MabinogiHeroesClient {
    this._mabinogiHeroes ??= new MabinogiHeroesClient(this.http);
    return this._mabinogiHeroes;
  }

  /**
   * 서든어택의 유저 정보, 매치 기록, 계급과 티어 이미지를 조회한다.
   *
   * @example
   * ```ts
   * const ouid = await client.suddenAttack.getOuid('닉네임');
   * const matches = await client.suddenAttack.match.getList({ ouid, match_mode: '폭파미션' });
   * ```
   */
  get suddenAttack(): SuddenAttackClient {
    this._suddenAttack ??= new SuddenAttackClient(this.http);
    return this._suddenAttack;
  }

  /**
   * 카트라이더 러쉬플러스의 라이더 정보와 게시판 공지를 조회한다.
   *
   * @example
   * ```ts
   * const { ouid_info } = await client.kartrider.getOuidInfo('라이더명');
   * const notices = await client.kartrider.notice.getList();
   * ```
   */
  get kartrider(): KartriderClient {
    this._kartrider ??= new KartriderClient(this.http);
    return this._kartrider;
  }

  /**
   * 바람의나라의 캐릭터 정보(칭호, 장비, 능력치, 문파)를 조회한다.
   *
   * @example
   * ```ts
   * const ocid = await client.baram.getOcid('캐릭터명', '연');
   * const basic = await client.baram.character.getBasic({ ocid });
   * ```
   */
  get baram(): BaramClient {
    this._baram ??= new BaramClient(this.http);
    return this._baram;
  }

  /**
   * 마비노기의 내 캐릭터 목록, 던전 보상, NPC 상점, 경매장, 거대한 외침의 뿔피리 내역을 조회한다.
   *
   * @example
   * ```ts
   * const shop = await client.mabinogi.npcShop.getList({ npc_name: '델', server_name: '류트', channel: 1 });
   * const items = await client.mabinogi.auction.listItems({ auction_item_category: '검' });
   * ```
   */
  get mabinogi(): MabinogiClient {
    this._mabinogi ??= new MabinogiClient(this.http);
    return this._mabinogi;
  }

  /**
   * 바람의나라: 연의 캐릭터 정보와 칭호를 조회한다.
   *
   * @example
   * ```ts
   * const ocid = await client.baramYeon.getOcid('캐릭터명', '연');
   * const basic = await client.baramYeon.character.getBasic({ ocid });
   * ```
   */
  get baramYeon(): BaramYeonClient {
    this._baramYeon ??= new BaramYeonClient(this.http);
    return this._baramYeon;
  }

  /**
   * V4의 캐릭터 정보와 명예를 조회한다.
   *
   * @example
   * ```ts
   * const ocid = await client.v4.getOcid('캐릭터명');
   * const basic = await client.v4.character.getBasic({ ocid });
   * ```
   */
  get v4(): V4Client {
    this._v4 ??= new V4Client(this.http);
    return this._v4;
  }

  /**
   * 히트2의 캐릭터 정보(서버, 직업, 레벨, 접속 시각)를 조회한다.
   *
   * @example
   * ```ts
   * const ocid = await client.hit2.getOcid('캐릭터명');
   * const basic = await client.hit2.character.getBasic({ ocid });
   * ```
   */
  get hit2(): Hit2Client {
    this._hit2 ??= new Hit2Client(this.http);
    return this._hit2;
  }

  /**
   * NEXON Open API 자체의 공지(점검, API 변경 안내 등)를 조회한다.
   *
   * @example
   * ```ts
   * const { notice } = await client.platform.getNoticeList();
   * ```
   */
  get platform(): PlatformClient {
    this._platform ??= new PlatformClient(this.http);
    return this._platform;
  }
}
