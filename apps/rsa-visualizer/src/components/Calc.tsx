import { parseCalc } from "../lib/markup.ts";
import type { T } from "../lib/types.ts";
import type { Ui } from "../i18n.ts";

/** The calculation of the current step: values keep their coloured border, known terms get a tooltip. */
export function Calc({ src, t, L }: { src: string; t: T; L: Ui }) {
  return (
    <pre id="calc">
      {parseCalc(src, t).map((s, i) => {
        if (s.cls) {
          return <span key={i} className={s.cls === "v" ? "v" : `v ${s.cls}`} tabIndex={0} data-tip={s.cls === "cur" ? L.tipCur : L.tipInput}>{s.text}</span>;
        }
        return s.tip ? <span key={i} tabIndex={0} data-tip={s.tip}>{s.text}</span> : s.text;
      })}
    </pre>
  );
}
