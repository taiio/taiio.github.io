const PATHS: Record<string, string> = {
  net: '<circle cx="15" cy="8" r="6"/><path d="M11 12 3 21M11 6l8 6M10 10l6-7"/>',
  sword: '<path d="M20 3h-4L6 14l4 4L20 8zM5 12l7 7M7 17l-4 4"/>',
  knife: '<path d="M4 20 9 15M8 14 19 3c2 5-1 11-6 13z"/>',
  pan: '<circle cx="9" cy="12" r="7"/><circle cx="9" cy="12" r="4"/><path d="M16 12h6"/>',
  torch: '<path d="M12 2c5 5 4 10 0 10S7 7 12 2zM9 13h6l-2 9h-2z"/>',
  saucepan: '<path d="M3 10h12v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM15 11h7M6 7V4M11 7V4"/>',
  pot: '<path d="M5 10h14v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM2 12h3M19 12h3M4 7h16M10 7V4h4v3"/>',
  jump: '<path d="m6 11 6-6 6 6M12 5v11M5 20h14"/>',
  hit: '<path d="m12 2 2.5 6.5L21 6l-3 6 4 5-7-1-2 6-3-6-7 2 4-6-4-5 7 1z"/>',
  taunt: '<circle cx="12" cy="12" r="9"/><path d="M7 13h10M12 13v3a2 2 0 0 0 4 0v-3M8 8v1M16 8v1"/>',
  climb: '<path d="M7 2v20M17 2v20M7 6h10M7 12h10M7 18h10"/>',
  bough: '<path d="M4 22V2M4 13h17M13 13l6-6"/>',
  loot: '<path d="M6 8h12v10a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM5 4h14v4H5z"/>',
  gfx: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 17 6-6 5 5 3-3 4 4"/><circle cx="16" cy="9" r="1.5"/>',
  animal: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M12 12c3 0 7 5 4 8-2 1-3-1-4-1s-2 2-4 1c-3-3 1-8 4-8z"/>',
  view: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  smoke: '<path d="M7 18a5 5 0 0 1 0-10 6 6 0 0 1 11 2 4 4 0 0 1-1 8z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18"/>',
};
export const label = (icon: string, text: string) =>
  `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${PATHS[icon]}</svg><span>${text}</span>`;
