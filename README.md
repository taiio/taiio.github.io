# Portfolio + Application Hub

A monorepo for a static site: a portfolio at the site root plus any number of independent apps under
sub-paths. **The portfolio is just another app** (`apps/portfolio`); the repo root only holds tooling.
Every app is a **Vite + React** app.

```
https://<user>.github.io/              → apps/portfolio  (kind: "shell")
https://<user>.github.io/caro/         → apps/caro
https://<user>.github.io/number-rush/  → apps/number-rush
```

## Layout

```
.
├── apps/
│   ├── portfolio/        # the shell, served at "/" (app.json: "kind": "shell")
│   ├── algorithm/  caro/  code-notebook/  flight-tool/  number-rush/
├── scripts/              # discover, check env, build, assemble dist/, verify, deploy
├── pnpm-workspace.yaml   # workspace = apps/*  +  version catalog
└── package.json          # tooling only (prettier + orchestration scripts)
```

Each app has its own `package.json`, `vite.config.ts` and `app.json`:

```json
{
  "name": "My App",
  "slug": "my-app",          // must equal the folder name
  "description": "…",
  "tags": ["React"],
  "basePath": "/my-app/",    // optional, default "/<slug>/"  → change it to move the app's URL
  "outDir": "dist"           // optional, default "dist"
}
```

The build passes `VITE_BASE_PATH` (`"/x/"`) to every app; each `vite.config.ts` uses it as `base`.

## The portfolio page (apps/portfolio)

The site root is a black terminal page. It boots with a "port scan" of the real apps on the site and a hex dump that really contains a hidden message (its text column decodes on screen), over falling code, prints an ASCII banner of your name,
types `whoami`, `cat about.txt`, `ls -l apps/`, `cat contact.txt` by itself, then gives a real prompt: `help`, `ls`, `open <app>`, `skills`,
`experience`, `contact`, `clear`... (history with the arrow keys). The apps listed come from each `apps/*/app.json`, with clickable URLs.
The page opens with a coloured ASCII rice cat (`src/data/cat.ts`, made from a photo by `python3 tools/image-to-ascii.py photo.jpg > src/data/cat.ts`, needs Pillow; `--aspect` makes it wider or taller). Hidden commands for fun: `meow` (the cat again), `hack`, `fortune`, `coffee`, `sudo`, `rm -rf /` (the hex message hints at them). Any key or tap skips the intro; with "reduce motion" everything is printed at once and nothing falls. The speed is one constant (`PACE`) in `Terminal.tsx`.
**All personal content is in one file: `apps/portfolio/src/data/resume.ts`** (replace every "Your ..." placeholder).
It has two runtime dependencies (react, react-dom): no 3D, router, theme or UI library, no web fonts, no ESLint/Vitest/jsdom.
What it prints is plain data in `src/lib/script.ts`, tested with `node --test`.

## Commands

```bash
pnpm install
pnpm dev                 # portfolio dev server
pnpm dev:app caro        # any app's dev server
pnpm discover            # list apps, their URLs, which one is the shell
pnpm typecheck           # every workspace package that defines "typecheck"
pnpm test                # every workspace package that defines "test"
pnpm check-env           # are all required env variables set? (also runs inside `pnpm build`)
pnpm build               # check env → build portfolio + all apps → dist/ → verify env is inside dist/
pnpm verify-build        # is the required env really inside dist/? (also runs inside `pnpm build` and `pnpm deploy`)
pnpm preview             # serve dist/
pnpm deploy              # verify dist/, then push it to the deploy repo (see below)
pnpm facebook            # build number-rush alone as a Facebook Instant Game bundle (zip), see "Facebook Instant Games"
```

## Deployment

There is no CI. You build on your machine and push the **built** `dist/` to a different repository:

```bash
pnpm build     # → dist/
pnpm deploy    # → force-pushes dist/ to branch "gh-pages" of git@github.com:taiio/taiio.github.io.git
```

The remote and branch default to the ones in `scripts/deploy.mjs`; the `DEPLOY_REMOTE` and `DEPLOY_BRANCH` env vars
override them. `pnpm deploy` refuses to push when `dist/` is missing its env values (next section).
`dist/` contains no source maps and no `404.html`: the portfolio only has the `/` page, and every other app is a real
folder (`/caro/`, `/number-rush/vi/room/`, …).

If you want typecheck/tests before every release, run `pnpm typecheck && pnpm test && pnpm build && pnpm deploy`.

## Facebook Instant Games (number-rush)

`pnpm facebook` builds **only** number-rush as an Instant Game: `vite build --mode facebook` (relative paths, Instant Games SDK 8.0
script, `fbapp-config.json`, in-memory router), then checks the bundle and writes `dist-facebook/number-rush-<timestamp>.zip`.

```bash
pnpm facebook                # build + check + zip
pnpm facebook --upload       # ...and upload the zip (Graph API), needs FB_APP_ID + FB_ACCESS_TOKEN
pnpm facebook --no-build     # re-check and re-zip the last build
```

What it checks before zipping: the Firebase env is set **and is inside the built files** (it is baked in, exactly like the web build),
`index.html` + `fbapp-config.json` are at the zip root, the SDK script is present, and no asset path is absolute.
It also prints the domains Facebook must allowlist (see 2 below).

**One-time setup on Facebook**

1. developers.facebook.com → Create App → add the **Instant Games** product (Meta may require its Approved Partner Program).
2. New games must use **Network Enabled Zero Permissions**. The game talks to Firebase, so Meta must allowlist the domains printed by
   `pnpm facebook` (Firebase database host, `identitytoolkit.googleapis.com`, `securetoken.googleapis.com`). Meta's guide says the allowlist
   is requested through your partner manager / developer support (a self-serve tool was announced). Without it the game cannot connect.
3. Fonts: Google Fonts are not allowlisted by default, so the Facebook build uses the fallback handwriting fonts. To use the real ones,
   get `fonts.googleapis.com` and `fonts.gstatic.com` allowlisted too and put `VITE_FB_GOOGLE_FONTS=1` in `apps/number-rush/.env.facebook`.
4. Legal pages Facebook asks for are part of the game and deployed with the site (set `VITE_CONTACT_EMAIL` in `apps/number-rush/.env.local` first;
   `pnpm build` stops if it is missing). With the site at `https://<user>.github.io/`:
   - Privacy policy URL: `https://<user>.github.io/number-rush/en/privacy/` (Vietnamese: `/vi/privacy/`)
   - Data deletion instructions URL: `https://<user>.github.io/number-rush/en/data-deletion/` (Vietnamese: `/vi/data-deletion/`)
   Paste them in App Dashboard → Settings → Basic. The text describes what the game really stores (`src/lib/legal.ts`): update it if that changes.
5. Fill in Audience details (IARC), icon 800×800, covers 1200×630 and 1080×1080, gameplay video, then submit for review.

**Every release**

```bash
pnpm facebook                # → dist-facebook/number-rush-….zip
```
Upload it in App Dashboard → Instant Games → Web Hosting → Upload Version, stage it for testing (beaker icon), play it, then push to production.
`pnpm facebook --upload` does the upload for you: put `FB_APP_ID=…` and `FB_ACCESS_TOKEN=…` in a git-ignored `.env.facebook` at the repo root
(or export them). Use a System User token so it does not expire. Staging and pushing to production stay manual on purpose.

How the game behaves inside Facebook: the player is signed in by Facebook (no login screen), the lobby shows **Invite friends** instead of
a link (the friend who opens the invite lands in the room), the game starts in the player's Facebook language, and there is no player
name/photo from Facebook: players still type a nickname. The page URL is not ours inside Facebook, so a reload starts from the lobby.

## Config and env (Firebase etc.)

No config values live in the code. Apps read `VITE_*` variables through `import.meta.env`.
**Vite inlines them into the built JS at build time**, and the deploy repo only receives that built output,
so the values must exist on the machine that runs `pnpm build`. They never go into the source repo.

| Where | How |
|---|---|
| Your machine | copy the app's `.env.example` to `.env.local` (or `.env`) in that app's folder and fill it in. Both are git-ignored. Real `VITE_*` environment variables also work and win over files. |
| Deploy repo | gets the values only as part of the built files (a Firebase web config is public once built) |

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
```

Two guards make sure a deployed build never silently lacks its Firebase config:

1. `scripts/check-env.mjs` (start of `pnpm build`): every variable in an app's `.env.example` that is not marked
   `# optional` must have a value, otherwise the build stops before it starts.
2. `scripts/verify-build.mjs` (end of `pnpm build`, and again at the start of `pnpm deploy`): each of those values must
   appear as a string in the built files under `dist/<app>/`. Only variable names are ever printed.

> A Firebase web config is **not secret once it is built into a static site**: anyone can read it in the browser.
> The real protection is the Realtime Database rules, an **HTTP-referrer restriction on the API key**
> (Google Cloud Console → Credentials), and **App Check**.

Adding an app that needs env: add `.env.example` (variables named `VITE_*`) and read them with `import.meta.env`.
Both guards pick it up automatically.

## Shared dependency versions

`pnpm-workspace.yaml` has a `catalog:` with one version for every library used by more than one app: react,
react-dom, vite, @vitejs/plugin-react, typescript, @types/node, @types/react,
@types/react-dom and firebase. Apps write `"react": "catalog:"`. Upgrade once, in one place, then `pnpm install`.
A dependency used by a single app (e.g. `react-router-dom` in number-rush, `sql.js` in word-chain) keeps its own version in that app; move it
into the catalog as soon as a second app uses it. pnpm stores each version once on disk and links it into every app.

## Adding an application

1. Put the Vite project in `apps/<slug>/` and add `app.json` (see above).
2. In its `vite.config.ts`, use `base: process.env.VITE_BASE_PATH ?? "/<slug>/"`.
3. Use `"catalog:"` for shared dependencies.
4. If it uses client-side routing on a sub-path, GitHub Pages cannot rewrite unknown URLs: either use a hash router, or
   copy `index.html` into each route folder after the build (see `routeFolders()` in `apps/number-rush/vite.config.ts`).
5. Commit. Discovery, build and deploy pick it up automatically.
