import type { Analysis } from './db'
import type { Request } from './db.worker'

export interface Database {
  tables: string[]
  analyze: (query: string) => Promise<Analysis>
  close: () => void
}

/** Gửi một yêu cầu tới worker. App chỉ chạy một yêu cầu tại một thời điểm. */
function call<T>(worker: Worker, request: Request) {
  return new Promise<T>((resolve, reject) => {
    worker.onmessage = ({ data }) => (data.error ? reject(new Error(data.error)) : resolve(data.value))
    worker.onerror = (e) => reject(new Error(e.message))
    worker.postMessage(request)
  })
}

/** Mỗi database một worker, đóng worker là giải phóng toàn bộ bộ nhớ. */
export async function openDatabase(sql: string): Promise<Database> {
  const worker = new Worker(new URL('./db.worker.ts', import.meta.url), { type: 'module' })
  let tables: string[]
  try {
    tables = await call<string[]>(worker, { type: 'load', sql })
  } catch (e) {
    worker.terminate()
    throw e
  }
  return {
    tables,
    analyze: (query) => call<Analysis>(worker, { type: 'analyze', query }),
    close: () => worker.terminate(),
  }
}
