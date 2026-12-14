import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * One shared tooltip for everything that has a `data-tip`. Hover or keyboard focus shows it; a click pins it
 * (and pauses autoplay, so there is time to read); Escape, a click elsewhere or scrolling hides it.
 */
export function Tooltip({ onPin, resetKey }: { onPin: () => void; resetKey: unknown }) {
  const box = useRef<HTMLDivElement>(null), pinned = useRef<Element | null>(null);
  const [shown, setShown] = useState<{ el: HTMLElement; text: string } | null>(null);

  useEffect(() => {
    const tipAt = (e: Event): HTMLElement | null => {
      const el = e.target as Element | null;
      return el?.closest && !el.closest("button") ? el.closest<HTMLElement>("[data-tip]") : null;
    };
    const hide = () => { pinned.current = null; setShown(null); };
    const show = (el: HTMLElement) => setShown({ el, text: el.dataset.tip ?? "" });
    const over = (e: Event) => { const el = tipAt(e); if (el && !pinned.current) show(el); };
    const out = (e: Event) => { if (tipAt(e) && !pinned.current) hide(); };
    const focus = (e: Event) => { const el = tipAt(e); if (el) show(el); };
    const click = (e: Event) => { const el = tipAt(e); if (!el) return hide(); onPin(); pinned.current = el; show(el); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
    document.addEventListener("mouseover", over); document.addEventListener("mouseout", out); document.addEventListener("focusin", focus);
    document.addEventListener("click", click); document.addEventListener("keydown", key); addEventListener("scroll", hide, true);
    return () => {
      document.removeEventListener("mouseover", over); document.removeEventListener("mouseout", out); document.removeEventListener("focusin", focus);
      document.removeEventListener("click", click); document.removeEventListener("keydown", key); removeEventListener("scroll", hide, true);
    };
  }, [onPin]);

  // The tooltip can only be placed once it has its text and therefore its size: above the element if there is no room below.
  useLayoutEffect(() => {
    const b = box.current;
    if (!shown || !b) return;
    const r = shown.el.getBoundingClientRect();
    b.style.left = `${Math.max(8, Math.min(r.left, innerWidth - b.offsetWidth - 8))}px`;
    b.style.top = `${r.bottom + b.offsetHeight + 8 > innerHeight ? Math.max(8, r.top - b.offsetHeight - 6) : r.bottom + 6}px`;
  }, [shown]);

  // A new step redraws everything the tooltip could belong to: forget it.
  useEffect(() => { pinned.current = null; setShown(null); }, [resetKey]);

  return <div id="tip" ref={box} role="tooltip" hidden={!shown}>{shown?.text}</div>;
}
