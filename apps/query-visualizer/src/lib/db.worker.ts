import type { PGlite } from '@electric-sql/pglite'
import { analyze, listTables, loadDatabase } from './db'

export type Request = { type: 'load'; sql: string } | { type: 'analyze'; query: string }

let db: PGlite

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if (data.type === 'load') {
      db = await loadDatabase(data.sql)
      self.postMessage({ value: await listTables(db) })
    } else {
      self.postMessage({ value: await analyze(db, data.query) })
    }
  } catch (e) {
    self.postMessage({ error: e instanceof Error ? e.message : String(e) })
  }
}
