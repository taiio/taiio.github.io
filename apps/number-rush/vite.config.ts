import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES } from "./src/lib/i18n.ts";

/**
 * Reusable base-path strategy (identical in every app's vite.config.ts):
 *
 * 1. The monorepo build pipeline (scripts/build-apps.mjs) sets VITE_BASE_PATH to "/<slug>/".
 * 2. When this app is run standalone (`cd apps/number-rush && pnpm dev`), VITE_BASE_PATH is unset,
 *    so it falls back to this app's own slug below.
 *
 * Firebase config comes from VITE_FIREBASE_* in apps/number-rush/.env or .env.local (see .env.example).
 */
const FALLBACK_BASE = "/number-rush/";

/**
 * GitHub Pages cannot rewrite unknown paths to index.html (its only fallback is the site-root 404.html).
 * So after the build, index.html is copied to every real route -- /vi/, /vi/fonts/, /vi/marks/, /vi/room/, /en/... --
 * exactly the URLs the previous static export produced, which keeps already-shared room links working.
 * Add a route to src/App.tsx? Add its folder name to ROUTES.
 */
const ROUTES = ["", "fonts", "marks", "room"];

function routeFolders(): Plugin {
  let outDir = "";
  return {
    name: "route-folders",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexFile = path.join(outDir, "index.html");
      if (!fs.existsSync(indexFile)) return;
      const html = fs.readFileSync(indexFile);
      for (const locale of LOCALES) {
        for (const route of ROUTES) {
          const dir = path.join(outDir, locale, route);
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, "index.html"), html);
        }
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? FALLBACK_BASE,
  plugins: [react(), routeFolders()],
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
    port: 5177,
  },
});
