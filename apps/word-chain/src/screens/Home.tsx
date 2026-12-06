import { useMemo } from "react";
import { T } from "../i18n";
import type { Lang } from "../game/rules";

const GLYPHS: Record<Lang, string> = { en: "ABCDEFGHIKLMNOPRSTUW", vi: "ĂÂÊÔƠƯĐNHCTMGQ" };

export function Home({ lang, wordLang, onPick, onRules }: { lang: Lang; wordLang: Lang; onPick: (m: "bot" | "online" | "quick") => void; onRules: () => void }) {
  const t = T[lang];
  const floaters = useMemo(
    () => Array.from({ length: 20 }, (_, i) => ({
      c: GLYPHS[lang][i % GLYPHS[lang].length],
      x: Math.random() * 100, s: 1.6 + Math.random() * 2.8, d: 9 + Math.random() * 9, dl: -Math.random() * 16,
    })),
    [lang],
  );
  return (
    <section className="home">
      <div className="floaters" aria-hidden>
        {floaters.map((f, i) => (
          <span key={i} style={{ left: `${f.x}%`, fontSize: `${f.s}rem`, animationDuration: `${f.d}s`, animationDelay: `${f.dl}s` }}>{f.c}</span>
        ))}
      </div>
      <div className="logo" aria-hidden>
        {[...t.title].map((c, i) => <span key={i} style={{ animationDelay: `${i * 90}ms` }}>{c === " " ? "\u00a0" : c}</span>)}
      </div>
      <p className="tag">{t.tagline}</p>
      <button className="mode m1" onClick={() => onPick("bot")}><b>🤖 {t.modeBot}</b><small>{t.botDesc}</small></button>
      <button className="mode m2" onClick={() => onPick("online")}><b>👥 {t.modeOnline}</b><small>{t.onlineDesc}</small></button>
      <button className="mode m3" onClick={() => onPick("quick")}><b>🎲 {t.quick}</b><small>{t.quickDesc}</small></button>
      <p className="rule">{t.rule(wordLang)}</p>
      <button className="ghost" onClick={onRules}>📖 {t.rulesBtn}</button>
    </section>
  );
}
