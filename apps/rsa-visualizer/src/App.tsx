import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Bars } from "./components/Bars.tsx";
import type { Go } from "./components/Bars.tsx";
import { PemPanel } from "./components/PemPanel.tsx";
import { Tooltip } from "./components/Tooltip.tsx";
import { Walk } from "./components/Walk.tsx";
import { ui } from "./i18n.ts";
import { generateKeys } from "./lib/generate.ts";
import { getBytes, showBytes } from "./lib/input.ts";
import { build } from "./lib/steps.ts";
import { makeT } from "./lib/types.ts";
import type { Base, Gen, InputType, Lang } from "./lib/types.ts";

const read = (key: string): string | null => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } };
const rand32 = () => crypto.getRandomValues(new Uint32Array(1))[0];

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (read("lang") === "vi" ? "vi" : "en"));
  const [theme, setTheme] = useState<string | null>(() => read("theme"));
  const [type, setType] = useState<InputType>("text"), [msg, setMsg] = useState("abc"), [base, setBase] = useState<Base>(2);
  const [p, setP] = useState("61"), [q, setQ] = useState("53"), [e, setE] = useState("17"), [lo, setLo] = useState("1000"), [hi, setHi] = useState("9999");
  const [gen, setGen] = useState<Gen | null>(null), [randError, setRandError] = useState("");
  const [i, setI] = useState(0), [playing, setPlaying] = useState(false), [speed, setSpeed] = useState(600), [pressed, setPressed] = useState<Go | null>(null);
  const t = useMemo(() => makeT(lang), [lang]), L = ui(lang);

  // Everything on screen comes from this list of steps; the page only moves a pointer along it.
  const result = useMemo(() => build({ type, msg, p, q, e, base, gen, t }), [type, msg, p, q, e, base, gen, t]);
  const total = result.ok ? result.steps.length : 0;
  const index = Math.min(i, Math.max(0, total - 1));
  const at = useRef({ index, total });
  useLayoutEffect(() => { at.current = { index, total }; });   // what the autoplay timer reads

  const stop = useCallback(() => setPlaying(false), []);
  const go = (v: number) => setI(Math.max(0, Math.min(total - 1, v)));
  const jump = (g: Go) => {
    stop();
    go(g === "first" ? 0 : g === "last" ? total - 1 : index + g);
    setPressed(g);   // the button lights up for a moment, also when the key was pressed on the keyboard
    window.setTimeout(() => setPressed((x) => (x === g ? null : x)), 150);
  };
  const toggle = () => {
    if (playing) return stop();
    if (index === total - 1) setI(0);
    setPlaying(true);
  };
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const next = Math.min(at.current.index + 1, at.current.total - 1);
      setI(next);
      if (next >= at.current.total - 1) setPlaying(false);
    }, speed);
    return () => window.clearInterval(id);
  }, [playing, speed]);

  // Any change to the inputs stops autoplay and clears the random-generation error.
  const edit = <V,>(set: (v: V) => void) => (v: V) => { stop(); setRandError(""); set(v); };
  const changeType = (next: InputType) => {
    if (result.ok) { const shown = showBytes(next, result.keys.bytes); if (shown !== null) setMsg(shown); }
    edit(setType)(next);
  };
  const random = () => {
    stop();
    const g = generateKeys(Number(lo), Number(hi), rand32, t);
    if (!g.ok) return setRandError(g.error);
    setRandError(""); setGen(g.gen); setP(String(g.p)); setQ(String(g.q)); setE(String(g.e));
    let fits = false;
    try { fits = getBytes(type, msg, t).every((b) => BigInt(b) < g.p * g.q); } catch { /* the message is invalid anyway */ }
    if (!fits) { setType("dec"); setMsg("4 7"); }
    setI(0);
  };

  useEffect(() => {
    const onKey = (v: KeyboardEvent) => {
      const tag = (v.target as HTMLElement).tagName;
      if (v.key === "Enter" && tag !== "BUTTON") return jump(1);
      if (/INPUT|SELECT/.test(tag)) return;
      if (v.key === " ") { if (tag === "BUTTON") return; v.preventDefault(); return toggle(); }
      const a: Go | undefined = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: 10, ArrowDown: -10, Home: "first", End: "last" } as Record<string, Go>)[v.key];
      if (a !== undefined) { v.preventDefault(); jump(a); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  useEffect(() => { document.documentElement.lang = lang; document.title = L.title; write("lang", lang); }, [lang, L.title]);
  useEffect(() => { if (theme) document.documentElement.dataset.theme = theme; }, [theme]);
  const flipTheme = () => {
    const current = theme ?? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"), next = current === "light" ? "dark" : "light";
    setTheme(next); write("theme", next);
  };
  const flipLang = () => { stop(); setLang(lang === "vi" ? "en" : "vi"); };

  // Keep the tallest height seen so far, so what is below does not jump up and down while stepping.
  const app = useRef<HTMLDivElement>(null), lastResult = useRef(result);
  useLayoutEffect(() => {
    const el = app.current;
    if (!el) return;
    if (lastResult.current !== result) { el.style.minHeight = ""; lastResult.current = result; }
    el.style.minHeight = `${Math.max(parseFloat(el.style.minHeight) || 0, el.offsetHeight)}px`;
  });

  const error = randError || (result.ok ? "" : result.error);
  const step = result.ok ? result.steps[index] : null;
  return (
    <>
      <Bars L={L} lang={lang} type={type} msg={msg} base={base} p={p} q={q} e={e} lo={lo} hi={hi} speed={speed} playing={playing} pressed={pressed} index={index} total={total} error={error}
        onType={changeType} onMsg={edit(setMsg)} onBase={setBase} onP={edit(setP)} onQ={edit(setQ)} onE={edit(setE)} onLo={setLo} onHi={setHi}
        onRandom={random} onGo={jump} onPlay={toggle} onSpeed={setSpeed} onSeek={(v) => { stop(); go(v); }} onLang={flipLang} onTheme={flipTheme} />
      {result.ok && step && (
        <>
          <div ref={app}><Walk keys={result.keys} step={step} base={base} type={type} L={L} t={t} /></div>
          <div className="cols" id="pems">
            <PemPanel title="Public key (PEM, SPKI)" tip={L.tipPub} text={step.stage >= 6 ? result.keys.pub : "…"} dim={!(step.stage === 6 && !!step.hl.e)} L={L} />
            <PemPanel title="Private key (PEM, PKCS#8)" tip={L.tipPriv} text={step.stage >= 6 ? result.keys.priv : "…"} dim={!(step.stage === 6 && !!step.hl.d)} L={L} />
          </div>
          <p className="mute">{L.footer}</p>
        </>
      )}
      <Tooltip onPin={stop} resetKey={`${index}|${lang}|${base}`} />
    </>
  );
}
