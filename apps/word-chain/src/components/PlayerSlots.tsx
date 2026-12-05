import { T } from "../i18n";
import type { Lang } from "../game/rules";
import type { Room } from "../online/rooms";

/** Hai ô người chơi: chủ phòng và khách (ô trống nhấp nháy khi còn chờ). */
export function PlayerSlots({ lang, room, me }: { lang: Lang; room: Room; me: number }) {
  const t = T[lang];
  return (
    <div className="players">
      {([0, 1] as const).map((i) =>
        room.players[i] ? (
          <div key={i} className={`slot ${i === me ? "me" : ""}`}>
            <i className={`av av${i}`}>{room.names[i].charAt(0).toUpperCase()}</i>
            <b>{room.names[i]}</b>
            <small>{i === 0 ? t.host : "\u00a0"}</small>
          </div>
        ) : (
          <div key={i} className="slot empty"><i className="av">?</i><b>{t.waitPlayer}</b><small>&nbsp;</small></div>
        ),
      )}
    </div>
  );
}
