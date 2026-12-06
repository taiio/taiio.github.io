import { useState } from "react";
import { LangSwitch } from "./components/LangSwitch";
import type { Lang } from "./game/rules";
import { useClickSound } from "./hooks/useClickSound";
import { T } from "./i18n";
import { isMuted, setMuted } from "./lib/sound";
import { BotGame } from "./screens/BotGame";
import { Home } from "./screens/Home";
import { OnlineScreen } from "./screens/online/OnlineScreen";
import { Rules } from "./screens/Rules";

type Screen = "home" | "bot" | "online" | "rules";

// Mở link dạng ?room=ABCD sẽ vào thẳng màn hình online với mã đã điền sẵn.
const roomParam = new URLSearchParams(location.search).get("room")?.toUpperCase().slice(0, 4) ?? "";

export default function App() {
  // Hai ngôn ngữ độc lập: giao diện (i18n, nút góc phải trên) và ngôn ngữ nối chữ (cấu hình ván, chọn khi tạo phòng / bắt đầu).
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "vi");
  const [wordLang, setWordLang] = useState<Lang>(() => (localStorage.getItem("wordLang") as Lang) || lang);
  const [screen, setScreen] = useState<Screen>(roomParam || sessionStorage.getItem("room") ? "online" : "home");
  const [from, setFrom] = useState<Screen>("home"); // màn hình quay lại khi đóng tab Cách chơi
  const [quick, setQuick] = useState(false); // vào màn hình online để chơi ngẫu nhiên (thay vì tạo / vào phòng)
  const [muted, setMute] = useState(isMuted());
  const t = T[lang];
  useClickSound();

  const changeLang = (l: Lang) => { setLang(l); localStorage.setItem("lang", l); };
  const changeWordLang = (l: Lang) => { setWordLang(l); localStorage.setItem("wordLang", l); };
  const toggleSound = () => { setMuted(!muted); setMute(!muted); };
  const openRules = () => { if (screen !== "rules") setFrom(screen); setScreen("rules"); };
  const pick = (m: "bot" | "online" | "quick") => {
    setQuick(m === "quick");
    setScreen(m === "quick" ? "online" : m);
  };
  const back = () => setScreen(screen === "rules" ? from : "home");

  // Mở Cách chơi giữa ván thì ván vẫn được giữ nguyên (chỉ ẩn đi), nên không mất phòng hay mất lượt.
  const showBot = screen === "bot" || (screen === "rules" && from === "bot");
  const showOnline = screen === "online" || (screen === "rules" && from === "online");

  return (
    <main className="app">
      <header>
        <div>{(screen === "bot" || screen === "rules") && <button className="ghost" onClick={back} aria-label={t.back}>←</button>}</div>
        <h1 className={screen === "home" ? "sr" : ""}>{screen === "rules" ? t.rulesBtn : t.title}</h1>
        <div className="tools">
          <button className="ghost round" onClick={toggleSound} aria-label={t.sound}>{muted ? "🔇" : "🔊"}</button>
          <button className="ghost round" onClick={openRules} aria-label={t.rulesBtn} aria-pressed={screen === "rules"}>?</button>
          <LangSwitch lang={lang} onChange={changeLang} />
        </div>
      </header>

      {screen === "home" && <Home lang={lang} wordLang={wordLang} onPick={pick} onRules={openRules} />}
      {showBot && (
        <div className="screen" hidden={screen !== "bot"}>
          <BotGame lang={lang} wordLang={wordLang} onWordLang={changeWordLang} active={screen === "bot"} onExit={back} />
        </div>
      )}
      {showOnline && (
        <div className="screen" hidden={screen !== "online"}>
          <OnlineScreen lang={lang} wordLang={wordLang} onWordLang={changeWordLang} quick={quick} initialCode={roomParam}
            onExit={() => setScreen("home")} onPlayBot={() => setScreen("bot")} />
        </div>
      )}
      {screen === "rules" && <Rules lang={lang} onBack={back} />}
    </main>
  );
}
