import { PostgreSQL, sql } from '@codemirror/lang-sql'
import { indentUnit } from '@codemirror/language'
import { EditorState } from '@codemirror/state'
import CodeMirror from '@uiw/react-codemirror'
import { useState } from 'react'
import { formatSql, TAB_SIZE } from '../lib/formatSql'

const EXTENSIONS = [
  sql({ dialect: PostgreSQL, upperCaseKeywords: true }),
  EditorState.tabSize.of(TAB_SIZE),
  indentUnit.of(' '.repeat(TAB_SIZE)),
]

interface Props {
  theme: 'dark' | 'light'
  query: string
  tables: string[]
  disabled: boolean
  onChange: (query: string) => void
  onRun: () => void
}

export function QueryEditor({ theme, query, tables, disabled, onChange, onRun }: Props) {
  const [formatError, setFormatError] = useState(false)

  const onFormat = () => {
    try {
      onChange(formatSql(query))
      setFormatError(false)
    } catch {
      setFormatError(true)
    }
  }

  return (
    <section className="grid grid-cols-1 gap-3 md:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="panel max-h-52 overflow-auto">
        <h2 className="mb-2 text-amber-300">🗂️ Tables ({tables.length})</h2>
        {tables.map((name) => (
          <button key={name} className="block w-full cursor-pointer truncate text-left hover:text-cyan-300"
            onClick={() => onChange(`SELECT * FROM ${name} LIMIT 100;`)}>
            {name}
          </button>
        ))}
      </aside>
      <div className="min-w-0 space-y-2">
        <div className="panel !p-0" onKeyDownCapture={(e) => {
          if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey)) return
          e.preventDefault()
          e.stopPropagation()
          if (!disabled) onRun()
        }}>
          <CodeMirror aria-label="SQL query" value={query} height="12rem" theme={theme}
            extensions={EXTENSIONS} onChange={onChange} />
        </div>
        <button className="btn mr-2" onClick={onFormat}>✨ Format SQL</button>
        <button className="btn" disabled={disabled} onClick={onRun}>⚡ Analyze (Ctrl+Enter)</button>
        {formatError && <p role="alert" className="text-red-400">Could not format, check the syntax.</p>}
      </div>
    </section>
  )
}
