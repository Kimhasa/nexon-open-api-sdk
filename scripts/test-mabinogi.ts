/**
 * 마비노기 실제 API Key로 SDK를 검증한다.
 * .env에 NEXON_MABINOGI_API_KEY를 설정하고 `yarn tsx scripts/test-mabinogi.ts`를 실행한다.
 *
 * 캐릭터 목록과 던전 보상은 API Key를 발급한 넥슨 계정의 캐릭터만 조회된다.
 * 그 계정에 마비노기 캐릭터가 없으면 던전 보상 확인은 건너뛴다.
 */
import 'dotenv/config';
import { strict as assert } from 'node:assert';
import { maskIdentifier, NexonClient, toNexonDate } from '../src/index.js';
import type { MabinogiOCID } from '../src/index.js';

const apiKey = process.env['NEXON_MABINOGI_API_KEY'];
if (!apiKey) {
  console.error('.env에 NEXON_MABINOGI_API_KEY를 설정하세요.');
  process.exit(1);
}

const { mabinogi } = new NexonClient({ apiKey });
const filters = { auction_item_category: '검' } as const;
// 던전 보상은 2026-12-10 데이터부터 조회된다. 오늘(KST)은 항상 그 이후라서 고정 날짜 대신 쓴다.
const rewardDate = toNexonDate('today', 540);

let passed = 0;
let failed = 0;

async function test(name: string, check: () => Promise<void>): Promise<void> {
  try {
    await check();
    passed++;
    console.log(`  ✅ ${name}`);
  } catch (error) {
    failed++;
    console.error(`  ❌ ${name}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function assertNextCursor(nextCursor: unknown): void {
  assert.ok(
    nextCursor === null || typeof nextCursor === 'string',
    'next_cursor는 문자열 또는 null이어야 합니다.',
  );
}

await test('npcShop.getList', async () => {
  const result = await mabinogi.npcShop.getList({
    npc_name: '델',
    server_name: '류트',
    channel: 1,
  });
  assert.ok(Array.isArray(result.shop), 'shop 배열 누락');
});
await test('auction.listItems', async () => {
  const result = await mabinogi.auction.listItems(filters);
  assert.ok(Array.isArray(result.auction_item), 'auction_item 배열 누락');
  if (result.next_cursor !== null) {
    assert.equal(
      typeof result.next_cursor,
      'string',
      'next_cursor는 문자열 또는 null이어야 합니다.',
    );
    const next = await mabinogi.auction.listItems({ ...filters, cursor: result.next_cursor });
    assert.ok(Array.isArray(next.auction_item), '다음 페이지의 auction_item 배열 누락');
  }
});
await test('auction.listHistory', async () => {
  const result = await mabinogi.auction.listHistory(filters);
  assert.ok(Array.isArray(result.auction_history), 'auction_history 배열 누락');
});
await test('auction.listByKeyword', async () => {
  const result = await mabinogi.auction.listByKeyword({ keyword: '숏,소드' });
  assert.ok(Array.isArray(result.auction_item), 'auction_item 배열 누락');
});
await test('hornBugleWorld.getHistory', async () => {
  const result = await mabinogi.hornBugleWorld.getHistory('류트');
  assert.ok(Array.isArray(result.horn_bugle_world_history), 'horn_bugle_world_history 배열 누락');
});

let ocid: MabinogiOCID | undefined;

await test('character.getList', async () => {
  const result = await mabinogi.character.getList();
  assert.ok(Array.isArray(result.account_list), 'account_list 배열 누락');
  const characters = result.account_list.flatMap((account) => {
    assert.ok(Array.isArray(account.character_list), 'character_list 배열 누락');
    return account.character_list;
  });
  ocid = characters[0]?.ocid;
  console.log(`    캐릭터 ${characters.length}명${ocid ? `, ocid: ${maskIdentifier(ocid)}` : ''}`);
});

if (ocid) {
  const target = ocid;

  await test('dungeon.listRewards', async () => {
    const result = await mabinogi.dungeon.listRewards({
      ocid: target,
      count: 10,
      date: rewardDate,
    });
    assert.ok(Array.isArray(result.dungeon_reward_history), 'dungeon_reward_history 배열 누락');
    assertNextCursor(result.next_cursor);
    if (result.next_cursor !== null) {
      const next = await mabinogi.dungeon.listRewards({
        ocid: target,
        count: 10,
        cursor: result.next_cursor,
      });
      assert.ok(
        Array.isArray(next.dungeon_reward_history),
        '다음 페이지의 dungeon_reward_history 배열 누락',
      );
    }
    console.log(`    ${rewardDate} 개인 보상 ${result.dungeon_reward_history.length}건`);
  });
  await test('dungeon.listSharedRewards', async () => {
    const result = await mabinogi.dungeon.listSharedRewards({
      ocid: target,
      count: 10,
      date: rewardDate,
    });
    assert.ok(
      Array.isArray(result.dungeon_shared_reward_history),
      'dungeon_shared_reward_history 배열 누락',
    );
    assertNextCursor(result.next_cursor);
    if (result.next_cursor !== null) {
      const next = await mabinogi.dungeon.listSharedRewards({
        ocid: target,
        count: 10,
        cursor: result.next_cursor,
      });
      assert.ok(
        Array.isArray(next.dungeon_shared_reward_history),
        '다음 페이지의 dungeon_shared_reward_history 배열 누락',
      );
    }
    console.log(
      `    ${rewardDate} 공용 상자 분배 보상 ${result.dungeon_shared_reward_history.length}건`,
    );
  });
} else {
  console.log(
    '  ⏭️  character.getList 로 얻은 캐릭터가 없어 dungeon.listRewards, dungeon.listSharedRewards 생략',
  );
}

console.log(`\n마비노기 E2E: ${passed} passed, ${failed} failed`);
process.exitCode = failed > 0 ? 1 : 0;
