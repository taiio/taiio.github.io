# RSA Visualizer

RSA step by step, in Vietnamese and English: how p and q are found (random odd numbers + Miller–Rabin), n, φ(n), e, d (extended Euclid),
the public and private key as real PEM/DER files, then every byte encrypted and decrypted bit by bit (square-and-multiply).
Part of the portfolio monorepo (built and deployed by the root scripts, at `/rsa-visualizer/`). Textbook RSA for learning: no padding, never use it for real data.

```bash
pnpm dev:app rsa-visualizer    # from the repo root, or `pnpm dev` here  ->  http://localhost:5179/rsa-visualizer/
pnpm test                      # the maths, the DER/PEM and the step builder (node --test)
```

## Keys
Enter / → next step, ← back, Space autoplay, ↑ ↓ jump 10, Home / End first / last. Hover, focus or click anything underlined for an explanation (a click pins it and pauses autoplay).

## How it is built
The page never "calculates while drawing". `lib/steps.ts` turns the inputs into a **list of steps** (what to highlight, one line of explanation, one block of calculation);
the screen only moves a pointer along that list. That is why going back, jumping and the slider cost nothing, and why the logic is testable.

```
src/lib/bigmath.ts   pow, gcd, Miller–Rabin (isPrime + the written-out report), extended Euclid
src/lib/der.ts       ASN.1 DER + PEM for the public (SPKI) and private (PKCS#8, with CRT values) key
src/lib/generate.ts  random p, q, e (the random source is injected)
src/lib/input.ts     text / hex / bin / numbers <-> values to encrypt
src/lib/steps.ts     the step list     src/lib/markup.ts  {{cls|value}} markers in a calculation + term tooltips
src/components/      Bars (controls), Walk (4 columns), Calc, PemPanel, Tooltip      src/App.tsx  state and wiring
```

Tests check the textbook example (p=61, q=53, e=17: n=3233, d=2753, 65 → 2790), primality against trial division, the extended Euclid rows,
and that the PEM files written for a real 512-bit key are accepted by OpenSSL (via `node:crypto`) and contain the same n, e, d, p, q.
Explanations inside the steps are Vietnamese/English pairs written next to the maths (`t(vi, en)`); the page's own words are in `src/i18n.ts`.
