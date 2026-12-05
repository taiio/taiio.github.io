// All sounds are synthesised with the Web Audio API: no audio files, no network, no licences.
export type SoundName = 'pick' | 'pickOther' | 'wrong' | 'start' | 'tick' | 'win' | 'lose' | 'draw' | 'chat';

const KEY = 'nr:muted';
let ctx: AudioContext | null = null;
let master: AudioNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let muted: boolean | null = null;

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
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx ??= new Ctor();
  if (ctx.state === 'suspended') void ctx.resume(); // browsers allow audio only after a user gesture
  return ctx;
}
// Everything goes through one louder master gain + a compressor, so the sounds are clearly audible without clipping.
const LOUDNESS = 2.4;
function out(c: AudioContext): AudioNode {
  if (!master) {
    const g = c.createGain(), comp = c.createDynamicsCompressor();
    g.gain.value = LOUDNESS; comp.threshold.value = -14; comp.ratio.value = 6;
    g.connect(comp).connect(c.destination); master = g;
  }
  return master;
}
/** Call from a click/key handler so later (remote) events can make sound. */
export const unlock = (): void => { audio(); };

function tone(c: AudioContext, t0: number, freq: number, dur: number, type: OscillatorType, vol: number, to?: number): void {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(out(c)); o.start(t0); o.stop(t0 + dur + 0.02);
}
function noise(c: AudioContext): AudioBuffer {
  return (noiseBuf ??= (() => { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; })());
}
// A crowd clapping: many short band-passed noise "claps" at random moments, thickest in the middle, fading out.
function applause(c: AudioContext, t0: number, dur: number, vol: number): void {
  const claps = Math.floor(dur * 38);
  for (let i = 0; i < claps; i++) {
    const at = t0 + Math.random() * dur, density = Math.sin(Math.PI * Math.min(1, (at - t0) / dur)) ** 0.6;
    if (Math.random() > density) continue;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise(c); f.type = 'bandpass'; f.frequency.value = 1100 + Math.random() * 2600; f.Q.value = 0.9;
    const len = 0.025 + Math.random() * 0.035, v = vol * (0.35 + Math.random() * 0.65);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    s.connect(f).connect(g).connect(out(c)); s.start(at, Math.random() * 0.5); s.stop(at + len + 0.02);
  }
}
// "Wah": a sawtooth through a low-pass filter that closes while the note sounds (the sad trombone), with an optional slide down.
function wah(c: AudioContext, t0: number, freq: number, dur: number, vol: number, slideTo?: number, wobble = 0): void {
  const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  if (wobble) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 6; lg.gain.value = wobble; l.connect(lg).connect(o.frequency); l.start(t0); l.stop(t0 + dur + 0.05); }
  f.type = 'lowpass'; f.Q.value = 4; f.frequency.setValueAtTime(1800, t0); f.frequency.exponentialRampToValueAtTime(380, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.04); g.gain.setValueAtTime(vol, t0 + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(f).connect(g).connect(out(c)); o.start(t0); o.stop(t0 + dur + 0.02);
}
// Felt-tip scribble: band-passed noise whose pitch sweeps while the circle is "drawn".
function scribble(c: AudioContext, t0: number, dur: number, from: number, to: number, vol: number): void {
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noise(c); s.loop = true; f.type = 'bandpass'; f.Q.value = 2.5;
  f.frequency.setValueAtTime(from, t0); f.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f).connect(g).connect(out(c)); s.start(t0); s.stop(t0 + dur + 0.02);
}
// Clear ringing bell: a sine plus two bright overtones, instant attack, long decay.
function bell(c: AudioContext, t0: number, freq: number, vol: number, dur: number): void {
  tone(c, t0, freq, dur, 'sine', vol);
  tone(c, t0, freq * 2, dur * 0.7, 'sine', vol * 0.4);
  tone(c, t0, freq * 3.01, dur * 0.4, 'sine', vol * 0.18);
}
const NOTE = { C4: 262, E4: 330, G4: 392, C5: 523, E5: 659, G5: 784, C6: 1047 };

export function play(name: SoundName, delay = 0): void {
  if (isMuted()) return;
  const c = audio(); if (!c) return;
  const t = c.currentTime + delay;
  switch (name) {
    case 'pick': scribble(c, t, 0.12, 2500, 4200, 0.12); bell(c, t + 0.02, 1319, 0.32, 0.9); bell(c, t + 0.1, 1760, 0.28, 1.1); break;   // E6 then A6: a bright rising "ting"
    case 'pickOther': bell(c, t, 988, 0.14, 0.5); break;
    case 'wrong': tone(c, t, 170, 0.16, 'square', 0.08, 110); break;
    case 'tick': tone(c, t, 880, 0.07, 'sine', 0.12); break;
    case 'start': [NOTE.C5, NOTE.E5, NOTE.G5].forEach((f, i) => tone(c, t + i * 0.09, f, 0.16, 'triangle', 0.16)); break;
    case 'win':   // fanfare, then a crowd clapping
      [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach((f, i) => tone(c, t + i * 0.11, f, i === 3 ? 0.7 : 0.18, 'triangle', 0.2));
      applause(c, t + 0.35, 3.4, 0.5); break;
    case 'lose':  // "wah wah wah waaaah": the sad trombone, to tease the loser
      [233, 220, 208].forEach((f, i) => wah(c, t + i * 0.42, f, 0.38, 0.22));
      wah(c, t + 1.3, 196, 1.3, 0.24, 120, 5); break;
    case 'draw': tone(c, t, NOTE.G4, 0.2, 'triangle', 0.14); tone(c, t + 0.2, NOTE.G4, 0.3, 'triangle', 0.14); break;
    case 'chat': tone(c, t, 660, 0.08, 'sine', 0.1, 880); break;
  }
}
