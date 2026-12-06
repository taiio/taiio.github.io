import { onDisconnect, ref, remove, runTransaction, set } from "firebase/database";
import type { Lang } from "../game/rules";
import { db, dbPath } from "./firebase";
import { matchStep, type Queue, type QueueEntry } from "./queue";
import { createRoom, getPlayerId, joinRoom, leaveRoom } from "./rooms";

const queueRef = (lang: Lang) => ref(db!, dbPath(`queue/${lang}`));
const myEntry = (lang: Lang) => ref(db!, dbPath(`queue/${lang}/${getPlayerId()}`));

/** Đứng vào hàng chờ; nếu mất kết nối thì server tự xóa mục này nên không ai bị ghép với "người ma". */
async function enqueue(lang: Lang, code: string) {
  await set(myEntry(lang), { code, at: Date.now() });
  onDisconnect(myEntry(lang)).remove().catch(() => {});
}

/**
 * Chơi ngẫu nhiên. Luôn tạo sẵn một phòng của mình, rồi:
 * - có người đang chờ: vào phòng của họ (phòng của mình bị đóng), `waiting = false`;
 * - chưa có ai: đứng vào hàng chờ và đợi người khác vào phòng của mình, `waiting = true`.
 */
export async function findMatch(lang: Lang, name: string): Promise<{ code: string; waiting: boolean }> {
  const me = getPlayerId();
  const code = await createRoom(lang, name);
  for (let i = 0; i < 5; i++) {
    const found: { opponent: QueueEntry | null } = { opponent: null };
    await runTransaction(queueRef(lang), (cur: Queue | null) => {
      const step = matchStep(cur, me, code, Date.now());
      found.opponent = step.opponent;
      return step.queue;
    });
    if (!found.opponent) {
      onDisconnect(myEntry(lang)).remove().catch(() => {});
      return { code, waiting: true };
    }
    // Phòng của người chờ có thể đã đóng hoặc đã đủ người: nếu vậy thì thử người kế tiếp
    if ((await joinRoom(found.opponent.code, name)) === lang) {
      await leaveRoom(code).catch(() => {});
      return { code: found.opponent.code, waiting: false };
    }
  }
  await enqueue(lang, code);
  return { code, waiting: true };
}

/** Hủy tìm trận: rút khỏi hàng chờ (người gọi tự rời phòng sau đó). */
export async function cancelSearch(lang: Lang) {
  await remove(myEntry(lang)).catch(() => {});
  await onDisconnect(myEntry(lang)).cancel().catch(() => {});
}
