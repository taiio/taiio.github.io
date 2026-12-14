import { onValue, ref as dbRef, runTransaction, type Unsubscribe } from "firebase/database";
import { auth, db, dbPath } from "./firebase";
import { NO_RULE, type Lang, type RoomRule } from "../game/rules";

// Dạng dữ liệu dùng trong UI
export type Room = {
  lang: Lang;
  players: [string, string]; // [chủ phòng, khách]
  names: [string, string];
  words: string[]; // words[0] do hệ thống ra
  turn: 0 | 1;
  status: "lobby" | "countdown" | "playing" | "over" | "closed";
  winner: 0 | 1 | null;
  round: number; // số ván đã chơi; người đi trước luân phiên theo ván
  rule: RoomRule; // luật độ dài từ theo tầng
};

// Dạng lưu trong Realtime Database (phẳng để viết rules cho dễ; mảng rỗng và null không được lưu)
type RoomDB = {
  lang: Lang; host: string; guest: string; hostName: string; guestName: string; fromFloor?: number; minLen?: number;
  words?: string[]; turn: 0 | 1; status: Room["status"]; winner: number; round: number;
};

const toRoom = (r: RoomDB): Room => ({
  lang: r.lang,
  players: [r.host, r.guest ?? ""],
  names: [r.hostName, r.guestName ?? ""],
  words: r.words ?? [],
  turn: r.turn,
  status: r.status,
  winner: r.winner >= 0 ? (r.winner as 0 | 1) : null,
  round: r.round,
  rule: { fromFloor: r.fromFloor ?? NO_RULE.fromFloor, minLen: r.minLen ?? 0 },
});

const d = () => {
  if (!db) throw new Error("Firebase is not configured");
  return db;
};
const ref = (code: string) => dbRef(d(), dbPath(`rooms/${code}`));

export const getPlayerId = (): string => auth?.currentUser?.uid ?? "";

// Transaction: hàm có thể chạy nhiều lần (lần đầu với cache cục bộ, thường là null) nên phải thuần túy.
// fn trả về undefined = từ chối thay đổi.
async function tx(code: string, fn: (r: RoomDB) => RoomDB | undefined): Promise<void> {
  let applied = false;
  await runTransaction(ref(code), (cur: RoomDB | null) => {
    applied = false;
    if (cur === null) return cur;
    const next = fn(cur);
    applied = next !== undefined;
    return next;
  });
  if (!applied) throw new Error("stale");
}

export async function createRoom(lang: Lang, name: string, rule: RoomRule = NO_RULE): Promise<string> {
  const me = getPlayerId();
  if (!me) throw Object.assign(new Error("not signed in"), { code: "unauthenticated" });
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  for (let i = 0; i < 5; i++) {
    const code = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
    const room: RoomDB = { lang, host: me, guest: "", hostName: name, guestName: "", fromFloor: rule.fromFloor, minLen: rule.minLen, turn: 0, status: "lobby", winner: -1, round: 0 };
    // Chỉ tạo khi mã chưa tồn tại; trùng mã thì thử mã khác
    const res = await runTransaction(ref(code), (cur: RoomDB | null) => (cur === null ? room : undefined));
    if (res.committed) return code;
  }
  throw new Error("no free code");
}

/** Kết quả vào phòng: ngôn ngữ của phòng nếu vào được (hoặc vào lại), "full" nếu đã đủ người/đã bắt đầu, "missing" nếu không có phòng. */
export type JoinOutcome = "missing" | "full" | Lang;

export async function joinRoom(code: string, name: string): Promise<JoinOutcome> {
  // `as` vì out chỉ được gán trong callback của transaction: không có nó TypeScript cho rằng out luôn là "missing"
  let out = "missing" as JoinOutcome;
  await runTransaction(ref(code), (cur: RoomDB | null) => {
    out = "missing";
    if (cur === null) return cur;
    if (cur.status === "closed") return undefined;
    const id = getPlayerId();
    out = cur.lang;
    if (cur.host === id || cur.guest === id) return undefined; // vào lại phòng của mình
    if (cur.guest || cur.status !== "lobby") { out = "full"; return undefined; }
    return { ...cur, guest: id, guestName: name, status: "countdown" as const }; // đủ 2 người: vào đếm ngược
  });
  return out;
}

// Hết đếm ngược thì bắt đầu ván. Cả hai máy đều thử, máy nào đếm xong trước thắng; lần gọi sau bị từ chối.
export const startGame = (code: string, firstWord: string) =>
  tx(code, (r) => {
    const id = getPlayerId();
    const ok = r.status === "countdown" && r.guest && (r.host === id || r.guest === id);
    return ok ? { ...r, status: "playing", words: [firstWord], turn: (r.round % 2) as 0 | 1, winner: -1, round: r.round + 1 } : undefined;
  });

// Chơi lại: một trong hai người bấm là cả hai cùng vào đếm ngược.
export const beginCountdown = (code: string) =>
  tx(code, (r) => {
    const id = getPlayerId();
    return r.status === "over" && r.guest && (r.host === id || r.guest === id) ? { ...r, status: "countdown" } : undefined;
  });

// Chủ phòng rời = đóng phòng. Khách rời giữa ván = chủ phòng thắng.
export const leaveRoom = (code: string) =>
  tx(code, (r) => {
    const id = getPlayerId();
    if (r.host === id) return { ...r, status: "closed" };
    if (r.guest === id) {
      // Khách rời: đang đếm ngược thì phòng quay về chờ người mới, đang chơi thì chủ phòng thắng
      const status = r.status === "playing" ? "over" : r.status === "countdown" ? "lobby" : r.status;
      return { ...r, guest: "", guestName: "", status, ...(r.status === "playing" ? { winner: 0 } : {}) };
    }
    return undefined;
  });

export const watchRoom = (code: string, cb: (r: Room | null) => void, onError?: (e: Error) => void): Unsubscribe =>
  onValue(ref(code), (s) => cb(s.exists() ? toRoom(s.val() as RoomDB) : null), (e) => onError?.(e));

export const playMove = (code: string, me: 0 | 1, word: string) =>
  tx(code, (r) => {
    const words = r.words ?? [];
    if (r.status !== "playing" || r.turn !== me || words.includes(word)) return undefined;
    const next: RoomDB = { ...r, words: [...words, word], turn: (1 - me) as 0 | 1 };
    return next;
  });

// Người đang đến lượt mà hết giờ thì thua. Gọi nhiều lần cũng an toàn (lần sau bị từ chối).
export const claimTimeout = (code: string, loser: 0 | 1) =>
  tx(code, (r) => (r.status === "playing" && r.turn === loser ? { ...r, status: "over", winner: 1 - loser } : undefined));
