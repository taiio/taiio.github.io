import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

/**
 * Reusable base-path strategy (identical in every app's vite.config.ts):
 *
 * 1. The monorepo build pipeline (scripts/build-apps.mjs) sets VITE_BASE_PATH to "/<slug>/".
 * 2. When this app is run standalone (`cd apps/caro && pnpm dev`), VITE_BASE_PATH is unset,
 *    so it falls back to this app's own slug below.
 *
 * Firebase config comes from VITE_FIREBASE_* in apps/caro/.env or .env.local (see .env.example).
 */
const FALLBACK_BASE = "/caro/";

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? FALLBACK_BASE,
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port: 5176,
  },
});
