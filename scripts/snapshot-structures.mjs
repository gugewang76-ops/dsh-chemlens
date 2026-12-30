import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { fetchStructures } from '../src/structures.js'
const dir = process.env.CL_PROTEIN_CACHE || join(homedir(), 'workspace/dsh-chemlens/work/0.2.0/structures')
mkdirSync(dir, { recursive: true })
const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
const a = read('data/activities.json')
const keys = ['ULGZDMOVFRHVEP-RWJQBGPGSA-N', ...Object.values(a).map((s) => s.key)]
const pack = process.argv.includes('--pack')
const snapshots = {}
for (const key of keys) {
  const file = join(dir, key + '.json')
  if (!pack && (!existsSync(file) || read(file).partial)) {
    try {
      const result = await fetchStructures(key, { signal: AbortSignal.timeout(55000) })
      if (!existsSync(file) || result.rows.length >= read(file).rows.length)
        writeFileSync(file, JSON.stringify(result) + '\n')
      console.log(key, result.rows.length, result.note)
    } catch (e) {
      console.warn(key, e.message)
    }
  }
  if (existsSync(file)) {
    const s = read(file)
    if (s.key !== key || s.rows.some((r) => r.key !== key)) throw Error('Structure mismatch')
    if (s.rows.length) snapshots[key] = { ...s, fromCache: true }
  }
}
if (pack) writeFileSync('data/structure-snapshots.json', JSON.stringify(snapshots) + '\n')
