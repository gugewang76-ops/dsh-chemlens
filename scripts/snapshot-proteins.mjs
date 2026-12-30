import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { fetchActivities, fetchMechanisms } from '../src/activity.js'
import { proteinRecords } from '../src/proteins.js'
const dir = process.env.CL_PROTEIN_CACHE || join(homedir(), 'workspace/dsh-chemlens/work/0.2.0/proteins')
mkdirSync(dir, { recursive: true })
const read = (file) => JSON.parse(readFileSync(file, 'utf8'))
const seeds = read('data/activities.json')
const ids = ['CHEMBL532', ...Object.keys(seeds)]
const keyFor = (id) => (id === 'CHEMBL532' ? 'ULGZDMOVFRHVEP-RWJQBGPGSA-N' : seeds[id].key)
const kinds = ['binding', 'mechanisms']
const path = (id, k) => join(dir, id + '-' + k + '.json')
const save = (f, x) => writeFileSync(f, JSON.stringify(x) + '\n')
if (process.argv.includes('--pack')) {
  const out = {}
  for (const id of ids)
    for (const k of kinds) {
      const file = path(id, k)
      if (!existsSync(file)) continue
      const x = read(file)
      if (x.key !== keyFor(id) || x.rows.some((r) => r.chembl !== id)) throw Error('Structure mismatch ' + id)
      const rows = proteinRecords(id, x.rows)
      if (!rows.length) continue
      out[id] ??= { key: keyFor(id) }
      out[id][k] = { ...x, rows, read: x.rows.length, fromCache: true }
      console.log(id, k, rows.length, x.rows.length, x.metadataPartial)
    }
  save('data/protein-snapshots.json', out)
} else {
  const tasks = Array.from(kinds).flatMap((k) => ids.map((id) => ({ id, k })))
  async function run() {
    while (tasks.length) {
      const { id, k } = tasks.shift()
      const file = path(id, k)
      if (existsSync(file) && !read(file).metadataPartial) continue
      try {
        const x = await (k === 'binding'
          ? fetchActivities(id, { binding: true, limit: 100, timeoutMs: 48000 })
          : fetchMechanisms(id, { timeoutMs: 36000 }))
        if (
          !existsSync(file) ||
          proteinRecords(id, x.rows).length >= proteinRecords(id, read(file).rows).length
        )
          save(file, { ...x, key: keyFor(id) })
        console.log(id, k, x.rows.length, proteinRecords(id, x.rows).length, x.metadataPartial)
      } catch (e) {
        console.warn(id, k, e.message)
      }
      await new Promise((r) => setTimeout(r, 1200))
    }
  }
  await Promise.all([run(), run()])
}
