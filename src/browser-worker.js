import { openDb } from './service.js'
let db
self.onmessage = async ({ data: { op, id, x } }) => {
  try {
    if (op === 'init') db = openDb(x)
    const result = await db.task(op === 'init' ? 'meta' : op, x)
    self.postMessage({ id, result }, result instanceof Uint8Array ? [result.buffer] : [])
  } catch (e) {
    self.postMessage({ id, error: e.message || '无法完成此项操作。' })
  }
}
