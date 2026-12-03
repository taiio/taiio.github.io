/**
 * Builds a standalone Facebook Instant Games bundle of one app and zips it, ready to upload.
 *
 *   pnpm facebook                 build number-rush -> dist-facebook/number-rush-<timestamp>.zip
 *   pnpm facebook --upload        ...and upload the zip to Facebook (needs FB_APP_ID + FB_ACCESS_TOKEN, see README)
 *   pnpm facebook --no-build      skip the build, re-check and re-zip apps/<slug>/dist-facebook
 *   pnpm facebook <slug>          another app (it needs a "build:facebook" script)
 *
 * Checks before anything is zipped, so a broken bundle never reaches Facebook:
 *   - the app's required env (Firebase) is set, and really is inside the built files (it is baked in at build time)
 *   - index.html and fbapp-config.json are at the root, the SDK script is there, and no asset path is absolute
 */
import { spawnSync } from "node:child_process";
import fg from "fast-glob";
import fs from "fs-extra";
import { zipSync } from "fflate";
import path from "node:path";
import { discoverApps, ROOT } from "./lib/apps.mjs";
import { envRequirements, isMissing, missingInBundle, parseDotenv } from "./lib/env.mjs";

const MODE = "facebook";
const OUT_ROOT = path.join(ROOT, "dist-facebook");
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const slug = args.find((a) => !a.startsWith("--")) ?? "number-rush";

class Failure extends Error {}
const fail = (msg) => {
  throw new Failure(msg);
};
const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

async function main() {
  const app = (await discoverApps()).find((a) => a.slug === slug);
  if (!app) fail(`No app "${slug}" in apps/.`);
  const pkg = await fs.readJson(path.join(app.dir, "package.json"));
  if (!pkg.scripts?.["build:facebook"]) fail(`apps/${slug} has no "build:facebook" script, so it has no Facebook build.`);

  // 1. env must exist on this machine: Vite bakes it into the bundle.
  const req = await envRequirements(app, MODE);
  if (req) {
    const missing = req.needed.filter((k) => isMissing(req.env.get(k)));
    if (missing.length > 0) {
      fail(`Missing or empty in apps/${slug}/.env(.local): ${missing.join(", ")}\n(Vite bakes these into the bundle that Facebook serves.)`);
    }
  }

  // 2. build
  if (!flags.has("--no-build")) {
    console.log(`\n$ pnpm run build:facebook   (in apps/${slug})`);
    const r = spawnSync("pnpm", ["run", "build:facebook"], { cwd: app.dir, stdio: "inherit", shell: process.platform === "win32" });
    if (r.status !== 0) fail("The build failed.");
  }
  const built = path.join(app.dir, "dist-facebook");
  if (!(await fs.pathExists(built))) fail(`${path.relative(ROOT, built)} not found. Run without --no-build.`);

  // 3. checks
  for (const f of ["index.html", "fbapp-config.json"]) {
    if (!(await fs.pathExists(path.join(built, f)))) fail(`${f} is not at the root of the bundle (Facebook rejects the upload).`);
  }
  const html = await fs.readFile(path.join(built, "index.html"), "utf8");
  if (!/connect\.facebook\.net\/en_US\/fbinstant\.\d+\.\d+\.js/.test(html)) fail("index.html does not load the Instant Games SDK script.");
  if (/(?:src|href)="\/(?!\/)/.test(html)) fail('index.html has absolute paths ("/assets/..."): Facebook serves the bundle from another path. Is base "./"?');
  JSON.parse(await fs.readFile(path.join(built, "fbapp-config.json"), "utf8"));
  if (req) {
    const absent = await missingInBundle(req, built);
    if (absent === null || absent.length > 0) {
      fail(`These env values are not inside the built files: ${(absent ?? req.needed).join(", ")}\nRun again without --no-build.`);
    }
    console.log(`✔ all ${req.needed.length} required env value(s) are inside the bundle`);
  }

  // 4. zip: files at the root of the archive, never inside a folder (otherwise: "index.html not found")
  const files = await fg("**/*", { cwd: built, dot: true, onlyFiles: true });
  const entries = {};
  let raw = 0;
  for (const f of files.sort()) {
    const data = new Uint8Array(await fs.readFile(path.join(built, f)));
    raw += data.length;
    entries[f] = data;
  }
  const zip = zipSync(entries, { level: 9 });
  const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 12);
  const zipPath = path.join(OUT_ROOT, `${slug}-${stamp}.zip`);
  await fs.ensureDir(OUT_ROOT);
  await fs.writeFile(zipPath, zip);
  console.log(`✔ ${path.relative(ROOT, zipPath)}  (${files.length} files, ${mb(raw)} unpacked, ${mb(zip.length)} zipped)`);
  if (raw > 5 * 1024 * 1024) console.warn("! Meta recommends under 5 MB for the initial load; slow loading can fail Quality Review.");

  printAllowlist(req);

  if (flags.has("--upload")) await upload(zipPath, zip);
  else console.log(`\nUpload it: App Dashboard > Instant Games > Web Hosting > Upload Version  (or: pnpm facebook --no-build --upload)`);
}

/** Network Enabled Zero Permissions runs the game in a sandbox: every external domain must be allowlisted by Meta. */
function printAllowlist(req) {
  const hosts = new Set(["identitytoolkit.googleapis.com", "securetoken.googleapis.com"]);
  const db = req?.env.get("VITE_FIREBASE_DATABASE_URL");
  try {
    if (db) hosts.add(new URL(db).host);
  } catch {
    /* validated elsewhere */
  }
  if (req?.env.get("VITE_FB_GOOGLE_FONTS") === "1") ["fonts.googleapis.com", "fonts.gstatic.com"].forEach((h) => hosts.add(h));
  console.log("\nDomains Facebook must allowlist for this game (HTTPS, plus wss:// for the database):");
  for (const h of hosts) console.log(`  - ${h}`);
}

/** Graph API upload, in the two steps Meta documents (upload session, then the zip). Prints the response, never the token. */
async function upload(zipPath, zip) {
  const rootEnv = path.join(ROOT, ".env.facebook");
  const file = (await fs.pathExists(rootEnv)) ? parseDotenv(await fs.readFile(rootEnv, "utf8"), ".env.facebook") : new Map();
  const appId = process.env.FB_APP_ID ?? file.get("FB_APP_ID");
  const token = process.env.FB_ACCESS_TOKEN ?? file.get("FB_ACCESS_TOKEN");
  if (!appId || !token) fail("--upload needs FB_APP_ID and FB_ACCESS_TOKEN (environment variables, or a git-ignored .env.facebook file in the repo root).");

  const name = path.basename(zipPath);
  console.log(`\nUploading ${name} to app ${appId} ...`);
  const session = await fetch(
    `https://graph.facebook.com/v24.0/${appId}/uploads?file_name=${encodeURIComponent(name)}&file_length=${zip.length}&file_type=application/zip&access_token=${encodeURIComponent(token)}`,
    { method: "POST" },
  );
  const sessionBody = await session.json().catch(() => ({}));
  if (!session.ok || !sessionBody.id) fail(`Could not start the upload (HTTP ${session.status}): ${sessionBody.error?.message ?? "no session id returned"}`);

  // Tokens that start with "GG" belong to the gaming domain; "EAA" tokens (incl. system users) use the other namespace.
  const namespace = token.startsWith("GG") ? "gg_graph_api" : "fb_game_bundle";
  const res = await fetch(`https://rupload.facebook.com/${namespace}/${sessionBody.id}`, {
    method: "POST",
    headers: {
      Authorization: `OAuth ${token}`,
      Offset: "0",
      "X-Entity-Length": String(zip.length),
      type: "BUNDLE",
      comment: `pnpm facebook ${new Date().toISOString()}`,
      name,
    },
    body: zip,
  });
  const text = await res.text();
  if (!res.ok) fail(`Upload failed (HTTP ${res.status}): ${text}`);
  console.log(`✔ Uploaded. Facebook answered: ${text}`);
  console.log("Next: Instant Games > Web Hosting > stage it for testing (beaker icon), play it, then submit for review.");
}

main().catch((err) => {
  console.error(err instanceof Failure ? `\n✖ ${err.message}` : err);
  process.exit(1);
});
