import { useEffect, useState } from 'react';
import { useT } from './I18nProvider';
import { isMuted, play, setMuted, unlock } from '@/lib/sound';

export default function SoundToggle() {
  const t = useT(), [muted, setM] = useState(false);
  useEffect(() => {
    setM(isMuted());
    addEventListener('pointerdown', unlock, { once: true }); addEventListener('keydown', unlock, { once: true });
    return () => { removeEventListener('pointerdown', unlock); removeEventListener('keydown', unlock); };
  }, []);
  const toggle = () => { const m = !muted; setMuted(m); setM(m); if (!m) play('chat'); };
  return (
    <button type="button" className="soundbtn" onClick={toggle} aria-label={t(muted ? 'sound.unmute' : 'sound.mute')}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        {muted ? <path d="M16 9.5l5 5M21 9.5l-5 5" /> : <path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" />}
      </svg>
    </button>
  );
}
