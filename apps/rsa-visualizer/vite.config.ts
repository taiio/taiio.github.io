import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Reusable base-path strategy (identical in every app's vite.config.ts):
 *
 * 1. The monorepo build pipeline (scripts/build-apps.mjs) sets VITE_BASE_PATH to "/<slug>/".
 * 2. When this app is run standalone (`cd apps/rsa-visualizer && pnpm dev`), VITE_BASE_PATH is unset,
 *    so it falls back to this app's own slug below.
 */
const FALLBACK_BASE = "/rsa-visualizer/";

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? FALLBACK_BASE,
  plugins: [react()],
  build: { outDir: "dist", emptyOutDir: true },
  server: { port: 5179 },
});
