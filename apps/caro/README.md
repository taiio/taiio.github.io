# Caro Online

Realtime multiplayer Caro (Gomoku) — Vite + React + Tailwind + Firebase Realtime Database, built as a static site.

It is fully independent: its own `package.json`, its own `vite.config.ts`, its own dependency tree. The monorepo only
needs `pnpm build` to produce a static `dist/`, same as every other app.

## Run

```bash
cp .env.example .env.local   # then fill in the Firebase values
pnpm install                 # from the repo root
pnpm dev:app caro            # from the repo root  (or `pnpm dev` inside apps/caro) → http://localhost:5176/caro/
```

## Build

```bash
pnpm build                   # from the repo root: builds every app into dist/
```

Inside the app, `pnpm build` runs `vite build` into `apps/caro/dist`.

## Base path

Same convention as the other apps: `vite.config.ts` reads `VITE_BASE_PATH` (set by the monorepo build) and falls back
to `/caro/` when run standalone. Files from `public/` (emojis, sounds) are referenced through
`import.meta.env.BASE_URL`, so they follow the base path.

## Firebase

Game state syncs through Firebase Realtime Database (see `src/lib/firebase.ts`). The config comes from `VITE_FIREBASE_*`
variables (`.env.example`), which Vite inlines at build time. The root `pnpm build` fails if a required one is missing and
checks that they ended up in the built files. Web config is public once built: access is controlled by Firebase security
rules, not by hiding it.

## Contract with the host portfolio

This app's only coupling to the rest of the monorepo is `app.json`, which the root scripts scan automatically. Nothing
else needs to be registered anywhere.
