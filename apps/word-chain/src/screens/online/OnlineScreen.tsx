import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Board } from "../../components/Board";
import { ChatSheet, ChatToggle } from "../../components/Chat";
import { Result } from "../../components/Result";
import type { Entry } from "../../components/Tile";
import { hasWord, loadWords, pick } from "../../game/dictionary";
import { COUNTDOWN_SECONDS, first, last, letterCount, minLenAt, norm, NO_RULE, TURN_SECONDS, validShape, wordPoints, type Lang, type RoomRule } from "../../game/rules";
import { useAuth } from "../../hooks/useAuth";
import { useChat } from "../../hooks/useChat";
import { useElapsed } from "../../hooks/useElapsed";
import { useRoomSounds } from "../../hooks/useRoomSounds";
import { T } from "../../i18n";
import { sfx } from "../../lib/sound";
import { clearSignals } from "../../online/chat";
import { firebaseEnabled } from "../../online/firebase";
import { cancelSearch, findMatch } from "../../online/matchmaking";
import { beginCountdown, claimTimeout, createRoom, getPlayerId, joinRoom, leaveRoom, playMove, startGame, watchRoom, type Room } from "../../online/rooms";
import { explainError, withTimeout } from "../../online/util";
import { Countdown, Lobby } from "./Lobby";
import { Menu } from "./Menu";
import { Searching } from "./Searching";

type Props = { lang: Lang; wordLang: Lang; onWordLang: (l: Lang) => void; quick: boolean; initialCode: string; onExit: () => void; onPlayBot: () => void };

/** Chơi 2 người online. Firebase chỉ lưu thông tin phòng; điểm tự tính từ danh sách từ; chat đi P2P. */
export function OnlineScreen({ lang, wordLang, onWordLang, quick: quickIntent, initialCode, onExit, onPlayBot }: Props) {
  const t = T[lang];
  const auth = useAuth();
  const [code, setCode] = useState(() => sessionStorage.getItem("room") || ""); // F5 không làm mất phòng
  const [room, setRoom] = useState<Room | null>(null);
  const [invite, setInvite] = useState(initialCode); // mở bằng link mời: chỉ hiện nút vào phòng
  const [joinCode, setJoinCode] = useState(initialCode);
  const [name, setName] = useState(() => localStorage.getItem("name") || "");
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false); // đang kiểm tra / gửi từ
  const [working, setWorking] = useState(false); // đang tạo / vào phòng
  const [chatOpen, setChatOpen] = useState(false);
  const [rule, setRule] = useState<RoomRule>(NO_RULE); // luật phòng sắp tạo
  const [searching, setSearching] = useState(false); // đang chờ ghép cặp ngẫu nhiên

  const me = (room ? room.players.indexOf(getPlayerId()) : -1) as 0 | 1;
  const elapsed = useElapsed(room ? `${room.status}-${room.round}-${room.words.length}` : "");
  const left = TURN_SECONDS - elapsed;
  const count = COUNTDOWN_SECONDS - elapsed;
  const chat = useChat(code, me, room?.players[1] ?? "");
  useRoomSounds(room, me, elapsed);

  const fail = (m: string) => { sfx.error(); setMsg(m); };
  const myName = () => name.trim().slice(0, 20) || t.guestName;
  const reset = () => { sessionStorage.removeItem("room"); setCode(""); setRoom(null); setInput(""); setMsg(""); setChatOpen(false); setSearching(false); };
  const enter = (c: string) => {
    localStorage.setItem("name", myName());
    sessionStorage.setItem("room", c);
    history.replaceState(null, "", location.pathname);
    setInvite("");
    setCode(c);
  };
  const leave = async () => {
    if (me === 0) clearSignals(code);
    await leaveRoom(code).catch(() => {});
    reset();
  };

  useEffect(() => {
    if (!code || auth !== "ok") return;
    return watchRoom(
      code,
      (r) => { if (r) setRoom(r); else { reset(); setMsg(t.roomMissing); } },
      (e) => { console.error(e); reset(); setMsg(explainError(e, t)); },
    );
  }, [code, auth]);
  useEffect(() => { if (room && me < 0) reset(); }, [room, me]);
  useEffect(() => { if (room && room.status !== "lobby") setSearching(false); }, [room?.status]); // có người vào phòng = ghép xong
  useEffect(() => { if (room) loadWords(room.lang).catch(() => {}); }, [room?.lang]);
  useEffect(() => {
    // Hết giờ thì tự nhận thua; nếu đối thủ im lặng quá 3 giây sau hạn thì xử họ thua.
    if (room?.status === "playing" && left <= (room.turn === me ? 0 : -3)) claimTimeout(code, room.turn).catch(() => {});
  }, [left, room, me, code]);
  useEffect(() => {
    // Đếm ngược xong thì tự bắt đầu (cả hai máy cùng thử, máy nào nhanh hơn thắng)
    if (room?.status !== "countdown" || count > 0) return;
    loadWords(room.lang).catch(() => {}).then(() => {
      const w = pick(room.lang, new Set());
      if (w) startGame(code, w).catch(() => {});
    });
  }, [count, room?.status]);

  const create = async () => {
    setMsg("");
    setWorking(true);
    try { enter(await withTimeout(createRoom(wordLang, myName(), rule))); }
    catch (e) { console.error(e); setMsg(explainError(e, t)); }
    setWorking(false);
  };
  const quick = async () => {
    setMsg("");
    setWorking(true);
    try {
      const m = await withTimeout(findMatch(wordLang, myName()), 15000);
      setSearching(m.waiting);
      enter(m.code);
    } catch (e) { console.error(e); setMsg(explainError(e, t)); }
    setWorking(false);
  };
  const stopSearch = async () => {
    await cancelSearch(room?.lang ?? wordLang);
    await leave();
  };
  const playBot = async () => {
    await stopSearch();
    onPlayBot();
  };
  const join = async () => {
    const c = joinCode.trim().toUpperCase();
    setMsg("");
    setWorking(true);
    try {
      const r = await withTimeout(joinRoom(c, myName()));
      if (r === "missing" || r === "full") {
        setMsg(r === "missing" ? t.roomMissing : t.roomFull);
        setInvite(""); // link hỏng thì quay về menu thường để người dùng không bị kẹt
      } else enter(c);
    } catch (e) { console.error(e); setMsg(explainError(e, t)); }
    setWorking(false);
  };
  const toggleChat = (open: boolean) => { setChatOpen(open); chat.setPanelOpen(open); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const w = norm(input);
    if (!room || busy || !w || room.turn !== me) return;
    const l = room.lang;
    const prev = room.words[room.words.length - 1];
    if (!validShape(l, w)) return fail(t.badShape(l));
    if (first(l, w) !== last(l, prev)) return fail(t.badChain(last(l, prev)));
    if (room.words.includes(w)) return fail(t.used);
    const need = minLenAt(room.rule, room.words.length); // luật phòng: từ tầng N trở đi từ phải đủ dài
    if (letterCount(w) < need) return fail(t.tooShort(need));
    setBusy(true);
    await loadWords(l).catch(() => {}); // khách có thể chưa kịp tải xong từ điển
    if (!hasWord(l, w)) {
      setBusy(false);
      return fail(t.notFound);
    }
    try {
      await playMove(code, me, w);
      sfx.ok();
      setInput("");
      setMsg("");
    } catch {
      setMsg(t.stale);
    }
    setBusy(false);
  };

  if (auth === "fail")
    return <section className="hero"><p className="msg">{firebaseEnabled ? t.authFail : t.needFirebase}</p><button onClick={onExit}>{t.back}</button></section>;
  if (auth === "wait") return <p className="rule">{t.checking}</p>;

  if (!code)
    return <Menu lang={lang} wordLang={wordLang} onWordLang={onWordLang} rule={rule} setRule={setRule} quick={quickIntent} invite={invite} name={name} setName={setName} joinCode={joinCode} setJoinCode={setJoinCode}
      working={working} msg={msg} onCreate={create} onQuick={quick} onJoin={join} onBack={onExit} />;
  if (!room) return <p className="rule">{t.checking}</p>;
  if (room.status === "closed")
    return <section className="hero"><p className="rule">{t.closed}</p><button className="primary" onClick={reset}>{t.back}</button></section>;

  const chatToggle = <ChatToggle lang={lang} unread={chat.unread} onClick={() => toggleChat(true)} />;
  const common = { lang, room, me, onLeave: leave };

  let body: ReactNode;
  if (room.status === "lobby") {
    body = searching
      ? <Searching lang={lang} wordLang={room.lang} onCancel={stopSearch} onPlayBot={playBot} />
      : <Lobby {...common} code={code} />;
  } else if (room.status === "countdown") {
    body = <Countdown {...common} count={count} extra={chatToggle} />;
  } else {
    const myTurn = room.turn === me;
    const oppName = room.names[1 - me] || t.opp;
    // Người đi từ đầu tiên của ván: chủ phòng ở ván 1, đổi bên mỗi lần chơi lại
    const starter = (room.round - 1) % 2;
    const owner = (i: number) => (starter + i - 1) % 2; // chủ của từ thứ i (i >= 1)
    const chain: Entry[] = room.words.map((word, i) => ({ by: i === 0 ? "seed" : owner(i) === me ? "you" : "bot", word }));
    const scores = [0, 0]; // tự tính từ danh sách từ, không lưu trên Firebase
    room.words.forEach((w, i) => { if (i > 0) scores[owner(i)] += wordPoints(w); });
    const won = room.winner === me;
    body = (
      <>
        <Board lang={lang} wordLang={room.lang} rule={room.rule} chain={chain} left={left} msg={msg} input={input} setInput={setInput} onSubmit={submit} extra={chatToggle}
          chips={[{ label: room.names[me], value: scores[me], side: "me" }, { label: oppName, value: scores[1 - me], side: "them" }]}
          turn={room.status === "playing" ? (myTurn ? "me" : "them") : null}
          turnLabel={myTurn ? t.yourTurn : t.turnOf(oppName)}
          canPlay={room.status === "playing" && myTurn && !busy} />
        {room.status === "over" && (
          <Result win={won} title={won ? t.youWon : t.youLost} sub={`${scores[me]} – ${scores[1 - me]}`}>
            {room.players[1]
              ? <button className="primary" onClick={() => beginCountdown(code).catch(() => {})}>{t.again}</button>
              : <p className="rule">{t.oppLeft}</p>}
            {chatToggle}
            <button onClick={leave}>{t.leave}</button>
          </Result>
        )}
      </>
    );
  }

  return (
    <>
      {body}
      {chatOpen && <ChatSheet lang={lang} messages={chat.messages} connected={chat.connected} error={chat.error} onSend={chat.send} onClose={() => toggleChat(false)} />}
    </>
  );
}
