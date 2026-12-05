import { useEffect } from "react";
import { COUNTDOWN_SECONDS, TURN_SECONDS } from "../game/rules";
import { sfx } from "../lib/sound";
import type { Room } from "../online/rooms";

/** Âm thanh theo sự kiện của phòng online: vào phòng, đếm ngược, bắt đầu, đến lượt, 5 giây cuối, thắng/thua. */
export function useRoomSounds(room: Room | null, me: number, elapsed: number) {
  const left = TURN_SECONDS - elapsed;
  const count = COUNTDOWN_SECONDS - elapsed;
  const status = room?.status;
  const myTurn = room?.turn === me;

  useEffect(() => { if (status === "playing") sfx.start(); }, [status, room?.round]);
  useEffect(() => { if (status === "playing" && myTurn && room!.words.length > 1) sfx.turn(); }, [room?.words.length]);
  useEffect(() => { if (status === "playing" && myTurn && left > 0 && left <= 5) sfx.tick(left <= 3); }, [left]);
  useEffect(() => { if (status === "over") (room!.winner === me ? sfx.win : sfx.lose)(); }, [status]);
  useEffect(() => { if (status === "countdown" && me === 0 && room!.players[1]) sfx.join(); }, [room?.players[1]]);
  useEffect(() => { if (status === "countdown" && count > 0) sfx.tick(count <= 3); }, [count, status]);
}
