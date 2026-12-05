import { useEffect, useState } from "react";

/**
 * Số giây đã trôi kể từ lần `key` đổi (mỗi nước đi hoặc mỗi lần đổi trạng thái phòng).
 * Dùng đồng hồ cục bộ nên không phụ thuộc đồng hồ máy đối thủ.
 */
export function useElapsed(key: string) {
  const [clock, setClock] = useState({ key: "", at: 0, now: 0 });
  useEffect(() => { const n = Date.now(); setClock({ key, at: n, now: n }); }, [key]);
  useEffect(() => {
    const id = setInterval(() => setClock((c) => ({ ...c, now: Date.now() })), 500);
    return () => clearInterval(id);
  }, []);
  return clock.key === key ? Math.floor((clock.now - clock.at) / 1000) : 0;
}
