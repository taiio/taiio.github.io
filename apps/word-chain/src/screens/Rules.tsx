import { Tile, type Entry } from "../components/Tile";
import type { Lang } from "../game/rules";
import { T } from "../i18n";

type Section = { h: string; items: string[] };

const CONTENT: Record<Lang, { demo: string[]; sections: Section[] }> = {
  vi: {
    demo: ["học sinh", "sinh viên", "viên chức"],
    sections: [
      { h: "🎯 Mục tiêu", items: ["Nối từ liên tục. Ai hết giờ hoặc hết từ để nối trước thì thua."] },
      {
        h: "🔗 Luật nối từ",
        items: [
          "Tiếng Việt: dùng từ ghép từ 2 tiếng trở lên. Tiếng đầu của từ mới phải trùng với tiếng cuối của từ trước, ví dụ học sinh → sinh viên.",
          "Tiếng Anh: từ từ 2 chữ cái trở lên. Chữ cái đầu của từ mới phải trùng với chữ cái cuối của từ trước, ví dụ apple → eagle.",
          "Từ khởi đầu do hệ thống ra. Màn hình chỉ hiện từ hiện tại, to ở giữa, chữ cái hoặc tiếng cuối được tô đậm. Từ tiếng Anh có nghĩa tiếng Việt nhỏ bên dưới để bạn học thêm. Từ nào cũng phải có trong từ điển và không được dùng lại trong cùng một ván.",
          "Không phân biệt hoa thường, nhưng tiếng Việt phải gõ đúng dấu.",
        ],
      },
      { h: "⏱️ Thời gian và điểm", items: ["Mỗi lượt có 20 giây, hết giờ là thua.", "Mỗi từ đúng được 10 điểm cộng 1 điểm cho mỗi chữ cái, nên từ càng dài điểm càng cao."] },
      { h: "🪜 Tầng", items: ["Cứ 5 từ là lên một tầng. Mỗi tầng màu giấy và bút dạ đổi sang màu RGB mới, đậm hơn tầng trước, âm thanh cũng cao dần lên. Lên tầng có pháo bông ăn mừng.", "Vòng tròn quanh số tầng cho biết còn bao nhiêu từ nữa là lên tầng, thanh thời gian cũng đổi dải màu theo từng tầng."] },
      { h: "🤖 Đấu với máy", items: ["Chọn ngôn ngữ rồi bấm Bắt đầu. Máy ra từ đầu tiên, bạn thắng khi máy không còn từ nào để nối."] },
      {
        h: "👥 Chơi 2 người online",
        items: [
          "Chủ phòng nhập tên, chọn ngôn ngữ nối chữ, bấm Tạo phòng rồi gửi mã 4 chữ cái hoặc link cho bạn bè.",
          "Chủ phòng có thể đặt luật độ dài trong mục ⚙️ Luật phòng: từ tầng N trở đi, mọi từ phải dài ít nhất M chữ cái.",
          "Không có bạn bè? Bấm 🎲 Chơi ngẫu nhiên ngay ở trang chủ để được ghép với người đang chờ cùng ngôn ngữ. Chờ lâu thì có thể chuyển sang chơi với máy.",
          "Bạn bè nhập mã (hoặc mở link) để vào phòng. Khi đủ 2 người, ván tự động bắt đầu sau 5 giây đếm ngược.",
          "Ô sáng màu vàng và dòng \"Lượt của bạn\" cho biết đến lượt bạn. Màu xanh nhạt là lượt đối thủ.",
          "Bấm nút 💬 để chat trực tiếp với đối thủ (kết nối thẳng giữa hai trình duyệt).",
          "Ai hết giờ trước thì thua. Rời phòng giữa ván được tính là thua, chủ phòng rời thì phòng bị đóng.",
        ],
      },
      { h: "💡 Mẹo", items: ["Xem gợi ý \"Bắt đầu bằng\" phía trên ô nhập.", "Chọn từ kết thúc bằng tiếng khó nối để đối thủ bí từ."] },
    ],
  },
  en: {
    demo: ["apple", "eagle", "egg"],
    sections: [
      { h: "🎯 Goal", items: ["Keep the chain going. Whoever runs out of time or words first loses."] },
      {
        h: "🔗 Chaining rules",
        items: [
          "English: words of 2+ letters. The new word must start with the last letter of the previous word, e.g. apple → eagle.",
          "Vietnamese: compound words of 2+ syllables. The new word must start with the last syllable of the previous one, e.g. học sinh → sinh viên.",
          "The starting word is chosen by the game. The screen shows only the current word, big in the middle, with the last letter or syllable highlighted. English words get a small Vietnamese meaning underneath so you can learn as you play. Every word must exist in the dictionary and cannot be reused in the same game.",
          "Case does not matter, but Vietnamese needs the correct accents.",
        ],
      },
      { h: "⏱️ Time and score", items: ["You get 20 seconds per turn. When time runs out, you lose.", "Each valid word scores 10 points plus 1 point per letter, so longer words score more."] },
      { h: "🪜 Floors", items: ["Every 5 words you climb a floor. Each floor shifts the paper and highlighter to a new, deeper RGB colour and the sounds get higher. Climbing a floor sets off fireworks.", "The ring around the floor number shows how many words are left to the next floor, and the timer bar changes its gradient with every floor."] },
      { h: "🤖 Vs Computer", items: ["Pick a language and tap Start. The computer plays the first word. You win when it has no word left to chain."] },
      {
        h: "👥 2 players online",
        items: [
          "The host enters a name, picks the word language, taps Create room, then shares the 4-letter code or link.",
          "The host can set a length rule under ⚙️ Room rules: from floor N on, every word needs at least M letters.",
          "No friends around? Tap 🎲 Quick match on the home screen to be paired with someone waiting in the same language. If it takes long you can switch to the computer.",
          "Your friend enters the code (or opens the link) to join. Once 2 players are in, a 5-second countdown starts the game automatically.",
          "A yellow highlight and the “Your turn” banner mean it is your move. Light blue means it is your opponent’s turn.",
          "Tap 💬 to chat directly with your opponent (browser to browser).",
          "Whoever runs out of time first loses. Leaving mid-game counts as a loss, and if the host leaves the room closes.",
        ],
      },
      { h: "💡 Tips", items: ["Check the “Starts with” hint above the input.", "End on a hard-to-continue letter or syllable to trap your opponent."] },
    ],
  },
};

export function Rules({ lang, onBack }: { lang: Lang; onBack: () => void }) {
  const t = T[lang];
  const { demo, sections } = CONTENT[lang];
  return (
    <section className="rules-page">
      <ul className="chain demo">
        {demo.map((word, i) => {
          const by: Entry["by"] = i === 0 ? "seed" : i % 2 ? "you" : "bot";
          return <Tile key={word} lang={lang} entry={{ by, word }} label={i === 0 ? t.seed : undefined} />;
        })}
      </ul>
      {sections.map((s, i) => (
        <article key={s.h} className="rules-card" style={{ animationDelay: `${i * 50}ms` }}>
          <h3>{s.h}</h3>
          <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
        </article>
      ))}
      <button className="primary big" onClick={onBack}>{t.close}</button>
    </section>
  );
}
