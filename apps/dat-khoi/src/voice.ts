import { LINES, Lang, Line } from './lines';

const cache = new Map<string, Promise<AudioBuffer | null>>();
let playing: AudioBufferSourceNode | undefined;
let turn = 0;

/** file thu âm; thiếu file (hoặc dev server trả về HTML) thì ra null */
function load(ac: AudioContext, path: string) {
  let p = cache.get(path);
  if (!p) {
    p = fetch(`${import.meta.env.BASE_URL}voice/${path}.mp3`)
      .then(async (r) => (r.ok ? await ac.decodeAudioData(await r.arrayBuffer()) : null))
      .catch(() => null);
    cache.set(path, p);
  }
  return p;
}
export function stopVoice() {
  turn++;
  playing?.stop();
  playing = undefined;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
/** chọn một câu, phát file thu âm nếu có, không thì dùng giọng máy. Trả về chữ để hiện bong bóng */
export function speak(ac: AudioContext | undefined, lang: Lang, kind: Line, volume: number) {
  const list = LINES[lang][kind], i = Math.floor(Math.random() * list.length), text = list[i];
  stopVoice();
  const mine = turn;
  const recorded = volume && ac ? load(ac, `${lang}/${kind}-${i + 1}`) : Promise.resolve(null);
  recorded.then((buffer) => {
    if (mine !== turn || !volume) return;
    if (buffer && ac) {
      const s = ac.createBufferSource(), g = ac.createGain();
      s.buffer = buffer; g.gain.value = volume;
      s.connect(g).connect(ac.destination); s.start();
      playing = s;
    } else if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
      u.voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith(lang)) ?? null;
      u.pitch = 1.8; u.rate = 1.15; u.volume = volume;
      speechSynthesis.speak(u);
    }
  });
  return text;
}
