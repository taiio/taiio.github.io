import type { Messages } from "../i18n/en";

/** Firebase im lặng chờ khi mất mạng, nên mọi thao tác tạo/vào phòng đều có hạn chót. */
export const withTimeout = <T,>(p: Promise<T>, ms = 10000) =>
  Promise.race([p, new Promise<never>((_, rej) => setTimeout(() => rej({ code: "deadline-exceeded" }), ms))]);

/** Đổi lỗi của Firebase thành thông báo dễ hiểu cho người chơi. */
export function explainError(e: unknown, t: Messages): string {
  const c = (e as { code?: string })?.code ?? "";
  if (/permission/i.test(c) || /permission/i.test(String(e))) return t.errPerm;
  if (c === "unavailable" || c === "deadline-exceeded" || /offline/i.test(String(e))) return t.errOffline;
  return `${t.netFail} (${c || String(e)})`;
}
