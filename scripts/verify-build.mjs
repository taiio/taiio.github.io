/**
 * Post-build check: the required env values must really be inside the built files in dist/,
 * because dist/ is what gets pushed to the deploy repo (there is no second build there).
 * Run by `pnpm build` and by `pnpm deploy` right before pushing; also usable on its own:  pnpm verify-build
 */
import fg from "fast-glob";
import fs from "fs-extra";
import path from "node:path";
import { discoverApps, ROOT } from "./lib/apps.mjs";
import { envRequirements, isMissing } from "./lib/env.mjs";

const DIST = path.join(ROOT, "dist");

if (!(await fs.pathExists(DIST))) {
  console.error('dist/ not found. Run "pnpm build" first.');
  process.exit(1);
}

const apps = (await discoverApps()).filter((a) => !a.isShell);
let failed = false;

for (const app of apps) {
  const req = await envRequirements(app);
  if (!req) continue;

  const dir = path.join(DIST, app.basePath);
  const files = await fg("**/*.{js,mjs,html}", { cwd: dir, absolute: true });
  if (files.length === 0) {
    console.error(`✖ ${app.slug}: nothing built at dist${app.basePath}`);
    failed = true;
    continue;
  }
  const bundle = (await Promise.all(files.map((f) => fs.readFile(f, "utf8")))).join("\n");

  // Vite replaces import.meta.env.VITE_X with a string literal, so look for the whole literal ("value"), not a
  // substring: a project id is a substring of the auth domain and database URL and would "match" by accident.
  // An app may trim a trailing slash (e.g. databaseURL), so the value without it counts too.
  const hasLiteral = (v) => ['"', "'", "`"].some((q) => bundle.includes(`${q}${v}${q}`));
  const absent = req.needed.filter((k) => {
    const v = req.env.get(k);
    if (isMissing(v)) return true;
    return !hasLiteral(v.trim()) && !hasLiteral(v.trim().replace(/\/+$/, ""));
  });
  if (absent.length === 0) {
    console.log(`✔ ${app.slug}: all ${req.needed.length} required env value(s) are present in the build`);
  } else {
    failed = true;
    console.error(`✖ ${app.slug}: not found in the built files: ${absent.join(", ")}`);
  }
}

if (failed) {
  console.error(
    "\nThe build in dist/ would ship without its env (e.g. Firebase config). Fix apps/<slug>/.env(.local) and run `pnpm build` again. Nothing was deployed.",
  );
  process.exit(1);
}
