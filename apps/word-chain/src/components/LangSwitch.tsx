import type { Lang } from "../game/rules";

const OPTIONS: Lang[] = ["vi", "en"];

/** Ngôn ngữ GIAO DIỆN (i18n), nằm góc phải trên. Không liên quan đến ngôn ngữ nối chữ của ván. */
export function LangSwitch({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="seg" role="group" aria-label="Language">
      {OPTIONS.map((l) => (
        <button key={l} aria-pressed={lang === l} onClick={() => onChange(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}
