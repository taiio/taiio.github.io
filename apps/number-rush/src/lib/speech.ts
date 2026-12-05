// Reads text aloud with the browser's own speech engine (Web Speech API): no files, no network, nothing to install.
// Two ways to follow the game, picked with the switch next to the target number: the game's own sounds (default),
// or the voice, which reads the next number aloud instead of the pick chimes. The choice is remembered.
const KEY = 'nr:voice';
let on: boolean | null = null;
const listeners = new Set<() => void>();

/** Stored value -> voice mode. Only an explicit "1" means voice; a first visit (or blocked storage) uses the normal sounds. */
export const parseVoice = (raw: string | null): boolean => raw === '1';
export const speechLang = (locale: string): string => (locale === 'vi' ? 'vi-VN' : 'en-US');
export const canSpeak = (): boolean => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

export function isVoiceOn(): boolean {
  if (on === null) { try { on = parseVoice(localStorage.getItem(KEY)); } catch { on = false; } }
  return on;
}
export function setVoiceOn(v: boolean): void {
  on = v;
  try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* storage blocked */ }
  if (!v && canSpeak()) speechSynthesis.cancel();
  listeners.forEach((l) => l());
}
/** For useSyncExternalStore, so every voice button shows the same state. */
export const subscribeVoice = (l: () => void): (() => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

/** Voice mode is only really on where the browser can speak. */
export const voiceMode = (): boolean => canSpeak() && isVoiceOn();

/** Says `text`, cutting off whatever was still being said (the target changes fast, old numbers are noise). */
export function speak(text: string, locale: string): void {
  if (!canSpeak() || !isVoiceOn()) return;
  const lang = speechLang(locale), u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = 1.05;
  u.voice = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().replace('_', '-').startsWith(lang.slice(0, 2).toLowerCase())) ?? null;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
