import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { appRegistry } from "@/lib/registry";
import { resume } from "@/data/resume";
import { INTRO, PROMPT, bootLines, hero, run, scramble } from "@/lib/script";
import { PixelDog } from "@/components/PixelDog";
import type { Context, Line } from "@/lib/script";

// Every pause below is multiplied by this: raise it to slow the whole intro down, lower it to speed it up.
const PACE = 1.8;

const prompt = (cmd: string): Line => [{ text: PROMPT + " ", tone: "ok" }, { text: cmd, tone: "cmd" }];

/** Scrambled characters that settle, left to right, into the real text (the "decoding" effect). */
function Decode({ text, calm }: { text: string; calm: boolean }) {
  const [shown, setShown] = useState(() => (calm ? text : scramble(text, 0)));
  useEffect(() => {
    if (calm) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setShown(scramble(text, n));
      if (n >= text.length) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, [text, calm]);
  return <>{shown}</>;
}

/** `calm` = the visitor asked for less motion: everything is printed at once, nothing types or falls. */
export function Terminal({ calm }: { calm: boolean }) {
  const ctx = useMemo<Context>(() => ({ resume, apps: appRegistry }), []);
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState<string | null>(null);
  const [ready, setReady] = useState(false), [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const skipped = useRef(calm), history = useRef<string[]>([]), cursor = useRef(0);
  const wake = useRef(new Set<() => void>()), end = useRef<HTMLDivElement>(null), field = useRef<HTMLInputElement>(null);

  // Any key or click while it plays skips to the end: everything left is printed at once.
  const skip = () => { skipped.current = true; wake.current.forEach((f) => f()); };

  useEffect(() => {
    let alive = true;
    const sleep = (ms: number) => new Promise<void>((resolve) => {
      if (skipped.current) return resolve();
      const done = () => { window.clearTimeout(id); wake.current.delete(done); resolve(); };
      const id = window.setTimeout(done, ms * PACE);
      wake.current.add(done);
    });
    const push = (more: Line[]) => alive && setLines((l) => [...l, ...more]);
    const typeCommand = async (cmd: string) => {
      if (!skipped.current) {
        for (let i = 1; i <= cmd.length && !skipped.current; i++) { setTyping(cmd.slice(0, i)); await sleep(32); }
        await sleep(220);
      }
      setTyping(null);
      push([prompt(cmd)]);
    };

    (async () => {
      setLines([]);
      push(hero(ctx.resume)); await sleep(500);
      for (const l of bootLines(ctx.resume.name)) { push([l]); await sleep(l[0].tone === "dim" ? 60 : 120); }
      for (const cmd of INTRO) {
        await typeCommand(cmd);
        for (const l of run(cmd, ctx).lines) { push([l]); await sleep(70); }
        push([[{ text: "" }]]); await sleep(300);
      }
      push([[{ text: "Type help to see more: experience, education, open <app>.", tone: "dim" }]]);
      if (alive) { setReady(true); wake.current.clear(); }
    })();
    return () => { alive = false; wake.current.forEach((f) => f()); wake.current.clear(); };
  }, [ctx]);

  useEffect(() => {
    if (ready) return;
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) e.preventDefault(); skip(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready]);
  useEffect(() => { if (history.current.length) end.current?.scrollIntoView({ block: "end" }); }, [lines, ready]);
  useEffect(() => { if (ready) field.current?.focus({ preventScroll: true }); }, [ready]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const cmd = input.trim();
    setInput("");
    if (cmd) { history.current.push(cmd); cursor.current = history.current.length; }
    const out = run(cmd, ctx);
    if (out.action?.type === "clear") { setLines([]); return; }
    if (out.slow) {
      // joke commands run "live": one line at a time
      setBusy(true);
      setLines((l) => [...l, prompt(cmd)]);
      for (const l of out.lines) { await new Promise((r) => window.setTimeout(r, 380)); setLines((all) => [...all, l]); }
      setBusy(false);
      window.setTimeout(() => field.current?.focus({ preventScroll: true }), 0);
    } else {
      setLines((l) => [...l, prompt(cmd), ...out.lines]);
    }
    const act = out.action;
    if (act?.type === "open") window.setTimeout(() => { window.location.href = act.href; }, 600);
  };
  const keys = (e: KeyboardEvent<HTMLInputElement>) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) { e.preventDefault(); cursor.current = Math.max(0, cursor.current - 1); setInput(h[cursor.current]); }
    if (e.key === "ArrowDown") { e.preventDefault(); cursor.current = Math.min(h.length, cursor.current + 1); setInput(h[cursor.current] ?? ""); }
  };

  return (
    <div className="term" onPointerDown={() => (ready ? field.current?.focus({ preventScroll: true }) : skip())}>
      <div role="log" aria-label="Portfolio terminal">
        {lines.map((l, i) => (
          <div key={i} className={l[0]?.center ? "ln center" : l[0]?.box ? "ln box" : "ln"}>
            {l.map((p, j) => (p.dog ? <PixelDog key={j} calm={calm} /> : p.href
              ? <a key={j} className={`t-${p.tone ?? "link"}`} href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" onPointerDown={(e) => e.stopPropagation()}>{p.text}</a>
              : <span key={j} className={p.tone ? `t-${p.tone}` : undefined} style={p.fit ? { fontSize: `min(${p.fit.max}px, calc(88vw / ${p.fit.cols * 0.62}))`, lineHeight: 1.15 } : undefined}>{p.decode ? <Decode text={p.text} calm={calm} /> : p.text}</span>))}
          </div>
        ))}
        {typing !== null && <div className="ln"><span className="t-ok">{PROMPT} </span><span className="t-cmd">{typing}</span><span className="cursor" /></div>}
      </div>
      {ready && (
        <form className="ln prompt" onSubmit={submit}>
          <label htmlFor="cmd" className="t-ok">{PROMPT}&nbsp;</label>
          <input id="cmd" ref={field} value={input} disabled={busy} onChange={(e) => setInput(e.target.value)} onKeyDown={keys}
            autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Type a command, for example help" />
        </form>
      )}
      {!ready && <div className="skip">press any key to skip</div>}
      <div ref={end} />
    </div>
  );
}
