// Từ điển nối chữ lưu trong SQLite chạy ngay trên trình duyệt (sql.js, WASM).
// Luồng dữ liệu: người chơi chọn một ngôn ngữ -> tải <WORDS_BASE_URL>/<lang>.txt (raw.githubusercontent.com) -> đổ vào SQLite
// -> lưu bản DB vào IndexedDB. Các lần sau dùng lại bản đã lưu, chỉ tải lại khi đã cũ (WORDS_MAX_AGE_HOURS).
// Từ điển CHỈ lấy từ file đó: không còn gọi API từ điển nào khác.
import initSqlJs, { type Database } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";
import { WORDS_BASE_URL, WORDS_MAX_AGE_HOURS } from "../config";
import { first, last, type Lang } from "./rules";
import { hashText, parseWordList } from "./wordlist";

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
const meta = (key: string) => q("SELECT value FROM meta WHERE key=?", [key])?.[0] as string | undefined;
const setMeta = (key: string, value: string) => db!.run("INSERT OR REPLACE INTO meta VALUES (?,?)", [key, value]);

function open(): Promise<Database> {
  return (ready ??= (async () => {
    const SQL = await initSqlJs({ locateFile: () => wasmUrl });
    const saved = await idb<Uint8Array | undefined>("readonly", (s) => s.get("db")).catch(() => undefined);
    let d: Database;
    try { d = saved ? new SQL.Database(saved) : new SQL.Database(); } catch { d = new SQL.Database(); }
    d.exec(`
      CREATE TABLE IF NOT EXISTS words(lang TEXT NOT NULL, word TEXT NOT NULL, head TEXT NOT NULL, tail TEXT NOT NULL, PRIMARY KEY(lang, word)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS idx_head ON words(lang, head);
      CREATE TABLE IF NOT EXISTS meanings(word TEXT PRIMARY KEY, vi TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, value TEXT);`);
    return (db = d);
  })());
}

async function importLang(lang: Lang) {
  const d = await open();
  const have = !!q("SELECT 1 FROM words WHERE lang=? LIMIT 1", [lang]);
  const age = Date.now() - Number(meta(`at_${lang}`) ?? 0);
  if (have && age < WORDS_MAX_AGE_HOURS * 3_600_000) return; // dữ liệu còn mới

  let text: string;
  try {
    const res = await fetch(`${WORDS_BASE_URL}/${lang}.txt`, { cache: "no-cache" }); // no-cache: hỏi lại bằng ETag, file không đổi thì trả 304
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    text = await res.text();
  } catch (e) {
    if (have) return; // mất mạng hoặc GitHub lỗi: cứ dùng bản đã lưu
    throw e;
  }

  const hash = hashText(text);
  if (have && meta(`h_${lang}`) === hash) {
    setMeta(`at_${lang}`, String(Date.now())); // file không đổi: chỉ làm mới mốc thời gian
    return save();
  }

  d.exec("BEGIN");
  try {
    d.run("DELETE FROM words WHERE lang=?", [lang]);
    const addWord = d.prepare("INSERT OR IGNORE INTO words VALUES (?,?,?,?)");
    const addMeaning = d.prepare("INSERT OR REPLACE INTO meanings VALUES (?,?)");
    for (const { word, meaning } of parseWordList(text)) {
      addWord.run([lang, word, first(lang, word), last(lang, word)]);
      if (meaning && lang === "en") addMeaning.run([word, meaning]); // nghĩa kèm trong file thì khỏi gọi API dịch
    }
    addWord.free();
    addMeaning.free();
    setMeta(`h_${lang}`, hash);
    setMeta(`at_${lang}`, String(Date.now()));
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  save();
}

/** Tải từ điển của ngôn ngữ này vào SQLite (chỉ làm một lần mỗi phiên). */
export function loadWords(lang: Lang): Promise<void> {
  let p = loading.get(lang);
  if (!p) loading.set(lang, (p = importLang(lang).catch((e) => { loading.delete(lang); throw e; })));
  return p;
}

/** Từ có trong từ điển không? (gọi sau khi loadWords đã xong) */
export const hasWord = (lang: Lang, w: string) => !!db && !!q("SELECT 1 FROM words WHERE lang=? AND word=?", [lang, w]);

export const cachedMeaning = (word: string) => (db ? (q("SELECT vi FROM meanings WHERE word=?", [word])?.[0] as string | undefined) : undefined);

export function saveMeaning(word: string, vi: string) {
  if (!db) return;
  db.run("INSERT OR REPLACE INTO meanings VALUES (?,?)", [word, vi]);
  save();
}

/** Chọn ngẫu nhiên một từ chưa dùng, bắt đầu bằng `key`. Không có key thì chọn từ mở màn có thể nối tiếp được. */
export function pick(lang: Lang, used: Set<string>, key?: string): string | null {
  if (!db) return null;
  const sql = `SELECT word FROM words WHERE lang=?${key ? " AND head=?" : " AND tail IN (SELECT head FROM words WHERE lang=?)"}` +
    `${used.size ? ` AND word NOT IN (${[...used].map(() => "?").join(",")})` : ""} ORDER BY RANDOM() LIMIT 1`;
  return (q(sql, [lang, key ?? lang, ...used])?.[0] as string | undefined) ?? null;
}
