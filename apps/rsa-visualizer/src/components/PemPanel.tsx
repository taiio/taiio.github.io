import { useRef, useState } from "react";
import type { Ui } from "../i18n.ts";
import { Icon } from "./Icon.tsx";

/** One PEM file with a copy button (falls back to selecting the text when the clipboard is not available). */
export function PemPanel({ title, tip, text, dim, L }: { title: string; tip: string; text: string; dim: boolean; L: Ui }) {
  const pre = useRef<HTMLPreElement>(null), timer = useRef(0);
  const [state, setState] = useState<"idle" | "done" | "select">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState("done"); }
    catch { if (pre.current) getSelection()?.selectAllChildren(pre.current); setState("select"); }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1500);
  };
  const label = state === "done" ? L.copied : state === "select" ? L.selected : L.copy;
  return (
    <div className={dim ? "dim" : ""}>
      <h2 tabIndex={0} data-tip={tip}>{title} <button onClick={copy} title={label} aria-label={label}><Icon name={state === "done" ? "done" : state === "select" ? "select" : "copy"} /></button></h2>
      <pre ref={pre}>{text}</pre>
    </div>
  );
}
