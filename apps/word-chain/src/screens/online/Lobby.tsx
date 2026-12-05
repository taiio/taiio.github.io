import type { ReactNode } from "react";
import { CodeBoxes } from "../../components/CodeBoxes";
import { PlayerSlots } from "../../components/PlayerSlots";
import { COUNTDOWN_SECONDS, LANG_LABEL, type Lang } from "../../game/rules";
import { useFlash } from "../../hooks/useFlash";
import { T } from "../../i18n";
import type { Room } from "../../online/rooms";

type Common = { lang: Lang; room: Room; me: number; onLeave: () => void }; // lang = ngôn ngữ giao diện của người xem

/** Phòng chờ của chủ phòng: mã phòng, nút chép / chia sẻ, chờ người vào. */
export function Lobby({ lang, room, me, code, onLeave }: Common & { code: string }) {
  const t = T[lang];
  const [flash, ping] = useFlash<"code" | "link">();
  const copy = async () => {
    await navigator.clipboard?.writeText(code).catch(() => {});
    ping("code");
  };
  const share = async () => {
    const url = `${location.origin}${location.pathname}?room=${code}`;
    if (navigator.share) return void navigator.share({ title: t.title, text: `${t.code}: ${code}`, url }).catch(() => {});
    await navigator.clipboard?.writeText(url).catch(() => {});
    ping("link");
  };
  return (
    <section className="lobby">
      <p className="rule">{t.waitFor}</p>
      <CodeBoxes code={code} label={t.code} />
      <div className="row">
        <button onClick={copy}>{flash === "code" ? t.copied : t.copy}</button>
        <button onClick={share}>{flash === "link" ? t.copiedLink : t.share}</button>
      </div>
      <p className="rule">{t.wordLang}: <b>{LANG_LABEL[room.lang]}</b></p>
      <PlayerSlots lang={lang} room={room} me={me} />
      <button className="ghost" onClick={onLeave}>{t.leave}</button>
    </section>
  );
}

/** Đủ 2 người: đếm ngược 5 → 1, hết giờ thì ván tự bắt đầu. */
export function Countdown({ lang, room, me, count, onLeave, extra }: Common & { count: number; extra?: ReactNode }) {
  const t = T[lang];
  return (
    <section className="lobby">
      <PlayerSlots lang={lang} room={room} me={me} />
      <p className="rule">{t.startingIn}</p>
      <div className="countdown" key={count} role="timer" aria-live="polite">{Math.min(Math.max(count, 1), COUNTDOWN_SECONDS)}</div>
      <div className="row">{extra}<button className="ghost" onClick={onLeave}>{t.leave}</button></div>
    </section>
  );
}
