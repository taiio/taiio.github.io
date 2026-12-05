import { last, type Lang } from "../game/rules";

export type Entry = { by: "you" | "bot" | "seed"; word: string };

// Tô sáng chữ cái / tiếng cuối: đó là điểm nối sang từ kế tiếp. Từ khởi đầu (seed) nằm giữa, tách khỏi hai bên.
export function Tile({ lang, entry, label }: { lang: Lang; entry: Entry; label?: string }) {
  const key = last(lang, entry.word);
  const head = entry.word.slice(0, entry.word.length - key.length);
  return (
    <li className={`tile ${entry.by}`}>
      {label && <small>{label}</small>}
      <span>{head}<mark>{key}</mark></span>
    </li>
  );
}
