import type { T } from "./types.ts";

/** A calculation is plain text with {{cls|value}} markers: cls is v (a value), cur (produced here), sa / sb (the two inputs). */
export type Cls = "v" | "cur" | "sa" | "sb";
export type Seg = { text: string; cls?: Cls; tip?: string };

const MARK = /\{\{(v|cur|sa|sb)\|([\s\S]*?)\}\}/g;
// Words worth explaining. Not inside a longer word or a Base64 line (hence the look-arounds).
const TERM = /(?<![\w+/])(crypto\.getRandomValues|Miller–Rabin|Base64|DER|qInv|dP|dQ|gcd|mod)(?![\w+/=])|²/g;

export function terms(t: T): Record<string, string> {
  return {
    mod: t("Phép lấy số dư. Ví dụ 17 mod 5 = 2.", "Remainder after division. Example: 17 mod 5 = 2."),
    gcd: t("Ước chung lớn nhất. gcd = 1 nghĩa là hai số nguyên tố cùng nhau.", "Greatest common divisor. gcd = 1 means the numbers are coprime."),
    "Miller–Rabin": t("Phép thử nguyên tố. Viết n−1 = 2^k × d rồi thử với nhiều cơ số a. Một cơ số thất bại thì n chắc chắn là hợp số.", "Primality test. Write n−1 = 2^k × d, then try several bases a. If one base fails, n is certainly composite."),
    "²": t("Bình phương: mỗi bit của số mũ đều bình phương r một lần.", "Squaring: r is squared once for every exponent bit."),
    DER: t("Cách mã hóa nhị phân của ASN.1: mỗi phần gồm loại, độ dài, giá trị. Ví dụ 02 là số nguyên, 30 là một dãy.", "ASN.1 binary encoding: each part is type, length, value. For example 02 is an integer, 30 is a sequence."),
    Base64: t("Đổi byte nhị phân thành ký tự đọc được: 3 byte thành 4 ký tự.", "Turns binary bytes into text: 3 bytes become 4 characters."),
    dP: t("d mod (p−1): dùng để giải mã theo mod p (CRT).", "d mod (p−1): used to decrypt mod p (CRT)."),
    dQ: t("d mod (q−1): dùng để giải mã theo mod q (CRT).", "d mod (q−1): used to decrypt mod q (CRT)."),
    qInv: t("Nghịch đảo của q theo mod p: q × qInv ≡ 1 (mod p). Dùng để ghép hai kết quả CRT.", "Inverse of q mod p: q × qInv ≡ 1 (mod p). Combines the two CRT results."),
    "crypto.getRandomValues": t("Hàm sinh số ngẫu nhiên an toàn của trình duyệt.", "The browser’s cryptographically secure random generator."),
  };
}

/** Splits a calculation into marked values and plain text; plain text also gets a tooltip on each term. */
export function parseCalc(src: string, t: T): Seg[] {
  const tips = terms(t), out: Seg[] = [];
  const plain = (s: string) => {
    let at = 0;
    for (const m of s.matchAll(TERM)) {
      if (m.index > at) out.push({ text: s.slice(at, m.index) });
      out.push({ text: m[0], tip: tips[m[0]] });
      at = m.index + m[0].length;
    }
    if (at < s.length) out.push({ text: s.slice(at) });
  };
  let at = 0;
  for (const m of src.matchAll(MARK)) {
    if (m.index > at) plain(src.slice(at, m.index));
    out.push({ text: m[2], cls: m[1] as Cls });
    at = m.index + m[0].length;
  }
  if (at < src.length) plain(src.slice(at));
  return out;
}
