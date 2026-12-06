import type { ReactNode } from "react";
import { Fireworks } from "./Fireworks";

export function Result({ win, title, sub, children }: { win: boolean; title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="overlay">
      {win && <Fireworks bursts={7} />}
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title}>
        <div className="emoji" aria-hidden>{win ? "🎉" : "⏰"}</div>
        <h2>{title}</h2>
        {sub && <div className="big-score">{sub}</div>}
        {children}
      </div>
    </div>
  );
}
