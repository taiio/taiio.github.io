const FILES = {"grass": ["footstep_grass_000.mp3", "footstep_grass_001.mp3", "footstep_grass_002.mp3", "footstep_grass_003.mp3"], "stone": ["footstep_concrete_000.mp3", "footstep_concrete_001.mp3", "footstep_concrete_002.mp3", "footstep_concrete_003.mp3"], "wood": ["footstep_wood_000.mp3", "footstep_wood_001.mp3", "footstep_wood_002.mp3", "footstep_wood_003.mp3"], "sand": ["footstep_snow_000.mp3", "footstep_snow_001.mp3", "footstep_snow_002.mp3", "footstep_snow_003.mp3"], "dig": ["impactSoft_medium_000.mp3", "impactSoft_medium_001.mp3", "impactSoft_medium_002.mp3"], "mine": ["impactMining_000.mp3", "impactMining_001.mp3", "impactMining_002.mp3"], "splash": ["splash-1.mp3", "splash-2.mp3"], "thunder": ["thunder-1.mp3"], "rain": ["rain-1.mp3"], "wind": ["wind-4.mp3"], "crickets": ["crickets-1.mp3"], "bird": ["bird-1.mp3", "bird-2.mp3", "bird-3.mp3", "bird-4.mp3", "bird-5.mp3"], "zombie": ["zombie-1.mp3", "zombie-2.mp3", "zombie-3.mp3", "zombie-4.mp3", "zombie-5.mp3"], "sheep": ["sheep-1.mp3", "sheep-2.mp3", "sheep-3.mp3"], "cow": ["cow-1.mp3"], "pig": ["pig-2.mp3", "pig-3.mp3", "pig-4.mp3"], "chicken": ["chicken-1.mp3", "chicken-2.mp3", "chicken-3.mp3"]};
export type Sound = keyof typeof FILES;

let ac: AudioContext | undefined,
  out: GainNode,
  level = 0.7;
const buffers: Partial<Record<Sound, AudioBuffer[]>> = {},
  loops: Partial<Record<Sound, GainNode>> = {};

export function setVolume(v: number) {
  level = v;
  if (out) out.gain.value = v;
}
export function startAudio() {
  if (ac) {
    if (ac.state != 'running') ac.resume();
    return;
  }
  ac = new AudioContext();
  out = ac.createGain();
  out.gain.value = level;
  out.connect(ac.destination);
  for (const name of Object.keys(FILES) as Sound[])
    Promise.all(
      FILES[name].map(async (file) => {
        const res = await fetch(import.meta.env.BASE_URL + 'sounds/' + file);
        return ac!.decodeAudioData(await res.arrayBuffer());
      }),
    )
      .then((b) => (buffers[name] = b))
      .catch((e) => console.warn('Không tải được âm thanh', name, e));
}
function source(buffer: AudioBuffer, gain: GainNode, pan = 0, rate = 1) {
  const s = ac!.createBufferSource(),
    p = ac!.createStereoPanner();
  s.buffer = buffer;
  s.playbackRate.value = rate;
  p.pan.value = pan;
  s.connect(gain).connect(p).connect(out);
  return s;
}
/** phát một biến thể ngẫu nhiên, pan từ -1 (trái) đến 1 (phải) */
export function play(name: Sound, volume = 1, pan = 0, delay = 0) {
  const list = buffers[name];
  if (!ac || !list || volume <= 0) return;
  const g = ac.createGain();
  g.gain.value = volume;
  const b = list[Math.floor(Math.random() * list.length)];
  source(b, g, pan, 0.92 + Math.random() * 0.16).start(ac.currentTime + delay);
}
/** âm nền lặp, chuyển âm lượng từ từ */
export function ambient(name: Sound, volume: number) {
  const b = buffers[name]?.[0];
  if (!ac || !b) return;
  let g = loops[name];
  if (!g) {
    g = loops[name] = ac.createGain();
    g.gain.value = 0;
    const s = source(b, g);
    s.loop = true;
    s.start();
  }
  g.gain.setTargetAtTime(volume, ac.currentTime, 0.8);
}
