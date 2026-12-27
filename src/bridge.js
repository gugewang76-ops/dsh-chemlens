import { endpoint } from './online.js'
export function bridge(load) {
  const url = URL.createObjectURL(new Blob([__CL_WORKER__], { type: 'text/javascript' }))
  const worker = new Worker(url)
  URL.revokeObjectURL(url)
  let next = 0
  const current = new Map()
  const fail = () => {
    for (const { reject } of current.values()) reject(Error('本地模块已停止，请重新打开 ChemLens。'))
    current.clear()
  }
  worker.onerror = fail
  worker.onmessage = ({ data: { id, result, error } }) => {
    const task = current.get(id)
    if (!task) return
    current.delete(id)
    if (error) task.reject(Error(error))
    else task.resolve(result)
  }
  const ask = (op, x) =>
    new Promise((resolve, reject) => {
      const id = ++next
      current.set(id, { resolve, reject })
      worker.postMessage({ id, op, x })
    })
  return {
    ask,
    init: async () => ask('init', await load()),
    close: () => {
      worker.terminate()
      fail()
    },
  }
}
export async function request(op, x, signal) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ op, ...x }),
    signal,
  })
  if (!res.headers.get('content-type')?.includes('application/json'))
    throw Error('请确认已在 DSH 中加载插件服务。')
  const data = await res.json()
  if (!data.ok) throw Error(data.error || '未收到有效响应。')
  return data.result
}
