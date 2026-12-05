import { useCallback, useEffect, useRef, useState } from "react";

/** Nhãn tạm thời kiểu "Đã chép!": bấm lại thì tính giờ lại từ đầu. */
export function useFlash<K extends string>(ms = 3500) {
  const [key, setKey] = useState<K | null>(null);
  const timer = useRef(0);
  const flash = useCallback((k: K) => {
    setKey(k);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setKey(null), ms);
  }, [ms]);
  useEffect(() => () => clearTimeout(timer.current), []);
  return [key, flash] as const;
}
