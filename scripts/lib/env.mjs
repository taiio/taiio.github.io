/**
 * Build-time env helpers (Firebase etc.).
 *
 * Vite inlines every VITE_* variable into the built JS, and the built dist/ is what gets pushed to the
 * deploy repo. So the values must exist on the machine that runs `pnpm build`:
 *
 *   apps/<slug>/.env  |  .env.local  |  .env.production  |  .env.production.local   (git-ignored)
 *   or real environment variables (VITE_*), which win over files -- same precedence as Vite.
 *
 * Each app lists the variables it needs in apps/<slug>/.env.example; a line ending in "# optional" may be absent.
 * Only variable NAMES are ever printed, never values.
 */
import fg from "fast-glob";
import fs from "fs-extra";
import path from "node:path";

const KEY_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

/** KEY=value lines -> Map. Quotes are stripped; an unquoted value loses a trailing " # comment" (like dotenv/Vite). */
export function parseDotenv(text, label) {
  const out = new Map();
  for (const [i, raw] of text.split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    const key = eq > 0 ? line.slice(0, eq).replace(/^export\s+/, "").trim() : "";
    if (!KEY_RE.test(key)) throw new Error(`${label}: line ${i + 1} is not KEY=value`);
    let value = line.slice(eq + 1).trim();
    if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
    else value = value.replace(/\s+#.*$/, "").replace(/^#.*$/, "").trim();
    out.set(key, value);
  }
  return out;
}

/** Keys listed in .env.example that are not marked "# optional". */
export function requiredKeys(text, label) {
  const keys = [];
  for (const [i, raw] of text.split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const key = line.slice(0, Math.max(line.indexOf("="), 0)).trim();
    if (!KEY_RE.test(key)) throw new Error(`${label}: line ${i + 1} is not KEY=value`);
    if (!/#\s*optional\s*$/i.test(line)) keys.push(key);
  }
  return keys;
}

/** Variables `vite build` (mode "production") would see for this app, plus which file each one came from. */
export async function loadAppEnv(appDir, mode = "production", prefix = "VITE_") {
  const env = new Map();
  const sources = new Map();
  for (const name of [".env", ".env.local", `.env.${mode}`, `.env.${mode}.local`]) {
    const file = path.join(appDir, name);
    if (!(await fs.pathExists(file))) continue;
    for (const [k, v] of parseDotenv(await fs.readFile(file, "utf8"), `${path.basename(appDir)}/${name}`)) {
      env.set(k, v);
      sources.set(k, name);
    }
  }
  for (const [k, v] of Object.entries(process.env)) {
    if (k.startsWith(prefix) && v !== undefined) {
      env.set(k, v);
      sources.set(k, "process env");
    }
  }
  return { env, sources };
}

/** Required variables of an app (from .env.example) + what the build would see. null when the app needs none. */
export async function envRequirements(app, mode = "production") {
  const examplePath = path.join(app.dir, ".env.example");
  if (!(await fs.pathExists(examplePath))) return null;
  const needed = requiredKeys(await fs.readFile(examplePath, "utf8"), `${app.slug}/.env.example`);
  if (needed.length === 0) return null;
  return { needed, ...(await loadAppEnv(app.dir, mode)) };
}

export const isMissing = (v) => !v || !v.trim() || v.includes("PASTE_");

/**
 * Required variables whose value is NOT inside the built files of `dir` (names only).
 * Returns null when `dir` holds no built JS/HTML at all.
 * Vite replaces import.meta.env.VITE_X with a string literal, so look for the whole literal ("value"), not a
 * substring: a project id is a substring of the auth domain and database URL and would "match" by accident.
 * An app may trim a trailing slash (e.g. databaseURL), so the value without it counts too.
 */
export async function missingInBundle(req, dir) {
  const files = await fg("**/*.{js,mjs,html}", { cwd: dir, absolute: true });
  if (files.length === 0) return null;
  const bundle = (await Promise.all(files.map((f) => fs.readFile(f, "utf8")))).join("\n");
  const hasLiteral = (v) => ['"', "'", "`"].some((q) => bundle.includes(`${q}${v}${q}`));
  return req.needed.filter((k) => {
    const v = req.env.get(k);
    return isMissing(v) || (!hasLiteral(v.trim()) && !hasLiteral(v.trim().replace(/\/+$/, "")));
  });
}
