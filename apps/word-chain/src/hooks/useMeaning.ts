import { useEffect, useState } from "react";
import type { Lang } from "../game/rules";
import { getMeaning } from "../game/meaning";

/** Nghĩa tiếng Việt của từ hiện tại (chỉ khi nối chữ tiếng Anh). `loading` = đang chờ API dịch. */
export function useMeaning(lang: Lang, word: string) {
  const [meaning, setMeaning] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setMeaning(null);
    if (lang !== "en") return setLoading(false);
    let alive = true;
    setLoading(true);
    getMeaning(word).then((m) => { if (alive) { setMeaning(m); setLoading(false); } });
    return () => { alive = false; };
  }, [lang, word]);
  return { meaning, loading };
}
