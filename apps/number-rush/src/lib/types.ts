/** Board shape: square-ish grid, a wide (landscape) rectangle, or a tall (portrait) one. */
export type Shape = 'square' | 'wide' | 'tall';
/** How numbers are turned: a slight tilt (readable) or any direction, upside down included (as if players sat around the table). */
export type Spin = 'tilt' | 'free';
export interface GameConfig { max: number; cols: number; rows: number; font: number; players: number; shape: Shape; spin: Spin }
export interface Pick { n: number; seat: number; style: number; seed: number }
export interface Player { mid: string; seat: number; nick: string; online: boolean }
export interface ChatMsg { id: string; mid: string; nick: string; text: string; seat: number | null }
export type Status = 'waiting' | 'playing' | 'finished';
export interface Room {
  code: string; cfg: GameConfig; seed: string; status: Status; target: number; picks: Pick[]; scores: number[];
  /** Rounds won per seat in this series, counting the round on screen once it is finished. */
  wins: number[]; /** 1-based number of the round on screen. */ round: number;
  /** Server time the countdown started; the round begins COUNTDOWN_MS later. null = still waiting for players. */
  readyAt: number | null;
  players: Player[]; chat: ChatMsg[]; spectators: number; joined: boolean; nicks: Record<string, string>;
}
// Shape stored in Firebase (seats are strings: '0'..'7', or '-' for spectators).
export interface RawPick { n: number; uid: string; seat: string; style: number; seed: number }
export interface RawRoom {
  cfg: { max: number; font: number; players: number; shape?: string; spin?: string }; seed: string; host: string; target?: number;
  readyAt?: number; rounds?: number; series?: Record<string, number | null> | (number | null)[];
  members?: Record<string, { nick: string; seat: string }>;
  seats?: Record<string, string | null> | (string | null)[];
  picks?: Record<string, RawPick | null> | (RawPick | null)[];
  chat?: Record<string, { uid: string; nick: string; text: string }>;
  presence?: Record<string, boolean>;
}
export type Result = { ok: true } | { error: string };
export interface Item { n: number; x: number; y: number; rot: number; sz: number; w: number }
export interface MarkShape { rot: number; w: number; paths: string[]; extra: string | null }
