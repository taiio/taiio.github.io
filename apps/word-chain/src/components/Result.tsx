import type { ReactNode } from "react";
import { Confetti } from "./Confetti";

export function Result({ win, title, sub, children }: { win: boolean; title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="overlay">
      {win && <Confetti />}
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title}>
        <div className="emoji" aria-hidden>{win ? "🎉" : "⏰"}</div>
        <h2>{title}</h2>
        {sub && <div className="big-score">{sub}</div>}
        {children}
      </div>
    </div>
  );
}
