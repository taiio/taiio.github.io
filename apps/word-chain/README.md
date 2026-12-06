# Word Chain (Nối chữ)

Vietnamese / English word chain, against the computer or a friend online. React + Vite + TypeScript, runs entirely in the browser.
Part of the portfolio monorepo: it is built, assembled and deployed by the root scripts (see the root README), at `/word-chain/`.

```bash
cp .env.example .env.local     # fill in the Firebase web config
pnpm dev:app word-chain        # from the repo root, or `pnpm dev` here  ->  http://localhost:5178/word-chain/
```

## Dictionary (SQLite in the browser)
- Source: `public/words/vi.txt` and `en.txt`, one lowercase word per line, `#` starts a comment.
- On first open the files are loaded into SQLite (`sql.js`) and saved to IndexedDB; later opens read straight from IndexedDB.
- Change a `.txt` and rebuild: browsers reload it automatically (compared by hash, see `vite.config.ts`). Words learned online are kept.
- A word that is not in the DB is checked online (dictionaryapi.dev / vi.wiktionary.org); a valid one is stored.

## Online (Firebase Realtime Database)
- This app has its **own** Firebase project, config (`.env`), `database.rules.json` and `firebase.json`; nothing is shared with the other apps.
- Publish the rules from this folder: `npx firebase deploy --only database` (or paste `database.rules.json` in Console > Realtime Database > Rules).
  **Republish them whenever this file changes** (the chat added the `/chats` rules). Enable **Authentication > Anonymous** and add the site's domain to Authorized domains.
- Create a room, share the 4-letter code or the `?room=ABCD` link; with 2 players the game counts down 5 s and starts.

## Chat (same idea as number-rush)
- The chat button (bottom of the game and in the countdown) opens a sheet: your messages on the right, the other player's on the left with their name, six quick emojis,
  140 characters per message. While the sheet is closed, a **red badge blinks** with the number of unread messages and a soft "ting" plays.
- Messages are database records at `/chats/<room code>/<id>`, not WebRTC: no TURN server, nothing to configure, works behind any network.
  They live outside `/rooms/<code>` on purpose, because the game's transactions rewrite the whole room and would touch them.
- Rules (`database.rules.json`): only the room's two players can read or write; a message is write-once, must carry the writer's own uid,
  1-140 characters, nick up to 16, a server timestamp; only the host can delete the chat (done when the host leaves).
- `src/online/chatLines.ts` is the pure part (ordering, limits), tested with `pnpm test`.

## Rules of the game
- Vietnamese chains on the **last syllable** (học sinh -> sinh viên), English on the **last letter** (apple -> eagle).
- A word must be in the dictionary and cannot repeat in a game. 20 s per turn, time out = lose. 10 points per word + 1 per letter.
- Against the computer you win when it runs out of words. Online: whoever runs out of time first loses; leaving mid-game loses; the host leaving closes the room.

## Look
Same paper-and-ink style as number-rush (ruled paper, ink outlines, Patrick Hand / Kalam, felt-tip highlights), all in `src/styles.css`.
Sounds are synthesised with Web Audio (no files).
