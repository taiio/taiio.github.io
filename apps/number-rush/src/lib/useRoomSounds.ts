import { useEffect, useRef } from 'react';
import { play } from './sound.ts';
import type { Room } from './types.ts';

// Turns room changes into sounds. The first snapshot is history, so it stays silent.
export function useRoomSounds(room: Room | null, myMid: string | undefined): void {
  const prev = useRef<{ picks: number; status: string; chat: string } | null>(null);
  useEffect(() => {
    if (!room) return;
    const was = prev.current, lastChat = room.chat.at(-1);
    prev.current = { picks: room.picks.length, status: room.status, chat: lastChat?.id ?? '' };
    if (!was) return;
    const mySeat = room.players.find((p) => p.mid === myMid)?.seat ?? null;
    if (room.picks.length > was.picks) play(room.picks[room.picks.length - 1].seat === mySeat ? 'pick' : 'pickOther');
    if (room.status === 'playing' && was.status !== 'playing') play('start');
    if (room.status === 'finished' && was.status !== 'finished') {
      const top = Math.max(...room.scores), winners = room.players.filter((p) => room.scores[p.seat] === top);
      play(winners.length > 1 || mySeat === null ? 'draw' : winners[0].seat === mySeat ? 'win' : 'lose', 0.4);
    }
    if (lastChat && lastChat.id !== was.chat && lastChat.mid !== myMid) play('chat');
  }, [room, myMid]);
}
