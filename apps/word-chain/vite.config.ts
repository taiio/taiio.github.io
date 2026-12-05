import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Reusable base-path strategy (identical in every app's vite.config.ts):
 *
 * 1. The monorepo build pipeline (scripts/build-apps.mjs) sets VITE_BASE_PATH to "/<slug>/".
 * 2. When this app is run standalone (`cd apps/word-chain && pnpm dev`), VITE_BASE_PATH is unset,
 *    so it falls back to this app's own slug below.
 *
 * Firebase config comes from VITE_FIREBASE_* in apps/word-chain/.env or .env.local (see .env.example).
 */
const FALLBACK_BASE = "/word-chain/";

// Dictionary data version = hash of public/words/*.txt.
// Edit a dictionary file and each browser reloads it into SQLite the next time the game opens.
const wordsVersion = (() => {
  const h = createHash("sha1");
  for (const f of readdirSync("public/words").sort()) h.update(readFileSync(`public/words/${f}`));
  return h.digest("hex").slice(0, 10);
})();

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? FALLBACK_BASE,
  plugins: [react()],
  define: { __WORDS_VERSION__: JSON.stringify(wordsVersion) },
  build: { outDir: "dist", emptyOutDir: true },
  server: { port: 5178 },
});
