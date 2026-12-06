// Hàng chờ ghép cặp ngẫu nhiên: thuần logic (không đụng Firebase) để test được.
export type QueueEntry = { code: string; at: number };
export type Queue = Record<string, QueueEntry>; // uid -> phòng đang chờ

/**
 * Một bước ghép cặp trên hàng chờ của một ngôn ngữ.
 * - Có người khác đang chờ: lấy người chờ lâu nhất ra khỏi hàng và trả về phòng của họ.
 * - Không ai: xếp mình (kèm phòng vừa tạo) vào hàng. Mục cũ của chính mình luôn bị bỏ, nên không bao giờ ghép với chính mình.
 * Hàm có thể chạy lại nhiều lần trong transaction nên không có tác dụng phụ.
 */
export function matchStep(queue: Queue | null, me: string, code: string, now: number) {
  const rest: Queue = { ...(queue ?? {}) };
  delete rest[me];
  const oldest = Object.entries(rest).sort(([ka, a], [kb, b]) => a.at - b.at || (ka < kb ? -1 : 1))[0];
  if (!oldest) return { queue: { [me]: { code, at: now } } as Queue | null, opponent: null as QueueEntry | null };
  delete rest[oldest[0]];
  return { queue: Object.keys(rest).length ? rest : null, opponent: oldest[1] };
}
