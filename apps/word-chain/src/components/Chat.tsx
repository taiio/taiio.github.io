import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Lang } from "../game/rules";
import type { ChatMsg } from "../hooks/useChat";
import { MAX_CHAT } from "../online/chatText";

const EMOJI = ["😀", "👍", "😮", "😅", "🔥", "🎉"];
import { T } from "../i18n";

export function ChatToggle({ lang, unread, onClick }: { lang: Lang; unread: number; onClick: () => void }) {
  return (
    <button className="round chat-toggle" onClick={onClick} aria-label={T[lang].chat}>
      💬{unread > 0 && <span className="badge">{unread}</span>}
    </button>
  );
}

type SheetProps = { lang: Lang; messages: ChatMsg[]; connected: boolean; error: string; onSend: (text: string) => boolean; onClose: () => void };

/** Khung chat trượt lên từ dưới màn hình. */
export function ChatSheet({ lang, messages, connected, error, onSend, onClose }: SheetProps) {
  const t = T[lang];
  const [text, setText] = useState("");
  const end = useRef<HTMLLIElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [messages.length]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (onSend(text)) setText("");
  };
  return (
    <div className="overlay sheet-bg" onClick={onClose}>
      <section className="sheet" role="dialog" aria-modal="true" aria-label={t.chat} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <b>💬 {t.chat}</b>
          <small className={connected ? "on" : ""}>{connected ? `● ${t.chatOnline}` : `○ ${t.chatConnecting}`}</small>
          <button className="ghost round" onClick={onClose} aria-label={t.close}>✕</button>
        </div>
        <ul className="chat-list">
          {messages.length === 0 && <li className="chat-empty">{connected ? t.chatEmpty : error ? t.chatError(error) : t.chatHint}</li>}
          {messages.map((m) => <li key={m.id} className={`bubble ${m.mine ? "mine" : "theirs"}`}>{!m.mine && m.nick && <small>{m.nick}</small>}{m.text}</li>)}
          <li ref={end} aria-hidden />
        </ul>
        <div className="emo" role="group">
          {EMOJI.map((e) => <button key={e} type="button" className="ghost" aria-label={e} disabled={!connected} onClick={() => setText((v) => (v + e).slice(0, MAX_CHAT))}>{e}</button>)}
        </div>
        <form className="chat-form" onSubmit={submit}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t.chatPlaceholder} maxLength={MAX_CHAT} disabled={!connected} />
          <button className="primary" disabled={!connected || !text.trim()}>{t.send}</button>
        </form>
      </section>
    </div>
  );
}
