/** Một phần của file dump: SQL thường, hoặc khối COPY ... FROM stdin kèm dữ liệu. */
export type DumpChunk = { sql: string; data?: string }

const COPY_START = /^COPY\s.+\sFROM\s+stdin\b.*;\s*$/i

// Lệnh của psql, và các lệnh về database/quyền không dùng được trong trình duyệt
const SKIPPED = [
  /^\\(restrict|unrestrict|connect|c|encoding|set)\b/,
  /^(CREATE|ALTER|DROP) DATABASE\s.*;\s*$/i,
  /^ALTER\s.*\sOWNER TO\s.*;\s*$/i,
  /^(GRANT|REVOKE)\s.*;\s*$/i,
]

export function parseDump(text: string): DumpChunk[] {
  if (text.startsWith('PGDMP')) {
    throw new Error('This is a binary dump. Convert it to SQL: pg_restore -f data.sql your_file')
  }

  const chunks: DumpChunk[] = []
  let sql: string[] = []
  let data: string[] = []
  let copy: string | null = null

  const flushSql = () => {
    if (sql.join('').trim()) chunks.push({ sql: sql.join('\n') })
    sql = []
  }

  for (const line of text.split(/\r?\n/)) {
    if (copy) {
      if (line === '\\.') {
        chunks.push({ sql: copy.replace(/FROM\s+stdin/i, "FROM '/dev/blob'"), data: data.join('\n') })
        copy = null
        data = []
      } else data.push(line)
    } else if (COPY_START.test(line)) {
      flushSql()
      copy = line
    } else if (!SKIPPED.some((pattern) => pattern.test(line))) {
      sql.push(line)
    }
  }

  if (copy) throw new Error('The dump is cut off inside a COPY block (missing line "\\.")')
  flushSql()
  return chunks
}
