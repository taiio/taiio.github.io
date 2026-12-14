// Từ điển nối chữ lưu trong SQLite chạy ngay trên trình duyệt (sql.js, WASM).
// Luồng dữ liệu: public/words/<lang>.txt -> nạp vào SQLite (lần đầu hoặc khi file đổi) -> lưu bản DB vào IndexedDB.
// Các lần sau chỉ đọc lại DB từ IndexedDB nên khởi động nhanh. Từ người chơi nhập mà được xác thực online cũng được học thêm.
import initSqlJs, { type Database } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";
import { first, last, norm, type Lang } from "./rules";

// head / tail của từ: phần đầu và phần cuối dùng để nối chữ
const parts = (l: Lang, w: string) => [first(l, w), last(l, w)];

function idb<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>) {
  return new Promise<T>((res, rej) => {
    const open = indexedDB.open("wordchain", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("kv");
    open.onerror = () => rej(open.error);
    open.onsuccess = () => {
      const r = run(open.result.transaction("kv", mode).objectStore("kv"));
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    };
  });
}

let db: Database | null = null;
let ready: Promise<Database> | null = null;
const loading = new Map<Lang, Promise<void>>();
let timer = 0;

const save = () => {
  clearTimeout(timer);
  timer = window.setTimeout(() => { if (db) idb("readwrite", (s) => s.put(db!.export(), "db")).catch(() => {}); }, 800);
};

function q(sql: string, p: (string | number)[] = []) {
  const s = db!.prepare(sql);
  s.bind(p);
  const row = s.step() ? s.get() : undefined;
  s.free();
  return row;
}

function open(): Promise<Database> {
  return (ready ??= (async () => {
    const SQL = await initSqlJs({ locateFile: () => wasmUrl });
    const saved = await idb<Uint8Array | undefined>("readonly", (s) => s.get("db")).catch(() => undefined);
    let d: Database;
    try { d = saved ? new SQL.Database(saved) : new SQL.Database(); } catch { d = new SQL.Database(); }
    d.exec(`
      CREATE TABLE IF NOT EXISTS words(lang TEXT NOT NULL, word TEXT NOT NULL, head TEXT NOT NULL, tail TEXT NOT NULL, PRIMARY KEY(lang, word)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS idx_head ON words(lang, head);
      CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, value TEXT);`);
    return (db = d);
  })());
}

async function importLang(lang: Lang) {
  const d = await open();
  if (q("SELECT value FROM meta WHERE key=?", [`v_${lang}`])?.[0] === __WORDS_VERSION__) return;
  const res = await fetch(`${import.meta.env.BASE_URL}words/${lang}.txt`);
  if (!res.ok) throw new Error("words");
  const lines = (await res.text()).split(/\r?\n/).map(norm).filter((w) => w && !w.startsWith("#"));
  d.exec("BEGIN");
  const st = d.prepare("INSERT OR IGNORE INTO words VALUES (?,?,?,?)");
  for (const w of lines) st.run([lang, w, ...parts(lang, w)]);
  st.free();
  d.run("INSERT OR REPLACE INTO meta VALUES (?,?)", [`v_${lang}`, __WORDS_VERSION__]);
  d.exec("COMMIT");
  save();
}

/** Mở SQLite và nạp từ điển của ngôn ngữ này (chỉ làm một lần). */
export function loadWords(lang: Lang): Promise<void> {
  let p = loading.get(lang);
  if (!p) loading.set(lang, (p = importLang(lang).catch((e) => { loading.delete(lang); throw e; })));
  return p;
}

const hasWord = (lang: Lang, w: string) => !!db && !!q("SELECT 1 FROM words WHERE lang=? AND word=?", [lang, w]);

function learnWord(lang: Lang, w: string) {
  if (!db) return;
  db.run("INSERT OR IGNORE INTO words VALUES (?,?,?,?)", [lang, w, ...parts(lang, w)]);
  save();
}

/** Chọn ngẫu nhiên một từ chưa dùng, bắt đầu bằng `key`. Không có key thì chọn từ mở màn có thể nối tiếp được. */
export function pick(lang: Lang, used: Set<string>, key?: string): string | null {
  if (!db) return null;
  const sql = `SELECT word FROM words WHERE lang=?${key ? " AND head=?" : " AND tail IN (SELECT head FROM words WHERE lang=?)"}` +
    `${used.size ? ` AND word NOT IN (${[...used].map(() => "?").join(",")})` : ""} ORDER BY RANDOM() LIMIT 1`;
  return (q(sql, [lang, key ?? lang, ...used])?.[0] as string | undefined) ?? null;
}

/** Tra SQLite trước; không có thì hỏi từ điển online và lưu từ hợp lệ vào SQLite để lần sau khỏi hỏi. */
export async function exists(l: Lang, w: string): Promise<boolean> {
  await loadWords(l).catch(() => {});
  if (hasWord(l, w)) return true;
  try {
    const signal = AbortSignal.timeout(4000);
    let ok: boolean;
    if (l === "en") {
      ok = (await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${w}`, { signal })).ok;
    } else {
      const url = `https://vi.wiktionary.org/w/api.php?action=query&titles=${encodeURIComponent(w)}&format=json&origin=*`;
      const j = await (await fetch(url, { signal })).json();
      ok = !("-1" in j.query.pages);
    }
    if (ok) learnWord(l, w);
    return ok;
  } catch {
    return false;
  }
}
