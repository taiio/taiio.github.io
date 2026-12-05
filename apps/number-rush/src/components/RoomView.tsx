import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import Board from './Board';
import type { Wrong } from './Board';
import ChatWidget from './ChatWidget';
import CopyButton from './CopyButton';
import ShareRoom from './ShareRoom';
import SoundModeSwitch from './SoundModeSwitch';
import { useLocale, useT } from './I18nProvider';
import { Dots, Spinner } from './Spinner';
import { useRoom } from '@/lib/useRoom';
import { useCountdown } from '@/lib/useCountdown';
import { useBusy } from '@/lib/useBusy';
import { useRoomSounds } from '@/lib/useRoomSounds';
import { play } from '@/lib/sound';
import { speak } from '@/lib/speech';
import { soleWinner } from '@/lib/game';
import Fireworks from './Fireworks';
import { PENS } from '@/lib/pens';
import { getNick, saveNick } from '@/lib/identity';
import type { Player } from '@/lib/types';

export default function RoomView({ code, auto = false }: { code: string; auto?: boolean }) {
  const t = useT(), locale = useLocale(), { room, error, me, online, animFrom, offset, join, act } = useRoom(code);
  const cd = useCountdown(room?.readyAt ?? null, offset);
  const [joining, runJoin] = useBusy(), [rematching, runRematch] = useBusy();
  const [msg, setMsg] = useState(''), [wrong, setWrong] = useState<Wrong | null>(null), [note, setNote] = useState(''), [focus, setFocus] = useState(false);
  const [nick, setNick] = useState(''), [closed, setClosed] = useState(false), [autoFail, setAutoFail] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null), tried = useRef(false);
  useEffect(() => setNick(getNick()), []);
  useRoomSounds(room, me?.mid);
  // Countdown sounds: a tick for every number, then the start jingle when it reaches zero.
  const lastSec = useRef(0), wasCounting = useRef(false);
  useEffect(() => {
    if (cd.counting && cd.sec !== lastSec.current) play('tick');
    if (!cd.counting && wasCounting.current) play('start');
    lastSec.current = cd.counting ? cd.sec : 0; wasCounting.current = cd.counting;
  }, [cd.counting, cd.sec]);
  // Arrived through a code typed on the home page: join straight away (as a spectator if the game already started or is full).
  useEffect(() => {
    if (!auto || me !== null || !room || tried.current) return;
    tried.current = true;
    const spectate = room.status !== 'waiting' || room.players.length >= room.cfg.players;
    if (room.status !== 'waiting') setNote(t('room.autowatch'));
    join(getNick(), spectate).catch(() => setAutoFail(true));
  }, [auto, me, room, join, t]);
  // Chat messages must not rebuild the board: picks only change when a pick is added or a new game starts.
  const picks = useMemo(() => room?.picks ?? [], [room?.picks.length, room?.seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const finished = room?.status === 'finished';
  const fin = useRef(false); fin.current = finished;
  // Read the numbers aloud (browser speech, off until the speaker button in the header is on): each new target, then the result.
  const live = room?.status === 'playing' && cd.canPick, target = room?.target;
  useEffect(() => { if (live && target) speak(String(target), locale); }, [live, target, locale]);
  useEffect(() => {
    if (!finished || !room) return;
    const w = soleWinner(room.scores), name = room.players.find((p) => p.seat === w)?.nick;
    speak(name ? t('result.wins', { name }) : t('result.draw'), locale);
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps
  // Stable props keep the memoized board from re-rendering on every chat message.
  const cfg = useMemo(() => room?.cfg, [room?.seed, room?.cfg.max, room?.cfg.font, room?.cfg.players]); // eslint-disable-line react-hooks/exhaustive-deps
  const pickRef = useRef<(n: number) => void>(() => {}), stablePick = useCallback((n: number) => pickRef.current(n), []);
  useEffect(() => {
    const d = dlg.current; if (!d) return;
    if (finished && !closed && !d.open) d.showModal();
    if (!finished) { setClosed(false); if (d.open) d.close(); }
  }, [finished, closed]);

  if (error) return <section className="page card narrow"><p>{t(error === 'config' ? 'cfg.missing' : error === 'auth' ? 'auth.fail' : 'room.missing')}</p><Link className="btn" to={`/${locale}/`}>{t('room.back')}</Link></section>;
  if (me === undefined || !room || !cfg || (me === null && auto && !autoFail)) return <section className="page loading"><p className="sub" role="status">{me === null ? t('room.joining') : t('room.loading')}<Dots /></p></section>;

  if (me === null) {
    const canPlay = room.status === 'waiting' && room.players.length < room.cfg.players;
    return (
      <section className="page card narrow">
        <h1 className="hand">{t('room.code')} {room.code}</h1>
        <label className="f">{t('nick')}<input value={nick} onChange={(e: ChangeEvent<HTMLInputElement>) => setNick(e.target.value)} maxLength={16} placeholder={t('nick.ph')} autoComplete="off" /></label>
        {!canPlay && <p className="msg">{t('room.late')}</p>}
        <div className="row center">
          <button className="btn primary" disabled={!canPlay || joining} aria-busy={joining} onClick={() => { saveNick(nick); void runJoin(() => join(nick, false)); }}>{joining && <Spinner />}{t('room.joinas')}</button>
          <button className="btn" disabled={joining} onClick={() => { saveNick(nick); void runJoin(() => join(nick, true)); }}>{t('room.watch')}</button>
        </div>
      </section>
    );
  }

  const mine = room.players.find((p) => p.mid === me.mid), seat = mine ? mine.seat : null;
  const top = Math.max(...room.scores), winners = room.players.filter((p) => room.scores[p.seat] === top);
  const nameOf = (p: Player) => p.nick + (p.mid === me.mid ? ' ' + t('you') : '');
  const counting = room.status !== 'waiting' && cd.counting, full = room.players.length >= room.cfg.players;
  const phase = room.status === 'waiting' ? 'waiting' : counting ? 'countdown' : room.status;

  pickRef.current = async (n: number) => {
    if (seat === null) { play('wrong'); return setMsg(t('pick.spectator')); }
    if (room.status !== 'playing' || !cd.canPick) return;
    if (n !== room.target) { play('wrong'); setMsg(t('pick.wrong', { n, t: room.target })); setWrong({ n, k: Date.now() }); return; }
    const r = await act('pick', { n });
    if ('error' in r) { play('wrong'); setMsg(t(r.error === 'late' ? 'pick.late' : 'pick.err')); } else setMsg('');
  };

  const playersStrip = (
    <div className="players">
      {room.players.map((p) => (
        <div key={p.mid} className={'pl' + (top > 0 && room.scores[p.seat] === top ? ' lead' : '')} style={{ '--c': PENS[p.seat].color } as CSSProperties}>
          <span>{nameOf(p)}</span><b key={room.scores[p.seat]} className="bump">{room.scores[p.seat]}</b>
          <em className="wins" aria-label={t('wins.aria', { n: room.wins[p.seat] })}>🏆 {room.wins[p.seat]}</em>
          <small>{t(`pen.${PENS[p.seat].id}`)}{p.online ? '' : ' · ' + t('seat.offline')}</small>
        </div>
      ))}
    </div>
  );

  return (
    <section className="page">
      <div className="rhead">
        <span className="chip">{t('room.code')} <b>{room.code}</b></span>
        {room.status !== 'waiting' && <ShareRoom small code={room.code} />}
        {phase !== 'waiting' && <span className="chip">{t('round', { n: room.round })}</span>}
        <span className="chip">{t(phase === 'waiting' ? 'status.waiting' : phase === 'countdown' ? 'status.countdown' : phase === 'playing' ? 'status.playing' : 'status.finished')}</span>
        <span className="chip" role="status">{online ? t('conn.on') : t('conn.off')}</span>
        {room.spectators > 0 && <span className="chip">{t('spectators', { n: room.spectators })}</span>}
        <Link className="btn sm ghost" to={`/${locale}/`}>{t('room.leave')}</Link>
      </div>
      {note && <p className="notice">{note}</p>}

      {phase === 'waiting' ? (
        <div className="card wait">
          <p className="eyebrow">{t('room.share')}</p>
          <div className="bigcode" aria-label={`${t('room.code')} ${room.code.split('').join(' ')}`}>{room.code}</div>
          <div className="row center">
            <CopyButton text={room.code} label={t('copy.code')} />
            <ShareRoom code={room.code} />
          </div>
          <h2>{t('seats', { n: room.players.length, max: room.cfg.players })}</h2>
          <ul className="seats">
            {Array.from({ length: room.cfg.players }, (_, i) => {
              const p = room.players.find((x) => x.seat === i);
              return (
                <li key={p ? p.mid : 'empty' + i} className={p ? 'in' : 'empty'} style={{ '--c': PENS[i].color } as CSSProperties}>
                  {p ? <><b>{nameOf(p)}</b>{i === 0 && <em>{t('seat.host')}</em>}<small>{t(p.online ? 'seat.online' : 'seat.offline')}</small></> : <span>{t('seat.empty')}<Dots /></span>}
                  <small>{t(`pen.${PENS[i].id}`)}</small>
                </li>
              );
            })}
          </ul>
          <p className="msg waiting" role="status">{full ? t('wait.full') : t('wait.left', { n: room.cfg.players - room.players.length })}<Dots /></p>
          <p className="note">{t('wait.hint')}</p>
        </div>
      ) : phase === 'countdown' ? (
        <div className="card count">
          <p className="eyebrow">{t('cd.sub', { n: room.round })}</p>
          <div className="cnum" role="timer" aria-label={String(cd.sec)}>
            <svg className="cring" viewBox="0 0 120 120" key={'ring' + cd.sec} aria-hidden="true"><circle cx="60" cy="60" r="54" /></svg>
            <strong key={cd.sec}>{cd.sec}</strong>
          </div>
          {playersStrip}
          <p className="msg">{t('cd.title')}</p>
        </div>
      ) : (
        <div className={'arena' + (focus ? ' is-focus' : '')}>
          <div className="hud">
            <SoundModeSwitch />
            <div className="target"><small>{t('find')}</small><strong>{finished ? '✓' : room.target}</strong><small>{t('progress', { n: Math.min(room.target - 1, room.cfg.max), max: room.cfg.max })}</small></div>
            {playersStrip}
          </div>
          <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={room.cfg.max} aria-valuenow={room.target - 1}><i style={{ width: `${((room.target - 1) / room.cfg.max) * 100}%` }} /></div>
          <Board cfg={cfg} seed={room.seed} picks={picks} animFrom={animFrom} onPick={stablePick} wrong={wrong} focus={focus} onFocusChange={setFocus} />
          <p className="status" role="status" aria-live="polite">{msg}</p>
        </div>
      )}

      <ChatWidget chat={room.chat} meMid={me.mid} onSend={(text) => { void act('chat', { text }); }} />

      {finished && seat !== null && soleWinner(room.scores) === seat && <Fireworks />}
      <dialog ref={dlg} aria-labelledby="rt" onClose={() => { if (fin.current) setClosed(true); }}>
        <h2 id="rt" style={winners.length === 1 ? { color: PENS[winners[0].seat].color } : undefined}>
          {winners.length === 1 ? t('result.wins', { name: winners[0].nick }) : t('result.draw')}
        </h2>
        <p>{room.players.map((p) => `${p.nick} ${room.scores[p.seat]}`).join(', ')}</p>
        <p className="series">{t('result.series', { s: room.players.map((p) => `${p.nick} ${room.wins[p.seat]}`).join(' · ') })}</p>
        <div className="row center">
          {seat !== null && <button className="btn primary" disabled={rematching} aria-busy={rematching} onClick={() => { void runRematch(() => act('rematch')); }}>{rematching && <Spinner />}{t('result.rematch')}</button>}
          <button className="btn" onClick={() => dlg.current?.close()}>{t('result.view')}</button>
        </div>
      </dialog>
    </section>
  );
}
