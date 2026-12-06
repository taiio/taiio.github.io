import { last, type Lang } from "../game/rules";
import type { Entry } from "./Tile";

type Props = { wordLang: Lang; entry: Entry; tag: string; meaning: string | null; loading: boolean };

/**
 * Chỉ hiện từ hiện tại: to, căn giữa, kiểu chữ viết tay nổi bật; chữ cái / tiếng cuối (điểm nối) được tô đảo màu.
 * Bên dưới là nghĩa tiếng Việt (chữ nhỏ, nhạt) khi nối chữ tiếng Anh để vừa chơi vừa học.
 */
export function WordStage({ wordLang, entry, tag, meaning, loading }: Props) {
  const key = last(wordLang, entry.word);
  const head = entry.word.slice(0, entry.word.length - key.length);
  return (
    <div className={`stage ${entry.by}`} aria-live="polite">
      <small className="stage-tag">{tag}</small>
      <div className="word" key={entry.word}><span>{head}<mark>{key}</mark></span></div>
      <p className="meaning">{meaning ?? (loading ? "…" : "\u00a0")}</p>
    </div>
  );
}
