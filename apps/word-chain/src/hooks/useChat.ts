import { useCallback, useEffect, useRef, useState } from "react";
import { openChat, type ChatLink } from "../online/chat";
import { cleanChat } from "../online/chatText";
import { sfx } from "../lib/sound";

export type ChatMsg = { id: number; mine: boolean; text: string };

const KEEP = 100; // chỉ giữ tin nhắn gần nhất

/** Chat P2P giữa hai người trong phòng. `peer` là uid của người còn lại (rỗng nếu chưa có ai). */
export function useChat(code: string, role: 0 | 1 | -1, peer: string) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [connected, setConnected] = useState(false);
  const [unread, setUnread] = useState(0);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0); // khách tự bắt tay lại nếu 12 giây vẫn chưa nối được
  const link = useRef<ChatLink | null>(null);
  const panelOpen = useRef(false);
  const seq = useRef(0);

  useEffect(() => {
    if (!code || role < 0 || !peer) return;
    let alive = true;
    setError("");
    if (attempt === 0) { setMessages([]); setUnread(0); }
    link.current = openChat(code, role as 0 | 1, {
      onState: (c) => { if (alive) { setConnected(c); if (c) setError(""); } },
      onError: (e) => { if (alive) setError(String((e as { code?: string })?.code ?? e)); },
      onMessage: (text) => {
        if (!alive) return;
        setMessages((m) => [...m.slice(-(KEEP - 1)), { id: ++seq.current, mine: false, text }]);
        if (!panelOpen.current) { setUnread((n) => n + 1); sfx.chat(); }
      },
    });
    return () => {
      alive = false;
      link.current?.close();
      link.current = null;
      setConnected(false);
    };
  }, [code, role, peer, attempt]);

  useEffect(() => { setAttempt(0); }, [code, peer]);
  useEffect(() => {
    if (role !== 1 || !peer || connected || attempt >= 3) return;
    const id = setTimeout(() => setAttempt((a) => a + 1), 12000);
    return () => clearTimeout(id);
  }, [role, peer, connected, attempt]);

  const send = useCallback((raw: string) => {
    const text = cleanChat(raw);
    if (!text || !link.current?.send(text)) return false;
    setMessages((m) => [...m.slice(-(KEEP - 1)), { id: ++seq.current, mine: true, text }]);
    return true;
  }, []);

  const setPanelOpen = useCallback((open: boolean) => {
    panelOpen.current = open;
    if (open) setUnread(0);
  }, []);

  return { messages, connected, error, unread, send, setPanelOpen };
}
