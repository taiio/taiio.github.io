import { LINES, Lang, Line } from './lines';

// Một lúc chỉ một câu: đang nói thì không cắt ngang, phụ đề hiện đúng bằng thời gian câu đó
const cache = new Map<string, Promise<AudioBuffer | null>>();
const RANK: Partial<Record<Line, number>> = { climb: 1, taunt: 2, loot: 3, die: 4 };
type Opts = { ac?: AudioContext; lang: Lang; volume: () => number; show: (text: string | null, note?: string) => void };
let busy = false, waiting: { kind: Line; o: Opts } | undefined, turn = 0;
let source: AudioBufferSourceNode | undefined, utter: SpeechSynthesisUtterance | undefined, timer = 0;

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
  turn++; busy = false; waiting = undefined;
  clearTimeout(timer);
  source?.stop(); source = undefined;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
/** câu thường bị bỏ qua khi đang bận; câu quan trọng (rank > 0) chờ tới lượt */
export function speak(kind: Line, o: Opts) {
  if (busy) {
    if (RANK[kind] && (!waiting || RANK[kind]! >= RANK[waiting.kind]!)) waiting = { kind, o };
    return;
  }
  busy = true;
  const mine = ++turn, list = LINES[o.lang][kind], i = Math.floor(Math.random() * list.length), text = list[i];
  const done = () => {
    if (mine !== turn) return;
    turn++; clearTimeout(timer); o.show(null);
    timer = window.setTimeout(() => {
      busy = false;
      const next = waiting; waiting = undefined;
      if (next) speak(next.kind, next.o);
    }, 350);
  };
  const recorded = o.ac && o.volume() ? load(o.ac, `${o.lang}/${kind}-${i + 1}`) : Promise.resolve(null);
  recorded.then((buffer) => {
    if (mine !== turn) return;
    const volume = o.volume(), read = Math.max(1600, text.length * 75);
    if (buffer && o.ac && volume) {
      source = o.ac.createBufferSource();
      const g = o.ac.createGain(); g.gain.value = volume;
      source.buffer = buffer; source.onended = done;
      source.connect(g).connect(o.ac.destination);
      o.show(text); source.start();
      return;
    }
    const voices = 'speechSynthesis' in window ? speechSynthesis.getVoices() : [];
    const voice = voices.find((v) => v.lang.toLowerCase().startsWith(o.lang));
    // không đọc bằng giọng ngôn ngữ khác: thiếu giọng thì chỉ hiện phụ đề
    if (!volume || !('speechSynthesis' in window) || (voices.length && !voice)) {
      o.show(text, volume ? (o.lang === 'vi' ? 'Máy chưa có giọng tiếng Việt' : 'No English voice on this device') : undefined);
      timer = window.setTimeout(done, read);
      return;
    }
    utter = new SpeechSynthesisUtterance(text); // giữ tham chiếu để onend không bị mất
    utter.lang = o.lang === 'vi' ? 'vi-VN' : 'en-US';
    if (voice) utter.voice = voice;
    utter.pitch = 1.8; utter.rate = 1.15; utter.volume = volume;
    utter.onend = done;
    // giọng máy lỗi thì vẫn giữ phụ đề đủ lâu để đọc
    utter.onerror = () => { if (mine !== turn) return; clearTimeout(timer); timer = window.setTimeout(done, read); };
    o.show(text);
    speechSynthesis.speak(utter);
    // vài trình duyệt không gọi onend
    const watch = () => (speechSynthesis.speaking && mine === turn ? (timer = window.setTimeout(watch, 500)) : done());
    timer = window.setTimeout(watch, read + 1500);
  });
}
