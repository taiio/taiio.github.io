import { localeFromFacebook, roomFromEntry } from './entry.ts';

/** True in the bundle built with `pnpm facebook` (vite --mode facebook): runs inside Facebook as an Instant Game. */
export const isFacebook = import.meta.env.MODE === 'facebook';

// Only the parts of the Instant Games SDK v8.0 (Network Enabled Zero Permissions) this game uses.
interface InvitePayload { image: string; text: { default: string }; cta: string; dialogTitle: string; data: { room: string } }
interface FBInstantApi {
  initializeAsync(): Promise<void>;
  setLoadingProgress(percent: number): void;
  startGameAsync(): Promise<void>;
  getLocale(): string | null;
  getEntryPointData(): unknown;
  inviteAsync(payload: InvitePayload): Promise<void>;
}
declare global { interface Window { FBInstant?: FBInstantApi } }

export interface FacebookBoot { locale: 'vi' | 'en'; room: string | null }

/** SDK lifecycle: initializeAsync -> loading progress -> startGameAsync, then read language + the room the player was invited to. */
export async function bootFacebook(): Promise<FacebookBoot> {
  const sdk = window.FBInstant;
  if (!sdk) throw new Error('The Facebook Instant Games SDK is not loaded: this build only runs inside Facebook.');
  await sdk.initializeAsync();
  sdk.setLoadingProgress(100);
  await sdk.startGameAsync();
  return { locale: localeFromFacebook(sdk.getLocale()), room: roomFromEntry(sdk.getEntryPointData()) };
}

/** Facebook needs a picture for an invite; draw one with the room code (no image files, no network). */
function inviteImage(code: string): string {
  const c = document.createElement('canvas');
  c.width = 1200; c.height = 630;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fffcf5'; g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#252923'; g.lineWidth = 10; g.strokeRect(30, 30, c.width - 60, c.height - 60);
  g.fillStyle = '#252923'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 90px system-ui, sans-serif'; g.fillText('Number Rush', c.width / 2, 190);
  g.font = '700 230px system-ui, sans-serif'; g.fillText(code, c.width / 2, 380);
  g.fillStyle = '#2878E8'; g.fillRect(300, 520, 600, 10);
  return c.toDataURL('image/png');
}

/** Opens Facebook's invite dialog. The invited friend starts the game with entry point data { room } and is dropped into the room. */
export async function inviteToRoom(code: string, text: string, cta: string, dialogTitle: string): Promise<void> {
  await window.FBInstant?.inviteAsync({ image: inviteImage(code), text: { default: text }, cta, dialogTitle, data: { room: code } });
}
