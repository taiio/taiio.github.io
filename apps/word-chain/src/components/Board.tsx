import { Fragment, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Fireworks } from "./Fireworks";
import { Tile, type Entry } from "./Tile";
import { last, levelOf, minLenAt, NO_RULE, TURN_SECONDS, WORDS_PER_LEVEL, type Lang, type RoomRule } from "../game/rules";
import { floorGradient, useDepthTheme } from "../hooks/useDepthTheme";
import { T } from "../i18n";
import { setSoundLevel, sfx } from "../lib/sound";

type Side = "me" | "them";
type Props = {
  lang: Lang; // ngôn ngữ giao diện
  wordLang: Lang; // ngôn ngữ nối chữ của ván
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
  rule?: RoomRule; // luật độ dài theo tầng (chỉ phòng online)
  extra?: ReactNode; // vd. nút chat
};

// Giao diện ván chơi dùng chung cho chế độ chơi với máy và online.
export function Board(p: Props) {
  const t = T[p.lang];
  const rule = p.rule ?? NO_RULE;
  const end = useRef<HTMLLIElement>(null);
  const level = levelOf(p.chain.length - 1);
  const [burst, setBurst] = useState(0); // tầng vừa đạt, để hiện hiệu ứng lên tầng
  useDepthTheme(level);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [p.chain.length]);
  useEffect(() => {
    setSoundLevel(level); // khai báo trước hiệu ứng lên tầng để tiếng lên tầng đã ở cao độ mới
    return () => setSoundLevel(0);
  }, [level]);
  useEffect(() => {
    if (level === 0) return setBurst(0);
    sfx.level();
    setBurst(level);
    const id = setTimeout(() => setBurst(0), 1800);
    return () => clearTimeout(id);
  }, [level]);

  const key = last(p.wordLang, p.chain[p.chain.length - 1].word);
  const need = minLenAt(rule, p.chain.length); // độ dài tối thiểu của từ sắp đánh
  const low = p.left <= 5;
  const pct = Math.max(0, Math.min(100, (p.left / TURN_SECONDS) * 100));
  const progress = (((p.chain.length - 1) % WORDS_PER_LEVEL) / WORDS_PER_LEVEL) * 100; // tiến độ lên tầng kế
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
        <div key={level} className={`floorbadge ${level >= 3 ? "hot" : ""}`} style={{ "--p": progress } as CSSProperties} role="img" aria-label={t.floor(level + 1)}>
          <span><small>{t.floorLabel}</small><b>{level + 1}</b></span>
        </div>
        <span className={`secs ${low ? "low" : ""}`}>⏱ {Math.max(p.left, 0)}s</span>
      </div>
      <div className={`timer ${low ? "low" : ""}`} role="progressbar" aria-valuemin={0} aria-valuemax={TURN_SECONDS} aria-valuenow={Math.max(p.left, 0)}>
        <i style={{ width: `${100 - pct}%` }} />
      </div>
      <ul className="chain">
        {p.chain.map((c, i) => (
          <Fragment key={i}>
            {i > 0 && i % WORDS_PER_LEVEL === 0 && (
              <li className="floor" aria-hidden><span style={{ background: floorGradient(i / WORDS_PER_LEVEL) }}>🔥 {t.floor(i / WORDS_PER_LEVEL + 1)}</span></li>
            )}
            <Tile lang={p.wordLang} entry={c} label={i === 0 ? t.seed : undefined} />
          </Fragment>
        ))}
        <li ref={end} aria-hidden />
      </ul>
      {burst > 0 && (
        <>
          <Fireworks key={burst} bursts={3} />
          <div className="levelup" key={`t${burst}`} role="status" aria-label={t.floor(burst + 1)}><small>🔥 {t.floorLabel}</small><b>{burst + 1}</b></div>
        </>
      )}
      <form className="dock" onSubmit={p.onSubmit}>
        <div className="hint">
          <span>{t.startWith} <mark>{key}</mark></span>
          {need > 0 && <span className="len on">{t.lenHintNow(need)}</span>}
          {need === 0 && rule.minLen > 0 && <span className="len">{t.lenHintLater(rule.fromFloor, rule.minLen)}</span>}
        </div>
        <input autoFocus value={p.input} onChange={(e) => p.setInput(e.target.value)} placeholder={t.placeholder}
          disabled={!p.canPlay} autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="send" />
        <button className="primary" disabled={!p.canPlay}>{t.send}</button>
        <p className="msg" role="status">{p.msg}</p>
      </form>
    </div>
  );
}
