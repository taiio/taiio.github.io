import { StrictMode } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import App from './App';
import { bootFacebook, isFacebook } from './platform/facebook';
import './globals.css';
import { installRipple } from './lib/ripple';

installRipple();

const show = (tree: ReactNode) => createRoot(document.getElementById('root')!).render(<StrictMode>{tree}</StrictMode>);

async function start() {
  if (!isFacebook) {
    // "/number-rush/" -> "/number-rush": routes are written without the base path.
    show(<BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}><App /></BrowserRouter>);
    return;
  }
  // Inside Facebook the page URL is not ours: keep the route in memory, start in the player's language,
  // and go straight into the room if the player came from an invite.
  try {
    const { locale, room } = await bootFacebook();
    show(<MemoryRouter initialEntries={[room ? `/${locale}/room/?c=${room}&auto=1` : `/${locale}/`]}><App /></MemoryRouter>);
  } catch (e) {
    console.error(e);
    show(<p style={{ font: '18px system-ui', padding: 24 }}>Open this game from Facebook. · Hãy mở game từ Facebook.</p>);
  }
}
void start();
