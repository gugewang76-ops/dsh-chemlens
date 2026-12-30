import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { createIndex, matched } from '../src/engine.js'
import { plan, argsFor, fetchPage } from '../src/lookup-plan.js'
import { queryFor, chineseHints, readChebi } from '../src/identifiers.js'
import { onlineIdentity, reconcile } from '../src/online.js'
const read = (path) => JSON.parse(readFileSync('data/' + path + '.json', 'utf8'))
const { molecule, activity } = read('reference')[0]
const row = matched(1, '红霉素', 'name', [molecule], '')
const db = createIndex([molecule])
const miss = (input, kind = 'name') => ({ row: 1, kind, input, status: 'unmatched', candidates: [] })
const decide = (opts = {}) =>
  plan({ row, enabled: true, busy: false, tab: 'home', detail: { id: molecule.key }, jobs: {}, ...opts })
const key = molecule.key
const signal = () => new AbortController().signal
test('自动查询 · 未命中先查身份，确认后检索活性，切换蛋白页自动检索三类来源', () => {
  assert.deepEqual(decide({ row: miss('奥美拉唑') }), ['identity'])
  assert.deepEqual(decide({ row: null }), [])
  assert.deepEqual(decide({ detail: null }), ['identity'])
  assert.deepEqual(decide(), ['identity', 'activity'])
  assert.deepEqual(decide({ detail: { id: key, activity } }), ['identity', 'activity'])
  const checked = { ...row, checked: true }
  assert.deepEqual(decide({ row: checked }), ['activity'])
  assert.deepEqual(decide({ row: checked, tab: 'targets', live: {} }), [])
  assert.deepEqual(decide({ row: checked, tab: 'proteins', live: {} }), [
    'binding',
    'mechanisms',
    'structures',
  ])
  assert.deepEqual(
    decide({
      row: checked,
      tab: 'proteins',
      live: {},
      proteins: { structures: {}, mechanisms: {}, binding: {} },
    }),
    [],
  )
  assert.deepEqual(decide({ row: checked, detail: { id: key, activity: { rows: [{}] } } }), [])
  assert.deepEqual(decide({ row: checked, tab: 'proteins', detail: { id: 'OTHER' } }), [])
  assert.deepEqual(decide({ row: checked, tab: 'proteins', detail: { id: key, blockEvidence: true } }), [])
  assert.deepEqual(decide({ row: { ...checked, match: { key } }, tab: 'proteins' }), ['structures'])
  assert.deepEqual(decide({ jobs: { identity: { busy: true }, activity: { error: '断网' } } }), [])
  assert.deepEqual(decide({ enabled: false, tab: 'proteins' }), [])
  assert.deepEqual(decide({ busy: true, tab: 'proteins' }), [])
})
test('隐私边界 · 只用核对项或完整结构键，不上传输入结构、文件路径及存在争议的行', () => {
  for (const status of ['invalid', 'ambiguous', 'conflict']) {
    assert.equal(queryFor({ ...miss('A'), status }), null)
  }
  for (const input of [
    'https://example.org',
    'file:///tmp/notes',
    'C:\\raw.xlsx',
    '../test.sdf',
    '/path/private',
    '\\\\server\\input',
    'one | two',
    'a\nb',
    'x'.repeat(241),
  ]) {
    assert.equal(queryFor(miss(input)), null)
  }
  for (const k of ['mol', 'inchi', 'smiles']) {
    assert.deepEqual(queryFor({ ...miss('private', k), computed: { key } }), { input: key, kind: 'key' })
    assert.equal(queryFor(miss('private', k)), null)
  }
  assert.equal(queryFor({ ...miss('R'), blockOnline: true }), null)
  assert.equal(queryFor({ ...row, match: { ...molecule, disputed: true } }), null)
})
test('多标识 · 按缺失项独立查询、交叉核实，不发送整行，不将冲突自动归并', async () => {
  const parts = await db.lookup({ input: '红霉素 | public-term' })
  assert.deepEqual(decide({ row: parts }), ['identity'])
  const calls = []
  const submit = (item, r) =>
    fetchPage(
      async (op, x) => {
        calls.push({ op, ...x })
        return r
      },
      'identity',
      argsFor('identity', item),
      null,
      signal(),
    )
  const result = await submit(parts, row)
  assert.equal(result.match.key, key)
  assert.deepEqual(calls, [{ op: 'identity', kind: 'name', input: 'public-term' }])
  const conflict = await submit(
    parts,
    matched(1, 'other', 'name', [{ key: 'SUBDBMMJDZJVOS-UHFFFAOYSA-N' }], ''),
  )
  assert.equal(conflict.status, 'conflict')
  assert.equal(conflict.match, null)
  const notFound = await submit(parts, miss('public-term'))
  assert.equal(notFound.status, 'unmatched')
  const wrong = await db.lookup({ input: '红霉素 | 117-39-0' })
  assert.deepEqual(decide({ row: wrong }), [])
  const invalid = await db.lookup({ input: '红霉素 | C:\\private.xlsx' })
  assert.deepEqual(decide({ row: invalid }), [])
})
test('中文索引外名称 · 必须核实 PubChem CID 和完整结构，来源不可达不可当作没有记录', async () => {
  const sample = read('zh-crossrefs').rows.find((x) => x.zh === '奥美拉唑')
  assert.equal(sample.chembl, 'CHEMBL1503')
  const requests = []
  const answer = (key) => async (url) => {
    requests.push(url)
    if (url.includes('/property/'))
      return { PropertyTable: { Properties: [{ CID: sample.cid, InChIKey: key, Title: 'Omeprazole' }] } }
    return null
  }
  const hit = await onlineIdentity({ input: sample.zh }, signal(), answer(sample.key))
  assert.equal(hit.status, 'confirmed')
  assert.equal(hit.match.key, sample.key)
  assert.equal(hit.match.chembl, sample.chembl)
  assert.equal(hit.match.wd, sample.wd)
  assert.ok(requests[0].includes('/cid/4594/property/'))
  assert.equal(
    requests.some((u) => u.includes('wikidata')),
    false,
  )
  const conflict = await onlineIdentity({ input: sample.zh }, signal(), answer(key))
  assert.equal(conflict.status, 'conflict')
  assert.equal(conflict.match, null)
  const bad = await onlineIdentity({ input: 'Unknown-non-record' }, signal(), async () => null)
  assert.equal(bad.status, 'unmatched')
  await assert.rejects(
    onlineIdentity({ input: '未收录的名称' }, signal(), async (u) => {
      if (u.includes('wikidata')) throw Error('network')
      return null
    }),
    /中文名称服务/,
  )
})
test('通用中文检索 · 匹配精确别名，跳过弃用、同名多结构和模糊候选', async () => {
  const name = '测试中文项'
  const claim = (value, rank = 'normal') => ({ rank, mainsnak: { snaktype: 'value', datavalue: { value } } })
  const query = async (url) =>
    url.includes('wbsearchentities')
      ? {
          search: [
            { id: 'Q5', label: name },
            { id: 'Q6', label: name },
            { id: 'Q7', label: name + '甲' },
          ],
        }
      : {
          entities: {
            Q5: {
              id: 'Q5',
              aliases: { zh: [{ value: name }] },
              claims: {
                P235: [claim(key), claim('SUBDBMMJDZJVOS-UHFFFAOYSA-N', 'deprecated')],
                P662: [claim('12560')],
              },
            },
            Q6: {
              id: 'Q6',
              labels: { zh: { value: name } },
              claims: { P235: [claim(key), claim('SUBDBMMJDZJVOS-UHFFFAOYSA-N')], P662: [claim('12560')] },
            },
          },
        }
  assert.deepEqual(
    (await chineseHints(name, query)).map((x) => [x.cid, x.key, x.wd]),
    [[12560, key, 'Q5']],
  )
  const chebi = await readChebi('CHEBI:42355', async () => ({
    chebi_accession: 'CHEBI:42355',
    default_structure: { standard_inchi_key: key },
  }))
  assert.equal(chebi.key, key)
  await assert.rejects(
    readChebi('CHEBI:42355', async () => ({
      chebi_accession: 'CHEBI:1',
      default_structure: { standard_inchi_key: key },
    })),
    /唯一结构/,
  )
  const mismatch = reconcile(row, matched(1, 'test', 'name', [{ ...molecule, chembl: 'CHEMBL1503' }], ''))
  assert.equal(mismatch.status, 'conflict')
})
test('渐进式活性 · 首屏独立显示，失效或错误关联不覆盖测量，取消后停止更新', async () => {
  const arg = { chembl: molecule.chembl, offset: 0 }
  const page = { offset: 0, rows: [{ id: '1', chembl: molecule.chembl }], annotationId: 'test', total: 1 }
  let early
  const run = (full, sig = signal()) =>
    fetchPage(
      async (op) => (op === 'activity' ? page : full),
      'activity',
      arg,
      null,
      sig,
      (p) => {
        early = p
      },
    )
  const good = await run({ ...page, rows: [{ ...page.rows[0], target: 'test' }] })
  assert.equal(early.rows[0].target, undefined)
  assert.equal(good.rows[0].target, 'test')
  const failed = await run({ ...page, rows: [{ ...page.rows[0], id: '2' }] })
  assert.equal(failed.metadataPartial, true)
  assert.equal(failed.rows[0].id, '1')
  const abort = new AbortController()
  await assert.rejects(
    fetchPage(
      async () => {
        abort.abort()
        return page
      },
      'activity',
      arg,
      null,
      abort.signal,
      () => assert.fail('cancelled'),
    ),
    (e) => e.name === 'AbortError',
  )
  await assert.rejects(
    fetchPage(
      async () => ({ ...page, rows: [{ chembl: 'CHEMBL1' }] }),
      'binding',
      arg,
      null,
      signal(),
      () => {},
    ),
    /不一致/,
  )
  await assert.rejects(
    fetchPage(async () => ({ rows: [{ key: 'bad' }], key }), 'structures', { key }, null, signal()),
    /不一致/,
  )
})
