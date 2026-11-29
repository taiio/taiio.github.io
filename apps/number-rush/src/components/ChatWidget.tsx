import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react';
import { useT } from './I18nProvider';
import { PENS } from '@/lib/pens';
import type { ChatMsg } from '@/lib/types';

const EMOJI = ['😀', '👍', '😮', '😅', '🔥', '🎉'];

// Square floating button + overlay panel; a red dot shows messages from others while closed.
export default function ChatWidget({ chat, meMid, onSend }: { chat: ChatMsg[]; meMid: string; onSend: (text: string) => void }) {
  const t = useT(), last = chat.at(-1)?.id ?? '';
  const [open, setOpen] = useState(false), [seen, setSeen] = useState(last), [text, setText] = useState('');
  const btn = useRef<HTMLButtonElement>(null), inp = useRef<HTMLInputElement>(null), list = useRef<HTMLUListElement>(null);
  useEffect(() => { if (open) { setSeen(last); if (list.current) list.current.scrollTop = 1e9; } }, [open, last]);
  useEffect(() => { if (open) inp.current?.focus(); }, [open]);
  const unread = open ? 0 : chat.filter((m) => m.id > seen && m.mid !== meMid).length;
  const close = () => { setOpen(false); btn.current?.focus(); };
  const submit = (e: FormEvent) => { e.preventDefault(); const v = text.trim(); if (!v) return; onSend(v); setText(''); };

  return (
    <div className="chatbox">
      {open && (
        <div className="chatp" role="dialog" aria-label={t('chat.title')} onKeyDown={(e: KeyboardEvent) => e.key === 'Escape' && close()}>
          <div className="chath"><strong>{t('chat.title')}</strong><button type="button" className="chatx" onClick={close} aria-label={t('chat.close')}>×</button></div>
          <ul ref={list} aria-live="polite">
            {chat.map((m) => (
              <li key={m.id}>
                <b style={{ color: m.seat === null ? 'var(--muted)' : PENS[m.seat].color }}>{m.nick}</b>
                {m.seat === null && <em> ({t('chat.spec')})</em>} {m.text}
              </li>
            ))}
          </ul>
          <div className="emo" role="group">
            {EMOJI.map((e) => <button key={e} type="button" aria-label={t('chat.emoji', { e })} onClick={() => { setText((v) => v + e); inp.current?.focus(); }}>{e}</button>)}
          </div>
          <form onSubmit={submit}>
            <input ref={inp} value={text} onChange={(e: ChangeEvent<HTMLInputElement>) => setText(e.target.value)} maxLength={140} placeholder={t('chat.ph')} aria-label={t('chat.ph')} autoComplete="off" />
            <button className="btn" disabled={!text.trim()}>{t('chat.send')}</button>
          </form>
        </div>
      )}
      <button ref={btn} type="button" className="chatbtn" aria-expanded={open} aria-label={unread ? t('chat.openn', { n: unread }) : t('chat.open')} onClick={() => (open ? close() : setOpen(true))}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 5.5C4 4.7 4.7 4 5.5 4h13c.8 0 1.5.7 1.5 1.5v9c0 .8-.7 1.5-1.5 1.5H11l-4.5 3.5V16h-1C4.7 16 4 15.3 4 14.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" /></svg>
        {unread > 0 && <i className="dot" />}
      </button>
    </div>
  );
}
