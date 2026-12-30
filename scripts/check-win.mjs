// Child entry for verify.mjs. Never attach to a desktop session.
import { readFile, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { once } from 'node:events'
import { createServer } from 'node:http'
import assert from 'node:assert/strict'

const [step, source, pin] = process.argv.slice(2)
const profile = resolve(process.env.DSH_PROFILE_DIR)
const runtime = resolve(process.env.CHEMLENS_RUNTIME)
assert.equal(basename(profile), 'chemtest')
assert.equal(dirname(profile), resolve(process.env.DSH_HOME, 'profiles'))
assert.equal(dirname(process.cwd()), dirname(process.env.DSH_HOME))
assert.equal(process.env.ELECTRON_RUN_AS_NODE, '1')
const json = async (path) => JSON.parse(await readFile(path, 'utf8'))
const pkg = 'dsh-chemlens'
const installed = join(profile, 'node_modules', pkg)
const version = '0.2.0'
const installAnchor = join(runtime, 'dsh', 'package.json')
const dsh = (await json(installAnchor)).version
const load = (p) => import(pathToFileURL(p).href)
const moduleOf = (id) => load(join(runtime, id, 'lib', 'index.js'))
const ctx = new (await moduleOf('cordis')).Context()
const sleep = () => new Promise((r) => setTimeout(r, 25))
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex')
const save = (result) => writeFile(step + '.json', JSON.stringify(result, null, 2) + '\n', { flag: 'wx' })
const manifest = await json(join(profile, 'package.json'))
async function host() {
  const meta = await json(join(installed, 'package.json'))
  assert.equal(meta.name, pkg)
  assert.equal(meta.version, version)
  assert.ok(manifest.dsh.profile.bundles.includes(pkg))
  if (source === 'market') assert.ok(manifest.dependencies[pkg].includes(pin))
  for (const k of [
    'session-data',
    'session-projection',
    'system-prompt',
    'skill',
    'tools',
    'agent',
    'fs-local',
    'working-directory',
  ]) {
    const m = await moduleOf('dsh-' + k)
    ctx.plugin(m.default ?? m.SessionDataService)
  }
  ctx.plugin(await moduleOf('dsh-tool-registry-native'))
  ctx.plugin(await moduleOf('dsh-tool-skill'))
  ctx.plugin(await load(join(installed, 'index.js')))
  const tools = [
    'lookup',
    'properties',
    'targets',
    'activity',
    'proteins',
    'template',
    'inspect',
    'batch',
    'export',
  ].map((s) => 'chemlens_' + s)
  for (let i = 0; i < 320 && !['skill', ...tools].every((k) => ctx.tools?.get(k)); i++) await sleep()
  for (const k of tools) assert.ok(ctx.tools.get(k), 'missing ' + k)
  const invoke = (k, args) => ctx.tools.get(k).execute(args, { signal: AbortSignal.timeout(90000) })
  const skill = await invoke('skill', { name: 'chemlens' })
  assert.equal(skill.provider, pkg)
  const run = async (k, args) => JSON.parse(await invoke('chemlens_' + k, args))
  const ids = ['槲皮素', '117-39-5', '槲皮素 | CID 2244']
  const rows = await run('lookup', { ids })
  assert.deepEqual(
    rows.rows.map((x) => x.status),
    ['confirmed', 'confirmed', 'conflict'],
  )
  assert.equal(rows.rows[0].match.chembl, 'CHEMBL50')
  assert.equal(rows.rows[0].match.key, rows.rows[1].match.key)
  const description = await run('properties', { id: 'CCO', kind: 'smiles' })
  assert.equal(description.computed.formula, 'C2H6O')
  const sample = await run('activity', { id: 'CHEMBL50', limit: 3 })
  assert.ok(sample.rows.length > 0 && sample.rows.every((a) => a.chembl === 'CHEMBL50'))
  const targets = await run('targets', { id: '槲皮素' })
  assert.equal(targets.items, sample.matching.targets)
  const out = await run('export', { ids, format: 'xlsx' })
  assert.equal(dirname(resolve(out.path)), process.cwd())
  const bytes = await readFile(out.path)
  assert.equal(bytes.length, out.bytes)
  assert.equal(digest(bytes), out.sha256)
  const sections = await run('inspect', { path: basename(out.path), sheet: '05 活性明细' })
  assert.equal(sections.visibleSheets.length, 8)
  const proteins = await run('proteins', { id: '红霉素', q: 'MLNR' })
  assert.equal(proteins.rows[0].uniprot, 'O43193')
  assert.equal(proteins.rows[0].examples[0].pmid, '36921049')
  assert.ok(sections.headers.includes('测量 ID'))
  const checked = await run('batch', {
    path: basename(out.path),
    sheet: '05 活性明细',
    idColumn: 'ChEMBL ID',
    format: 'csv',
  })
  assert.equal(checked.stats.total, sample.loaded)
  assert.equal(checked.stats.unique, 1)
  assert.equal(checked.stats.confirmed, sample.loaded)
  assert.equal(digest(await readFile(checked.path)), checked.sha256)
  const template = await run('template', {})
  assert.equal(digest(await readFile(template.path)), template.sha256)
  const templateInfo = await run('inspect', { path: basename(template.path) })
  assert.ok(templateInfo.canAutoSelect)
  await save({
    pkg,
    version,
    dsh,
    electron: process.versions.electron,
    skill: skill.name,
    tools,
    proteins,
    ...(pin ? { pin } : {}),
    lookup: rows.stats,
    structure: description.computed.formula,
    quercetin: { name: rows.rows[0].match.zh, chembl: sample.chembl, counts: sample.matching },
    report: {
      file: basename(out.path),
      bytes: out.bytes,
      sha256: out.sha256,
      sheets: sections.visibleSheets,
      confirmedMeasurementRows: checked.stats.confirmed,
    },
    template: { file: basename(template.path), sha256: template.sha256 },
  })
}

try {
  assert.equal(step, 'host')
  await host()
} finally {
  await ctx.fiber.dispose()
}
