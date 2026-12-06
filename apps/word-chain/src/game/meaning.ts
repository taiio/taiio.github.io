import { cachedMeaning, saveMeaning } from "./dictionary";
import { translateEnVi } from "./translate";

const inflight = new Map<string, Promise<string | null>>(); // tránh gọi API hai lần cho cùng một từ

/** Nghĩa tiếng Việt của một từ tiếng Anh: lấy từ SQLite nếu đã có (file từ điển hoặc lần dịch trước), nếu không thì gọi API rồi lưu lại. */
export function getMeaning(word: string): Promise<string | null> {
  const hit = cachedMeaning(word);
  if (hit) return Promise.resolve(hit);
  let p = inflight.get(word);
  if (!p) {
    p = translateEnVi(word)
      .then((vi) => { if (vi) saveMeaning(word, vi); return vi; })
      .finally(() => inflight.delete(word));
    inflight.set(word, p);
  }
  return p;
}
