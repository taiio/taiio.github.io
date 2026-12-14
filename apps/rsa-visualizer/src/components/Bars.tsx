import type { Base, InputType } from "../lib/types.ts";
import type { Ui } from "../i18n.ts";
import { Icon } from "./Icon.tsx";
import type { IconName } from "./Icon.tsx";

export type Go = "first" | "last" | -10 | -1 | 1 | 10;
const GO: { go: Go; icon: IconName; label: keyof Ui }[] = [
  { go: "first", icon: "first", label: "first" }, { go: -10, icon: "-10", label: "back10" }, { go: -1, icon: "-1", label: "back1" },
  { go: 1, icon: "1", label: "next1" }, { go: 10, icon: "10", label: "next10" }, { go: "last", icon: "last", label: "last" },
];

export interface BarsProps {
  L: Ui; lang: string; type: InputType; msg: string; base: Base; p: string; q: string; e: string; lo: string; hi: string;
  speed: number; playing: boolean; pressed: Go | null; index: number; total: number; error: string;
  onType: (v: InputType) => void; onMsg: (v: string) => void; onBase: (v: Base) => void;
  onP: (v: string) => void; onQ: (v: string) => void; onE: (v: string) => void; onLo: (v: string) => void; onHi: (v: string) => void;
  onRandom: () => void; onGo: (g: Go) => void; onPlay: () => void; onSpeed: (v: number) => void; onSeek: (v: number) => void;
  onLang: () => void; onTheme: () => void;
}

/** The three toolbars, the step slider and the error line. */
export function Bars(b: BarsProps) {
  const { L } = b;
  const goBtn = (go: Go) => {
    const g = GO.find((x) => x.go === go)!, label = L[g.label] as string;
    return <button key={g.icon} className={b.pressed === go ? "pressed" : ""} onClick={() => b.onGo(go)} title={label} aria-label={label}><Icon name={g.icon} /></button>;
  };
  const num = (id: string, label: string | undefined, value: string, on: (v: string) => void) => (
    <>{label}<input className="k" id={id} value={value} onChange={(x) => on(x.target.value)} aria-label={label ?? id} inputMode={id === "lo" || id === "hi" ? "numeric" : undefined} /></>
  );
  return (
    <>
      <div className="bar">
        <button onClick={b.onLang} title={L.switchLang} aria-label={L.switchLang}><Icon name="globe" /> {L.langButton}</button>
        <button onClick={b.onTheme} title={L.theme} aria-label={L.theme}><Icon name="theme" /></button>
        <select value={b.type} onChange={(x) => b.onType(x.target.value as InputType)} aria-label={L.inputType}>
          <option value="text">Text</option><option value="hex">Hex</option><option value="bin">Bin</option><option value="dec">Num</option>
        </select>
        <input id="msg" value={b.msg} onChange={(x) => b.onMsg(x.target.value)} placeholder={L.messagePh} aria-label={L.message} />
        <select value={b.base} onChange={(x) => b.onBase(Number(x.target.value) as Base)} aria-label={L.displayBase}>
          <option value={2}>Bin</option><option value={16}>Hex</option><option value={10}>Dec</option>
        </select>
      </div>
      <div className="bar">
        {num("p", "p", b.p, b.onP)}{num("q", "q", b.q, b.onQ)}{num("e", "e", b.e, b.onE)}
        <button onClick={b.onRandom} title={L.genKeys} aria-label={L.genKeys}><Icon name="key" /></button>
        <span>{L.pqFrom}</span>{num("lo", undefined, b.lo, b.onLo)}<span>{L.to}</span>{num("hi", undefined, b.hi, b.onHi)}
      </div>
      <div className="bar">
        {goBtn("first")}{goBtn(-10)}{goBtn(-1)}{goBtn(1)}
        <button className={b.playing ? "on" : ""} aria-pressed={b.playing} onClick={b.onPlay} title={b.playing ? L.pause : L.play} aria-label={b.playing ? L.pause : L.play}><Icon name={b.playing ? "pause" : "play"} /></button>
        {goBtn(10)}{goBtn("last")}
        <select value={b.speed} onChange={(x) => b.onSpeed(Number(x.target.value))} aria-label={L.speed}>
          <option value={1100}>{L.slow}</option><option value={600}>{L.medium}</option><option value={250}>{L.fast}</option>
        </select>
        <span>{b.total ? `${b.index}/${b.total - 1}` : ""}</span>
      </div>
      <input id="range" type="range" min={0} max={Math.max(0, b.total - 1)} value={b.index} onChange={(x) => b.onSeek(Number(x.target.value))} aria-label={L.stepLabel} />
      <div id="err" role="alert">{b.error}</div>
    </>
  );
}
