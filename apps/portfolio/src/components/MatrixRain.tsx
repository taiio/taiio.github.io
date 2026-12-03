import { useEffect, useRef } from "react";

const CHARS = "01abcdef{}[]<>/\\|;:=+*#$%&";
const SIZE = 16;

/** Falling code in the background: a canvas, no library. Dim on purpose, the text stays readable. */
export function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    let drops: number[] = [], timer = 0;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr; canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops = Array.from({ length: Math.ceil(window.innerWidth / SIZE) }, () => Math.random() * -50);
    };
    const step = () => {
      ctx.fillStyle = "rgba(0,0,0,0.09)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.fillStyle = "#1fbf55";
      ctx.font = `${SIZE}px monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * SIZE, y * SIZE);
        drops[i] = y * SIZE > window.innerHeight && Math.random() > 0.97 ? 0 : y + 1;
      });
    };
    fit();
    window.addEventListener("resize", fit);
    timer = window.setInterval(step, 55);
    return () => { window.clearInterval(timer); window.removeEventListener("resize", fit); };
  }, []);
  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}
