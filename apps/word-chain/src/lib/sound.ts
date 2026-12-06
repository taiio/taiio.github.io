// Âm thanh tổng hợp bằng Web Audio API: không cần file âm thanh, không thêm thư viện.
let ctx: AudioContext | null = null;
let muted = localStorage.getItem("muted") === "1";

// Tầng càng cao âm thanh càng cao: mỗi tầng +2 nửa cung, tối đa một quãng tám.
let pitch = 1;
export const setSoundLevel = (level: number) => { pitch = 2 ** (Math.min(level * 2, 12) / 12); };

export const isMuted = () => muted;
export const setMuted = (m: boolean) => {
  muted = m;
  localStorage.setItem("muted", m ? "1" : "0");
};

function tone(freq: number, at: number, dur: number, type: OscillatorType, vol: number, to?: number) {
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume(); // trình duyệt chỉ cho phát sau lần chạm đầu tiên
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq * pitch, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to * pitch, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

const seq = (notes: number[], step: number, type: OscillatorType, vol: number, dur = 0.18) =>
  notes.forEach((f, i) => tone(f, i * step, dur, type, vol));

const guard = <A extends unknown[]>(fn: (...a: A) => void) => (...a: A) => {
  if (muted) return;
  try { fn(...a); } catch { /* không hỗ trợ audio thì bỏ qua */ }
};

export const sfx = {
  click: guard(() => tone(700, 0, 0.05, "square", 0.05)),
  start: guard(() => seq([392, 523, 659, 784], 0.08, "triangle", 0.2)), // bắt đầu ván
  ok: guard(() => seq([660, 880], 0.07, "triangle", 0.2)), // từ của mình hợp lệ
  reply: guard(() => tone(440, 0, 0.14, "sine", 0.2, 330)), // máy ra từ
  turn: guard(() => seq([784, 988], 0.09, "sine", 0.2)), // đến lượt mình (online)
  join: guard(() => seq([523, 784], 0.1, "sine", 0.22)), // có người vào phòng
  chat: guard(() => tone(880, 0, 0.09, "sine", 0.12)), // có tin nhắn mới
  level: guard(() => seq([523, 659, 784, 1047], 0.07, "triangle", 0.18, 0.22)), // lên tầng mới
  error: guard(() => tone(200, 0, 0.2, "sawtooth", 0.1, 110)),
  tick: guard((urgent: boolean) => tone(urgent ? 1300 : 950, 0, 0.05, "square", urgent ? 0.1 : 0.06)), // 5 giây cuối
  win: guard(() => seq([523, 659, 784, 1047, 1319], 0.11, "triangle", 0.22, 0.3)),
  lose: guard(() => seq([392, 330, 262, 196], 0.16, "sawtooth", 0.09, 0.3)),
};
