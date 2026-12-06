export type Lang = "en" | "vi";
export const LANG_LABEL: Record<Lang, string> = { vi: "Tiếng Việt", en: "English" };

export const TURN_SECONDS = 20;
export const COUNTDOWN_SECONDS = 5; // đếm ngược trước ván online
export const WORDS_PER_LEVEL = 5; // mỗi 5 từ là lên một "tầng"

export const levelOf = (depth: number) => Math.floor(Math.max(depth, 0) / WORDS_PER_LEVEL);

export const norm = (s: string) => s.normalize("NFC").toLowerCase().trim().replace(/\s+/g, " ");

// Tiếng Anh nối bằng chữ cái, tiếng Việt nối bằng tiếng (âm tiết).
export const first = (l: Lang, w: string) => (l === "vi" ? w.split(" ")[0] : w[0]);
export const last = (l: Lang, w: string) => (l === "vi" ? w.split(" ").at(-1)! : w.at(-1)!);

export const validShape = (l: Lang, w: string) =>
  l === "en" ? /^[a-z]{2,}$/.test(w) : /^\p{L}+( \p{L}+)+$/u.test(w);

/** Điểm một từ: 10 + 1 điểm mỗi chữ cái. Tự tính từ danh sách từ nên không phải lưu điểm ở đâu cả. */
export const wordPoints = (w: string) => 10 + w.replace(/\s/g, "").length;

/** Tầng của từ ở vị trí `index` trong chuỗi (0 là từ khởi đầu; cứ WORDS_PER_LEVEL từ là một tầng mới). */
export const floorOf = (index: number) => levelOf(index) + 1;

export const letterCount = (w: string) => w.replace(/\s/g, "").length;

/** Luật phòng: từ tầng `fromFloor` trở đi, từ phải có ít nhất `minLen` chữ cái (minLen = 0: không giới hạn). */
export type RoomRule = { fromFloor: number; minLen: number };
export const NO_RULE: RoomRule = { fromFloor: 3, minLen: 0 };

/** Độ dài tối thiểu mà từ ở vị trí `index` phải đạt (0 nếu chưa bị giới hạn). */
export const minLenAt = (rule: RoomRule, index: number) =>
  rule.minLen > 0 && floorOf(index) >= rule.fromFloor ? rule.minLen : 0;
