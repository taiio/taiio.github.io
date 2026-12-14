import type { Lang } from "./lib/types.ts";

/** The words of the page itself. (The explanations inside the steps are bilingual pairs next to the maths, see lib/steps.ts.) */
const vi = {
  title: "RSA từng bước",
  inputType: "Kiểu đầu vào", message: "Thông điệp", messagePh: "Nhập…", displayBase: "Hệ số hiển thị",
  pqFrom: "p, q từ", to: "đến", min: "min", max: "max",
  first: "Về đầu", back10: "Lùi 10 bước", back1: "Lùi 1 bước", next1: "Tiến 1 bước", next10: "Tiến tới 10 bước", last: "Đến cuối",
  play: "Tự chạy", pause: "Dừng", speed: "Tốc độ", slow: "Chậm", medium: "Vừa", fast: "Nhanh", stepLabel: "Bước",
  genKeys: "Sinh cặp khóa", theme: "Giao diện sáng / tối", switchLang: "Chuyển sang tiếng Anh", langButton: "EN",
  messageBlock: "Khối thông điệp", keys: "Khóa", calc: "Tính toán", cipher: "Bản mã c", decrypted: "Giải mã m",
  keyboard: "Phím: Enter/→ tiến, ← lùi, Space tự chạy, ↑↓ nhảy 10, Home/End đầu/cuối.",
  copy: "Sao chép", copied: "Đã chép", selected: "Đã bôi đen, nhấn Ctrl+C",
  footer: "RSA cơ bản để học: từng byte, không padding. Không dùng cho dữ liệu thật.",
  decimal: " (thập phân)",
  tipP: "Số nguyên tố bí mật thứ nhất.", tipQ: "Số nguyên tố bí mật thứ hai, khác p.",
  tipN: "Modulus: n = p × q. Công khai, dùng cho cả mã hóa và giải mã.",
  tipPhi: "φ(n) = (p−1)(q−1): số các số từ 1 đến n không có ước chung với n. Phải giữ bí mật.",
  tipE: "Số mũ công khai. c = mᵉ mod n.", tipD: "Số mũ bí mật: e·d ≡ 1 (mod φ). m = cᵈ mod n.",
  tipEuclid: "Mỗi hàng luôn thỏa t × e ≡ r (mod φ). Khi r = 1 thì t chính là d.",
  tipCur: "Giá trị vừa được tạo ra ở bước này (viền trắng).", tipInput: "Giá trị đầu vào của phép tính (viền màu).",
  tipPub: "Khóa công khai chứa (n, e). Ai cũng được biết, dùng để mã hóa.",
  tipPriv: "Khóa bí mật chứa n, e, d, p, q và tham số CRT. Không được lộ.",
  tipByte: (j: number) => `Byte thứ ${j} của thông điệp (đếm từ 0).`,
};
type Dict = typeof vi;
const en: Dict = {
  title: "RSA step by step",
  inputType: "Input type", message: "Message", messagePh: "Type…", displayBase: "Display base",
  pqFrom: "p, q from", to: "to", min: "min", max: "max",
  first: "First step", back10: "Back 10", back1: "Back 1", next1: "Next", next10: "Forward 10", last: "Last step",
  play: "Autoplay", pause: "Pause", speed: "Speed", slow: "Slow", medium: "Medium", fast: "Fast", stepLabel: "Step",
  genKeys: "Generate key pair", theme: "Light / dark theme", switchLang: "Switch to Vietnamese", langButton: "VI",
  messageBlock: "Message block", keys: "Keys", calc: "Calculation", cipher: "Ciphertext c", decrypted: "Decrypted m",
  keyboard: "Keys: Enter/→ next, ← back, Space autoplay, ↑↓ jump 10, Home/End first/last.",
  copy: "Copy", copied: "Copied", selected: "Selected, press Ctrl+C",
  footer: "Textbook RSA for learning: byte by byte, no padding. Never use it for real data.",
  decimal: " (decimal)",
  tipP: "First secret prime.", tipQ: "Second secret prime, different from p.",
  tipN: "Modulus: n = p × q. Public, used for both encryption and decryption.",
  tipPhi: "φ(n) = (p−1)(q−1): how many numbers from 1 to n share no factor with n. Must stay secret.",
  tipE: "Public exponent. c = mᵉ mod n.", tipD: "Private exponent: e·d ≡ 1 (mod φ). m = cᵈ mod n.",
  tipEuclid: "Every row satisfies t × e ≡ r (mod φ). When r = 1, t is d.",
  tipCur: "The value produced in this step (white border).", tipInput: "An input to this calculation (coloured border).",
  tipPub: "The public key holds (n, e). Anyone may see it; it encrypts.",
  tipPriv: "The private key holds n, e, d, p, q and CRT values. Never share it.",
  tipByte: (j: number) => `Message byte ${j} (counting from 0).`,
};
export const ui = (lang: Lang): Dict => (lang === "en" ? en : vi);
export type Ui = Dict;
