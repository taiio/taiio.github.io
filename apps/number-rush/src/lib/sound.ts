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
// Warm and easy on the ears: every sound goes through a master gain, a low-pass that rounds off the sharp highs (so nothing hisses or
// pierces, whatever the speaker), and a gentle compressor so overlapping sounds do not add up to something loud.
const LOUDNESS = 1.9;
const WARMTH_HZ = 2400;   // nothing above this gets through at full strength
function out(c: AudioContext): AudioNode {
  if (!master) {
    const g = c.createGain(), soft = c.createBiquadFilter(), comp = c.createDynamicsCompressor();
    g.gain.value = LOUDNESS;
    soft.type = 'lowpass'; soft.frequency.value = WARMTH_HZ; soft.Q.value = 0.5;
    comp.threshold.value = -20; comp.knee.value = 24; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
    g.connect(soft).connect(comp).connect(c.destination); master = g;
  }
  return master;
}
/** Call from a click/key handler so later (remote) events can make sound. */
export const unlock = (): void => { audio(); };

function tone(c: AudioContext, t0: number, freq: number, dur: number, type: OscillatorType, vol: number, to?: number, attack = 0.02): void {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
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
    s.buffer = noise(c); f.type = 'bandpass'; f.frequency.value = 450 + Math.random() * 1100; f.Q.value = 0.6;   // low, rounded claps: a warm room, not a sharp hiss
    const len = 0.04 + Math.random() * 0.05, v = vol * (0.35 + Math.random() * 0.65);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    s.connect(f).connect(g).connect(out(c)); s.start(at, Math.random() * 0.5); s.stop(at + len + 0.02);
  }
}
// "Wah": a soft triangle wave through a low-pass filter that closes while the note sounds (a muted, sad trombone), with an optional slide down.
function wah(c: AudioContext, t0: number, freq: number, dur: number, vol: number, slideTo?: number, wobble = 0): void {
  const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  if (wobble) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 6; lg.gain.value = wobble; l.connect(lg).connect(o.frequency); l.start(t0); l.stop(t0 + dur + 0.05); }
  f.type = 'lowpass'; f.Q.value = 1; f.frequency.setValueAtTime(900, t0); f.frequency.exponentialRampToValueAtTime(260, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.08); g.gain.setValueAtTime(vol, t0 + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(f).connect(g).connect(out(c)); o.start(t0); o.stop(t0 + dur + 0.02);
}
// Felt-tip scribble: band-passed noise whose pitch sweeps while the circle is "drawn".
function scribble(c: AudioContext, t0: number, dur: number, from: number, to: number, vol: number): void {
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noise(c); s.loop = true; f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(from, t0); f.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f).connect(g).connect(out(c)); s.start(t0); s.stop(t0 + dur + 0.02);
}
// A mellow, marimba-like note: a soft sine with a quiet second and third harmonic, a gentle attack and a long smooth fade. No sharp edge.
function mellow(c: AudioContext, t0: number, freq: number, vol: number, dur: number): void {
  tone(c, t0, freq, dur, 'sine', vol, undefined, 0.015);
  tone(c, t0, freq * 2, dur * 0.6, 'sine', vol * 0.22, undefined, 0.02);
  tone(c, t0, freq * 3, dur * 0.35, 'sine', vol * 0.06, undefined, 0.02);
}
const NOTE = { C4: 262, E4: 330, G4: 392, A4: 440, C5: 523, E5: 659, G5: 784 };

export function play(name: SoundName, delay = 0): void {
  if (isMuted()) return;
  const c = audio(); if (!c) return;
  const t = c.currentTime + delay;
  switch (name) {
    case 'pick':        // a warm rising "plink-plonk" (C5 then E5) over a very soft pen swish
      scribble(c, t, 0.14, 900, 1500, 0.04); mellow(c, t + 0.02, NOTE.C5, 0.3, 0.75); mellow(c, t + 0.1, NOTE.E5, 0.26, 0.9); break;
    case 'pickOther': mellow(c, t, NOTE.A4, 0.13, 0.55); break;
    case 'wrong': tone(c, t, 210, 0.2, 'triangle', 0.1, 150, 0.015); break;   // a dull, short thud
    case 'tick': tone(c, t, NOTE.C5, 0.1, 'sine', 0.08); break;
    case 'start': [NOTE.C5, NOTE.E5, NOTE.G5].forEach((f, i) => mellow(c, t + i * 0.1, f, 0.18, 0.5)); break;
    case 'win':   // a warm rising chord, then a crowd clapping
      [NOTE.C4, NOTE.E4, NOTE.G4, NOTE.C5].forEach((f, i) => mellow(c, t + i * 0.13, f, 0.24, i === 3 ? 1.2 : 0.6));
      applause(c, t + 0.4, 3.4, 0.4); break;
    case 'lose':  // "wah wah wah waaaah": a muted, sad trombone to tease the loser
      [196, 185, 175].forEach((f, i) => wah(c, t + i * 0.45, f, 0.4, 0.2));
      wah(c, t + 1.4, 165, 1.3, 0.22, 110, 4); break;
    case 'draw': mellow(c, t, NOTE.G4, 0.2, 0.5); mellow(c, t + 0.22, NOTE.G4, 0.2, 0.7); break;
    case 'chat': mellow(c, t, NOTE.C5, 0.1, 0.35); break;
  }
}
