import { useState } from "react";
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
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "vi");
  const [screen, setScreen] = useState<Screen>(roomParam || sessionStorage.getItem("room") ? "online" : "home");
  const [from, setFrom] = useState<Screen>("home"); // màn hình quay lại khi đóng tab Cách chơi
  const [muted, setMute] = useState(isMuted());
  const t = T[lang];
  useClickSound();

  const changeLang = (l: Lang) => { setLang(l); localStorage.setItem("lang", l); };
  const toggleSound = () => { setMuted(!muted); setMute(!muted); };
  const openRules = () => { if (screen !== "rules") setFrom(screen); setScreen("rules"); };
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
        </div>
      </header>

      {screen === "home" && <Home lang={lang} onPick={setScreen} onRules={openRules} />}
      {showBot && <div className="screen" hidden={screen !== "bot"}><BotGame lang={lang} onLang={changeLang} active={screen === "bot"} onExit={back} /></div>}
      {showOnline && <div className="screen" hidden={screen !== "online"}><OnlineScreen lang={lang} onLang={changeLang} initialCode={roomParam} onExit={() => setScreen("home")} /></div>}
      {screen === "rules" && <Rules lang={lang} onBack={back} />}
    </main>
  );
}
