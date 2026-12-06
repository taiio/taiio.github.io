import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Confetti } from "./Confetti";
import { Tile, type Entry } from "./Tile";
import { last, levelOf, TURN_SECONDS, WORDS_PER_LEVEL, type Lang } from "../game/rules";
import { useDepthTheme } from "../hooks/useDepthTheme";
import { T } from "../i18n";
import { setSoundLevel, sfx } from "../lib/sound";

type Side = "me" | "them";
type Props = {
  lang: Lang;
  chain: Entry[]; // chain[0] là từ khởi đầu
  chips: { label: string; value: number; side: Side }[];
  turn: Side | null; // null khi ván đã kết thúc
  turnLabel: string;
  left: number;
  canPlay: boolean;
  input: string;
  setInput: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
  msg: string;
  extra?: ReactNode; // vd. nút chat
};

// Giao diện ván chơi dùng chung cho chế độ chơi với máy và online.
export function Board(p: Props) {
  const t = T[p.lang];
  const end = useRef<HTMLLIElement>(null);
  const level = levelOf(p.chain.length - 1);
  const [burst, setBurst] = useState(0); // tầng vừa đạt, để hiện hiệu ứng lên tầng
  useDepthTheme(level);
  useEffect(() => {
    setSoundLevel(level); // khai báo trước hiệu ứng lên tầng để tiếng lên tầng đã ở cao độ mới
    return () => setSoundLevel(0);
  }, [level]);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [p.chain.length]);
  useEffect(() => {
    if (level === 0) return setBurst(0);
    sfx.level();
    setBurst(level);
    const id = setTimeout(() => setBurst(0), 1800);
    return () => clearTimeout(id);
  }, [level]);

  const key = last(p.lang, p.chain[p.chain.length - 1].word);
  const low = p.left <= 5;
  const pct = Math.max(0, Math.min(100, (p.left / TURN_SECONDS) * 100));
  return (
    <div className="board" data-turn={p.turn ?? undefined}>
      <div className="scores">
        {p.chips.map((c, i) => (
          <div key={i} className={`chip ${c.side} ${p.turn === c.side ? "on" : ""}`}><span>{c.label}</span><b>{c.value}</b></div>
        ))}
        {p.extra}
      </div>
      {p.turn && <div className={`turn ${p.turn}`} role="status">{p.turn === "me" ? "👉" : "⏳"} {p.turnLabel}</div>}
      <div className="clock">
        <span className={`secs ${low ? "low" : ""}`}>⏱ {Math.max(p.left, 0)}s</span>
        <span className={`level ${level >= 3 ? "hot" : ""}`}>🔥 {t.floor(level + 1)}</span>
      </div>
      <div className={`timer ${low ? "low" : ""}`} role="progressbar" aria-valuemin={0} aria-valuemax={TURN_SECONDS} aria-valuenow={Math.max(p.left, 0)}>
        <i style={{ width: `${pct}%` }} />
      </div>
      <ul className="chain">
        {p.chain.map((c, i) => (
          <Fragment key={i}>
            {i > 0 && i % WORDS_PER_LEVEL === 0 && <li className="floor" aria-hidden><span>{t.floor(i / WORDS_PER_LEVEL + 1)}</span></li>}
            <Tile lang={p.lang} entry={c} label={i === 0 ? t.seed : undefined} />
          </Fragment>
        ))}
        <li ref={end} aria-hidden />
      </ul>
      {burst > 0 && (
        <>
          <Confetti key={burst} count={70} />
          <div className="levelup" key={`t${burst}`} role="status">🔥 {t.levelUp(burst + 1)}</div>
        </>
      )}
      <form className="dock" onSubmit={p.onSubmit}>
        <div className="hint"><span>{t.startWith} <mark>{key}</mark></span></div>
        <input autoFocus value={p.input} onChange={(e) => p.setInput(e.target.value)} placeholder={t.placeholder}
          disabled={!p.canPlay} autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="send" />
        <button className="primary" disabled={!p.canPlay}>{t.send}</button>
        <p className="msg" role="status">{p.msg}</p>
      </form>
    </div>
  );
}
