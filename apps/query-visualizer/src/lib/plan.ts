export interface PlanNode {
  'Node Type': string
  'Relation Name'?: string
  Schema?: string
  Alias?: string
  'Join Type'?: string
  'Actual Rows': number
  'Actual Loops': number
  'Actual Total Time': number
  'Rows Removed by Filter'?: number
  Plans?: PlanNode[]
  [key: string]: unknown
}

const CONDITION_KEYS = ['Filter', 'Index Cond', 'Recheck Cond', 'Hash Cond', 'Merge Cond', 'Join Filter']
const DETAIL_KEYS = [...CONDITION_KEYS, 'Index Name', 'Sort Key', 'Group Key']

/** Thứ tự thực thi để trình bày: con trước, cha sau. */
export const toSteps = (node: PlanNode): PlanNode[] => [...(node.Plans ?? []).flatMap(toSteps), node]

/** Tên node như trong EXPLAIN dạng chữ, ví dụ "Nested Loop Left Join". */
export function nodeTitle(node: PlanNode) {
  const type = node['Node Type']
  const join = node['Join Type']
  if (!join || join === 'Inner') return type
  return `${type.replace(' Join', '')} ${join} Join`
}

export const totalRows = (node: PlanNode) => Math.round(node['Actual Rows'] * node['Actual Loops'])

export const details = (node: PlanNode) =>
  DETAIL_KEYS.filter((key) => node[key]).map((key) => ({ key, value: [node[key]].flat().join(', ') }))

const conditionsOf = (node: PlanNode): string[] => {
  // Aggregate filter là HAVING, Bitmap Index Scan đã được Recheck Cond bao phủ
  if (['Aggregate', 'Bitmap Index Scan'].includes(node['Node Type'])) return []
  return CONDITION_KEYS.flatMap((key) => (node[key] ? [String(node[key])] : []))
}

const quote = (name: string) => `"${name.replaceAll('"', '""')}"`

/**
 * Dựng SQL lấy mẫu dữ liệu đi ra từ một node: ghép các bảng và điều kiện trong nhánh.
 * Trả về null nếu không dựng được một cách đúng đắn (ví dụ outer join).
 */
export function previewSql(node: PlanNode, limit: number): string | null {
  const nodes = toSteps(node)
  if (nodes.some((n) => n['Join Type'] && n['Join Type'] !== 'Inner')) return null
  const tables = nodes
    .filter((n) => n['Relation Name'])
    .map((n) => `${quote(n.Schema ?? 'public')}.${quote(n['Relation Name']!)} AS ${quote(n.Alias!)}`)
  if (!tables.length) return null
  const where = nodes.flatMap(conditionsOf).map((c) => `(${c})`).join(' AND ')
  return `SELECT * FROM ${tables.join(', ')} ${where && `WHERE ${where}`} LIMIT ${limit}`
}

/** Với node quét bảng có Filter: lấy các dòng đầu bảng, đánh dấu đạt hay bị loại. */
export function filterSql(node: PlanNode, limit: number): string | null {
  if (!node['Relation Name'] || !node.Filter || node['Index Cond'] || node['Recheck Cond']) return null
  const table = `${quote(node.Schema ?? 'public')}.${quote(node['Relation Name'])} AS ${quote(node.Alias!)}`
  return `SELECT COALESCE(${node.Filter}, false) AS __pass, * FROM ${table} LIMIT ${limit}`
}
