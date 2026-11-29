// All sounds are synthesised with the Web Audio API: no audio files, no network, no licences.
export type SoundName = 'pick' | 'pickOther' | 'wrong' | 'start' | 'win' | 'lose' | 'draw' | 'chat';

const KEY = 'nr:muted';
let ctx: AudioContext | null = null;
let noiseBuf: AudioBuffer | null = null;
let muted: boolean | null = null;
let masterGain: GainNode | null = null;

export function isMuted(): boolean {
  if (muted === null) { try { muted = localStorage.getItem(KEY) === '1'; } catch { muted = false; } }
  return muted;
}
export function setMuted(m: boolean): void {
  muted = m;
  try { localStorage.setItem(KEY, m ? '1' : '0'); } catch { /* storage blocked */ }
}
function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!Ctor) return null;

  ctx ??= new Ctor();

  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.value = 2.5;
    masterGain.connect(ctx.destination);
  }

  if (ctx.state === 'suspended') void ctx.resume();

  return ctx;
}

/** Call from a click/key handler so later (remote) events can make sound. */
export const unlock = (): void => { audio(); };

function tone(c: AudioContext, t0: number, freq: number, dur: number, type: OscillatorType, vol: number, to?: number): void {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(masterGain ?? c.destination); 
  o.start(t0); o.stop(t0 + dur + 0.02);
}
// Felt-tip scribble: band-passed noise whose pitch sweeps while the circle is "drawn".
function scribble(c: AudioContext, t0: number, dur: number, from: number, to: number, vol: number): void {
  noiseBuf ??= (() => { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; })();
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.Q.value = 2.5;
  f.frequency.setValueAtTime(from, t0); f.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f).connect(g).connect(masterGain ?? c.destination); 
  s.start(t0); s.stop(t0 + dur + 0.02);
}
const NOTE = { C4: 262, E4: 330, G4: 392, C5: 523, E5: 659, G5: 784, C6: 1047 };

export function play(name: SoundName, delay = 0): void {
  if (isMuted()) return;
  const c = audio(); if (!c) return;
  const t = c.currentTime + delay;
  switch (name) {
    case 'pick': scribble(c, t, 0.26, 1500, 3400, 0.8); tone(c, t + 0.24, 880, 0.1, 'triangle', 0.3, 1320); break;
    case 'pickOther': scribble(c, t, 0.22, 1000, 2200, 0.4); break;
    case 'wrong': tone(c, t, 170, 0.16, 'square', 0.16, 110); break;
    case 'start': [NOTE.C5, NOTE.E5, NOTE.G5].forEach((f, i) => tone(c, t + i * 0.09, f, 0.16, 'triangle', 0.3)); break;
    case 'win': [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach((f, i) => tone(c, t + i * 0.11, f, i === 3 ? 0.5 : 0.18, 'triangle', 0.32)); break;
    case 'lose': [NOTE.G4, NOTE.E4, NOTE.C4].forEach((f, i) => tone(c, t + i * 0.16, f, i === 2 ? 0.45 : 0.2, 'sine', 0.28)); break;
    case 'draw': tone(c, t, NOTE.G4, 0.2, 'triangle', 0.28); tone(c, t + 0.2, NOTE.G4, 0.3, 'triangle', 0.28); break;
    case 'chat': tone(c, t, 660, 0.08, 'sine', 0.2, 880); break;
  }
}