import { markShape } from '@/lib/mark';

// Pen circle drawn from (seed, style). Deterministic, so every client draws the same shape.
export default function HandDrawnMark({ seed, style, color, draw = false }: { seed: number; style: number; color: string; draw?: boolean }) {
  const m = markShape(seed, style);
  return (
    <svg className={'mark' + (draw ? ' draw' : '')} viewBox="0 0 100 100" aria-hidden="true">
      <g stroke={color} strokeWidth={m.w} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g transform={`rotate(${m.rot} 50 50)`}>{m.paths.map((d, i) => <path key={i} pathLength="1" d={d} />)}</g>
        {m.extra && <path pathLength="1" d={m.extra} />}
      </g>
    </svg>
  );
}
