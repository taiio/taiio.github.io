export const PENS = [
  { id: 'blue', color: '#2878E8' }, { id: 'red', color: '#E34F55' },
  { id: 'green', color: '#2E9E5B' }, { id: 'purple', color: '#8A4FD0' },
  { id: 'orange', color: '#E8870E' }, { id: 'teal', color: '#1AA7B5' },
  { id: 'pink', color: '#D6489A' }, { id: 'brown', color: '#8B5E3C' },
] as const;
export type PenId = (typeof PENS)[number]['id'];
