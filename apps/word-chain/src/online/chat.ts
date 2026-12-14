import { limitToLast, onValue, push, query, ref, remove, serverTimestamp, type Unsubscribe } from "firebase/database";
import { db, dbPath } from "./firebase";
import { cleanNick, cleanText, KEEP, toLines, type ChatLine } from "./chatLines";

export { MAX_CHAT, type ChatLine } from "./chatLines";

// Chat như number-rush: mỗi tin là một bản ghi trong Realtime Database, hai người cùng nghe thay đổi (không còn WebRTC:
// không cần TURN, không phụ thuộc loại mạng). Nằm ở chats/<mã phòng>, tách khỏi rooms/<mã phòng> vì các transaction của
// phòng ghi đè cả nhánh phòng; tách ra thì tin nhắn không bao giờ bị động tới và rules của tin nhắn tự đứng vững.
const at = (code: string) => ref(db!, dbPath(`chats/${code}`));

// push() trả về một "thenable" chứ không phải Promise thật: await để có Promise<void> chuẩn.
export async function sendChat(code: string, uid: string, nick: string, text: string): Promise<void> {
  await push(at(code), { uid, nick: cleanNick(nick), text: cleanText(text), t: serverTimestamp() });
}

/** Nghe tin nhắn mới nhất của phòng. Gọi cb với danh sách đầy đủ mỗi khi có thay đổi. */
export function watchChat(code: string, cb: (lines: ChatLine[]) => void, onError: (e: unknown) => void): Unsubscribe {
  return onValue(query(at(code), limitToLast(KEEP)), (s) => cb(toLines(s.val())), onError);
}

/** Chủ phòng xóa tin nhắn khi rời phòng (cố gắng thôi, lỗi thì bỏ qua). */
export const clearChat = (code: string) => remove(at(code)).catch(() => {});
