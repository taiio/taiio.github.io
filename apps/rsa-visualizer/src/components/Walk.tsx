import type { ReactNode } from "react";
import type { Base, InputType, Keys, KeyName, Step, T } from "../lib/types.ts";
import { fmt } from "../lib/format.ts";
import type { Ui } from "../i18n.ts";
import { Calc } from "./Calc.tsx";

const KEY_ROWS: [KeyName, number][] = [["p", 1], ["q", 1], ["n", 2], ["phi", 3], ["e", 4], ["d", 5]];

/** A labelled value, e.g. "m0   01100001". `cls` is the highlight role; `dim` fades the row when it takes no part in this step. */
function Word({ label, value, cls = "", tip, dim }: { label: ReactNode; value: ReactNode; cls?: string; tip?: string; dim?: boolean }) {
  return (
    <div className={dim ? "w dim" : "w"}>
      <b {...(tip ? { tabIndex: 0, "data-tip": tip } : {})}>{label}</b>
      <span className={cls}>{value}</span>
    </div>
  );
}

export interface WalkProps { keys: Keys; step: Step; base: Base; type: InputType; L: Ui; t: T }

/** The four columns: message bytes, keys (and Euclid), the calculation, ciphertext and decrypted values. */
export function Walk({ keys: K, step: s, base, type, L, t }: WalkProps) {
  const f = (v: bigint | number) => fmt(v, base);
  const enc = s.hm !== undefined, dec = s.hc !== undefined, run = enc || dec;
  const pub = s.stage === 6 && !!s.hl.e, priv = s.stage === 6 && !!s.hl.d;
  const toBytes = s.stage === 6 && !run && !s.end && !pub && !priv, key = Object.keys(s.hl).length > 0;
  const keyTip: Record<KeyName, string> = { p: L.tipP, q: L.tipQ, n: L.tipN, phi: L.tipPhi, e: L.tipE, d: L.tipD };
  const idx = s.hm ?? s.hc;
  const decoded = type === "dec" ? K.m.join(" ") : `"${new TextDecoder().decode(new Uint8Array(K.m.map(Number)))}"`;

  return (
    <div className="cols" id="app">
      <div>
        <div className={enc || toBytes || s.end ? "" : "dim"}>
          <h2>{L.messageBlock}</h2>
          <div>
            {K.bytes.map((b, j) => (
              <Word key={j} label={"m" + j} value={f(b)} cls={j === s.hm ? "sa" : ""} dim={enc && j !== s.hm}
                tip={`${L.tipByte(j)}\nm${j} = ${b}${type !== "dec" && b > 31 && b < 127 ? ` = '${String.fromCharCode(Number(b))}'` : ""}`} />
            ))}
          </div>
        </div>
        <p className="mute">{s.ex}</p>
        <p className="mute">{L.keyboard}</p>
      </div>
      <div className={key ? "" : "dim"}>
        <h2>{L.keys}</h2>
        <div>
          {KEY_ROWS.map(([k, st]) => {
            const known = s.stage >= st, name = k === "phi" ? "φ" : k;
            return <Word key={k} label={name} value={known ? f(K[k]) : "?"} cls={s.hl[k] ?? ""} dim={key && !s.hl[k]}
              tip={keyTip[k] + (known ? `\n${name} = ${K[k]}${L.decimal}` : "")} />;
          })}
        </div>
        <div className={key && !s.hl.phi ? "dim" : ""}>
          {s.er > 0 && <h2 style={{ marginTop: 14 }}>Euclid (r, t)</h2>}
          {K.rows.slice(0, s.er).map((r, k) => (
            <Word key={k} label={k} value={`${f(r[0])}  ${r[2]}`} cls={k === s.er - 1 && s.stage < 5 ? "cur" : ""}
              tip={`${L.tipEuclid}\n${r[2]} × ${K.e} ≡ ${r[0]} (mod ${K.phi})`} />
          ))}
        </div>
      </div>
      <div>
        <h2>{L.calc}</h2>
        <Calc src={s.calc} t={t} L={L} />
      </div>
      <div>
        <div className={run ? "" : "dim"}>
          <h2>{L.cipher}</h2>
          <div>
            {K.bytes.map((_, k) => (
              <Word key={k} label={"c" + k} value={k < s.nc ? f(K.c[k]) : "········"} cls={k === idx ? (s.done === "c" ? "cur" : "sb") : ""} dim={run && k !== idx}
                tip={`c${k} = m${k}^e mod n${k < s.nc ? `\n= ${K.bytes[k]}^${K.e} mod ${K.n}\n= ${K.c[k]}` : ""}`} />
            ))}
          </div>
        </div>
        <div className={dec || s.end ? "" : "dim"}>
          <h2 style={{ marginTop: 14 }}>{L.decrypted}</h2>
          <div>
            {K.bytes.map((_, k) => (
              <Word key={k} label={"m" + k} value={k < s.nm ? f(K.m[k]) : "········"} cls={k === s.hc ? (s.done === "m" ? "cur" : "sb") : ""} dim={dec && k !== s.hc}
                tip={`m${k} = c${k}^d mod n${k < s.nm ? `\n= ${K.c[k]}^${K.d} mod ${K.n}\n= ${K.m[k]}` : ""}`} />
            ))}
          </div>
          <pre>{s.end ? "\n" + decoded : ""}</pre>
        </div>
      </div>
    </div>
  );
}
