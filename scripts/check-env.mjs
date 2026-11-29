/**
 * Pre-build check: every required variable in apps/<slug>/.env.example must have a value on this machine,
 * otherwise the site would be built (and deployed) without its Firebase config.
 * Run automatically by `pnpm build`; also usable on its own:  pnpm check-env
 */
import { discoverApps } from "./lib/apps.mjs";
import { envRequirements, isMissing } from "./lib/env.mjs";

const apps = (await discoverApps()).filter((a) => !a.isShell);
let failed = false;

for (const app of apps) {
  let req;
  try {
    req = await envRequirements(app);
  } catch (err) {
    console.error(`✖ ${app.slug}: ${err.message}`);
    failed = true;
    continue;
  }
  if (!req) {
    console.log(`• ${app.slug}: no required env`);
    continue;
  }
  const { needed, env, sources } = req;
  const missing = needed.filter((k) => isMissing(env.get(k)));
  if (missing.length === 0) {
    const from = [...new Set(needed.map((k) => sources.get(k)))].join(", ");
    console.log(`✔ ${app.slug}: ${needed.length} required variable(s) set (from ${from})`);
    continue;
  }
  failed = true;
  console.error(`✖ ${app.slug}: missing or empty: ${missing.join(", ")}`);
  for (const k of missing) {
    const legacy = k.replace(/^VITE_/, "NEXT_PUBLIC_");
    if (env.has(legacy)) console.error(`    ${legacy} is set: rename it to ${k} (this app is built with Vite now)`);
  }
}

if (failed) {
  console.error(
    "\nVite bakes these into the build, so they must exist where `pnpm build` runs:\n" +
      "  copy apps/<slug>/.env.example to apps/<slug>/.env.local and fill it in (git-ignored).",
  );
  process.exit(1);
}
