/** Màu theo loại thao tác. Phải viết đủ tên class để Tailwind nhận ra. */
const TONES = [
  { match: 'Scan', text: 'text-cyan-300', border: 'border-cyan-400', fill: 'bg-cyan-400' },
  { match: 'Join', text: 'text-fuchsia-300', border: 'border-fuchsia-400', fill: 'bg-fuchsia-400' },
  { match: 'Loop', text: 'text-fuchsia-300', border: 'border-fuchsia-400', fill: 'bg-fuchsia-400' },
  { match: 'Hash', text: 'text-violet-300', border: 'border-violet-400', fill: 'bg-violet-400' },
  { match: 'Aggregate', text: 'text-amber-300', border: 'border-amber-400', fill: 'bg-amber-400' },
  { match: 'Sort', text: 'text-lime-300', border: 'border-lime-400', fill: 'bg-lime-400' },
]
const FALLBACK = { match: '', text: 'text-rose-300', border: 'border-rose-400', fill: 'bg-rose-400' }

export const toneOf = (nodeType: string) => TONES.find((t) => nodeType.includes(t.match)) ?? FALLBACK

const ICONS: [match: string, icon: string][] = [
  ['Seq Scan', '🔍'], ['Scan', '📇'], ['Nested Loop', '🔁'], ['Join', '🔗'], ['Hash', '🧮'],
  ['Aggregate', '∑'], ['Sort', '↕️'], ['Limit', '✂️'], ['Materialize', '📦'],
]

export const iconOf = (nodeType: string) => ICONS.find(([match]) => nodeType.includes(match))?.[1] ?? '⚙️'
