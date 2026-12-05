import { useEffect, useRef } from 'react';
import { advance, alive, brightness, burst } from '@/lib/fireworks';
import type { Spark } from '@/lib/fireworks';

const SHOW_MS = 6500;   // bursts for this long, then the last sparks fade out and the canvas stops

/** Fireworks over the whole screen, drawn on a canvas (no library). Not shown to people who asked for less motion. */
export default function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current!, ctx = canvas.getContext('2d')!;
    const dpr = Math.min(devicePixelRatio, 2);
    const fit = () => { canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit(); addEventListener('resize', fit);
    let sparks: Spark[] = [], raf = 0, next = 0;
    const start = performance.now();
    let last = start;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (now - start < SHOW_MS && now >= next) {
        sparks.push(...burst(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.12 + Math.random() * 0.4)));
        next = now + 260 + Math.random() * 360;
      }
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const s of sparks) {
        advance(s, dt);
        ctx.globalAlpha = brightness(s);
        ctx.fillStyle = `hsl(${s.hue} 95% 52%)`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2); ctx.fill();
      }
      sparks = sparks.filter(alive);
      if (now - start < SHOW_MS || sparks.length) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', fit); };
  }, []);
  return <canvas ref={ref} className="fireworks" aria-hidden="true" />;
}
