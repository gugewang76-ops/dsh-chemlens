import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
const data = process.argv[2]
if (!data) throw Error('Provide a directory with the reference API responses')
const checksums = {}
function read(name) {
  const raw = readFileSync(resolve(data, name + '.json'))
  checksums[name] = createHash('sha256').update(raw).digest('hex')
  return JSON.parse(raw)
}
const record = read('live-identity').match
const { live, ...molecule } = record
const activity = read('initial-activity')
const binding = read('initial-binding')
const docs = read('extra-documents')
assert.equal(record.key, 'ULGZDMOVFRHVEP-RWJQBGPGSA-N')
assert.equal(record.chembl, 'CHEMBL532')
assert.equal(record.cid, 12560)
for (const group of [activity, binding]) {
  assert.ok(group.rows.length > 0 && group.rows.every((r) => r.chembl === record.chembl))
  assert.equal(new Set(group.rows.map((r) => r.id)).size, group.rows.length)
  group.key = record.key
  group.fromCache = true
  group.version = 'ChEMBL · ' + group.date.slice(0, 10)
  group.url =
    'https://www.ebi.ac.uk/chembl/api/data/activity.json?molecule_chembl_id=' +
    record.chembl +
    '&limit=100&offset=0&order_by=activity_id' +
    (group === binding ? '&assay_type=B&standard_type__in=Ki,Kd,IC50&standard_relation=%3D' : '')
}
for (const row of binding.rows) {
  const doc = docs.reply.documents.find((x) => x.document_chembl_id === row.doc)
  assert(doc)
  if (doc.pubmed_id) row.pmid = String(doc.pubmed_id)
  if (doc.doi) row.doi = doc.doi
  row.year = doc.year
}
binding.metadataPartial = false
binding.note = ''
molecule.source += ' · 本地备份'
molecule.refresh = true
activity.refresh = true
writeFileSync('data/reference.json', JSON.stringify([{ molecule, activity, binding, checksums }]) + '\n')
