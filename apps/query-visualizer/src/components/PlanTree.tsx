import { nodeTitle, totalRows, type PlanNode } from '../lib/plan'
import { iconOf, toneOf } from '../lib/theme'

interface Props {
  node: PlanNode
  active: PlanNode
  done: Set<PlanNode>
  total: number
  onSelect: (node: PlanNode) => void
}

export function PlanTree(props: Props) {
  const { node, active, done, onSelect } = props
  const tone = toneOf(node['Node Type'])
  const state = node === active ? 'bg-neutral-800 ring-2 ring-white' : done.has(node) ? '' : 'opacity-50'
  // Thời gian của node đã bao gồm các node con
  const share = Math.min(100, (node['Actual Total Time'] / (props.total || 1)) * 100)

  return (
    <li>
      <button onClick={() => onSelect(node)} className={`mb-2 w-full cursor-pointer transition-colors border border-l-4 p-2 text-left ${tone.border} ${state}`}>
        <span className={`font-bold ${tone.text}`}>{iconOf(node['Node Type'])} {nodeTitle(node)}</span>{' '}
        {node['Relation Name'] && <span>on {node['Relation Name']}</span>}
        <span className="block text-sm">
          {totalRows(node).toLocaleString()} rows, {node['Actual Total Time'].toFixed(2)} ms
        </span>
        <span className={`mt-1 block h-1 ${tone.fill}`} style={{ width: `${share}%` }} />
      </button>
      {node.Plans && (
        <ul className="ml-3 border-l border-dashed border-neutral-600 pl-3">
          {node.Plans.map((child, i) => <PlanTree key={i} {...props} node={child} />)}
        </ul>
      )}
    </li>
  )
}
