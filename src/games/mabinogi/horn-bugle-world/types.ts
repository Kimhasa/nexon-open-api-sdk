// GET /mabinogi/v1/horn-bugle-world/history

/** 거대한 외침의 뿔피리로 보낸 메시지 한 건 */
export interface MabinogiHornBugleWorldMessage {
  /** 메시지를 보낸 캐릭터 이름 */
  readonly character_name: string;
  /** 메시지 내용. 큰따옴표(`"`)와 역슬래시(`\`)는 넥슨이 지우고 보낸다. */
  readonly message: string;
  /** 메시지를 보낸 시각 (UTC) */
  readonly date_send: string;
}

/** 한 서버의 뿔피리 메시지 목록. `client.mabinogi.hornBugleWorld.getHistory()` 의 응답이다. */
export interface MabinogiHornBugleWorldHistory {
  /** 조회 시점부터 최근 1시간 동안 서버의 모든 채널에 보낸 메시지. 최대 1,000개다. */
  readonly horn_bugle_world_history: readonly MabinogiHornBugleWorldMessage[];
}
