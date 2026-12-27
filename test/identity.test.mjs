import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import init from '@rdkit/rdkit'
import { createIndex, selected, validCas, stats, keyRE } from '../src/engine.js'
import { structure } from '../src/chemistry.js'
import { filterRows, targets, evidenceStats, pointValue, measure, combinePages } from '../src/evidence.js'
import { onlineIdentity, reconcile, crossref } from '../src/online.js'
const raw = readFileSync('data/compounds.json')
const molecules = JSON.parse(raw)
const meta = JSON.parse(readFileSync('data/identity-meta.json'))
const activities = JSON.parse(readFileSync('data/activities.json'))
const rd = await init()
const db = createIndex(molecules, () => rd)
const look = (input, kind) => db.lookup({ row: 1, input, kind })
const quercetin = molecules.find((x) => x.cid === 5280343)
const key = quercetin.key
test('offline identifiers and source integrity', () => {
  assert.equal(meta.sha256, createHash('sha256').update(raw).digest('hex'))
  assert.equal(molecules.length, meta.count)
  for (const k of ['cid', 'key']) assert.equal(new Set(molecules.map((x) => x[k])).size, molecules.length)
  for (const m of molecules) {
    assert(keyRE.test(m.key))
    if (m.cas) assert(validCas(m.cas))
    if (m.parent) assert.equal(db.find('key', m.parent).length, 1)
  }
  for (const [cm, a] of Object.entries(activities)) {
    const ms = db.find('chembl', cm)
    assert.equal(ms.length, 1)
    assert.equal(ms[0].key, a.key)
    assert(a.rows.every((r) => r.chembl === cm))
    assert.equal(new Set(a.rows.map((r) => r.id)).size, a.rows.length)
    assert.equal(a.partial, a.rows.length < a.total)
  }
})
test('name, CAS, aliases, structure and cross-references resolve to same compound', async () => {
  const inputs = [
    '槲皮素',
    'Quercetin',
    '栎精',
    '117-39-5',
    '5280343',
    'CID:5280343',
    'CHEMBL50',
    'CHEBI:16243',
    key,
    quercetin.smiles,
    quercetin.altSmiles,
    quercetin.inchi,
    '槲皮素 | 117-39-5',
  ]
  const rows = await db.resolve(inputs.map((input, i) => ({ row: i + 1, input })))
  assert(rows.every((r) => r.match?.key === key && r.status === 'confirmed'))
  assert.equal(stats(rows).duplicates, inputs.length - 1)
  assert.equal((await look('50', 'chembl')).match.key, key)
  assert.equal((await look('16243', 'chebi')).match.key, key)
})
test('ambiguous CAS, wrong checksum, conflicting structure and unknown inputs stay separate', async () => {
  const multi = molecules.find((m) => m.cas && db.find('cas', m.cas).length > 1)
  for (const [q, s] of [
    ['儿茶素', 'ambiguous'],
    [multi.cas, 'ambiguous'],
    ['50-99-7', 'ambiguous'],
    ['117-39-0', 'invalid'],
    ['槲皮素 | 50-78-2', 'conflict'],
    ['CL-未收录', 'unmatched'],
    ['槲皮素 | CL-未收录', 'unmatched'],
  ]) {
    const row = await look(q)
    assert.equal(row.status, s, q)
    assert.equal(row.match, null)
    assert.deepEqual(selected([row], activities), {})
  }
  assert.equal((await look(key.slice(0, 14), 'key')).status, 'invalid')
  assert.equal((await look('CCO trailing-name', 'smiles')).status, 'invalid')
})
test('different forms are identified independently and no activity is inherited', async () => {
  const a = await look('槲皮素二水合物')
  assert.equal(a.status, 'related')
  assert.equal(a.match.cid, 5284452)
  assert.equal(a.match.parent, key)
  assert.notEqual(a.match.key, key)
  assert(db.related(quercetin).some((t) => t.cid === a.match.cid))
  assert(!selected([a], activities).CHEMBL50)
  assert.notEqual((await look('二甲双胍')).match.key, (await look('盐酸二甲双胍')).match.key)
})
test('RDKit validates original SMILES stereochemistry; drawing and calculations are local', async () => {
  const x = structure(rd, 'C[C@H](O)C(=O)O', true),
    y = structure(rd, 'C[C@@H](O)C(=O)O')
  assert.notEqual(x.key, y.key)
  assert.match(x.svg, /class='bond-/)
  assert(x.mass > 90 && x.mass < 91)
  for (const m of molecules.filter((m) => activities[m.chembl]))
    assert.equal(structure(rd, m.smiles, true).key, m.key)
})
test('SDF structure cannot be overridden by a conflicting ID', async () => {
  const m = rd.get_mol(quercetin.smiles)
  const molblock = m.get_molblock()
  m.delete()
  const r = await db.lookup({ row: 3, input: '2244', kind: 'cid', molblock })
  assert.equal(r.status, 'conflict')
  assert(!r.match)
  const valid = await db.lookup({ row: 3, input: '5280343', kind: 'cid', molblock })
  assert.equal(valid.match.key, key)
})
test('evidence types, censored values, duplicate and flagged records', () => {
  const rows = activities.CHEMBL50.rows
  assert.deepEqual(evidenceStats(rows), { records: 240, targets: 97, assays: 223, docs: 70 })
  assert.equal(targets(rows).filter((t) => t.type === 'SINGLE PROTEIN').length, 49)
  assert.equal(filterRows(rows, { q: '10354396' })[0].id, '59656')
  const x = { standardType: 'IC50', relation: '>', unit: 'µM', value: '10' }
  assert.equal(measure(x), 'IC50 > 10 µM')
  assert.equal(pointValue(x), null)
  assert.equal(pointValue({ ...x, relation: '=' }), 10000)
  for (const more of [
    { upperValue: 20 },
    { validity: 'Outside typical range' },
    { duplicate: true },
    { unit: 'mg/L' },
    { value: 0 },
  ])
    assert.equal(pointValue({ ...x, relation: '=', ...more }), null)
})
test('exact UniChem keys, duplicate IDs, multi-name hits and wrong-key responses', async () => {
  const get = async () => ({
    compounds: [{ standardInchiKey: key, sources: [{ shortName: 'chembl', compoundId: 'CHEMBL50' }] }],
  })
  assert.equal((await crossref(key, get)).chembl, 'CHEMBL50')
  await assert.rejects(() => crossref(molecules.find((m) => m.key !== key).key, get))
  const remote = await onlineIdentity({ input: 'Compound' }, null, async (url) =>
    url.includes('/cids/')
      ? { IdentifierList: { CID: [1, 2] } }
      : {
          PropertyTable: {
            Properties: [
              { CID: 1, InChIKey: key },
              { CID: 2, InChIKey: molecules.find((m) => m.key !== key).key },
            ],
          },
        },
  )
  assert.equal(remote.status, 'ambiguous')
  assert(!remote.match)
  const conflict = reconcile(await look('槲皮素'), await look('咖啡因'))
  assert.equal(conflict.status, 'conflict')
  assert(!conflict.match)
  await assert.rejects(
    () =>
      onlineIdentity({ input: 'CCO', kind: 'smiles' }, null, () => {
        throw Error('sent')
      }),
    /本地/,
  )
})
test('a changed live page cannot silently change the results', () => {
  const a = { rows: [{ id: '1', chembl: 'CHEMBL50' }], offset: 0, total: 2, nextOffset: 1 }
  const b = { rows: [{ id: '2', chembl: 'CHEMBL50' }], offset: 1, total: 2, nextOffset: null }
  assert.equal(combinePages(a, b).rows.length, 2)
  for (const extra of [{ offset: 10 }, { total: 3 }, { rows: a.rows }])
    assert.throws(() => combinePages(a, { ...b, ...extra }))
})
