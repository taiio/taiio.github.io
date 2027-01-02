import type { Table } from '../lib/db'

const format = (value: unknown) =>
  value === null ? 'NULL' : typeof value === 'object' ? JSON.stringify(value) : String(value)

/** Cột __pass (nếu có) không hiển thị mà dùng để gạch dòng bị loại. */
export function DataTable({ table }: { table: Table }) {
  const flag = table.columns.indexOf('__pass')

  return (
    <div className="max-h-96 overflow-auto border border-neutral-700">
      <table className="w-full text-left text-sm tabular-nums">
        <thead className="sticky top-0 border-b border-neutral-700 bg-black text-cyan-300">
          <tr>{table.columns.map((c, i) => i !== flag && <th key={i} className="whitespace-nowrap px-2 py-1">{c}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r} className={flag >= 0 && !row[flag] ? 'text-rose-400 line-through opacity-60' : 'even:bg-neutral-900'}>
              {row.map((v, i) => i !== flag && <td key={i} title={format(v)} className="max-w-64 truncate px-2 py-1">{format(v)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
