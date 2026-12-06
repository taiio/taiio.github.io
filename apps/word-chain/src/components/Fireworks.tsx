import { useEffect, useRef } from "react";

const COLORS = ["#E34F55", "#2878E8", "#F2B705", "#1E7B46", "#FF9F43", "#8E44AD"]; // pen colours, visible on paper
const TRAIL = 5; // số chấm mờ làm đuôi cho mỗi hạt
const GAP_MS = 320; // khoảng cách giữa hai lần bắn

type Spark = { x: number; y: number; vx: number; vy: number; r: number; life: number; col: string; trail: [number, number][] };
type Rocket = { x: number; y: number; ty: number; col: string };

/**
 * Pháo bông: tên lửa bay lên rồi nổ thành những hạt tròn có đuôi mờ, rơi dần và tắt.
 * `bursts` là số quả pháo, `colors` là bảng màu (mặc định: màu bút). Tự dừng khi tàn; tắt nếu người dùng chọn giảm chuyển động.
 */
export function Fireworks({ bursts = 5, colors = COLORS }: { bursts?: number; colors?: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const s = devicePixelRatio || 1;
    const W = (c.width = innerWidth * s);
    const H = (c.height = innerHeight * s);
    const color = () => colors[Math.floor(Math.random() * colors.length)];
    const start = performance.now();
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    let launched = 0;
    let raf = 0;

    const explode = (x: number, y: number) => {
      const main = color();
      const n = 46 + Math.floor(Math.random() * 20);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
        const speed = (2.5 + Math.random() * 3.5) * s;
        sparks.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, r: (2.5 + Math.random() * 2.5) * s, life: 1, col: Math.random() < 0.25 ? color() : main, trail: [] });
      }
    };
    const dot = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };

    const tick = (now: number) => {
      while (launched < bursts && now - start >= launched * GAP_MS) {
        rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H, ty: H * (0.18 + Math.random() * 0.32), col: color() });
        launched++;
      }
      ctx.clearRect(0, 0, W, H);
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y -= 16 * s;
        ctx.fillStyle = r.col;
        dot(r.x, r.y, 3.5 * s);
        if (r.y <= r.ty) { explode(r.x, r.y); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.trail.push([p.x, p.y]);
        if (p.trail.length > TRAIL) p.trail.shift();
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.07 * s; // lực cản + trọng lực nhẹ
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.014;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = p.col;
        p.trail.forEach(([tx, ty], k) => {
          ctx.globalAlpha = ((p.life * (k + 1)) / (TRAIL + 1)) * 0.5;
          dot(tx, ty, (p.r * (k + 1)) / (TRAIL + 1));
        });
        ctx.globalAlpha = Math.min(1, p.life * 1.6);
        dot(p.x, p.y, p.r);
      }
      ctx.globalAlpha = 1;
      if (launched < bursts || rockets.length || sparks.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="fireworks" aria-hidden />;
}
