import fs from "fs-extra";
import path from "node:path";
import { discoverApps, ROOT } from "./lib/apps.mjs";

const DIST = path.join(ROOT, "dist");

async function copyArtifacts() {
  await fs.remove(DIST);
  await fs.ensureDir(DIST);

  const apps = await discoverApps();
  // The shell (portfolio) goes to the site root first; every other app lands under its basePath.
  const ordered = [...apps.filter((a) => a.isShell), ...apps.filter((a) => !a.isShell)];

  for (const app of ordered) {
    const built = path.join(app.dir, app.outDir);
    if (!(await fs.pathExists(built))) {
      throw new Error(`Build output not found for "${app.slug}" at ${built}. Run "pnpm build" first.`);
    }
    const target = path.join(DIST, app.basePath);
    await fs.copy(built, target);
    console.log(`Copied ${app.slug} (${app.outDir}/) → dist${app.basePath}`);
  }

  // GitHub Pages: prevent Jekyll processing and preserve dotfiles/underscored assets
  await fs.ensureFile(path.join(DIST, ".nojekyll"));

  console.log(`\n✔ Final dist/ assembled with ${apps.length} app(s).`);
}

copyArtifacts().catch((err) => {
  console.error(err);
  process.exit(1);
});
