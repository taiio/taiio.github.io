import { useCallback, useEffect, useRef, useState } from 'react';

/** Runs an async job once at a time and tells the UI it is pending (spinner + disabled button). Errors are the job's business. */
export function useBusy(): [boolean, <T>(job: () => Promise<T>) => Promise<T | undefined>] {
  const [busy, setBusy] = useState(false), alive = useRef(true), running = useRef(false);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const run = useCallback(async <T>(job: () => Promise<T>): Promise<T | undefined> => {
    if (running.current) return undefined;
    running.current = true; setBusy(true);
    try { return await job(); } catch { return undefined; } finally { running.current = false; if (alive.current) setBusy(false); }
  }, []);
  return [busy, run];
}
