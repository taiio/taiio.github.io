import { useEffect, useRef, useState } from "react";
import { DOG } from "@/data/dog";

const SHADES = ["", "#06301a", "#1b8f43", "#2bff6b", "#c4ffd8"]; // one green, four brightnesses

/** The Shiba from Bee Hunting as one-colour pixels: wags all the time, barks now and then or when tapped. */
export function PixelDog({ calm }: { calm: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), barkFrom = useRef(-1), tick = useRef(0);
  const [woof, setWoof] = useState(false);
  const bark = () => { if (!calm) barkFrom.current = tick.current; };
  useEffect(() => {
    const ctx = ref.current!.getContext("2d")!;
    const draw = () => {
      const t = tick.current++;
      if (!calm && t % 55 === 15) barkFrom.current = t;
      const b = t - barkFrom.current, barking = barkFrom.current >= 0 && b < DOG.bark.length * 2;
      const frame = barking ? DOG.bark[b % DOG.bark.length] : DOG.idle[calm ? 0 : t % DOG.idle.length];
      ctx.clearRect(0, 0, 576, 512);
      frame.forEach((row, y) => [...row].forEach((ink, x) => {
        if (ink === "0") return;
        ctx.fillStyle = SHADES[+ink];
        ctx.fillRect(x * 8, y * 8, 7, 7); // the 1px gap is what makes the pixels read as pixels
      }));
      setWoof(barking);
    };
    draw();
    if (calm) return;
    const id = window.setInterval(draw, 100);
    return () => window.clearInterval(id);
  }, [calm]);
  return (
    <button type="button" className="dog" aria-label="Shiba dog, tap to make it bark" onPointerDown={(e) => { e.stopPropagation(); bark(); }} onClick={bark}>
      <canvas ref={ref} width={576} height={512} />
      <span className="woof" aria-hidden="true">{woof ? "woof woof!" : ""}</span>
    </button>
  );
}
