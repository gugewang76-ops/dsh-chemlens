import test from 'node:test'
import assert from 'node:assert/strict'
import { fetchActivities, normalizeActivities } from '../src/activity.js'

// Protocol fixtures only. These do not represent published measurements.
const sample = {
  activity_id: 71,
  molecule_chembl_id: 'CHEMBL50',
  parent_molecule_chembl_id: 'CHEMBL99',
  target_chembl_id: 'CHEMBL1',
  assay_chembl_id: 'CHEMBL2',
  document_chembl_id: 'CHEMBL3',
  target_pref_name: 'sample',
  target_organism: 'Species 1',
  assay_type: 'B',
  standard_type: 'IC50',
  standard_value: '10000.0',
  standard_relation: '>',
  standard_units: 'nM',
  type: 'IC50',
  value: '10.0',
  relation: '>',
  units: 'uM',
  pchembl_value: null,
  potential_duplicate: 1,
  data_validity_comment: 'Outside typical range',
}
const meta = {
  assay: [
    {
      assay_chembl_id: 'CHEMBL2',
      confidence_score: 0,
      assay_organism: 'Species 2',
      assay_cell_type: 'Test cells',
    },
  ],
  document: [{ document_chembl_id: 'CHEMBL3', pubmed_id: 1, doi: '10.1000/test', year: 2020 }],
  target: [
    {
      target_chembl_id: 'CHEMBL1',
      target_type: 'SINGLE PROTEIN',
      target_components: [
        {
          component_type: 'PROTEIN',
          accession: 'P00001',
          target_component_synonyms: [{ syn_type: 'GENE_SYMBOL', component_synonym: 'TEST' }],
        },
      ],
    },
  ],
}
const resp = (body) => ({ ok: true, json: async () => body })
const page = (activities, total_count = activities.length, offset = 0) =>
  resp({ activities, page_meta: { total_count, offset, next: 'https://example.org/do-not-follow' } })
const mapped = async (url) => {
  const kind = new URL(url).pathname.split('/').pop().split('.')[0]
  if (kind === 'activity') return page([sample])
  return resp({ [kind + 's']: meta[kind] })
}
const mini = { activity_id: 1, molecule_chembl_id: 'CHEMBL50' }

test('Preserve censored values, original strings, zero scores and source links', async () => {
  const result = await fetchActivities(' chembl50 ', { fetcher: mapped })
  assert.equal(result.partial, false)
  assert.equal(result.metadataPartial, false)
  const [r] = result.rows
  assert.deepEqual(
    [r.relation, r.value, r.unit, r.rawRelation, r.rawValue, r.rawUnit, r.pchembl],
    ['>', '10000.0', 'nM', '>', '10.0', 'uM', ''],
  )
  assert.equal(r.confidence, 0)
  assert.equal(r.duplicate, true)
  assert.equal(r.validity, 'Outside typical range')
  assert.equal(r.chembl, 'CHEMBL50')
  assert.deepEqual(
    [r.uniprot, r.gene, r.organism, r.assayOrganism, r.cell],
    ['P00001', 'TEST', 'Species 1', 'Species 2', 'Test cells'],
  )
  assert.deepEqual([r.pmid, r.doi, r.year], ['1', '10.1000/test', 2020])
})

test('No inferred potency, activity, single gene or parent attribution', () => {
  const target = [{ ...meta.target[0], target_type: 'PROTEIN COMPLEX' }]
  const [r] = normalizeActivities('CHEMBL50', [sample], { ...meta, target })
  assert.deepEqual([r.uniprot, r.gene, r.actionType, r.pchembl], ['', '', '', ''])
  assert.deepEqual(r.componentAccessions, ['P00001'])
  const [zero] = normalizeActivities('CHEMBL50', [
    { ...mini, value: 0, upper_value: 5, activity_comment: 'Inconclusive' },
  ])
  assert.deepEqual(
    [zero.value, zero.rawValue, zero.rawUpperValue, zero.comment],
    ['', '0', '5', 'Inconclusive'],
  )
  assert.equal(zero.confidence, null)
})

test('Validate exact molecule ID, paging controls and stable IDs before joining', async () => {
  let calls = 0
  for (const q of ['CHEMBL50?offset=99', 'https://example.org/', '50', 'CHEMBL0', '', 'CID:50'])
    await assert.rejects(
      fetchActivities(q, {
        fetcher: () => {
          calls++
        },
      }),
      /分子编号/,
    )
  for (const range of [{ limit: 0 }, { limit: 501 }, { offset: -1 }, { limit: 1.5 }, { timeoutMs: 0 }])
    await assert.rejects(
      fetchActivities('CHEMBL50', {
        ...range,
        fetcher: () => {
          calls++
        },
      }),
      RangeError,
    )
  assert.equal(calls, 0)
  const other = { ...mini, molecule_chembl_id: 'CHEMBL8', parent_molecule_chembl_id: 'CHEMBL50' }
  await assert.rejects(fetchActivities('CHEMBL50', { fetcher: () => page([other]) }), /不符/)
  await assert.rejects(fetchActivities('CHEMBL50', { fetcher: () => page([mini, mini]) }), /重复/)
  await assert.rejects(fetchActivities('CHEMBL50', { fetcher: () => page([mini], 1, 1) }), /分页/)
  await assert.rejects(fetchActivities('CHEMBL50', { fetcher: () => page([], 1) }), /分页/)
  assert.throws(() => normalizeActivities('CHEMBL50', [other]), /不一致/)
})

test('Bounded exact pagination ignores arbitrary server-supplied links', async () => {
  const calls = []
  const fetcher = async (url, init) => {
    calls.push(url)
    assert.equal(init.credentials, 'omit')
    assert.equal(init.redirect, 'error')
    const u = new URL(url)
    assert.equal(u.origin, 'https://www.ebi.ac.uk')
    assert.equal(u.searchParams.get('molecule_chembl_id'), 'CHEMBL50')
    assert.equal(u.searchParams.get('order_by'), 'activity_id')
    const offset = Number(u.searchParams.get('offset'))
    const n = Math.min(Number(u.searchParams.get('limit')), 60)
    return page(
      Array.from({ length: n }, (_, i) => ({ ...mini, activity_id: offset + i + 1 })),
      200,
      offset,
    )
  }
  const result = await fetchActivities('CHEMBL50', { limit: 101, offset: 20, fetcher })
  assert.equal(result.partial, true)
  assert.equal(result.rows.length, 101)
  assert.equal(result.nextOffset, 121)
  assert.equal(result.rows.at(-1).id, '121')
  assert.equal(calls.length, 2)
  assert.match(result.note, /21–121/)
})

test('A failed first request cannot masquerade as zero findings', async () => {
  const r = await fetchActivities('CHEMBL50', { fetcher: () => page([]) })
  assert.deepEqual([r.rows.length, r.partial, r.total, r.nextOffset], [0, false, 0, null])
  await assert.rejects(fetchActivities('CHEMBL50', { fetcher: () => ({ ok: false, status: 429 }) }), /频繁/)
  await assert.rejects(fetchActivities('CHEMBL50', { fetcher: () => ({ ok: false, status: 503 }) }), /503/)
  await assert.rejects(fetchActivities('CHEMBL50', { fetcher: () => resp({}) }), /分页/)
  await assert.rejects(
    fetchActivities('CHEMBL50', {
      fetcher: () => {
        throw Error('bad')
      },
    }),
    /无法连接/,
  )
  await assert.rejects(
    fetchActivities('CHEMBL50', { fetcher: () => new Promise(() => {}), timeoutMs: 15 }),
    /超时/,
  )
})

test('Timeout after a successful page preserves only validated rows', async () => {
  let count = 0
  const r = await fetchActivities('CHEMBL50', {
    limit: 2,
    fetcher: () => (count++ ? { ok: false, status: 504 } : page([mini], 2)),
  })
  assert.deepEqual([r.rows.length, r.total, r.partial, r.nextOffset], [1, 2, true, 1])
  assert.match(r.note, /中断/)
  assert.match(r.note, /504/)
})

test('Missing linked records are disclosed and other details survive', async () => {
  const fetcher = async (u) =>
    u.includes('target.json') ? resp({ targets: [{ target_chembl_id: 'CHEMBL8' }] }) : mapped(u)
  const result = await fetchActivities('CHEMBL50', { fetcher })
  assert.equal(result.metadataPartial, true)
  assert.equal(result.rows[0].pmid, '1')
  assert.equal(result.rows[0].target, 'sample')
  assert.equal(result.rows[0].uniprot, '')
  assert.match(result.note, /靶点/)
})

test('Cancellation stops a pending request and postprocessing', async () => {
  const ctl = new AbortController()
  const r = fetchActivities('CHEMBL50', { signal: ctl.signal, fetcher: () => new Promise(() => {}) })
  ctl.abort()
  await assert.rejects(r, { name: 'AbortError' })
  await assert.rejects(fetchActivities('CHEMBL50', { signal: ctl.signal, fetcher: mapped }), {
    name: 'AbortError',
  })
})

test('Transient gateways get one retry, rate limits do not', async () => {
  let calls = 0
  const r = await fetchActivities('CHEMBL50', {
    fetcher: () => (++calls === 1 ? { ok: false, status: 502 } : page([mini])),
  })
  assert.equal(calls, 2)
  assert.equal(r.rows[0].chembl, 'CHEMBL50')
  calls = 0
  await assert.rejects(
    fetchActivities('CHEMBL50', {
      fetcher: () => {
        calls++
        return { ok: false, status: 429 }
      },
    }),
    /频繁/,
  )
  assert.equal(calls, 1)
})
