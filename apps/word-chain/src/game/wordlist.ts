// Import có đuôi .ts để test chạy thẳng bằng Node (file test import file này).
import { norm } from "./rules.ts";

type WordEntry = { word: string; meaning?: string };

/** Đọc file danh sách từ: mỗi dòng một từ, tùy chọn "\t" + nghĩa; bỏ qua dòng trống và dòng bắt đầu bằng #. */
export function parseWordList(text: string): WordEntry[] {
  const out: WordEntry[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const [raw, note] = line.split("\t");
    const word = norm(raw);
    if (!word) continue;
    const meaning = note?.trim();
    out.push(meaning ? { word, meaning } : { word });
  }
  return out;
}

/** Băm nhanh (FNV-1a 32 bit + độ dài) để biết file từ điển có thay đổi không. */
export function hashText(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `${(h >>> 0).toString(16)}:${s.length}`;
}
