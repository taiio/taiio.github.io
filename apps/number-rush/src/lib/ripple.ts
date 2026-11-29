// Ink ripple under the finger/cursor on every button-like control (one delegated listener, styled by .rip in globals.css).
const TARGET = '.btn, .tab, .segbtn, .pickchip, .soundbtn';

export function installRipple(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const el = (e.target as Element).closest<HTMLElement>(TARGET);
    if (!el || (el as HTMLButtonElement).disabled) return;
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    const dot = document.createElement('span');
    dot.className = 'rip';
    dot.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    el.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove(), { once: true });
  }, { passive: true });
}
