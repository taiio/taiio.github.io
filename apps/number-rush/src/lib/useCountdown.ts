import { useEffect, useState } from 'react';
import { countdown } from './countdown.ts';
import type { Countdown } from './countdown.ts';

/** `offset` = server clock minus local clock (Firebase .info/serverTimeOffset). Re-renders 10x/s only while it matters. */
export function useCountdown(readyAt: number | null, offset: number): Countdown {
  const [, tick] = useState(0);
  const cd = countdown(readyAt, Date.now() + offset);
  const running = readyAt !== null && !cd.canPick;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => tick((n) => n + 1), 100);
    return () => window.clearInterval(id);
  }, [running]);
  return cd;
}
