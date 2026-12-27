import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const load = async (file) => readFile(new URL('../data/' + file, import.meta.url))
const compounds = JSON.parse(await load('compounds.json'))
const bytes = await load('activities.json')
const activities = JSON.parse(bytes)
const keys = new Map()
for (const c of compounds) {
  if (!c.chembl) continue
  if (Object.hasOwn(activities, c.chembl)) {
    assert.equal(c.key, activities[c.chembl].key, c.chembl + ' identity mismatch')
    keys.set(c.chembl, c)
  }
}
const ids = new Set(),
  targets = new Set(),
  assays = new Set(),
  docs = new Set()
const unique = (xs) => new Set(xs.filter(Boolean)).size
const overview = []
let hasGene = 0,
  hasPaper = 0,
  hasUniprot = 0,
  hasConfidence = 0
for (const [chembl, p] of Object.entries(activities)) {
  assert.ok(keys.has(chembl), chembl + ' missing identity')
  assert.equal(p.version, 'ChEMBL_37')
  assert.equal(p.metadataPartial, false)
  assert.equal(p.partial, p.rows.length < p.total)
  assert.equal(p.nextOffset, p.partial ? p.rows.length : null)
  assert.equal(p.offset, 0)
  assert.ok(Number.isFinite(Date.parse(p.date)))
  assert.match(p.sha256, /^[a-f0-9]{64}$/)
  const url = new URL(p.url)
  assert.equal(url.origin, 'https://www.ebi.ac.uk')
  assert.equal(url.searchParams.get('molecule_chembl_id'), chembl)
  assert.equal(p.rows.length, Math.min(p.total, Number(url.searchParams.get('limit'))))
  let last = 0
  for (const r of p.rows) {
    assert.equal(chembl, r.chembl)
    assert.equal(r.source, 'ChEMBL')
    assert.ok(!ids.has(r.id) && Number(r.id) > last, 'duplicate or unordered ' + r.id)
    last = Number(r.id)
    ids.add(r.id)
    if (r.targetId) targets.add(r.targetId)
    if (r.doc) docs.add(r.doc)
    if (r.assay) assays.add(r.assay)
    if (r.confidence != null) hasConfidence++
    if (r.gene) hasGene++
    if (r.pmid || r.doi) hasPaper++
    if (r.uniprot) hasUniprot++
    if (r.uniprot || r.gene) assert.equal(r.targetType, 'SINGLE PROTEIN')
  }
  overview.push({
    chembl,
    name: keys.get(chembl).zh,
    rows: p.rows.length,
    total: p.total,
    targets: unique(p.rows.map((r) => r.targetId)),
    assays: unique(p.rows.map((r) => r.assay)),
    docs: unique(p.rows.map((r) => r.doc)),
  })
}
const sample = activities.CHEMBL50.rows.find((r) => r.id === '59656')
assert.deepEqual(
  [sample.assay, sample.doc, sample.pmid, sample.rawValue, sample.rawUnit, sample.value, sample.unit],
  ['CHEMBL647989', 'CHEMBL1132271', '10354396', '32.87', 'uM', '32870.0', 'nM'],
)
assert.equal(keys.size, 19)
assert.ok(hasGene > 0 && hasUniprot > 0 && hasConfidence > 0)
console.log(
  JSON.stringify(
    {
      molecules: keys.size,
      measurements: ids.size,
      targets: targets.size,
      assays: assays.size,
      documents: docs.size,
      hasGene,
      hasUniprot,
      hasPaper,
      hasConfidence,
      sha256: createHash('sha256').update(bytes).digest('hex'),
      overview,
    },
    null,
    2,
  ),
)
