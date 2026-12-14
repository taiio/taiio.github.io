const PATHS = {
  first: "M6 5v14M19 5l-9 7 9 7z", "-10": "M11 6l-8 6 8 6zM21 6l-8 6 8 6z", "-1": "M17 5L7 12l10 7z", "1": "M7 5l10 7-10 7z", "10": "M3 6l8 6-8 6zM13 6l8 6-8 6z", last: "M18 5v14M5 5l9 7-9 7z",
  play: "M4 5l9 7-9 7zM17 5v14M21 5v14", pause: "M8 5v14M16 5v14",
  key: "M8 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM11.5 11.5L21 2M17 6l3 3M14 9l2 2",
  theme: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M12 7l6 3M12 12l8 2M12 17l5 1",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1", done: "M4 12l5 5L20 6", select: "M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3M8 12h8",
} as const;
export type IconName = keyof typeof PATHS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
