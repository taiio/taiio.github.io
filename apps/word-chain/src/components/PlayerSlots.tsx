import { T } from "../i18n";
import type { Lang } from "../game/rules";
import type { Room } from "../online/rooms";

/** Hai ô người chơi: chủ phòng và khách (ô trống nhấp nháy khi còn chờ). */
export function PlayerSlots({ lang, room, me, vs = false }: { lang: Lang; room: Room; me: number; vs?: boolean }) {
  const t = T[lang];
  const slot = (i: 0 | 1) =>
    room.players[i] ? (
      <div key={i} className={`slot ${i === me ? "me" : ""}`}>
        <i className={`av av${i}`}>{room.names[i].charAt(0).toUpperCase()}</i>
        <b>{room.names[i]}</b>
        <small>{i === 0 ? t.host : "\u00a0"}</small>
      </div>
    ) : (
      <div key={i} className="slot empty"><i className="av">?</i><b>{t.waitPlayer}</b><small>&nbsp;</small></div>
    );
  return (
    <div className={`players ${vs ? "vs" : ""}`}>
      {slot(0)}
      {vs && <span className="vs-badge" aria-hidden>VS</span>}
      {slot(1)}
    </div>
  );
}
