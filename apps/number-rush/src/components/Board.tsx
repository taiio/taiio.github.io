import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import HandDrawnMark from './HandDrawnMark';
import { useT } from './I18nProvider';
import { boardAspect, cellRatio, layout, needsCue } from '@/lib/game';
import { PENS } from '@/lib/pens';
import { fontStack } from '@/lib/fonts';
import { glyphOf, measureGlyph } from '@/lib/glyphs';
import type { GameConfig, Item, Pick } from '@/lib/types';

interface View { s: number; x: number; y: number; W: number; H: number }
export interface Wrong { n: number; k: number }
type Pt = [number, number];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
// Zoom 90%..400%; the + / − buttons move 1% per press. Below 100% the board is centred in the frame.
const MIN_Z = 0.9, MAX_Z = 4, STEP = 0.01;
const place = (v: number, size: number, s: number) => (s < 1 ? (size - size * s) / 2 : clamp(v, size - size * s, 0));

// Press = one step; hold = repeat (1% steps would otherwise take 100 clicks to go from 100% to 200%).
function StepButton({ label, onStep, className, children }: { label: string; onStep: () => void; className: string; children: ReactNode }) {
  const wait = useRef<number | undefined>(undefined), rep = useRef<number | undefined>(undefined);
  const stop = useCallback(() => { window.clearTimeout(wait.current); window.clearInterval(rep.current); }, []);
  useEffect(() => stop, [stop]);
  const start = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    onStep(); stop();
    wait.current = window.setTimeout(() => { rep.current = window.setInterval(onStep, 50); }, 380);
  };
  return (
    <button type="button" className={'btn ' + className} aria-label={label} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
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

interface Props { cfg: GameConfig; seed: string; picks: Pick[]; animFrom: number; onPick: (n: number) => void; wrong: Wrong | null; focus: boolean; onFocusChange: (on: boolean) => void }

// Paper board + pinch / wheel zoom + drag + minimap. Pure presentation: it never decides a result.
export default memo(function Board({ cfg, seed, picks, animFrom, onPick, wrong, focus, onFocusChange }: Props) {
  const t = useT(), vp = useRef<HTMLDivElement>(null), ptr = useRef(new Map<number, Pt>()), moved = useRef(false);
  const st = useRef<View>({ s: 1, x: 0, y: 0, W: 1, H: 1 }), [z, setZ] = useState<View>(st.current);
  // How big a digit really is in this room's font: the numbers are sized from it so even Rock Salt / Homemade Apple do not overlap.
  const [glyph, setGlyph] = useState(() => glyphOf(cfg.font));
  useEffect(() => {
    let live = true;
    void measureGlyph(cfg.font).then((g) => { if (live) setGlyph(g); });
    return () => { live = false; };
  }, [cfg.font]);
  // In focus mode the board is stretched to fill the whole frame (no empty strips at the sides): measure it, and size the numbers
  // for the cells they really get. Outside focus mode the board keeps its natural square cells.
  const [frame, setFrame] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = vp.current;
    if (!focus || !el) { setFrame(null); return; }
    const measure = () => setFrame((f) => (f && Math.abs(f.w - el.clientWidth) < 2 && Math.abs(f.h - el.clientHeight) < 2 ? f : { w: el.clientWidth, h: el.clientHeight }));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [focus]);
  const rho = frame ? cellRatio(frame.w, frame.h, cfg) : 1;
  const items = useMemo(() => layout(seed, cfg, glyph, rho), [seed, cfg.max, glyph, rho]); // eslint-disable-line react-hooks/exhaustive-deps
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

  // Focus mode (like a video's full screen): the arena fills the screen, the page behind it stops scrolling, Esc leaves.
  const fullscreen = useRef(false);
  const toggleFocus = () => {
    if (focus) { onFocusChange(false); if (document.fullscreenElement) void document.exitFullscreen().catch(() => {}); return; }
    onFocusChange(true);
    // Real browser full screen when allowed (not on iPhones, not in every iframe); the CSS focus view works without it.
    void document.documentElement.requestFullscreen().then(() => { fullscreen.current = true; }, () => {});
  };
  useEffect(() => {
    const raf = requestAnimationFrame(() => apply({ s: 1, x: 0, y: 0 }));   // the frame changed size: fit again
    if (!focus) return () => cancelAnimationFrame(raf);
    document.documentElement.classList.add('focus-lock');
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onFocusChange(false); };
    const fs = () => { if (!document.fullscreenElement && fullscreen.current) { fullscreen.current = false; onFocusChange(false); } };
    addEventListener('keydown', key); document.addEventListener('fullscreenchange', fs);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('focus-lock');
      removeEventListener('keydown', key); document.removeEventListener('fullscreenchange', fs);
    };
  }, [focus, apply, onFocusChange]);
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
    <div className="boardwrap">
      <div className="row zoom" role="group" aria-label="Zoom">
        <button type="button" className="btn primary focusbtn" aria-pressed={focus} aria-label={focus ? t('focus.exit') : t('focus.enter')} onClick={toggleFocus}>{focus ? <svg viewBox="0 0 24 24" width="1.25em" height="1.25em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></svg> : <svg viewBox="0 0 24 24" width="1.25em" height="1.25em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>} <span className="lbl">{focus ? t('focus.exit') : t('focus.enter')}</span></button>
        <StepButton label={t('zoom.out')} className="zoomout" onStep={() => step(-STEP)}><svg viewBox="0 0 24 24" width="1.25em" height="1.25em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /></svg></StepButton>
        <StepButton label={t('zoom.in')} className="zoomin" onStep={() => step(STEP)}><svg viewBox="0 0 24 24" width="1.25em" height="1.25em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg></StepButton>
        <button type="button" className="btn fitbtn" aria-label={t('zoom.fit')} onClick={() => apply({ s: 1, x: 0, y: 0 })}><svg viewBox="0 0 24 24" width="1.25em" height="1.25em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 12h6M12 9v6" /></svg> <span className="lbl">{t('zoom.fit')}</span></button>
        <span className="zl">{Math.round(z.s * 100)}%</span>
        <span className="hint">{t('zoom.hint')}</span>
        {zoomed && (
          // Mini map lives in the toolbar, not on top of the board: it used to hide the bottom-right numbers.
          <div className="mini" aria-hidden="true" style={{ aspectRatio: frame ? frame.w / frame.h : ar }} onPointerDown={jump} onPointerMove={(e: ReactPointerEvent<HTMLDivElement>) => { if (e.buttons) jump(e); }}>
            <i style={{ left: `${(-z.x / z.W / z.s) * 100}%`, top: `${(-z.y / z.H / z.s) * 100}%`, width: `${100 / z.s}%`, height: `${100 / z.s}%` }} />
            {picks.map((p) => { const a = at.get(p.n); return a ? <b key={p.n} style={{ left: `${a.x}%`, top: `${a.y}%`, background: PENS[p.seat].color }} /> : null; })}
          </div>
        )}
      </div>
      <div className="vpfit">
      <div ref={vp} className={'vp' + (zoomed ? ' zoomed' : '')} style={{ '--ar': ar, aspectRatio: ar } as CSSProperties} onPointerDown={down} onPointerMove={move}>
        <div className="board" style={{ aspectRatio: ar, fontFamily: fontStack(cfg.font), transform: `translate(${z.x}px,${z.y}px) scale(${z.s})` }}>
          {items.map((it) => {
            const e = byN.get(it.n);
            return <Cell key={it.n} it={it} pick={e?.p} draw={e ? e.i >= animFrom : false} wrong={wrong && wrong.n === it.n ? wrong.k : 0} onPick={press} />;
          })}
        </div>
      </div>
      </div>
    </div>
  );
});
