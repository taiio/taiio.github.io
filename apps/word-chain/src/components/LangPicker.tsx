import { LANG_LABEL, type Lang } from "../game/rules";
import { T } from "../i18n";

const LANGS = Object.keys(LANG_LABEL) as Lang[];

/** Chọn ngôn ngữ để nối chữ (đồng thời là ngôn ngữ giao diện). */
export function LangPicker({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  const label = T[lang].wordLang;
  return (
    <div className="lang-pick">
      <span>{label}</span>
      <div className="seg" role="group" aria-label={label}>
        {LANGS.map((l) => (
          <button key={l} aria-pressed={lang === l} onClick={() => onChange(l)}>{LANG_LABEL[l]}</button>
        ))}
      </div>
    </div>
  );
}
