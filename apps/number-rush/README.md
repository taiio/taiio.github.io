# Number Rush

Multiplayer number-hunting game with a hand-drawn "colored pens on paper" look.
Static Vite + React + TypeScript site (works on **GitHub Pages**) with **Firebase Realtime Database** for realtime play. No server of your own.

## 1. Firebase setup (once)
1. Create a project at <https://console.firebase.google.com> (free Spark plan is enough).
2. **Build -> Authentication -> Get started**, then **Sign-in method -> Anonymous -> Enable -> Save.**
3. **Build -> Realtime Database -> Create database** (pick a region, start in locked mode).
4. **Realtime Database -> Rules:** paste `database.rules.json` and Publish (or `npx firebase deploy --only database`).
5. **Project settings -> Your apps -> Web app (`</>`)**: copy the values into **`.env.local`** (start from `.env.example`).
   There are no values in the code. Vite inlines the `VITE_FIREBASE_*` variables when you run `pnpm build` at the repo root,
   which also checks they are set and that they ended up in the built files (see the root README).
   `databaseURL` may be written with or without a trailing slash. A web config is not a secret once built into the site:
   data is protected by `database.rules.json`, an HTTP-referrer restriction on the API key, and App Check.

## 2. Run locally
Needs Node 22.18+ (tests run TypeScript directly).
```bash
cp .env.example .env.local   # then fill it in
pnpm install                 # from the repo root
pnpm dev                     # in apps/number-rush -> http://localhost:5177/number-rush/  -> /vi or /en
pnpm test                    # layout, marks, i18n, config, room-state tests
pnpm typecheck
```

## 3. Deploy to GitHub Pages
This app lives in the portfolio monorepo: `pnpm build` then `pnpm deploy` at the repo root (see the root README).
It is served at `https://<user>.github.io/number-rush/`. The URL comes from `app.json` (`slug`, optional `basePath`)
and `VITE_BASE_PATH`, which the root build sets.
Client-side routing (react-router) needs a real `index.html` at each route on GitHub Pages, so `vite.config.ts` copies
the built `index.html` into `/vi/`, `/vi/fonts/`, `/vi/marks/`, `/vi/room/` and the same for `/en/`.
Firebase -> Authentication -> Settings -> Authorized domains -> add `<user>.github.io`.

## How people play
- **Home** has two tabs: *Create room* (highest number with quick picks, 2-8 players, handwriting with a live preview) and *Join room*.
- After creating, the host sees the room code **big**, with **Copy code** / **Copy link** buttons that turn into "Copied ✓".
- A friend opens *Join room* and types the 5-character code: as soon as it is valid and the room exists they **join automatically**
  (as a spectator if the game already started or the room is full). Opening a shared link shows a small join panel instead.
- While seats are empty the host waits in the lobby (animated empty seats). **There is no Start button**: as soon as every seat is taken
  everyone is moved to a **5 → 1 countdown** and the round begins by itself.
- **Next round** (after a result) restarts with the same countdown. The header shows **Round n** and a 🏆 count per player: the series score
  across consecutive rounds (a tie adds no win).
- Press feedback: buttons push down and ripple, pending actions show a spinner, waiting states show animated dots.
- **Board shape** (chosen when the room is created): Square, Wide (16:9 landscape) or Tall (9:16 portrait). Cells stay square; only the number of columns and rows changes. The form preselects Tall on a phone held upright. Rooms made before this existed are square.
- **Number direction** (also chosen when the room is created): *Slight tilt* (readable) or *Any direction*: numbers can be sideways or upside down, like players sitting around a table. The 6/9 underline cue turns with the digit, so they stay distinguishable.
- **Win / lose**: the winner gets fireworks over the screen and a crowd applauding; the loser gets a mocking "wah wah wah waaah" sad trombone (all synthesised, no audio files). Fireworks are skipped for "reduce motion".
- **Sound / Voice switch** next to the target number (left/right): *Sound* = the game's own sounds (default); *Voice* = the browser's speech engine (Web Speech API) reads every new target number and the result in the room language, and the pick chimes stay quiet so they do not talk over it. Remembered; hidden where the browser cannot speak. Which voices exist depends on the device.
- The red chat dot blinks while there are unread messages.
- **Small screens**: the board is stretched to fill the whole focus frame (no empty strips at the sides) and the numbers are sized for the cells they get; side margins are smaller; the sound switch is a small icon pair at the right of the info row, so the players get the room; on a phone held sideways the four buttons stack in two columns at the left and right edge so the board keeps the full height.
- **Focus** button (like a video's full screen): the target number, scores and board fill the whole screen, so you can zoom in and still see
  which number to circle. **Back to normal view** (or Esc) returns. It also asks the browser for real full screen where that is allowed.
- Numbers are sized to their own width, tilt and font (3-digit numbers are smaller and tilt less; the real digit size of the room's font is measured in the browser, so wide levels 4-5 fonts such as Rock Salt shrink to fit), so neighbours never overlap; this is tested.
- Zoom: 90%–400%. **+ / −** move 1% per press (hold to repeat), **Fit** returns to 100%, pinch / Ctrl + scroll zoom smoothly.

## Pages (under `/vi/` and `/en/`)
`/:locale/` lobby, `/:locale/room/?c=CODE` room, `/:locale/fonts/` handwriting + 6/9 check, `/:locale/marks/` pen marks. `/` picks the language. Routes live in `src/App.tsx`.

## How it works
- **Rules, not the browser, decide.** A move is one atomic update (`picks/<n>`, `last`, `target`) accepted only if `n` is the current target, the writer owns a seat and the countdown is over (`readyAt` + 5 s, server time). Two people tapping the same number: first write wins ("Someone was faster").
- **No client decides when to start.** The first seated player to see a full room writes `readyAt` (server timestamp); the rules accept one write only, and every client derives the same countdown from it (`lib/countdown.ts`). A rematch writes a fresh `readyAt`.
- **Round scores are never stored**, they are counted from accepted picks. Only the series (`series/<seat>`, `rounds`) is stored, +1 at a time and only inside the rematch write. Spectators have no seat, so they cannot pick.
- **Same board everywhere**: positions come from `layout(seed, config)` as percentages of the board. Grid size is derived from the highest number, and the board has a small empty margin so tilted numbers and marks on the outer rows are never clipped.
- **6 vs 9**: numbers tilt at most 65 degrees and numbers containing 6 or 9 get a small underline.
- **Sound** (`lib/sound.ts`): synthesised with Web Audio (pen swish, wrong tap, countdown tick, start, win/lose/draw, chat), tuned warm and soft: mellow marimba-like notes in the low-middle register, a low-pass over everything so nothing is sharp, and a gentle compressor (`WARMTH_HZ`, `LOUDNESS` at the top of `lib/sound.ts`). Speaker button mutes it.
- **TypeScript strict**, typed translation keys (a missing vi/en key is a compile error).

## Tests
`pnpm test`, `pnpm typecheck`, and `pnpm test:rules` (security rules against the Firebase emulator; needs Java).

## Known limits
Rooms stay in your database until deleted. Enable Firebase App Check and quotas before a public launch.
A player who leaves keeps their seat; there is no kick or seat hand-over.

## Facebook Instant Games

`pnpm facebook` at the repo root builds this app as an Instant Game bundle (`vite build --mode facebook`) and zips it. Setup and release
steps are in the root README. In this mode `src/platform/facebook.ts` runs the SDK lifecycle (`initializeAsync` → `startGameAsync`),
reads the language and the invited room from the entry point data, and `ShareRoom` opens Facebook's invite dialog instead of copying a link.
