import type { usePlayer } from '../hooks/usePlayer'

interface Props {
  player: ReturnType<typeof usePlayer>
  length: number
  rows: number
}

/** Thanh điều khiển luôn dính trên đầu khi cuộn. */
export function PlayerBar({ player, length, rows }: Props) {
  const { step, playing, goTo, toggle } = player
  return (
    <div className="panel sticky top-0 z-10 flex flex-wrap items-center gap-2 bg-black">
      <button className="btn" onClick={() => goTo(step - 1)}>⏮ Back</button>
      <button className="btn" onClick={toggle}>{playing ? '⏸ Pause' : '▶ Play'}</button>
      <button className="btn" onClick={() => goTo(step + 1)}>Next ⏭</button>
      <input type="range" aria-label="Choose step" min={0} max={length - 1} value={step}
        onChange={(e) => goTo(Number(e.target.value))} className="min-w-40 flex-1 accent-cyan-400" />
      <span>Step {step + 1}/{length}, result {rows.toLocaleString()} rows</span>
    </div>
  )
}
