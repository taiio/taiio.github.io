import type { Lang, RoomRule } from "../game/rules";
import { T } from "../i18n";

const FLOORS = [2, 3, 4, 5, 6, 8, 10];
const LENGTHS = [4, 5, 6, 7, 8, 9, 10, 12];

/** Luật phòng khi tạo phòng: từ tầng nào trở đi thì từ phải dài ít nhất bao nhiêu chữ cái. */
export function RoomRuleConfig({ lang, rule, onChange }: { lang: Lang; rule: RoomRule; onChange: (r: RoomRule) => void }) {
  const t = T[lang];
  return (
    <details className="rule-config">
      <summary>⚙️ {t.roomRules}{rule.minLen > 0 && <small> · {t.lenHintLater(rule.fromFloor, rule.minLen)}</small>}</summary>
      <div className="rule-row">
        <label>{t.ruleFloor}
          <select value={rule.fromFloor} onChange={(e) => onChange({ ...rule, fromFloor: Number(e.target.value) })}>
            {FLOORS.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </label>
        <label>{t.ruleMinLen}
          <select value={rule.minLen} onChange={(e) => onChange({ ...rule, minLen: Number(e.target.value) })}>
            <option value={0}>{t.ruleNone}</option>
            {LENGTHS.map((n) => <option key={n} value={n}>{n} {t.ruleLetters}</option>)}
          </select>
        </label>
      </div>
    </details>
  );
}
