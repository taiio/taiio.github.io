import type { Step } from '../lib/db'
import type { PlanNode } from '../lib/plan'
import { iconOf } from '../lib/theme'

/** Thứ tự node trong EXPLAIN dạng chữ: cha trước, con sau. */
const inTextOrder = (node: PlanNode): PlanNode[] => [node, ...(node.Plans ?? []).flatMap(inTextOrder)]

/** Gắn mỗi dòng với node của nó. Dòng không thuộc node nào (Planning...) là undefined. */
function parseLines(text: string, plan: PlanNode) {
  const nodes = inTextOrder(plan)
  let index = -1
  let ended = false
  return text.split('\n').map((line, i) => {
    ended ||= line.startsWith('Planning')
    const isHeader = !ended && (i === 0 || line.trimStart().startsWith('->'))
    if (isHeader) index++
    return { line, isHeader, node: ended ? undefined : nodes[index] }
  })
}

interface Props {
  text: string
  plan: PlanNode
  steps: Step[]
  current: number
  onSelect: (step: number) => void
}

export function ExplainText({ text, plan, steps, current, onSelect }: Props) {
  return (
    <pre className="mt-2 overflow-x-auto text-emerald-300">
      {parseLines(text, plan).map(({ line, isHeader, node }, i) => {
        const step = steps.findIndex((s) => s.node === node)
        const active = step === current
        const status = active ? '👉' : step < current ? '✅' : '⏳'
        return (
          <div
            key={i}
            onClick={() => step >= 0 && onSelect(step)}
            className={`flex w-max min-w-full gap-2 transition-colors ${step >= 0 ? 'cursor-pointer' : ''} ${active ? 'bg-neutral-800 font-bold' : ''}`}
          >
            <span className={`w-20 shrink-0 `}>
              {isHeader && node && `${status} ${step + 1} ${iconOf(node['Node Type'])}`}
            </span>
            <span>{line}</span>
          </div>
        )
      })}
    </pre>
  )
}
