// Ordered easy -> hard to read. Level is shown to the room creator.
export const FONTS = [
  { name: 'Patrick Hand', level: 1 }, { name: 'Kalam', level: 1 },
  { name: 'Indie Flower', level: 2 }, { name: 'Gochi Hand', level: 2 }, { name: 'Caveat', level: 2 },
  { name: 'Shadows Into Light', level: 3 }, { name: 'Nanum Pen Script', level: 3 },
  { name: 'Reenie Beanie', level: 4 }, { name: 'Covered By Your Grace', level: 4 },
  { name: 'Rock Salt', level: 5 }, { name: 'Homemade Apple', level: 5 },
] as const;
export const fontStack = (i: number): string => `'${FONTS[i]?.name ?? FONTS[0].name}','Comic Neue',cursive`;
export const FONT_HREF =
  'https://fonts.googleapis.com/css2?' +
  FONTS.map((f) => 'family=' + f.name.replace(/ /g, '+')).join('&') + '&family=Kalam:wght@700&display=swap';
