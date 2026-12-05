import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Board } from "../components/Board";
import { LangPicker } from "../components/LangPicker";
import { Result } from "../components/Result";
import type { Entry } from "../components/Tile";
import { exists, loadWords, pick } from "../game/dictionary";
import { first, last, norm, TURN_SECONDS, validShape, wordPoints, type Lang } from "../game/rules";
import { T } from "../i18n";
import { sfx } from "../lib/sound";

type Phase = "setup" | "play" | "over";
type Props = { lang: Lang; onLang: (l: Lang) => void; active: boolean; onExit: () => void };

/** Chế độ đấu với máy. `active` = false (đang mở tab Cách chơi) thì đồng hồ tạm dừng. */
export function BotGame({ lang, onLang, active, onExit }: Props) {
  const t = T[lang];
  const [phase, setPhase] = useState<Phase>("setup");
  const [chain, setChain] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [left, setLeft] = useState(TURN_SECONDS);
  const [busy, setBusy] = useState(false); // đang kiểm tra từ hoặc chờ máy trả lời
  const [botTurn, setBotTurn] = useState(false);
  const [score, setScore] = useState(0);
  const [won, setWon] = useState(false);
  const used = useMemo(() => new Set(chain.map((c) => c.word)), [chain]);

  const fail = (m: string) => { sfx.error(); setMsg(m); };
  const finish = (victory: boolean) => {
    setWon(victory);
    setPhase("over");
    (victory ? sfx.win : sfx.lose)();
  };

  useEffect(() => {
    if (!active || phase !== "play" || busy) return;
    if (left <= 0) return finish(false);
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, phase, busy, left]);
  useEffect(() => { if (active && phase === "play" && !busy && left > 0 && left <= 5) sfx.tick(left <= 3); }, [left]);

  const start = async () => {
    try { await loadWords(lang); } catch { return fail(t.loadFail); }
    setChain([{ by: "seed", word: pick(lang, new Set())! }]);
    setScore(0);
    setLeft(TURN_SECONDS);
    setMsg("");
    setInput("");
    setPhase("play");
    sfx.start();
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const w = norm(input);
    if (busy || !w) return;
    const prev = chain[chain.length - 1].word;
    if (!validShape(lang, w)) return fail(t.badShape);
    if (first(lang, w) !== last(lang, prev)) return fail(t.badChain(last(lang, prev)));
    if (used.has(w)) return fail(t.used);

    setBusy(true);
    setMsg(t.checking);
    if (!(await exists(lang, w))) {
      setBusy(false);
      return fail(t.notFound);
    }
    const next: Entry[] = [...chain, { by: "you", word: w }];
    setChain(next);
    setBotTurn(true);
    sfx.ok();
    setScore((s) => s + wordPoints(w));
    setInput("");
    setMsg("");
    await new Promise((r) => setTimeout(r, 450));

    const reply = pick(lang, new Set(next.map((c) => c.word)), last(lang, w));
    setBotTurn(false);
    setBusy(false);
    if (!reply) return finish(true);
    setChain([...next, { by: "bot", word: reply }]);
    sfx.reply();
    setLeft(TURN_SECONDS);
  };

  if (phase === "setup")
    return (
      <section className="hero">
        <p className="rule">{t.rule}</p>
        <LangPicker lang={lang} onChange={onLang} />
        <button className="primary big" onClick={start}>{t.start}</button>
        <p className="msg" role="status">{msg}</p>
      </section>
    );

  return (
    <>
      <Board lang={lang} chain={chain} left={left} msg={msg} input={input} setInput={setInput} onSubmit={submit}
        chips={[{ label: t.score, value: score, side: "me" }]}
        turn={phase === "play" ? (botTurn ? "them" : "me") : null}
        turnLabel={botTurn ? t.botThinking : t.yourTurn}
        canPlay={phase === "play" && !busy} />
      {phase === "over" && (
        <Result win={won} title={won ? t.botStuck : t.timeout} sub={`${score}`}>
          <button className="primary" onClick={start}>{t.again}</button>
          <button onClick={onExit}>{t.back}</button>
        </Result>
      )}
    </>
  );
}
