import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { strFromU8, unzipSync } from 'fflate'
import {
  evidenceKind,
  proteinRecords,
  groupProteins,
  primarySource,
  proteinCitations,
  sourceTags,
} from '../src/proteins.js'
import { fetchStructures } from '../src/structures.js'
import { fetchMechanisms } from '../src/activity.js'
import { matched } from '../src/engine.js'
import { retainMetadata } from '../src/lookup-plan.js'
import { report } from '../src/report.js'
import { paperFrom, samePaper } from '../src/literature.js'

const read = (name) => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'))
const { molecule: m, activity, binding } = read('reference')[0]
const { key, chembl: cm } = m
const structures = read('structure-snapshots')[key]
const extra = { binding, structures }
const checked = proteinRecords(cm, activity.rows, extra, key)
const example = checked.find((r) => r.kind === 'inhibition')
const pdb = checked.find((r) => r.pdb === '8IBU')
test('红霉素 · PDB 接触链、论文、UniProt 与单蛋白测量分列，独立去重', () => {
  assert.equal(pdb.gene, 'MLNR')
  assert.equal(pdb.uniprot, 'O43193')
  assert.equal(pdb.chain, 'R')
  assert.equal(pdb.kind, 'structure')
  assert.equal(primarySource(pdb).url, 'https://pubmed.ncbi.nlm.nih.gov/36921049/')
  assert.equal(pdb.doi, '10.1126/sciadv.ade9020')
  assert.equal(groupProteins(checked, { q: 'MLNR' })[0].uniprot, pdb.uniprot)
  assert.equal(groupProteins(checked, { q: '36921049' })[0].rows[0].pdb, '8IBU')
  assert.equal(groupProteins(checked, { q: '8ibu', organism: 'Homo sapiens', kind: 'affinity' }).length, 0)
  assert.equal(groupProteins(checked, { q: '8ibu', organism: 'Homo sapiens', kind: 'structure' }).length, 1)
  assert.equal(checked.filter((r) => r.kind === 'inhibition').length, 3)
  assert.equal(proteinRecords(cm, [...activity.rows, ...binding.rows], extra, key).length, checked.length)
  assert.equal(proteinRecords(undefined, [], { structures }, key).length, structures.rows.length)
  assert.equal(proteinRecords(cm, [], extra, 'SUBDBMMJDZJVOS-UHFFFAOYSA-N').length, 0)
  assert.equal(proteinRecords('CHEMBL1', binding.rows, {}, key).length, 0)
})
test('证据门槛 · 复合物、低归属评分、上下限、无效值、阴性、重复、异构体及其他分子排除', () => {
  assert.equal(evidenceKind(example, cm), 'inhibition')
  assert.equal(evidenceKind({ ...example, standardType: 'Ki' }, cm), 'affinity')
  assert.equal(evidenceKind({ ...example, standardType: 'Kd' }, cm), 'affinity')
  for (const diff of [
    { targetType: 'PROTEIN COMPLEX' },
    { confidence: 8 },
    { assayType: 'F' },
    { standardType: 'EC50' },
    { value: '0' },
    { unit: '%' },
    { upperValue: '80' },
    { relation: '<' },
    { relation: '>' },
    { duplicate: true },
    { comment: 'Not active' },
    { validity: 'Outside typical range' },
    { uniprot: '' },
    { componentAccessions: ['O43193', 'P12345'] },
    { mutation: 'multiple' },
    { variantAccession: 'P12345' },
    { chembl: 'CHEMBL1' },
    { direct: false, mechanismId: '1', mechanism: 'QA' },
  ]) {
    assert.equal(evidenceKind({ ...example, ...diff }, cm), null, JSON.stringify(diff))
  }
  const variant = { ...example, id: '120003', mutation: 'QA variant' }
  assert.equal(groupProteins(proteinRecords(cm, [variant, example])).length, 2)
  assert.equal(
    proteinRecords(cm, [example], { binding: { rows: [{ ...example, comment: 'Inactive' }] } }).length,
    0,
  )
  assert.match(primarySource({ assay: 'CHEMBL1' }).url, /assay\/CHEMBL1$/)
  assert.match(primarySource({ doc: 'CHEMBL1' }).url, /document\/CHEMBL1$/)
  assert.deepEqual(proteinCitations({ pmid: '1', pmids: ['1', '2', 'x'] }), ['pmid:1', 'pmid:2'])
})
test('结构来源 · 只采用正确配体及明确接触链，未标主要文献时保留原始 PDB', async () => {
  const mock =
    (wrong = false, ambiguous = false) =>
    async (url) => {
      if (url.includes('search.rcsb.org')) {
        const q = JSON.parse(new URL(url).searchParams.get('json'))
        assert.equal(q.query.parameters.value, key)
        assert.equal(q.query.parameters.operator, 'exact_match')
        return { result_type: 'mol_definition', result_set: [{ identifier: 'ERY' }], total_count: 1 }
      }
      if (url.includes('summary/ERY'))
        return { ERY: [{ inchi_key: wrong ? 'OTHER' : key, release_status: 'REL' }] }
      if (url.includes('graph-api/compound/uniprot/'))
        return {
          ERY: [
            {
              uniprot_id: 'O43193',
              name: 'Motilin receptor',
              organism: { scientific_name: 'Homo sapiens' },
              interacting_chains: [
                { pdb_id: '8ibu', auth_asym_id: 'R' },
                { pdb_id: '8ibu', auth_asym_id: 'R' },
              ],
            },
            { uniprot_id: 'P12345', name: 'No contacts', interacting_chains: [] },
          ],
        }
      if (url.includes('publications/'))
        return {
          '8ibu': [
            {
              pubmed_id: 36921049,
              doi: pdb.doi,
              title: 'Evidence title',
              journal_info: { ISO_abbreviation: 'Sci Adv', year: 2023 },
            },
            ...(ambiguous ? [{ pubmed_id: 1 }] : []),
          ],
        }
      if (url.includes('rest.uniprot.org'))
        return { results: [{ primaryAccession: 'O43193', genes: [{ geneName: { value: 'MLNR' } }] }] }
      throw Error('unexpected ' + url)
    }
  const { rows } = await fetchStructures(key, { fetcher: mock() })
  assert.equal(rows.length, 1)
  const [r] = rows
  assert.deepEqual(
    [r.gene, r.uniprot, r.chain, r.pmid, r.year, r.paper, r.journal],
    ['MLNR', 'O43193', 'R', '36921049', 2023, 'Evidence title', 'Sci Adv'],
  )
  const other = await fetchStructures(key, { fetcher: mock(false, true) })
  assert.equal(other.rows[0].pmid, undefined)
  assert.equal(primarySource(other.rows[0]).url, 'https://www.rcsb.org/structure/8IBU')
  await assert.rejects(fetchStructures(key, { fetcher: mock(true) }), /核实/)
  await assert.rejects(fetchStructures(key.slice(0, 14)), /完整/)
})
test('作用机制 · 排除间接、复合靶点和跨分子记录，只展示有出处的直接注释', async () => {
  const mock =
    (id = cm) =>
    async (url) => {
      const entry = {
        molecule_chembl_id: id,
        target_chembl_id: 'CHEMBL22',
        mechanism_of_action: 'Example',
        mec_id: 77,
        direct_interaction: 1,
        mechanism_refs: [
          { ref_type: 'PubMed', ref_id: '123' },
          { ref_type: 'Other', ref_id: '999' },
        ],
      }
      if (url.includes('mechanism.json'))
        return Response.json({
          mechanisms: [
            entry,
            { ...entry, mec_id: 78, direct_interaction: 0 },
            { ...entry, mec_id: 79, target_chembl_id: 'CHEMBL33' },
          ],
        })
      if (url.includes('target.json'))
        return Response.json({
          targets: [
            {
              target_chembl_id: 'CHEMBL22',
              pref_name: 'Example',
              target_type: 'SINGLE PROTEIN',
              target_components: [{ component_type: 'PROTEIN', accession: 'P12345' }],
            },
            { target_chembl_id: 'CHEMBL33', target_type: 'PROTEIN COMPLEX' },
          ],
        })
      throw Error('unexpected ' + url)
    }
  const result = await fetchMechanisms(cm, { fetcher: mock() })
  assert.equal(result.rows.length, 1)
  const [r] = result.rows
  assert.deepEqual(sourceTags(r), ['123'])
  assert.equal(evidenceKind(r, cm), 'mechanism')
  assert.equal(r.mechanismId, '77')
  await assert.rejects(fetchMechanisms(cm, { fetcher: mock('CHEMBL1234') }), /不匹配/)
})
test('机制来源 · 超时后自动重试一次，用户取消或服务限流时不重试', async () => {
  let count = 0
  const fetcher = async (_url, { signal }) => {
    if (++count === 1)
      return new Promise((_, reject) =>
        signal.addEventListener('abort', () => reject(Error('timeout')), { once: true }),
      )
    return Response.json({ mechanisms: [] })
  }
  const res = await fetchMechanisms(cm, { fetcher, timeoutMs: 55 })
  assert.equal(count, 2)
  assert.deepEqual(res.rows, [])
  const controller = new AbortController()
  controller.abort()
  await assert.rejects(
    fetchMechanisms(cm, { fetcher, signal: controller.signal }),
    (e) => e.name === 'AbortError',
  )
  assert.equal(count, 2)
  await assert.rejects(
    fetchMechanisms(cm, {
      fetcher: async () => {
        count++
        return new Response('', { status: 429 })
      },
    }),
    /过于频繁/,
  )
  assert.equal(count, 3)
})
test('书目信息只补回同一来源，缺失来源时不虚构标题', () => {
  const copy = { ...pdb, pmid: '', gene: '', doi: '', paper: undefined }
  const saved = { ...pdb, paper: 'Example' }
  const page = (r) => retainMetadata({ rows: [r], partial: true }, { rows: [saved] }, 'structures')
  assert.equal(page(copy).rows[0].paper, 'Example')
  assert.equal(page(copy).rows[0].pmid, pdb.pmid)
  assert.equal(page({ ...copy, chain: 'X' }).rows[0].paper, undefined)
  assert.equal(page({ ...copy, pmid: '1' }).rows[0].paper, undefined)
  assert.equal(samePaper(pdb, { pubmed_id: pdb.pmid, doi: pdb.doi }), true)
  assert.equal(samePaper(pdb, { pubmed_id: '2', doi: pdb.doi }), false)
  assert.deepEqual(paperFrom({ title: 'To be published' }), {})
  assert.equal(groupProteins([saved], { q: 'example' }).length, 1)
})
test('Excel 互作蛋白 · 来源超链接可追溯，冲突结构不能继承证据', () => {
  const row = matched(1, m.zh, 'name', [m], '')
  const exportBook = (a) =>
    unzipSync(report({ rows: [row], activities: { [cm]: a }, proteins: { [key]: extra } }))
  const file = exportBook(activity)
  assert.match(strFromU8(file['xl/workbook.xml']), /08 互作蛋白/)
  const rels = strFromU8(file['xl/worksheets/_rels/sheet8.xml.rels'])
  for (const sub of [
    'rcsb.org/structure/8IBU',
    'uniprot.org/uniprotkb/O43193',
    'pubmed.ncbi.nlm.nih.gov/36921049',
    'doi.org/10.1126/sciadv.ade9020',
  ])
    assert.ok(rels.includes(sub), sub)
  const bad = exportBook({ ...activity, key: 'SUBDBMMJDZJVOS-UHFFFAOYSA-N' })
  assert.doesNotMatch(strFromU8(bad['xl/worksheets/sheet8.xml']), /8IBU|O43193/)
})
