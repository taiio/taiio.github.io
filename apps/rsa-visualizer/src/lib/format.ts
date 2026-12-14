import type { Base } from "./types.ts";

/** A number in the chosen base: bytes get their usual width (8 bits, 2 hex digits). */
export function fmt(v: bigint | number, base: Base): string {
  const s = v.toString(base);
  return base === 2 ? s.padStart(8, "0") : base === 16 ? s.padStart(2, "0") : s;
}
