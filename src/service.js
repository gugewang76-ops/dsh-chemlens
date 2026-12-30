import { gunzipSync, strFromU8 } from 'fflate'
import { createIndex, selected, stats } from './engine.js'
import { sourceNames } from './evidence.js'
import { structure } from './chemistry.js'
import { inspectTable, readTable } from './table.js'
import { template, report, csv } from './report.js'
import init from '@rdkit/rdkit'
const unpack = (v) =>
  gunzipSync(
    Uint8Array.fromBase64 ? Uint8Array.fromBase64(v) : Uint8Array.from(atob(v), (c) => c.charCodeAt(0)),
  )
export function openDb(payload) {
  const { molecules, activities, proteins = {}, date } = JSON.parse(strFromU8(unpack(payload.data)))
  let ready
  function rdkit() {
    return (ready ??= WebAssembly.compile(unpack(payload.wasm))
      .then((module) =>
        init({
          instantiateWasm(imports, accept) {
            accept(new WebAssembly.Instance(module, imports))
          },
          printErr: () => {},
        }),
      )
      .catch(() => {
        throw Error('RDKit 模块加载失败，请在支持 WebAssembly 的新版浏览器打开。')
      }))
  }
  const index = createIndex(molecules, rdkit)
  const meta = {
    version: '0.2.0',
    date,
    sources: sourceNames,
    size: molecules.length,
    activitySize: Object.values(activities).reduce((sum, a) => sum + a.rows.length, 0),
    activityMolecules: Object.keys(activities).length,
    zhCount: molecules.filter((m) => m.zh).length,
  }
  const resolve = async (rows) => ({ rows: await index.resolve(rows) })
  const makeReport = (rows, live = {}, info = {}, format = 'xlsx', onlineProteins = {}) => {
    const byKey = {}
    for (const r of rows)
      if (r.match?.key) {
        const k = r.match.key
        byKey[k] = { ...proteins[k], ...onlineProteins[k] }
      }
    const result = { rows, activities: selected(rows, { ...activities, ...live }), proteins: byKey }
    return (format === 'csv' ? csv : report)(result, meta, info)
  }
  async function task(op, x = {}) {
    switch (op) {
      case 'meta':
        return meta
      case 'suggest':
        return index.suggest(x.q)
      case 'lookup':
        return resolve(x.rows)
      case 'inspect':
        return inspectTable(x.bytes, x.options)
      case 'batch': {
        const t = readTable(x.bytes, x.options)
        const { rows } = await resolve(t.rows)
        return { rows, info: { file: x.file, sheet: t.sheet, idColumn: t.idColumn } }
      }
      case 'detail': {
        const m = x.m
        let structureData,
          problem,
          blockEvidence = false
        if (m.smiles) {
          try {
            structureData = structure(await rdkit(), m.smiles, true)
            if (m.key && m.key !== structureData.key) {
              blockEvidence = true
              throw Error('渲染结构与数据库标识不一致，请核对来源。')
            }
          } catch (e) {
            problem = e.message || '无法绘制该结构。'
            structureData = null
          }
        }
        const related = index.related(m)
        const a = activities[m.chembl]
        const activity = a?.key === m.key ? a : undefined
        return {
          structureData,
          problem,
          blockEvidence,
          related,
          activity: blockEvidence ? undefined : activity,
          proteins: blockEvidence ? undefined : proteins[m.key],
        }
      }
      case 'report':
        return makeReport(x.rows, x.live, x.info, x.format, x.proteins)
      case 'template':
        return template()
      default:
        throw Error('未知本地操作')
    }
  }
  return { index, meta, activities, proteins, task, makeReport, stats }
}
