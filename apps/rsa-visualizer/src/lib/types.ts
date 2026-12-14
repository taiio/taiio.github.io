export type Lang = "vi" | "en";
/** Bilingual text: `t(vi, en)` gives the one for the current language. */
export type T = (vi: string, en: string) => string;
export const makeT = (lang: Lang): T => (vi, en) => (lang === "en" ? en : vi);

export type InputType = "text" | "hex" | "bin" | "dec";
export type Base = 2 | 10 | 16;
/** One message value: a byte, or (in "Num" mode) any non-negative integer. */
export type Value = number | bigint;
/** Extended Euclid row: [remainder, quotient, t]. */
export type EuclidRow = [r: bigint, q: bigint | null, t: bigint];
export type KeyName = "p" | "q" | "n" | "phi" | "e" | "d";
/** Highlight roles: cur = produced in this step, sa / sb = the two inputs of the calculation. */
export type Hl = Partial<Record<KeyName, "cur" | "sa" | "sb">>;

export interface Keys {
  p: bigint; q: bigint; e: bigint; d: bigint; n: bigint; phi: bigint;
  bytes: Value[]; rows: EuclidRow[]; c: bigint[]; m: bigint[];
  pubder: number[]; privder: number[]; pub: string; priv: string;
}

export interface Step {
  stage: number;            // how many of the keys are known so far (shown as ? before)
  er: number;               // how many Euclid rows are shown
  nc: number; nm: number;   // how many ciphertext / plaintext values are done
  hl: Hl;
  hm?: number; hc?: number; // index of the byte being encrypted / decrypted
  done?: "c" | "m";
  end?: boolean;
  ex: string;               // one-line explanation
  calc: string;             // calculation text with {{cls|value}} markers (see markup.ts)
}

/** Result of a random key generation, kept so the steps can replay how p and q were found. */
export interface Gen { p: bigint[]; q: bigint[]; lo: number; hi: number }
