import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocale, useT } from './I18nProvider';
import { saveNick } from '@/lib/identity';
import { configured, whenUser } from '@/lib/firebase';
import { roomExists } from '@/lib/roomApi';
import { Spinner } from './Spinner';

type State = 'idle' | 'checking' | 'found' | 'missing' | 'error' | 'config';

// No button: as soon as 5 characters make a code that exists, we go to the room and join automatically.
export default function JoinForm({ nick, focusSignal }: { nick: string; focusSignal: number }) {
  const t = useT(), locale = useLocale(), navigate = useNavigate(), inp = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState(''), [state, setState] = useState<State>('idle');
  const nickRef = useRef(nick); nickRef.current = nick;
  useEffect(() => { if (focusSignal > 0) inp.current?.focus(); }, [focusSignal]);
  useEffect(() => {
    if (code.length < 5) { setState('idle'); return; }
    if (!configured) { setState('config'); return; }
    let stale = false;
    setState('checking');
    (async () => {
      try {
        await whenUser();
        const exists = await roomExists(code);
        if (stale) return;
        if (!exists) { setState('missing'); return; }
        setState('found'); saveNick(nickRef.current);
        setTimeout(() => { if (!stale) navigate(`/${locale}/room/?c=${code}&auto=1`); }, 350);
      } catch { if (!stale) setState('error'); }
    })();
    return () => { stale = true; };
  }, [code]); // eslint-disable-line react-hooks/exhaustive-deps

  const msg: Record<State, string> = {
    idle: t('join.hint'), checking: t('join.checking'), found: t('join.found'), missing: t('join.notfound'), error: t('join.err'), config: t('cfg.missing'),
  };
  return (
    <div className="card">
      <h2>{t('join.title')}</h2>
      <label className="f">{t('join.code')}
        <input ref={inp} className={'code ' + state} value={code} maxLength={5} placeholder="K7M2Q" autoComplete="off" autoCapitalize="characters" spellCheck={false}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5))} />
      </label>
      <p className={'msg ' + state} role="status">{(state === 'checking' || state === 'found') && <Spinner />}{msg[state]}</p>
    </div>
  );
}
