import type { InputType, T, Value } from "./types.ts";

/** Turns what the user typed into the values to encrypt. Throws an Error with a message for the screen. */
export function getBytes(type: InputType, value: string, t: T): Value[] {
  if (type === "dec") {
    const list = value.split(/[\s,]+/).filter(Boolean);
    if (!list.every((x) => /^\d{1,48}$/.test(x))) throw new Error(t("Nhập các số nguyên không âm, cách nhau bằng dấu cách.", "Enter non-negative integers separated by spaces."));
    return list.map((x) => (Number.isSafeInteger(Number(x)) ? Number(x) : BigInt(x)));
  }
  if (type === "text") return [...new TextEncoder().encode(value)];
  const s = value.replace(/\s/g, ""), size = type === "hex" ? 2 : 8;
  if (!(type === "hex" ? /^[0-9a-f]*$/i : /^[01]*$/).test(s) || s.length % size) {
    throw new Error(t(`Đầu vào ${type} cần từng nhóm đủ ${size} ký tự hợp lệ.`, `${type} input needs complete groups of ${size} valid characters.`));
  }
  return (s.match(new RegExp(".{" + size + "}", "g")) ?? []).map((x) => parseInt(x, type === "hex" ? 16 : 2));
}

/** The reverse, used when the user switches the input type: the same values written in the new type. */
export function showBytes(type: InputType, bytes: Value[]): string | null {
  if (type === "dec") return bytes.join(" ");
  if (!bytes.every((b) => b < 256)) return null;
  const nums = bytes.map(Number);
  if (type === "text") return new TextDecoder().decode(new Uint8Array(nums));
  return nums.map((b) => b.toString(type === "hex" ? 16 : 2).padStart(type === "hex" ? 2 : 8, "0")).join(" ");
}
