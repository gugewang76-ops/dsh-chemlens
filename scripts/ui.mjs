import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve, join } from 'node:path'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const out = resolve(process.env.CL_QA || 'build/qa')
mkdirSync(out, { recursive: true })
const host = process.env.CL_HOST
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CL_BROWSER || '/usr/bin/google-chrome',
  args: ['--disable-background-networking', '--disable-sync', '--disable-gpu', '--no-first-run'],
})
const html = pathToFileURL(
  resolve('build/' + JSON.parse(readFileSync('package.json')).version + '/ChemLens.html'),
).href
let p
try {
  const errors = [],
    calls = []
  p = await browser.newPage({
    viewport: { width: host ? 1570 : 1330, height: host ? 1050 : 982 },
    locale: 'zh-CN',
    acceptDownloads: true,
  })
  p.setDefaultTimeout(20000)
  p.on('pageerror', (e) => errors.push(e.message.slice(0, 220)))
  p.on('request', (r) => {
    if (/^https?:/.test(r.url()) && (!host || new URL(r.url()).pathname.startsWith('/api/chemlens')))
      calls.push(new URL(r.url()).pathname)
  })
  p.on('console', (m) => {
    if (m.type() === 'error' && !host) errors.push(m.text().slice(0, 230))
  })
  const cl = p.locator('.cl-app').first()
  const btn = (name, base = cl) => base.getByRole('button', { name, exact: true }).first()
  const tap = async (name) => btn(name).click()
  const maybe = (l, t = 3000) =>
    l.waitFor({ state: 'visible', timeout: t }).then(
      () => true,
      () => false,
    )
  const snap = async (name) => {
    await p.waitForTimeout(200)
    await p.screenshot({ path: join(out, name + '.png'), timeout: 55000 })
    console.log('Captured', name)
  }
  const save = async (label, name) => {
    const [d] = await Promise.all([p.waitForEvent('download'), tap(label)])
    await d.saveAs(join(out, name))
  }
  if (host) {
    const origin = new URL(host).origin
    assert(['localhost', '127.0.0.1'].includes(new URL(host).hostname))
    const blocked = await fetch(origin + '/api/chemlens/v1/query', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{"op":"health"}',
    })
    assert([401, 403].includes(blocked.status))
    console.log('PASS DSH authentication', blocked.status)
    await p.goto(host, { waitUntil: 'domcontentloaded' })
    const first = btn(/^(继续|Continue)$/, p)
    if (await maybe(first, 30000)) await first.click()
    await maybe(p.getByText(/^(开始使用|Get started)$/).first(), 6500)
    await p.keyboard.press('Escape')
    const add = btn(/^(添加工作区|Add workspace)$/, p)
    if (await maybe(add, 2300)) {
      await add.click()
      const open = btn(/^(打开|Open)$/, p)
      if (await maybe(open)) await open.click()
    }
    await p
      .getByText(/^(化合物身份与活性助手|ChemLens · Compound identity & activity)$/)
      .first()
      .click()
  } else {
    await p.context().setOffline(true)
    await p.goto(html)
  }
  const wait = async (label) => {
    await cl.locator('h1').filter({ hasText: label }).waitFor()
    await cl.locator('.molecule img').waitFor()
    assert(
      await cl.locator('.molecule img').evaluate(async (img) => {
        await img.decode()
        return img.naturalWidth > 200
      }),
    )
  }
  await wait('槲皮素')
  const onlineSwitch = cl.getByRole('switch', { name: '自动联网' })
  if (host) {
    assert.equal(await onlineSwitch.getAttribute('aria-checked'), 'true')
    await onlineSwitch.click()
  }
  assert.equal(await cl.getByText('联网补查身份', { exact: true }).count(), 0)
  assert.match(await cl.locator('.coverage').innerText(), /240 \/ 2,978/)
  assert.equal(await cl.locator('.ringLegend button').count(), 4)
  await snap(host ? 'dsh' : 'overview')
  await tap('已报道互作蛋白')
  const protein = cl.locator('.protein-view')
  const finder = protein.getByLabel('搜索互作蛋白')
  await protein.locator('.protein-card').first().waitFor()
  await finder.fill('4WNJ')
  await protein.locator('a[href="https://www.rcsb.org/structure/4WNJ"]').waitFor()
  assert.match(await protein.innerText(), /TTR/)
  assert.match(await protein.innerText(), /P02766/)
  assert.equal(await protein.locator('a[href="https://pubmed.ncbi.nlm.nih.gov/26249340/"]').count(), 1)
  await finder.fill('')
  await protein.getByLabel('互作证据类型').selectOption('inhibition')
  await protein.locator('.protein-assay button').first().click()
  assert.match(await cl.locator('dialog').innerText(), /IC50/)
  await tap('关闭')
  await tap('清空筛选')
  await protein.scrollIntoViewIfNeeded()
  await cl.locator('.viewtabs').evaluate((el) => el.scrollIntoView({ block: 'start' }))
  await snap('proteins')
  await tap('活性概览')
  await save('保存身份卡', 'identity.png')
  await tap('身份详情')
  assert.match(await cl.locator('dialog').innerText(), /REFJWTPEDVJJIY-UHFFFAOYSA-N/)
  await snap('identity')
  await save('身份卡 SVG', 'card.svg')
  await p.keyboard.press('Escape')
  await cl.locator('.ringLegend button').filter({ hasText: '结合' }).click()
  assert.equal(await cl.locator('[aria-label="全部实验"]').inputValue(), 'B')
  await tap('清空筛选')
  await cl.locator('.measurements tbody tr').first().click()
  const dlg = await cl.locator('dialog').innerText()
  assert.match(dlg, /10354396/)
  assert.match(dlg, /CHEMBL647989/)
  assert.match(dlg, /32.87/)
  await snap('record')
  await tap('关闭')
  await tap('活性概览')
  await cl.locator('.bars button').filter({ hasText: 'IC50' }).first().click()
  assert.equal(await cl.locator('[aria-label="全部指标"]').inputValue(), 'IC50')
  assert((await cl.locator('.plot button').count()) > 60)
  await cl.locator('[aria-label="全部物种"]').selectOption('Homo sapiens')
  await snap('activities')
  await tap('文献')
  await cl.locator('.doc').first().waitFor()
  await cl.locator('.doc .link').first().click()
  await cl.locator('.measurements tbody tr').first().waitFor()
  await tap('理化性质')
  assert.match(await cl.locator('.properties').innerText(), /cLogP/)
  await tap('靶点图谱')
  await tap('单一蛋白')
  assert.equal(await cl.locator('.network g').count(), 8)
  await cl.locator('.network g').nth(2).click()
  await tap('放大图谱')
  await snap('targets')
  await save('保存 PNG', 'map.png')
  await save('保存 SVG', 'map.svg')
  await p.keyboard.press('Escape')
  assert(!(await cl.locator('.network.expanded').count()))
  await cl.locator('.node-detail .btn').click()
  assert((await cl.locator('.measurements tbody tr').count()) > 0)
  await tap('槲皮素二水合物')
  await wait('槲皮素二水合物')
  assert.equal(await cl.locator('.measurements tbody tr').count(), 0)
  await tap('咖啡因')
  await wait('咖啡因')
  const input = cl.locator('#cl-input')
  const search = async (term) => {
    await input.fill(term)
    await input.press('Enter')
  }
  await search('红霉素')
  await wait('红霉素')
  assert.match(await cl.locator('.coverage').innerText(), /100 \/ 4,614/)
  await tap('已报道互作蛋白')
  await finder.fill('MLNR')
  await protein.locator('a[href="https://www.rcsb.org/structure/8IBU"]').waitFor()
  assert.match(await protein.innerText(), /O43193/)
  assert.match(await protein.innerText(), /36921049/)
  assert.match(await protein.innerText(), /Structural basis for motilin and erythromycin recognition/i)
  assert.match(await protein.innerText(), /Sci Adv/)
  await finder.fill('motilin and erythromycin')
  await protein.locator('a[href="https://www.rcsb.org/structure/8IBU"]').waitFor()
  await finder.fill('MLNR')
  await snap('erythromycin')
  await tap('导出结果')
  await save(/Excel 完整报告/, 'red.xlsx')
  await search('儿茶素')
  await cl.locator('.candidate').first().waitFor()
  assert((await cl.locator('.candidate').count()) > 1)
  await tap('选择此项')
  await cl.locator('.molecule img').waitFor()
  await tap('重选候选')
  await cl.locator('.candidate').first().waitFor()
  await search('槲皮素 | 50-78-2')
  await cl.locator('.state.conflict').waitFor()
  await search('CC(=O)Oc1ccccc1C(=O)O')
  await wait('阿司匹林')
  await input.fill('Quercet')
  await cl.locator('.suggest button').first().click()
  await cl.locator('.hero').waitFor()
  await tap('批量')
  await tap('载入示例')
  await cl.locator('.batch-table tbody tr').nth(8).waitFor()
  assert.equal(await cl.locator('.batch-table .conflict').count(), 1)
  await snap('batch')
  await cl.locator('.batch .ringLegend button').filter({ hasText: '待确认' }).click()
  assert.equal(await cl.locator('.batch-table tbody tr').count(), 1)
  await cl.locator('.batch-table tbody tr').first().click()
  await tap('返回核对表')
  assert.equal(await cl.locator('.batch-table tbody tr').count(), 1)
  await tap('导出结果')
  await save(/Excel 完整报告/, 'sample.xlsx')
  await tap('导出结果')
  await save(/CSV 身份表/, 'sample.csv')
  assert(readFileSync(join(out, 'sample.csv'), 'utf8').includes('CL-未收录'))
  await save('下载模板', 'template.xlsx')
  await tap('文件')
  const fileInput = cl.locator('input[type=file]')
  await fileInput.setInputFiles({
    name: 'test.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('CAS\n117-39-5\n50-78-2'),
  })
  await tap('开始核对')
  await cl.locator('.batch-table .confirmed').nth(1).waitFor()
  assert.equal(await cl.locator('.batch-table .confirmed').count(), 2)
  await fileInput.setInputFiles(join(out, 'template.xlsx'))
  await cl.locator('.entry select').first().waitFor()
  await tap('单个')
  await tap('槲皮素')
  await wait('槲皮素')
  await tap('帮助')
  await p.keyboard.press('Escape')
  assert.deepEqual(calls, [])
  console.log('PASS local flow, downloads, no requests, interaction and disambiguation')
  if (!host) {
    for (const width of [1280, 1060, 967, 870, 790, 650, 530, 390, 325]) {
      await p.setViewportSize({ width, height: 880 })
      await p.waitForTimeout(80)
      const dims = await cl.evaluate((e) => [e.clientWidth, e.scrollWidth])
      assert(dims[0] + 1 >= dims[1], 'Horizontal overflow ' + width + ' ' + dims)
      await tap('已报道互作蛋白')
      await protein.locator('.protein-card').first().waitFor()
      await cl.locator('.viewtabs').evaluate((el) => el.scrollIntoView({ block: 'start' }))
      const metrics = await cl.evaluate((el) => [
        el.clientWidth,
        el.scrollWidth,
        ...Array.from(el.querySelectorAll('.protein-view,.viewtabs,.protein-card,.entry')).flatMap((x) => [
          x.clientWidth,
          x.scrollWidth,
        ]),
      ])
      for (let i = 0; i < metrics.length; i += 2)
        assert(
          metrics[i] + 2 >= metrics[i + 1],
          'Protein panel overflow ' + width + ' at ' + i + ' ' + metrics,
        )
      if ([390, 967, 1280, 325].includes(width)) await snap('proteins-' + width)
      await tap('活性概览')
      if (width === 390 || width === 967) {
        await cl.evaluate((e) => (e.scrollTop = 0))
        await snap('width-' + width)
      }
    }
    console.log('PASS widths 325–1280')
  } else {
    await onlineSwitch.click()
    assert.equal(await onlineSwitch.getAttribute('aria-checked'), 'true')
    const { exercise } = await import('./ui-network.mjs')
    await exercise({
      p,
      cl,
      tap,
      search,
      wait,
      snap,
      onlineSwitch,
      calls,
      save,
      out,
      live: process.env.CL_LIVE === '1',
    })
  }
  assert.deepEqual(errors, [])
  console.log('PASS', host ? 'DSH UI' : 'offline HTML')
} catch (error) {
  console.error('UI', (await p.locator('body').innerText()).slice(0, 480))
  await p?.screenshot({ path: join(out, 'failure.png') })
  throw error
} finally {
  await browser.close()
}
