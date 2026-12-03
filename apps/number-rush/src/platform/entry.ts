// Pure helpers for the Facebook build (no window / SDK access, so plain node can test them).

/** Facebook locales look like "vi_VN" / "en_US". Anything that is not Vietnamese gets English. */
export const localeFromFacebook = (l: string | null | undefined): 'vi' | 'en' => (/^vi/i.test(l ?? '') ? 'vi' : 'en');

/** Invites carry { room: "K7M2Q" } as entry point data. Anything else (tampered, empty, other entry points) is ignored. */
export function roomFromEntry(data: unknown): string | null {
  const room = (data as { room?: unknown } | null)?.room;
  return typeof room === 'string' && /^[A-Z0-9]{5}$/.test(room.toUpperCase()) ? room.toUpperCase() : null;
}
