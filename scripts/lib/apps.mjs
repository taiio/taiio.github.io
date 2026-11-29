import fg from "fast-glob";
import fs from "fs-extra";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, "..", "..");
export const APPS_DIR = path.join(ROOT, "apps");

/** "number-rush" -> "/number-rush/", "/a//b" -> "/a/b/" */
export function normalizeBasePath(p) {
  const s = `/${String(p).trim()}`.replace(/\/+/g, "/");
  return s.endsWith("/") ? s : `${s}/`;
}

/**
 * @typedef {object} DiscoveredApp
 * @property {string} slug
 * @property {string} dir        absolute path to the app's folder
 * @property {object} manifest   parsed app.json contents
 * @property {boolean} isShell   true for the portfolio (served at "/")
 * @property {string} basePath   URL base, always "/" or "/<something>/"
 * @property {string} outDir     folder (relative to dir) holding the built static site
 */

/**
 * Scans apps/* /app.json (no hardcoded list) and returns every discovered app.
 * Exactly one app must have "kind": "shell" (the portfolio, basePath "/").
 * Every other app is served under manifest.basePath, which defaults to "/<slug>/".
 * Sorted by manifest.priority then name.
 *
 * @returns {Promise<DiscoveredApp[]>}
 */
export async function discoverApps() {
  const manifestPaths = await fg("*/app.json", { cwd: APPS_DIR, absolute: true });

  const apps = await Promise.all(
    manifestPaths.map(async (manifestPath) => {
      const manifest = await fs.readJson(manifestPath);
      const dir = path.dirname(manifestPath);

      if (!manifest.slug) {
        throw new Error(`app.json at ${manifestPath} is missing required field "slug"`);
      }
      if (path.basename(dir) !== manifest.slug) {
        throw new Error(
          `app.json slug "${manifest.slug}" does not match its folder name "${path.basename(dir)}" (${manifestPath})`,
        );
      }

      const isShell = manifest.kind === "shell";
      const basePath = isShell ? "/" : normalizeBasePath(manifest.basePath ?? manifest.slug);
      if (isShell && manifest.basePath && normalizeBasePath(manifest.basePath) !== "/") {
        throw new Error(`The shell app "${manifest.slug}" must be served at "/" (got "${manifest.basePath}")`);
      }
      if (!isShell && basePath === "/") {
        throw new Error(`App "${manifest.slug}" cannot use basePath "/": that is reserved for the shell`);
      }

      return { slug: manifest.slug, dir, manifest, isShell, basePath, outDir: manifest.outDir ?? "dist" };
    }),
  );

  const shells = apps.filter((a) => a.isShell);
  if (shells.length !== 1) {
    throw new Error(`Expected exactly one app with "kind": "shell", found ${shells.length}`);
  }
  const seen = new Map();
  for (const app of apps) {
    if (seen.has(app.basePath)) {
      throw new Error(`Apps "${seen.get(app.basePath)}" and "${app.slug}" share the same basePath "${app.basePath}"`);
    }
    seen.set(app.basePath, app.slug);
  }

  return apps.sort((a, b) => {
    const pa = a.manifest.priority ?? 999;
    const pb = b.manifest.priority ?? 999;
    if (pa !== pb) return pa - pb;
    return a.manifest.name.localeCompare(b.manifest.name);
  });
}
