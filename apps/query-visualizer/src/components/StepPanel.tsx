import type { Step } from '../lib/db'
import { details, nodeTitle, totalRows } from '../lib/plan'
import { toneOf } from '../lib/theme'
import { DataTable } from './DataTable'

const EXPLANATIONS: Record<string, string> = {
  'Seq Scan': 'Reads the whole table and checks the condition on every row.',
  'Index Scan': 'Uses the index to find the rows it needs, then reads them from the table.',
  'Hash': 'Builds an in-memory hash table from its input.',
  'Hash Join': 'Probes the hash table of one side with each row of the other.',
  'Nested Loop': 'For each outer row, finds the matching inner rows.',
  'Merge Join': 'Merges two inputs already sorted on the join key.',
  'Aggregate': 'Groups rows and computes count, sum, avg...',
  'Sort': 'Sorts the data by key.',
  'Limit': 'Takes only the requested number of rows, then stops.',
}

export function StepPanel({ step: { node, sample } }: { step: Step }) {
  const inputs = node.Plans?.map((p) => `${totalRows(p).toLocaleString()} from ${p['Node Type']}`)
  const removed = node['Rows Removed by Filter']

  const tone = toneOf(node['Node Type'])

  return (
    <section className={`panel animate-enter min-w-0 space-y-3 break-words border-t-4 ${tone.border}`}>
      <h2 className={`text-xl font-bold ${tone.text}`}>{nodeTitle(node)}</h2>
      <p>{EXPLANATIONS[node['Node Type']] ?? 'A step in the execution plan.'}</p>
      <p className="text-sm">
        {inputs && `In: ${inputs.join(' and ')}. `}Out: {totalRows(node).toLocaleString()} rows.
        {removed ? ` Removes ${removed.toLocaleString()} rows per loop.` : ''}
      </p>
      <dl className="text-sm">
        {details(node).map(({ key, value }) => (
          <div key={key}><dt className="inline text-amber-300">{key}: </dt><dd className="inline text-emerald-300">{value}</dd></div>
        ))}
      </dl>
      {sample ? (
        <>
          <p className="text-sm">
            Sample data, up to 20 rows{sample.columns.includes('__pass') && ' from the top of the table (struck-through rows are filtered out)'}.
          </p>
          <DataTable table={sample} />
        </>
      ) : <p className="text-sm italic">No sample data for this step yet.</p>}
    </section>
  )
}
