import { LANG_LABEL, type Lang } from "../game/rules";
import { T } from "../i18n";

const LANGS = Object.keys(LANG_LABEL) as Lang[];

/** Chọn ngôn ngữ NỐI CHỮ của ván (cấu hình ván chơi). `lang` chỉ để dịch nhãn theo ngôn ngữ giao diện. */
export function LangPicker({ lang, value, onChange }: { lang: Lang; value: Lang; onChange: (l: Lang) => void }) {
  const label = T[lang].wordLang;
  return (
    <div className="lang-pick">
      <span>{label}</span>
      <div className="seg" role="group" aria-label={label}>
        {LANGS.map((l) => (
          <button key={l} aria-pressed={value === l} onClick={() => onChange(l)}>{LANG_LABEL[l]}</button>
        ))}
      </div>
    </div>
  );
}
