import { useEffect, useRef, useState } from 'react'
import { request } from './bridge.js'
import { plan, argsFor, fetchPage, proteinChannels, needsIdentity, retainMetadata } from './lookup-plan.js'
import { reconcile } from './online.js'
import { idOf } from './engine.js'

export function usePublicData({ online, session, row, active, busy, tab, meta, d, setBook, notify }) {
  const [auto, enable] = useState(session.auto ?? true)
  const [live, setLive] = useState(session.live || {})
  const [proteins, setProteins] = useState(session.proteins || {})
  const [jobs, setJobs] = useState({})
  const controllers = useRef(new Map())
  const enabled = !!online && auto
  const m = row?.match,
    cm = m?.chembl,
    key = idOf(m)
  const page = live[cm]?.key === key ? live[cm] : undefined
  const data = page || d?.activity
  const extra = { ...d?.proteins, ...proteins[key] }
  const job = (op, state) => setJobs((old) => ({ ...old, [op]: state }))
  const running = (op) => jobs[op]?.busy
  function cancel(op) {
    const ctl = controllers.current.get(op)
    if (ctl) {
      controllers.current.delete(op)
      ctl.abort()
    }
  }
  function reset() {
    for (const op of controllers.current.keys()) cancel(op)
    setJobs({})
  }
  function stop(op) {
    cancel(op)
    job(op, { stopped: true, error: '查询已停止。' })
  }
  function toggle() {
    reset()
    enable(!auto)
  }
  function restore() {
    cancel('activity')
    setLive((old) => ({ ...old, [cm]: undefined }))
    job('activity', { done: true })
  }
  useEffect(() => {
    Object.assign(session, { auto, live, proteins })
  }, [auto, live, proteins])
  useEffect(
    () => () => {
      for (const op of controllers.current.keys()) cancel(op)
    },
    [],
  )
  async function start(op, offset = 0, manual = false) {
    if (!enabled || !row || busy || controllers.current.has(op)) return
    const arg = argsFor(op, row, offset)
    if (!arg) return
    const ctl = new AbortController()
    controllers.current.set(op, ctl)
    job(op, { busy: true, offset })
    const valid = () => controllers.current.get(op) === ctl && !ctl.signal.aborted
    const base = op === 'activity' ? page : extra[op]
    const save = (value) => {
      if (!valid()) return
      if (op === 'activity') setLive((old) => ({ ...old, [cm]: { ...value, key } }))
      else setProteins((old) => ({ ...old, [key]: { ...old[key], [op]: value } }))
    }
    try {
      const result = await fetchPage(request, op, arg, base, ctl.signal, (preview) => {
        if (!valid()) return
        job(op, { busy: true, annotating: true, offset })
        if (!base?.rows?.length && !d?.activity?.rows?.length && op === 'activity') save(preview)
      })
      if (!valid()) return
      if (op === 'identity') {
        if (row.match && (result.status === 'unmatched' || result.status === 'ambiguous')) {
          job(op, { done: true, note: '联网未能唯一核实，已保留原有身份。' })
          return
        }
        const next = { ...reconcile(row, result), checked: true }
        if (row.before) next.before = row.before
        if (row.match && (!next.match || next.match.chembl !== cm || idOf(next.match) !== key)) {
          for (const other of ['activity', ...proteinChannels]) cancel(other)
          setJobs({})
        }
        setBook((b) =>
          b.active !== active || b.rows[active] !== row
            ? b
            : { ...b, rows: b.rows.map((v, i) => (i === active ? next : v)) },
        )
        if (manual && next.match) notify('身份已核对。')
      } else {
        const fallback = op === 'activity' ? data : extra[op]
        if (!offset && fallback?.rows?.length && !result.rows.length) {
          job(op, { done: true, note: '本次未返回记录，已保留原有数据。' })
          return
        }
        save(retainMetadata(result, fallback, op))
      }
      job(op, { done: true })
    } catch (e) {
      if (valid())
        job(op, {
          offset,
          error:
            e.name === 'TypeError' ? '暂时无法连接数据服务，已有结果已保留。' : e.message || '检索暂不可用。',
        })
    } finally {
      if (valid()) controllers.current.delete(op)
    }
  }
  useEffect(() => {
    if (!meta) return
    for (const op of plan({ row, enabled, busy, tab, detail: d, live: page, proteins: proteins[key], jobs }))
      start(op)
  }, [row, active, enabled, busy, tab, d, meta, page, proteins, jobs])
  const looking = enabled && (running('identity') || (needsIdentity(row) && !jobs.identity))
  const waiting = !!(
    enabled &&
    (running('activity') || (cm && !data && !jobs.activity && !m.disputed && !d?.blockEvidence))
  )
  return {
    enabled,
    toggle,
    live,
    proteins,
    data,
    page,
    extra,
    jobs,
    running,
    looking,
    waiting,
    stop,
    reset,
    restore,
    query: (op, offset) => start(op, offset, true),
  }
}
