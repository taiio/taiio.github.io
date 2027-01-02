import { PGlite } from '@electric-sql/pglite'
import { filterSql, previewSql, toSteps, type PlanNode } from './plan'
import { parseDump } from './sqlDump'

const SAMPLE_SIZE = 20

export interface Table {
  columns: string[]
  rows: unknown[][]
}

export interface Step {
  node: PlanNode
  sample: Table | null
}

export interface Analysis {
  plan: PlanNode
  steps: Step[]
  text: string
}

export async function loadDatabase(sql: string): Promise<PGlite> {
  const db = new PGlite()
  for (const chunk of parseDump(sql)) {
    if (chunk.data === undefined) await db.exec(chunk.sql)
    else await db.query(chunk.sql, [], { blob: new Blob([chunk.data]) })
  }
  // pg_dump xóa search_path, khôi phục để query không cần ghi "public."
  await db.exec(`
    SELECT set_config('search_path', string_agg(quote_ident(nspname), ', ' ORDER BY nspname <> 'public'), false)
    FROM pg_namespace WHERE nspname !~ '^pg_' AND nspname <> 'information_schema';
    ANALYZE;
  `)
  return db
}

async function select(db: PGlite, sql: string): Promise<Table> {
  const res = await db.query<unknown[]>(sql, [], { rowMode: 'array' })
  return { columns: res.fields.map((f) => f.name), rows: res.rows }
}

/** Tên bảng đúng như cần viết trong query (có ngoặc kép hoặc schema khi cần). */
export async function listTables(db: PGlite): Promise<string[]> {
  const { rows } = await select(db, `
    SELECT CASE WHEN schemaname = 'public' THEN '' ELSE quote_ident(schemaname) || '.' END || quote_ident(tablename)
    FROM pg_tables WHERE schemaname NOT IN ('pg_catalog', 'information_schema') ORDER BY 1`)
  return rows.map(([name]) => String(name))
}

/** Lỗi khi lấy mẫu không được làm hỏng transaction, nên dùng savepoint. */
async function trySelect(db: PGlite, sql: string | null): Promise<Table | null> {
  if (!sql) return null
  await db.exec('SAVEPOINT sample')
  try {
    return await select(db, sql)
  } catch {
    await db.exec('ROLLBACK TO SAVEPOINT sample')
    return null
  }
}

/** Dùng cursor để chỉ lấy vài dòng đầu, không tải toàn bộ kết quả. */
async function firstRows(db: PGlite, query: string): Promise<Table | null> {
  try {
    await db.exec(`DECLARE preview CURSOR FOR ${query}`)
    return await select(db, `FETCH ${SAMPLE_SIZE} FROM preview`)
  } catch {
    return null // câu lệnh không phải SELECT
  }
}

/** EXPLAIN ANALYZE chạy query thật, nên luôn rollback để giữ nguyên dữ liệu. */
export async function analyze(db: PGlite, query: string): Promise<Analysis> {
  await db.exec('BEGIN')
  try {
    const explain = await db.query<{ 'QUERY PLAN': [{ Plan: PlanNode }] }>(
      `EXPLAIN (ANALYZE, VERBOSE, FORMAT JSON) ${query}`,
    )
    const plan = explain.rows[0]['QUERY PLAN'][0].Plan
    await db.exec('ROLLBACK; BEGIN')
    const raw = await select(db, `EXPLAIN (ANALYZE, BUFFERS) ${query}`)
    const text = raw.rows.map(([line]) => line).join('\n')
    await db.exec('ROLLBACK; BEGIN')
    const result = await firstRows(db, query)
    await db.exec('ROLLBACK; BEGIN')

    const steps: Step[] = []
    for (const node of toSteps(plan)) {
      const sql = filterSql(node, SAMPLE_SIZE) ?? previewSql(node, SAMPLE_SIZE)
      const sample = node === plan ? result : await trySelect(db, sql)
      steps.push({ node, sample })
    }
    return { plan, steps, text }
  } finally {
    await db.exec('ROLLBACK')
  }
}
