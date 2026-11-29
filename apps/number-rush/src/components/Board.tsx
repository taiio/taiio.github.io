import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import HandDrawnMark from './HandDrawnMark';
import { useT } from './I18nProvider';
import { boardAspect, layout, needsCue } from '@/lib/game';
import { PENS } from '@/lib/pens';
import { fontStack } from '@/lib/fonts';
import type { GameConfig, Item, Pick } from '@/lib/types';

interface View { s: number; x: number; y: number; W: number; H: number }
export interface Wrong { n: number; k: number }
type Pt = [number, number];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
// Zoom 90%..400%; the + / − buttons move 1% per press. Below 100% the board is centred in the frame.
const MIN_Z = 0.9, MAX_Z = 4, STEP = 0.01;
const place = (v: number, size: number, s: number) => (s < 1 ? (size - size * s) / 2 : clamp(v, size - size * s, 0));

// Press = one step; hold = repeat (1% steps would otherwise take 100 clicks to go from 100% to 200%).
function StepButton({ label, onStep, children }: { label: string; onStep: () => void; children: string }) {
  const wait = useRef<number | undefined>(undefined), rep = useRef<number | undefined>(undefined);
  const stop = useCallback(() => { window.clearTimeout(wait.current); window.clearInterval(rep.current); }, []);
  useEffect(() => stop, [stop]);
  const start = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    onStep(); stop();
    wait.current = window.setTimeout(() => { rep.current = window.setInterval(onStep, 50); }, 380);
  };
  return (
    <button type="button" className="btn" aria-label={label} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onClick={(e) => { if (e.detail === 0) onStep(); /* keyboard: Enter / Space */ }}>{children}</button>
  );
}

const Cell = memo(function Cell({ it, pick, draw, wrong, onPick }: { it: Item; pick?: Pick; draw: boolean; wrong: number; onPick: (n: number) => void }) {
  return (
    <button type="button" className="cell" disabled={!!pick} aria-label={String(it.n)} onClick={() => onPick(it.n)}
      style={{ left: `${it.x}%`, top: `${it.y}%`, '--r': `${it.rot}deg`, '--w': `${it.w}cqw`, fontSize: `${it.sz}cqw` } as CSSProperties}>
      <span key={wrong} className={(needsCue(it.n) ? 'u ' : '') + (wrong ? 'wrong' : '')}>{it.n}</span>
      {pick && <HandDrawnMark seed={pick.seed} style={pick.style} color={PENS[pick.seat].color} draw={draw} />}
    </button>
  );
});

interface Props { cfg: GameConfig; seed: string; picks: Pick[]; animFrom: number; onPick: (n: number) => void; wrong: Wrong | null }

// Paper board + pinch / wheel zoom + drag + minimap. Pure presentation: it never decides a result.
export default memo(function Board({ cfg, seed, picks, animFrom, onPick, wrong }: Props) {
  const t = useT(), vp = useRef<HTMLDivElement>(null), ptr = useRef(new Map<number, Pt>()), moved = useRef(false);
  const st = useRef<View>({ s: 1, x: 0, y: 0, W: 1, H: 1 }), [z, setZ] = useState<View>(st.current);
  const items = useMemo(() => layout(seed, cfg), [seed, cfg.max]); // eslint-disable-line react-hooks/exhaustive-deps
  const at = useMemo(() => new Map(items.map((i) => [i.n, i])), [items]);
  const byN = useMemo(() => new Map(picks.map((p, i) => [p.n, { p, i }])), [picks]);
  const pickRef = useRef(onPick); pickRef.current = onPick;
  const press = useCallback((n: number) => { if (!moved.current) pickRef.current(n); }, []);

  const apply = useCallback((n: { s: number; x: number; y: number }) => {
    const el = vp.current; if (!el) return;
    const W = el.clientWidth, H = el.clientHeight, s = clamp(n.s, MIN_Z, MAX_Z);
    st.current = { s, W, H, x: place(n.x, W, s), y: place(n.y, H, s) };
    setZ(st.current);
  }, []);
  const zoomAt = useCallback((f: number, cx: number, cy: number) => {
    const { s, x, y } = st.current, s1 = clamp(s * f, MIN_Z, MAX_Z), k = s1 / s;
    apply({ s: s1, x: cx - (cx - x) * k, y: cy - (cy - y) * k });
  }, [apply]);
  const step = (d: number) => {
    const { s, W, H } = st.current, s1 = clamp(Math.round((s + d) * 100) / 100, MIN_Z, MAX_Z);
    if (s1 !== s) zoomAt(s1 / s, W / 2, H / 2);
  };

  useEffect(() => { apply({ s: 1, x: 0, y: 0 }); }, [seed, apply]); // new board -> fit
  useEffect(() => {
    const el = vp.current; if (!el) return;
    const wheel = (e: WheelEvent) => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); const r = el.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); };
    const end = (e: PointerEvent) => { ptr.current.delete(e.pointerId); }, rs = () => apply(st.current);
    el.addEventListener('wheel', wheel, { passive: false });
    addEventListener('pointerup', end); addEventListener('pointercancel', end); addEventListener('resize', rs);
    return () => { el.removeEventListener('wheel', wheel); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); removeEventListener('resize', rs); };
  }, [apply, zoomAt]);

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    ptr.current.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.current.size === 1) moved.current = false;
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const m = ptr.current, p = m.get(e.pointerId), box = vp.current; if (!p || !box) return;
    const S = st.current;
    if (m.size === 1) {
      const dx = e.clientX - p[0], dy = e.clientY - p[1];
      if (S.s > 1 && (moved.current || Math.hypot(dx, dy) > 6)) { moved.current = true; m.set(e.pointerId, [e.clientX, e.clientY]); apply({ s: S.s, x: S.x + dx, y: S.y + dy }); }
    } else if (m.size === 2) {
      const other = [...m].find(([id]) => id !== e.pointerId); if (!other) return;
      const o = other[1], r = box.getBoundingClientRect();
      const d0 = Math.hypot(p[0] - o[0], p[1] - o[1]), d1 = Math.hypot(e.clientX - o[0], e.clientY - o[1]);
      const c0: Pt = [(p[0] + o[0]) / 2, (p[1] + o[1]) / 2], c1: Pt = [(e.clientX + o[0]) / 2, (e.clientY + o[1]) / 2];
      moved.current = true; m.set(e.pointerId, [e.clientX, e.clientY]);
      st.current = { ...S, x: S.x + c1[0] - c0[0], y: S.y + c1[1] - c0[1] };
      if (d0 > 0) zoomAt(d1 / d0, c1[0] - r.left, c1[1] - r.top); else apply(st.current);
    }
  };
  const jump = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect(), { s, W, H } = st.current;
    apply({ s, x: W / 2 - ((e.clientX - r.left) / r.width) * W * s, y: H / 2 - ((e.clientY - r.top) / r.height) * H * s });
  };

  const ar = boardAspect(cfg), zoomed = z.s > 1.01;
  return (
    <div>
      <div className="row zoom" role="group" aria-label="Zoom">
        <StepButton label={t('zoom.out')} onStep={() => step(-STEP)}>−</StepButton>
        <StepButton label={t('zoom.in')} onStep={() => step(STEP)}>+</StepButton>
        <button type="button" className="btn" onClick={() => apply({ s: 1, x: 0, y: 0 })}>{t('zoom.fit')}</button>
        <span className="zl">{Math.round(z.s * 100)}%</span>
        <span className="hint">{t('zoom.hint')}</span>
        {zoomed && (
          // Mini map lives in the toolbar, not on top of the board: it used to hide the bottom-right numbers.
          <div className="mini" aria-hidden="true" style={{ height: `${64 / ar}px` }} onPointerDown={jump} onPointerMove={(e: ReactPointerEvent<HTMLDivElement>) => { if (e.buttons) jump(e); }}>
            <i style={{ left: `${(-z.x / z.W / z.s) * 100}%`, top: `${(-z.y / z.H / z.s) * 100}%`, width: `${100 / z.s}%`, height: `${100 / z.s}%` }} />
            {picks.map((p) => { const a = at.get(p.n); return a ? <b key={p.n} style={{ left: `${a.x}%`, top: `${a.y}%`, background: PENS[p.seat].color }} /> : null; })}
          </div>
        )}
      </div>
      <div ref={vp} className={'vp' + (zoomed ? ' zoomed' : '')} style={{ '--ar': ar, aspectRatio: ar } as CSSProperties} onPointerDown={down} onPointerMove={move}>
        <div className="board" style={{ aspectRatio: ar, fontFamily: fontStack(cfg.font), transform: `translate(${z.x}px,${z.y}px) scale(${z.s})` }}>
          {items.map((it) => {
            const e = byN.get(it.n);
            return <Cell key={it.n} it={it} pick={e?.p} draw={e ? e.i >= animFrom : false} wrong={wrong && wrong.n === it.n ? wrong.k : 0} onPick={press} />;
          })}
        </div>
      </div>
    </div>
  );
});
