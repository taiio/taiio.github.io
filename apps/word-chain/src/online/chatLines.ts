import { MAX_CHAT, cleanChat } from "./chatText.ts";

// Pure part of the chat (no Firebase, no DOM): turns what the database holds into the list the screen shows.
export { MAX_CHAT };
export const KEEP = 100;       // only the latest messages are shown

export type ChatRaw = { uid?: string; nick?: string; text?: string; t?: number };
export type ChatLine = { id: string; uid: string; nick: string; text: string };

/** push() keys sort in time order, so sorting by key is sorting by time. Malformed entries are dropped. */
export function toLines(value: Record<string, ChatRaw> | null | undefined, keep = KEEP): ChatLine[] {
  return Object.entries(value ?? {})
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .flatMap(([id, m]) => (typeof m?.text === "string" && m.text && typeof m.uid === "string" ? [{ id, uid: m.uid, nick: m.nick ?? "", text: cleanChat(m.text) }] : []))
    .filter((l) => l.text)
    .slice(-keep);
}

/** What goes into the database: cleaned and cut to the limits database.rules.json enforces. */
export const cleanText = cleanChat;
export const cleanNick = (raw: string): string => raw.trim().slice(0, 20);
