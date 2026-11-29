import { useEffect, useRef, useState } from 'react';
import { useT } from './I18nProvider';

async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* insecure context or blocked: fall back */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch { return false; }
}

// Button whose label turns into "Copied ✓" for a moment after copying.
export default function CopyButton({ text, label, small }: { text: string | (() => string); label: string; small?: boolean }) {
  const t = useT(), [done, setDone] = useState(false), timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function click() {
    if (!(await copyText(typeof text === 'function' ? text() : text))) return;
    setDone(true); window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1800);
  }
  return (
    <>
      <button type="button" className={'btn copy' + (small ? ' sm' : '') + (done ? ' done' : '')} onClick={click}>{done ? t('copied') : label}</button>
      <span className="sr" role="status">{done ? t('copied') : ''}</span>
    </>
  );
}
