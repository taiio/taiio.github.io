import { useState, type ChangeEvent } from 'react'
import { ExplainText } from './components/ExplainText'
import { PlayerBar } from './components/PlayerBar'
import { PlanTree } from './components/PlanTree'
import { QueryEditor } from './components/QueryEditor'
import { StepPanel } from './components/StepPanel'
import { useKeyboard } from './hooks/useKeyboard'
import { usePlayer } from './hooks/usePlayer'
import { useTheme } from './hooks/useTheme'
import { openDatabase, type Database } from './lib/client'
import type { Analysis } from './lib/db'
import { totalRows } from './lib/plan'
import { SAMPLE_QUERY, SAMPLE_SQL } from './lib/sample'

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme()
  const [db, setDb] = useState<Database | null>(null)
  const [query, setQuery] = useState(SAMPLE_QUERY)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [view, setView] = useState<'tree' | 'text'>('tree')
  const player = usePlayer(analysis?.steps.length ?? 0)

  const run = async (task: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try {
      await task()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  const clear = () => { setAnalysis(null); player.reset() }

  const load = (getSql: () => Promise<string> | string) =>
    run(async () => {
      const next = await openDatabase(await getSql())
      db?.close()
      setDb(next)
      clear()
    })

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) load(() => file.text())
    e.target.value = ''
  }

  const explain = () => run(async () => { clear(); setAnalysis(await db!.analyze(query)) })

  const current = analysis?.steps[player.step]

  useKeyboard({
    ArrowLeft: () => player.goTo(player.step - 1),
    ArrowRight: () => player.goTo(player.step + 1),
    ' ': player.toggle,
  })

  return (
    <main className="mx-auto max-w-[96rem] space-y-3 p-4">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-xl font-bold text-cyan-300">🐘 Query Visualizer</h1>
        <span className="text-neutral-400">{busy ? '⏳ Working...' : db ? '✅ Database ready' : 'Load a database to start'}</span>
        <button className="btn" disabled={busy} onClick={() => load(() => SAMPLE_SQL)}>🧪 Sample data</button>
        <label className="btn">
          📂 Load .sql file
          <input type="file" accept=".sql" className="sr-only" disabled={busy} onChange={onFile} />
        </label>
        <button className="btn" onClick={toggleTheme}>{theme === 'dark' ? '☀ Light' : '☾ Dark'}</button>
      </header>

      <QueryEditor theme={theme} query={query} tables={db?.tables ?? []} disabled={!db || busy} onChange={setQuery} onRun={explain} />
      {error && <p role="alert" className="text-red-400">{error}</p>}

      {analysis && current && (
        <>
          <PlayerBar player={player} length={analysis.steps.length} rows={totalRows(analysis.plan)} />
          <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <div className="flex gap-2">
                {(['tree', 'text'] as const).map((id) => (
                  <button key={id} aria-pressed={view === id} onClick={() => setView(id)}
                    className={`btn ${view === id ? 'bg-neutral-800 font-bold' : ''}`}>
                    {id === 'tree' ? '🌳 Plan tree' : '📜 EXPLAIN'}
                  </button>
                ))}
              </div>
              {view === 'tree' ? (
                <ul>
                  <PlanTree
                    node={analysis.plan}
                    active={current.node}
                    done={new Set(analysis.steps.slice(0, player.step).map((s) => s.node))}
                    total={analysis.plan['Actual Total Time']}
                    onSelect={(node) => player.goTo(analysis.steps.findIndex((s) => s.node === node))}
                  />
                </ul>
              ) : (
                <div className="panel">
                  <ExplainText text={analysis.text} plan={analysis.plan} steps={analysis.steps} current={player.step} onSelect={player.goTo} />
                </div>
              )}
            </div>
            <div className="min-w-0 lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] lg:overflow-auto">
              <StepPanel key={player.step} step={current} />
            </div>
          </div>
        </>
      )}
    </main>
  )
}
