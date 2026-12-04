import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocale, useT } from './I18nProvider';
import { FONTS, fontStack } from '@/lib/fonts';
import { SHAPES, SPINS, mk, validConfig } from '@/lib/game';
import type { Shape, Spin } from '@/lib/types';
import { saveNick } from '@/lib/identity';
import { configured, whenUser } from '@/lib/firebase';
import { createRoom } from '@/lib/roomApi';
import { Spinner } from './Spinner';

const PRESETS = [25, 49, 100, 200];

export default function CreateRoomForm({ nick }: { nick: string }) {
  const t = useT(), locale = useLocale(), navigate = useNavigate();
  const [max, setMax] = useState('49'), [players, setPlayers] = useState(2), [font, setFont] = useState(0);
  // a phone held upright suggests a tall board, anything else a wide one (square stays available); the creator can change it
  const [spin, setSpin] = useState<Spin>('tilt');
  const [shape, setShape] = useState<Shape>(() => (matchMedia('(max-width: 700px) and (orientation: portrait)').matches ? 'tall' : 'square'));
  const [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const m = +max, cfg = validConfig(m, players) ? mk(m, 0, players, shape, spin) : null;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!cfg || busy) return;
    setBusy(true); setErr('');
    try {
      if (!configured) { setErr(t('cfg.missing')); setBusy(false); return; }
      const u = await whenUser();
      const { code } = await createRoom(u.uid, { max: m, players, font, nick, shape, spin });
      saveNick(nick);
      navigate(`/${locale}/room/?c=${code}`);
    } catch { setErr(t('create.fail')); setBusy(false); }
  }
  return (
    <form className="card" onSubmit={submit}>
      <h2>{t('create.title')}</h2>
      <label className="f">{t('create.max')}
        <input type="number" inputMode="numeric" min="2" max="400" value={max} onChange={(e: ChangeEvent<HTMLInputElement>) => setMax(e.target.value)} />
      </label>
      <div className="chips" role="group" aria-label={t('create.presets')}>
        {PRESETS.map((v) => <button key={v} type="button" className={'pickchip' + (m === v ? ' on' : '')} aria-pressed={m === v} onClick={() => setMax(String(v))}>{v}</button>)}
      </div>
      <fieldset className="seg">
        <legend>{t('create.players')}</legend>
        <div className="segrow">
          {[2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button key={n} type="button" className={'segbtn' + (players === n ? ' on' : '')} aria-pressed={players === n} aria-label={t('players.aria', { n })} onClick={() => setPlayers(n)}>{n}</button>
          ))}
        </div>
      </fieldset>
      <fieldset className="seg">
        <legend>{t('create.shape')}</legend>
        <div className="segrow">
          {SHAPES.map((s) => (
            <button key={s} type="button" className={'segbtn shape' + (shape === s ? ' on' : '')} aria-pressed={shape === s} onClick={() => setShape(s)}>
              <i className={'shape-ico ' + s} aria-hidden="true" />{t(`shape.${s}`)}
            </button>
          ))}
        </div>
        <p className="note">{t('shape.hint')}</p>
      </fieldset>
      <fieldset className="seg">
        <legend>{t('create.spin')}</legend>
        <div className="segrow">
          {SPINS.map((s) => <button key={s} type="button" className={'segbtn' + (spin === s ? ' on' : '')} aria-pressed={spin === s} onClick={() => setSpin(s)}>{t(`spin.${s}`)}</button>)}
        </div>
        <p className="note">{t('spin.hint')}</p>
      </fieldset>
      <label className="f">{t('create.font')}
        <select value={font} onChange={(e: ChangeEvent<HTMLSelectElement>) => setFont(+e.target.value)}>
          {FONTS.map((f, i) => <option key={f.name} value={i}>{f.name} ({t('fonts.level', { n: f.level })})</option>)}
        </select>
      </label>
      <p className="sample" style={{ fontFamily: fontStack(font) }} aria-label={t('create.sample')}>
        1 2 3 4 5 <span className="u">6</span> 7 8 <span className="u">9</span> 10
      </p>
      <p className="msg" role="status">{cfg ? '✓ ' + t('create.hint', { n: m, r: cfg.rows, c: cfg.cols, p: players }) : t('create.err')}</p>
      <button className="btn primary wide" disabled={!cfg || busy} aria-busy={busy}>{busy && <Spinner />}{busy ? t('create.busy') : t('create.btn')}</button>
    </form>
  );
}
