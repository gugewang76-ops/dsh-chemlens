// node scripts/activity-pack.mjs [--preview]
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { normalizeActivities } from '../src/activity.js'

const w = process.env.CHEMLENS_ACTIVITY_DIR || join(homedir(), 'workspace/dsh-chemlens/activities')
const preview = process.argv.includes('--preview')
const parse = async (f) => JSON.parse(await readFile(f, 'utf8'))
async function partial() {
  const version = 'ChEMBL_37'
  const dir = join(w, version)
  const related = { assay: [], target: [], document: [] }
  const pages = {},
    keys = {}
  for (const name of (await readdir(dir)).sort()) {
    if (!name.endsWith('.json')) continue
    const entry = await parse(join(dir, name))
    const kind = name.split('-')[0]
    if (kind === 'molecule') {
      for (const item of entry.payload.molecules)
        keys[item.molecule_chembl_id] = item.molecule_structures.standard_inchi_key
    }
    if (kind === 'activity') pages[new URL(entry.url).searchParams.get('molecule_chembl_id')] = entry
    if (Object.hasOwn(related, kind)) related[kind].push(...entry.payload[kind + 's'])
  }
  return { version, keys, related, pages }
}
const { version, keys, related, pages } = preview ? await partial() : await parse(join(w, 'selected.json'))
const result = {}
let count = 0,
  docs = 0,
  proteins = 0,
  genes = 0
const all = new Set()
for (const [chembl, entry] of Object.entries(pages)) {
  const { activities, page_meta: meta } = entry.payload
  assert.match(keys[chembl], /^[A-Z]{14}-[A-Z]{10}-[A-Z]$/)
  assert.equal(new URL(entry.url).searchParams.get('molecule_chembl_id'), chembl)
  assert.equal(meta.offset, 0)
  assert.equal(activities.length, Math.min(meta.limit, meta.total_count))
  assert.ok(activities.length)
  const rows = normalizeActivities(chembl, activities, related)
  const partial = rows.length < meta.total_count
  const note =
    (partial
      ? '仅收录 ChEMBL 接口返回的前 ' +
        rows.length +
        ' 条，共 ' +
        meta.total_count +
        ' 条。样本顺序与活性强弱无关。'
      : '收录查询当日该分子的全部 ChEMBL 测量。') + (preview ? '构建预览，部分关联信息未取回。' : '')
  const targets = new Set()
  const assays = new Set()
  for (const row of rows) {
    assert.equal(row.chembl, chembl)
    assert.ok(!all.has(row.id))
    all.add(row.id)
    count++
    if (row.targetId) targets.add(row.targetId)
    if (row.assay) assays.add(row.assay)
    if (row.pmid || row.doi) docs++
    if (row.uniprot) proteins++
    if (row.gene) genes++
  }
  result[chembl] = {
    rows,
    total: meta.total_count,
    partial,
    offset: 0,
    nextOffset: partial ? rows.length : null,
    metadataPartial: preview,
    date: entry.date,
    note,
    version,
    key: keys[chembl],
    url: entry.url,
    sha256: entry.sha256,
  }
  console.log(chembl, rows.length, 'of', meta.total_count, 'targets', targets.size, 'assays', assays.size)
}
assert.equal(Object.keys(result).length, preview ? Object.keys(pages).length : Object.keys(keys).length)
assert.ok(count > 0)
if (!preview) {
  assert.ok(result.CHEMBL50.rows.some((r) => r.gene && r.pmid && r.uniprot))
  assert.ok(result.CHEMBL50.rows.some((r) => r.confidence != null))
}
const body = JSON.stringify(result) + '\n'
const out = preview ? join(w, 'preview.json') : new URL('../data/activities.json', import.meta.url)
await writeFile(out, body)
console.log({
  count,
  docs,
  proteins,
  genes,
  bytes: Buffer.byteLength(body),
  sha256: createHash('sha256').update(body).digest('hex'),
})
