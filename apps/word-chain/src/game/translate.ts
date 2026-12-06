// Import có đuôi .ts để test chạy thẳng bằng Node (file test import file này).
import { TRANSLATE_URL } from "../config.ts";

/** Lấy nghĩa tiếng Việt từ phản hồi của MyMemory. Trả về null nếu không dùng được (hết hạn mức, lỗi, dịch ra y nguyên từ gốc). */
export function parseTranslation(json: unknown, word: string): string | null {
  const r = json as { responseStatus?: number | string; responseData?: { translatedText?: string } } | null;
  const text = r?.responseData?.translatedText?.trim().toLowerCase();
  if (!text || Number(r?.responseStatus) !== 200) return null;
  if (text.includes("mymemory warning") || text.startsWith("invalid")) return null;
  return text === word.toLowerCase() ? null : text;
}

/** Dịch một từ tiếng Anh sang tiếng Việt qua API. Null nếu lỗi mạng hoặc không dịch được. */
export async function translateEnVi(word: string): Promise<string | null> {
  try {
    const res = await fetch(`${TRANSLATE_URL}?q=${encodeURIComponent(word)}&langpair=en|vi`, { signal: AbortSignal.timeout(5000) });
    return res.ok ? parseTranslation(await res.json(), word) : null;
  } catch {
    return null;
  }
}
