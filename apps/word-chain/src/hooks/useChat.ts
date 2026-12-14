import { useCallback, useEffect, useRef, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../online/firebase";
import { sendChat, watchChat, type ChatLine } from "../online/chat";
import { sfx } from "../lib/sound";

export type ChatMsg = { id: string; mine: boolean; nick: string; text: string };

/** Chat của phòng (qua Realtime Database, như number-rush). Chưa nghe gì nếu thiếu `code`/`uid` hoặc `active` = false. */
export function useChat(code: string, uid: string, nick: string, active: boolean) {
  const [lines, setLines] = useState<ChatLine[]>([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");
  const [seen, setSeen] = useState("");        // id tin cuối đã xem: tin của người khác sau id này là "chưa đọc"
  const panelOpen = useRef(false);
  const lastId = useRef<string | null>(null);  // null = chưa nhận lần đầu (lịch sử phòng không kêu "ting")

  useEffect(() => {
    if (!db) return;
    return onValue(ref(db, ".info/connected"), (s) => setConnected(!!s.val()));
  }, []);

  useEffect(() => {
    setLines([]); setError(""); setSeen(""); lastId.current = null;
    if (!code || !uid || !active) return;
    return watchChat(
      code,
      (next) => {
        setLines(next);
        const tail = next.at(-1);
        if (lastId.current === null && tail) setSeen(tail.id);   // lần nhận đầu tiên là lịch sử của phòng: coi như đã đọc
        if (lastId.current !== null && tail && tail.id !== lastId.current && tail.uid !== uid && !panelOpen.current) sfx.chat();
        lastId.current = tail?.id ?? "";
        if (panelOpen.current && tail) setSeen(tail.id);
      },
      (e) => setError(String((e as { code?: string })?.code ?? e)),
    );
  }, [code, uid, active]);

  const messages: ChatMsg[] = lines.map((l) => ({ id: l.id, mine: l.uid === uid, nick: l.nick, text: l.text }));
  const unread = lines.filter((l) => l.id > seen && l.uid !== uid).length;

  const send = useCallback((raw: string) => {
    if (!code || !uid || !raw.trim()) return false;
    sendChat(code, uid, nick, raw).catch((e) => setError(String((e as { code?: string })?.code ?? e)));
    return true;
  }, [code, uid, nick]);

  const setPanelOpen = useCallback((open: boolean) => {
    panelOpen.current = open;
    if (open) setSeen(lastId.current ?? "");
  }, []);

  return { messages, connected, error, unread, send, setPanelOpen };
}
