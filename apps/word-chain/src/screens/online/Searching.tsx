import { useEffect, useState } from "react";
import { LANG_LABEL, type Lang } from "../../game/rules";
import { T } from "../../i18n";

const FALLBACK_AFTER = 30; // chờ quá chừng này giây thì gợi ý chơi với máy

type Props = { lang: Lang; wordLang: Lang; onCancel: () => void; onPlayBot: () => void };

/** Đang chờ ghép cặp ngẫu nhiên. Vẫn chờ tiếp, nhưng sau một lúc có thêm nút chơi với máy. */
export function Searching({ lang, wordLang, onCancel, onPlayBot }: Props) {
  const t = T[lang];
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="lobby">
      <div className="radar" aria-hidden><i /><i /><i /></div>
      <p className="rule" role="status"><b>{t.searching}</b></p>
      <p className="rule">{t.wordLang}: <b>{LANG_LABEL[wordLang]}</b> · {t.waited(secs)}</p>
      {secs >= FALLBACK_AFTER && <button className="primary big" onClick={onPlayBot}>{t.playBotInstead}</button>}
      <button className="ghost" onClick={onCancel}>{t.cancelSearch}</button>
    </section>
  );
}
