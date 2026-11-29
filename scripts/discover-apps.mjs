import { discoverApps } from "./lib/apps.mjs";

const apps = await discoverApps();

console.log(`Discovered ${apps.length} application(s):\n`);
apps.forEach((app) => {
  const kind = app.isShell ? " [shell]" : "";
  console.log(`  • ${app.manifest.name}  →  ${app.basePath}  (${app.dir})${kind}`);
});
