import { useEffect } from "react";

type RGB = [number, number, number];

// Mỗi tầng một màu bút dạ (RGB), càng lên càng rực. Hết bảng thì quay vòng, còn độ đậm của giấy vẫn tăng đến mức tối đa.
const ACCENTS: RGB[] = [
  [255, 228, 138], // tầng 1: vàng nhạt (màu gốc)
  [255, 208, 96],
  [255, 176, 64],
  [255, 138, 101],
  [255, 107, 129],
  [240, 98, 176],
  [196, 120, 245],
  [140, 150, 255],
];
const PAPER: RGB = [255, 252, 245];
const LINE: RGB = [233, 228, 217];
const WHITE: RGB = [255, 255, 255];
const OPPONENT: RGB = [207, 230, 255]; // màu đối thủ: xanh nhạt, đậm dần theo tầng
const OPPONENT_DEEP: RGB = [110, 170, 255];
const FULL_DEPTH_LEVEL = 7; // từ tầng này trở đi màu giấy đậm nhất

// Dải gradient của thanh thời gian / vòng tầng: mỗi tầng một cặp màu RGB, càng lên càng rực
const BARS: [RGB, RGB][] = [
  [[255, 196, 0], [255, 138, 0]],
  [[255, 170, 0], [255, 94, 58]],
  [[255, 120, 60], [255, 61, 113]],
  [[255, 80, 100], [233, 30, 140]],
  [[255, 64, 129], [171, 71, 255]],
  [[224, 64, 251], [98, 100, 255]],
  [[150, 100, 255], [41, 150, 255]],
  [[60, 140, 255], [0, 200, 170]],
];

const VARS = ["--paper", "--line", "--hl", "--hl-soft", "--hl-blue", "--g1", "--g2", "--bg1", "--bg2"];

const rgb = (c: RGB) => `rgb(${c.join(" ")})`;
const mix = (a: RGB, b: RGB, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(" ")})`;

/** Hai màu gradient của một tầng (dùng cho pháo bông lên tầng). */
export const floorColors = (level: number) => BARS[level % BARS.length].map(rgb);

/** Hoàn thành mỗi tầng thì giấy và bút dạ đổi sang màu RGB mới và đậm hơn (CSS chuyển màu mượt). Tầng 1 giữ nguyên màu gốc. */
export function useDepthTheme(level: number) {
  useEffect(() => {
    const depth = Math.min(level / FULL_DEPTH_LEVEL, 1);
    const accent = ACCENTS[level % ACCENTS.length];
    const root = document.documentElement.style;
    root.setProperty("--hl", mix(accent, accent, 0));
    root.setProperty("--hl-soft", mix(WHITE, accent, 0.5));
    root.setProperty("--paper", mix(PAPER, accent, 0.45 * depth));
    root.setProperty("--line", mix(LINE, accent, 0.7 * depth));
    root.setProperty("--hl-blue", mix(OPPONENT, OPPONENT_DEEP, 0.8 * depth));
    const [g1, g2] = BARS[level % BARS.length];
    root.setProperty("--g1", rgb(g1));
    root.setProperty("--g2", rgb(g2));
    // Nền trang: gradient chéo từ giấy pha màu g1 sang giấy pha màu g2, càng lên tầng càng đậm
    root.setProperty("--bg1", mix(PAPER, g1, 0.1 + 0.25 * depth));
    root.setProperty("--bg2", mix(PAPER, g2, 0.16 + 0.34 * depth));
    return () => {
      VARS.forEach((v) => root.removeProperty(v));
    };
  }, [level]);
}
