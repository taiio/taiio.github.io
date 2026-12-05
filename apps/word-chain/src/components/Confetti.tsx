import { useEffect, useRef } from "react";

const COLORS = ["#E34F55", "#2878E8", "#F2B705", "#1E7B46", "#252923", "#FF9F43"];   // pen colours, visible on paper

// Pháo giấy bắn từ hai bên màn hình, tự dừng khi rơi hết. Tắt nếu người dùng chọn giảm chuyển động.
export function Confetti({ count = 160 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const s = devicePixelRatio || 1;
    const W = (c.width = innerWidth * s);
    const H = (c.height = innerHeight * s);
    const ps = Array.from({ length: count }, (_, i) => ({
      x: i % 2 ? W * 0.1 : W * 0.9,
      y: H * 0.65,
      vx: (i % 2 ? 1 : -1) * (4 + Math.random() * 12) * s,
      vy: -(10 + Math.random() * 14) * s,
      r: (6 + Math.random() * 6) * s,
      a: Math.random() * 6,
      va: (Math.random() - 0.5) * 0.4,
      col: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      for (const p of ps) {
        p.vy += 0.4 * s; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        if (p.y > H + 30) continue;
        alive = true;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.fillStyle = p.col; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        ctx.restore();
      }
      if (alive) raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="confetti" aria-hidden />;
}
