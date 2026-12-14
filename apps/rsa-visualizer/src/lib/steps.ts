import { euclidRows, gcd, isPrime, pow, primalityReport, privateExponent } from "./bigmath.ts";
import { hexBytes, makePem } from "./der.ts";
import { fmt } from "./format.ts";
import { getBytes } from "./input.ts";
import type { Base, Gen, Hl, InputType, Keys, Step, T } from "./types.ts";

export interface BuildOptions { type: InputType; msg: string; p: string; q: string; e: string; base: Base; gen: Gen | null; t: T }
export type BuildResult = { ok: true; keys: Keys; steps: Step[] } | { ok: false; error: string };

/**
 * Everything the screen shows is a list of steps, built once from the inputs: finding p and q, n, phi, e, d, the PEM files, then
 * square-and-multiply bit by bit for every byte, encrypting and then decrypting. The UI only moves a pointer along this list
 * (forward, back, jump, autoplay), which is why going back is as easy as going forward. Calculations are text with {{cls|value}} markers.
 */
export function build(o: BuildOptions): BuildResult {
  try {
    return make(o);
  } catch (x) {
    return { ok: false, error: x instanceof Error ? x.message : String(x) };
  }
}

function make({ type, msg, base, gen, t, ...raw }: BuildOptions): BuildResult {
  const bytes = getBytes(type, msg, t);
  const num = (name: string, v: string): bigint => {
    if (!/^\d{1,24}$/.test(v.trim())) throw new Error(name + t(" phải là số nguyên dương, tối đa 24 chữ số.", " must be a positive integer of at most 24 digits."));
    return BigInt(v.trim());
  };
  const p = num("p", raw.p), q = num("q", raw.q), e = num("e", raw.e), n = p * q, phi = (p - 1n) * (q - 1n);
  if (!bytes.length || bytes.length > 32) throw new Error(t("Thông điệp cần từ 1 đến 32 byte.", "The message must be 1 to 32 bytes."));
  if (p === q || !isPrime(p) || !isPrime(q)) throw new Error(t("p và q phải là hai số nguyên tố khác nhau.", "p and q must be two different primes."));
  const big = bytes.find((b) => BigInt(b) >= n);
  if (big !== undefined) {
    throw new Error(t(`Mỗi giá trị m phải nhỏ hơn n = ${n}, nhưng có m = ${big}. Để debug với số nhỏ, chọn kiểu “Num” rồi nhập số nhỏ hơn ${n}.`, `Every value m must be smaller than n = ${n}, but m = ${big}. To debug with small numbers, choose the “Num” type and enter numbers below ${n}.`));
  }
  if (e <= 1n || e >= phi || gcd(e, phi) !== 1n) throw new Error(t(`Cần 1 < e < ${phi} và gcd(e, φ) = 1.`, `Need 1 < e < ${phi} and gcd(e, φ) = 1.`));

  const rows = euclidRows(phi, e), d = privateExponent(rows, phi);
  const K: Keys = { p, q, e, d, n, phi, bytes, rows, c: [], m: [], ...makePem({ n, e, d, p, q }) };
  const f = (v: bigint | number) => fmt(v, base);
  const S: Step[] = [];
  const add = (s: Partial<Step> & Pick<Step, "ex" | "calc">) => S.push({ stage: 6, er: rows.length, nc: K.c.length, nm: K.m.length, hl: {}, ...s });
  const info = (stage: number, hl: Hl, ex: string, calc: string, er = 0) => add({ stage, hl, ex, calc, er });

  // 0. where p and q come from
  const made = !!gen && gen.p[gen.p.length - 1] === p && gen.q[gen.q.length - 1] === q;
  const how = made
    ? t("crypto.getRandomValues\n   ▼\nsố trong LO…HI\n   ▼\nbật bit cuối (thành số lẻ)\n   ▼\nkiểm tra nguyên tố", "crypto.getRandomValues\n   ▼\nnumber in LO…HI\n   ▼\nset lowest bit (make it odd)\n   ▼\nprimality test")
    : t("p và q do bạn nhập, nên chỉ kiểm tra nguyên tố.\nBấm nút hình chìa khóa để xem quá trình chọn ngẫu nhiên.", "You typed p and q, so they are only tested.\nPress the key button to watch random selection.");
  info(0, {}, t("Sinh khóa: máy chọn ngẫu nhiên số lẻ rồi kiểm tra nguyên tố, lặp đến khi được p và q.", "Key generation: pick random odd numbers and test them for primality until we get p and q."), how.replace("LO…HI", `${gen?.lo}…${gen?.hi}`));
  for (const [name, v] of [["p", p], ["q", q]] as const) {
    const list = made && gen ? gen[name] : [v];
    list.forEach((c, j) => {
      const res = primalityReport(c, t);
      info(0, {}, t(`Tìm ${name}: ứng viên ${j + 1}/${list.length} (số thập phân).`, `Finding ${name}: candidate ${j + 1}/${list.length} (decimal).`), `${name}? = ${c}\n     = ${c.toString(2)}₂\n\n${res.log}`);
    });
  }
  // 1-5. the numbers
  info(1, { p: "cur", q: "cur" }, t("Giữ bí mật p và q.", "Keep p and q secret."), `p = ${f(p)}\nq = ${f(q)}`);
  info(2, { p: "sa", q: "sb", n: "cur" }, t("Modulus n = p × q. n nằm trong cả hai khóa.", "Modulus n = p × q. n is part of both keys."), `${f(p)}\n   ×\n${f(q)}\n   ▼\nn = ${f(n)}`);
  info(3, { p: "sa", q: "sb", phi: "cur" }, "φ(n) = (p−1)(q−1).", `${f(p - 1n)}\n   ×\n${f(q - 1n)}\n   ▼\nφ = ${f(phi)}`);
  const chain: string[] = [];
  for (let x = phi, y = e; y; [x, y] = [y, x % y]) chain.push(`${x} mod ${y} = ${x % y}`);
  info(4, { phi: "sa", e: "cur" }, t("Chọn e: 1 < e < φ và gcd(e, φ) = 1. Nút sinh khóa thử 65537 (hoặc 17, rồi 3, nếu φ nhỏ), không đạt thì cộng 2.", "Choose e: 1 < e < φ and gcd(e, φ) = 1. The generator tries 65537 (or 17, then 3, if φ is small), then adds 2 until it works."), `e = ${e}\n\ngcd(φ, e):\n${chain.join("\n")}\n✓ gcd = 1`);
  for (let k = 3; k <= rows.length; k++) {
    const [r, quo, tt] = rows[k - 1], [a, b] = [rows[k - 3], rows[k - 2]];
    info(4, { e: "sa", phi: "sb" }, t("Euclid mở rộng: lấy hàng trước nữa trừ thương × hàng trước, đến khi r = 1.", "Extended Euclid: row two back minus quotient × previous row, until r = 1."),
      `${t("thương", "quotient")} = ⌊${f(a[0])} / ${f(b[0])}⌋ = ${f(quo as bigint)}\n\nr = ${f(a[0])} − ${f(quo as bigint)} × ${f(b[0])} = ${f(r)}\nt = ${a[2]} − ${quo} × (${b[2]}) = ${tt}`, k);
  }
  info(5, { e: "sa", phi: "sb", d: "cur" }, t("d là nghịch đảo của e theo mod φ(n): e·d ≡ 1.", "d is the inverse of e mod φ(n): e·d ≡ 1."), `t = ${rows[rows.length - 1][2]}\nt mod φ\n   ▼\nd = ${f(d)}\n\ne·d mod φ = ${(e * d) % phi}`, rows.length);
  info(5, { p: "sa", q: "sb", d: "sa" }, t("Tham số CRT, lưu trong private key để giải mã nhanh hơn.", "CRT parameters, stored in the private key to speed up decryption."), `dP = d mod (p−1) = ${d % (p - 1n)}\ndQ = d mod (q−1) = ${d % (q - 1n)}\nqInv = q⁻¹ mod p = ${pow(q, p - 2n, p)}`, rows.length);
  // 6. the key files
  info(6, { n: "sb", e: "sa" }, t("Đóng gói public key: (n, e) → DER → Base64 → PEM.", "Pack the public key: (n, e) → DER → Base64 → PEM."), `n = ${n}\ne = ${e}\n   ▼ DER (hex)\n${hexBytes(K.pubder)}\n   ▼ Base64\n${K.pub}`, rows.length);
  info(6, { n: "sb", d: "sa" }, t("Đóng gói private key: (0, n, e, d, p, q, dP, dQ, qInv) → DER → Base64 → PEM.", "Pack the private key: (0, n, e, d, p, q, dP, dQ, qInv) → DER → Base64 → PEM."), `DER (hex)\n${hexBytes(K.privder)}\n   ▼ Base64\n${K.priv}`, rows.length);
  info(6, {}, t("Có cặp khóa rồi. Đổi thông điệp thành byte (0–255) để mã hóa.", "The key pair is ready. Turn the message into bytes (0–255) to encrypt."), `${bytes.length} byte`, rows.length);

  // 7. square-and-multiply, bit by bit: encrypt every byte, then decrypt every ciphertext
  const run = (value: bigint, exponent: bigint, idx: number, enc: boolean) => {
    const bits = exponent.toString(2), hl: Hl = enc ? { e: "sa", n: "sb" } : { d: "sa", n: "sb" };
    const at = enc ? { hm: idx } : { hc: idx };
    const ex = t(`${enc ? "Mã hóa" : "Giải mã"} byte ${idx}: bình phương và nhân theo từng bit của ${enc ? "e" : "d"}, từ trái sang phải. Bit 1 thì nhân thêm ${enc ? "m" : "c"}.`, `${enc ? "Encrypt" : "Decrypt"} byte ${idx}: square-and-multiply over the bits of ${enc ? "e" : "d"}, left to right. On a 1 bit, also multiply by ${enc ? "m" : "c"}.`);
    let r = 1n;
    [...bits].forEach((bit, j) => {
      const old = r, sq = (old * old) % n, next = bit === "1" ? (sq * value) % n : sq;
      r = next;
      const shown = [...bits].map((c, k) => (k === j ? `{{cur|${c}}}` : c)).join(" ");
      const multiply = bit === "1"
        ? `\n├─ × {{sb|${f(value)}}} = ${f(sq * value)}\n│  = ${f((sq * value) / n)} × ${f(n)} + ${f(next)}`
        : "\n│  bit 0: " + t("giữ nguyên", "unchanged");
      add({ ex, hl, ...at, calc: `${t("bit của", "bits of")} ${enc ? "e" : "d"}\n${shown}\n\n┌─ r = {{sa|${f(old)}}}\n│  ${f(old)}² = ${f(old * old)}\n│  = ${f((old * old) / n)} × ${f(n)} + ${f(sq)}\n▼\n{{v|${f(sq)}}}\n│${multiply}\n▼\nr = {{cur|${f(next)}}}` });
    });
    (enc ? K.c : K.m).push(r);
    add({ ex, hl, ...at, done: enc ? "c" : "m", calc: `${enc ? "c" : "m"}${idx} = {{cur|${f(r)}}}` });
  };
  bytes.forEach((m, k) => run(BigInt(m), e, k, true));
  K.c.slice().forEach((c, k) => run(c, d, k, false));
  add({ ex: t("Hoàn tất: các byte giải mã ghép lại thành thông điệp gốc.", "Done: the decrypted bytes rebuild the original message."), end: true,
    calc: K.m.every((v, k) => v === BigInt(bytes[k])) ? t("✓ Mọi byte giải mã khớp với đầu vào", "✓ Every decrypted byte matches the input") : t("✗ Không khớp", "✗ Mismatch") });
  return { ok: true, keys: K, steps: S };
}
