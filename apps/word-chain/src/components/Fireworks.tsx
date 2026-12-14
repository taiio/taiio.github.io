import { useMemo } from "react";
import type { CSSProperties } from "react";
import { burstSpecs } from "../lib/fireworksSpecs";

/** Fireworks over the screen. Not shown to people who asked for less motion. */
export function Fireworks({ bursts = 7 }: { bursts?: number }) {
  const specs = useMemo(() => burstSpecs(bursts), [bursts]);
  return (
    <div className="fireworks" aria-hidden>
      {specs.map((b, i) => (
        <span key={i} className="fw" style={{ left: `${b.x}%`, top: `${b.y}%`, "--size": `${b.size}px`, "--c": b.color, "--delay": `${b.delay}s` } as CSSProperties}>
          <i className="fw-core" /><i className="fw-ring" /><i className="fw-ring fw-ring2" />
        </span>
      ))}
    </div>
  );
}
