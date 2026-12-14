import { pow } from "./bigmath.ts";

// Just enough ASN.1 DER to write RSA keys the way OpenSSL does: type, length, value.
const tlv = (tag: number, b: number[]): number[] => {
  const n = b.length;
  return [tag, ...(n < 128 ? [n] : n < 256 ? [129, n] : [130, n >> 8, n & 255]), ...b];
};
const int = (v: bigint): number[] => {
  let h = v.toString(16);
  if (h.length % 2) h = "0" + h;
  const b = (h.match(/../g) as string[]).map((x) => parseInt(x, 16));
  if (b[0] & 128) b.unshift(0);   // keep it positive
  return tlv(2, b);
};
const seq = (...a: (number[] | number[][])[]): number[] => tlv(48, a.flat(2));
const ALG = seq([6, 9, 42, 134, 72, 134, 247, 13, 1, 1, 1], [5, 0]);   // rsaEncryption, NULL

export const pem = (label: string, b: number[]): string =>
  `-----BEGIN ${label}-----\n${(btoa(String.fromCharCode(...b)).match(/.{1,64}/g) as string[]).join("\n")}\n-----END ${label}-----`;
export const hexBytes = (b: number[]): string => b.map((x) => x.toString(16).padStart(2, "0")).join(" ");

export interface RsaParams { n: bigint; e: bigint; d: bigint; p: bigint; q: bigint }

/** Public key as SPKI (what `-----BEGIN PUBLIC KEY-----` holds), private key as PKCS#8 with the CRT values. */
export function makePem({ n, e, d, p, q }: RsaParams): { pubder: number[]; privder: number[]; pub: string; priv: string } {
  const pubder = seq(ALG, tlv(3, [0, ...seq(int(n), int(e))]));
  const privder = seq(int(0n), ALG, tlv(4, seq(int(0n), int(n), int(e), int(d), int(p), int(q), int(d % (p - 1n)), int(d % (q - 1n)), int(pow(q, p - 2n, p)))));
  return { pubder, privder, pub: pem("PUBLIC KEY", pubder), priv: pem("PRIVATE KEY", privder) };
}
