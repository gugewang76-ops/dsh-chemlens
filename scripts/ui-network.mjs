import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'
import { makeFixture } from './ui-test-data.mjs'

export async function exercise({ p, cl, tap, search, wait, snap, onlineSwitch, calls, save, live }) {
  const endpoint = '**/api/chemlens/v1/query',
    requests = [],
    failures = []
  const { m, hit, raw, full } = makeFixture()
  const records = cl.locator('.coverage')
  const busy = cl.locator('.network-busy')
  const route = async (r) => {
    const x = r.request().postDataJSON()
    requests.push(x)
    const send = async (result, error) =>
      r
        .fulfill({
          status: error ? 503 : 200,
          contentType: 'application/json',
          body: JSON.stringify(error ? { ok: false, error } : { ok: true, result }),
        })
        .catch(() => {})
    if (x.op === 'identity') {
      if (x.input === 'QA-empty')
        return send({
          ...hit,
          match: null,
          candidates: [],
          status: 'unmatched',
          reason: '此查询未返回精确匹配的公开结构。',
        })
      if (x.input === 'QA-slow') await delay(850)
      if (x.input === 'QA-unavailable') return send(null, '身份来源暂时不可用')
      return send(hit)
    }
    if (x.op === 'activity') {
      if (failures.includes(x.op)) return send(null, '实测服务暂时不可用')
      await delay(230)
      if (x.offset)
        return send({ ...full, offset: 1, rows: [{ ...full.rows[0], id: '92002' }], nextOffset: null })
      return send(raw)
    }
    if (x.op === 'annotations') {
      await delay(150)
      return send(full)
    }
    if (failures.includes(x.op)) return send(null, '此项来源暂时不可用')
    if (x.op === 'structures') return send({ rows: [], key: x.key })
    if (['binding', 'mechanisms'].includes(x.op)) return send({ rows: [], total: 0, offset: 0 })
    return send(null, 'unexpected op')
  }
  await p.route(endpoint, route)
  const ops = () => requests.map((x) => x.op)
  const input = cl.locator('#cl-input')
  await input.fill('QA-typing-only')
  await delay(350)
  assert.equal(requests.length, 0)
  await search('117-39-0')
  await cl.locator('.state.invalid').waitFor()
  await search('儿茶素')
  await cl.locator('.candidate').first().waitFor()
  await search('槲皮素 | 50-78-2')
  await cl.locator('.state.conflict').waitFor()
  assert.equal(requests.length, 0)
  await search('QA-empty')
  await cl.getByText('此查询未返回精确匹配的公开结构。').waitFor()
  await delay(200)
  assert.deepEqual(ops(), ['identity'])
  await search('QA-unavailable')
  await cl.locator('.cl-warning').waitFor()
  await cl.locator('.cl-warning button').click()
  await delay(300)
  assert.deepEqual(ops(), ['identity', 'identity', 'identity'])
  await search('QA-slow')
  await cl.locator('.search-progress').waitFor()
  await snap('identity-loading')
  await tap('咖啡因')
  await wait('咖啡因')
  await delay(950)
  assert.match(await cl.locator('h1').innerText(), /咖啡因/)
  assert.equal(ops().filter((o) => o === 'activity').length, 0)
  await onlineSwitch.click()
  await search('QA-offline')
  await cl.locator('.state.unmatched').waitFor()
  await onlineSwitch.click()
  await wait(m.zh)
  await records.filter({ hasText: '1 / 2' }).waitFor()
  await busy.waitFor({ state: 'hidden' })
  assert.deepEqual(ops().slice(-3), ['identity', 'activity', 'annotations'])
  assert.equal(await cl.locator('dialog').count(), 0)
  failures.push('mechanisms')
  await tap('已报道互作蛋白')
  await cl.locator('.protein-card').first().waitFor()
  await busy.waitFor({ state: 'hidden' })
  assert.deepEqual(ops().slice(-3).sort(), ['binding', 'mechanisms', 'structures'])
  const failed = cl.locator('.protein-view .cl-warning')
  await failed.waitFor()
  assert.match(await failed.innerText(), /作用机制/)
  const errorCount = requests.length
  failures.length = 0
  await failed.locator('button').click()
  await failed.waitFor({ state: 'hidden' })
  await busy.waitFor({ state: 'hidden' })
  assert.deepEqual(ops().slice(errorCount), ['mechanisms'])
  await cl.locator('.protein-card').first().waitFor()
  const total = requests.length
  await tap('实验记录')
  await tap('靶点图谱')
  await tap('已报道互作蛋白')
  assert.equal(requests.length, total)
  await tap('活性概览')
  await tap('再取 100 条')
  await records.filter({ hasText: '2 / 2' }).waitFor()
  assert.equal(requests.at(-1).offset, 1)
  failures.push('activity')
  await tap('刷新活性')
  await cl.locator('.cl-warning').waitFor()
  assert.match(await records.innerText(), /2 \/ 2/)
  await tap('咖啡因')
  await wait('咖啡因')
  await tap('刷新活性')
  await cl.locator('.cl-warning').waitFor()
  assert.match(await records.innerText(), /128/)
  await snap('retained-data')
  failures.length = 0
  const before = requests.length
  await tap('批量')
  await cl.locator('textarea').fill('QA-raw-A\nQA-raw-B')
  await tap('开始核对')
  await cl.locator('.batch-table tbody tr').nth(1).waitFor()
  await delay(250)
  assert.equal(requests.length, before)
  await cl.locator('.batch-table tbody tr').first().click()
  await wait(m.zh)
  assert.equal(requests[before].input, 'QA-raw-A')
  assert(!JSON.stringify(requests).includes('QA-raw-B'))
  await tap('返回核对表')
  await tap('单个')
  await tap('槲皮素')
  await wait('槲皮素')
  await p.unroute(endpoint, route)
  console.log(
    'PASS DSH auto identity, no keystrokes/bulk upload, cancellation, retry, pagination, parallel protein fetch and cache',
    requests.length,
  )
  if (live) {
    const t = Date.now(),
      observed = []
    p.on('response', (r) => {
      if (new URL(r.url()).pathname === '/api/chemlens/v1/query') {
        const op = r.request().postDataJSON()?.op
        observed.push([op, r.status(), Date.now() - t])
        console.log('LIVE', op, r.status(), Date.now() - t)
        if (!r.ok())
          r.json()
            .then((x) => console.log('Data service warning', op, x.error))
            .catch(() => {})
      }
    })
    await search('奥美拉唑')
    await cl.locator('h1').filter({ hasText: '奥美拉唑' }).waitFor({ timeout: 70000 })
    await cl.locator('.ids').filter({ hasText: 'CHEMBL1503' }).waitFor()
    await cl.locator('.overview-grid').waitFor({ timeout: 70000 })
    assert(observed.some((x) => x[0] === 'identity' && x[1] === 200))
    assert(observed.some((x) => x[0] === 'activity' && x[1] === 200))
    assert.equal(await cl.locator('dialog').count(), 0)
    await snap('live-first')
    await busy.waitFor({ state: 'hidden', timeout: 70000 })
    console.log('Live coverage', await records.innerText())
    await snap('live-complete')
    await tap('已报道互作蛋白')
    await busy.waitFor({ state: 'hidden', timeout: 120000 })
    await cl.locator('.protein-card').first().waitFor({ timeout: 8000 })
    await cl.locator('.viewtabs').evaluate((el) => el.scrollIntoView({ block: 'start' }))
    await snap('live-proteins')
    await tap('导出结果')
    await save(/Excel 完整报告/, 'live.xlsx')
    const redStart = observed.length
    await search('红霉素')
    await wait('红霉素')
    await cl.locator('.overview-grid').waitFor({ timeout: 10000 })
    await cl.locator('.network-busy').first().waitFor({ state: 'hidden', timeout: 120000 })
    assert(observed.slice(redStart).some((x) => x[0] === 'identity' && x[1] === 200))
    assert(observed.slice(redStart).some((x) => x[0] === 'activity' && x[1] === 200))
    await tap('已报道互作蛋白')
    const panel = cl.locator('.protein-view')
    await panel.getByLabel('搜索互作蛋白').fill('MLNR')
    const structure = panel.locator('a[href="https://www.rcsb.org/structure/8IBU"]')
    await structure.waitFor({ timeout: 6000 })
    await cl.locator('.network-busy').first().waitFor({ state: 'hidden', timeout: 120000 })
    await structure.waitFor()
    assert.match(await panel.innerText(), /36921049/)
    assert.match(await panel.innerText(), /Structural basis for motilin and erythromycin recognition/i)
    await snap('live-red')
    console.log('PASS live end-to-end', observed)
  }
}
