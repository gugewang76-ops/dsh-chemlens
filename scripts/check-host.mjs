// Run via check-host.sh. All plugin invocations go through the installed DSH registry.
// The verifier only needs Node, the DSH runtime and Python's standard library.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { basename, dirname, extname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const load = (path) => import(pathToFileURL(path).href)
const metadata = async (dir) => JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'))
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')
const profile = resolve(process.env.DSH_PROFILE_DIR)
const installed = join(profile, 'node_modules/dsh-chemlens')
const runtime = join(process.env.DSH_MODULES, '@deepseek-ai')
const moduleOf = (id) => load(join(runtime, id, 'lib/index.js'))
const manifest = await metadata(installed)
assert.match(basename(profile), /^chemlens-test-[a-z0-9]+$/)
assert.equal(dirname(profile), resolve(process.env.DSH_HOME, 'profiles'))
assert.equal(manifest.name, 'dsh-chemlens')
assert.equal(manifest.version, '0.2.0')
assert.ok((await metadata(profile)).dsh.profile.bundles.includes(manifest.name))
const archive = resolve(process.argv[2])
const py = (code, args = [], input) =>
  JSON.parse(
    execFileSync('python3', ['-I', '-c', code, ...args], {
      input,
      encoding: 'utf8',
      maxBuffer: 16 * 1024 ** 2,
    }),
  )
const files = py(
  String.raw`
import hashlib,sys,tarfile,json,pathlib
installed=pathlib.Path(sys.argv[2]).resolve()
names=[]
with tarfile.open(sys.argv[1],'r:gz') as tar:
    for item in tar:
        if item.isdir(): continue
        path=pathlib.PurePosixPath(item.name)
        assert item.isfile() and path.parts[0]=='package' and '..' not in path.parts
        entry=path.relative_to('package')
        assert str(entry) not in names
        real=(installed/entry).resolve()
        assert installed in real.parents
        assert real.read_bytes()==tar.extractfile(item).read(), str(entry)
        names.append(str(entry))
assert {'package.json','index.js','lib/client.js','lib/client.data.js','skills/chemlens/SKILL.md'}.issubset(names)
print(json.dumps(len(names)))
`,
  [archive, installed],
)

// Independent XML/CSV reader. Preserve relation signs and text-only cells, and check no
// imported text was turned into Excel formulas.
function readOutput(bytes, format) {
  return py(
    String.raw`
import csv,json,io,sys,zipfile,xml.etree.ElementTree as ET
source=sys.stdin.buffer.read()
def records(rows):
    return [dict(zip(rows[0],values)) for values in rows[1:]]
if sys.argv[1]=='csv':
    assert source.startswith(b'\xef\xbb\xbf')
    output=records(list(csv.reader(io.StringIO(source.decode('utf-8-sig')))))
else:
    output={}
    with zipfile.ZipFile(io.BytesIO(source)) as z:
        assert z.testzip() is None
        wb=ET.fromstring(z.read('xl/workbook.xml'))
        for i,tag in enumerate(wb.findall('.//{*}sheet'),1):
            doc=ET.fromstring(z.read('xl/worksheets/sheet%d.xml'%i))
            assert doc.find('.//{*}f') is None
            assert doc.find('.//{*}pane').get('state')=='frozen'
            rows=[[''.join(cell.itertext()) for cell in row.findall('{*}c')] for row in doc.findall('.//{*}row')]
            output[tag.get('name')]=records(rows)
print(json.dumps(output,ensure_ascii=False))
`,
    [format],
    bytes,
  )
}

const shell = new (await moduleOf('cordis')).Context()
const names = [
  'lookup',
  'properties',
  'activity',
  'targets',
  'proteins',
  'inspect',
  'batch',
  'export',
  'template',
].map((k) => 'chemlens_' + k)
const summary = {
  dsh: (await metadata(join(runtime, 'dsh'))).version,
  node: process.version,
  package: manifest.name,
  version: manifest.version,
  sha256: hash(await readFile(archive)),
  verifiedInstalledFiles: files,
  calls: {},
  outputs: [],
}
const receipt = async (result, format, description) => {
  const path = resolve(result.path)
  assert.equal(dirname(path), process.cwd())
  assert.equal(extname(path), '.' + format)
  const bytes = await readFile(path)
  assert.equal(bytes.length, result.bytes)
  assert.equal(hash(bytes), result.sha256)
  const rows = readOutput(bytes, format)
  summary.outputs.push({
    description,
    file: basename(path),
    sha256: result.sha256,
    bytes: bytes.length,
    rows:
      format === 'csv'
        ? rows.length
        : Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, v.length])),
  })
  return rows
}
const water =
  'Water\nChemLens\n\n  1  0  0  0  0  0  0  0  0  0999 V2000\n' +
  '    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0\nM  END\n'
const sdf =
  [water, water + '>  <PUBCHEM_COMPOUND_CID>\n962\n\n', water + '>  <PUBCHEM_COMPOUND_CID>\n2244\n\n'].join(
    '$$$$\n',
  ) + '$$$$\n'
const csvText = '化合物,备注\n槲皮素,测试\nCID 5280343,同一化合物\n槲皮素 | CID 2244,冲突\n=1+1,公式\n'
const sheets = [
  '01 查询概览',
  '02 身份核对',
  '03 理化性质',
  '04 靶点汇总',
  '05 活性明细',
  '06 待复核项',
  '07 数据来源',
  '08 互作蛋白',
]
try {
  for (const service of [
    'session-data',
    'session-projection',
    'system-prompt',
    'skill',
    'tools',
    'agent',
    'fs-local',
    'working-directory',
  ]) {
    const m = await moduleOf('dsh-' + service)
    shell.plugin(m.default ?? m.SessionDataService)
  }
  shell.plugin(await moduleOf('dsh-tool-registry-native'))
  shell.plugin(await moduleOf('dsh-tool-skill'))
  shell.plugin(await load(join(installed, 'index.js')))
  const expected = ['skill', ...names]
  for (let i = 0; i < 240 && !expected.every((k) => shell.tools?.get(k)); i++)
    await new Promise((r) => setTimeout(r, 25))
  for (const k of expected) assert.ok(shell.tools.get(k), 'missing ' + k)
  const invoke = async (name, args) => {
    const response = await shell.tools.get(name).execute(args, { signal: AbortSignal.timeout(90000) })
    summary.calls[name] = (summary.calls[name] ?? 0) + 1
    return response
  }
  const skill = await invoke('skill', { name: 'chemlens' })
  assert.equal(skill.name, 'chemlens')
  assert.equal(skill.provider, manifest.name)
  assert.equal(skill.content, (await shell.skills.get('chemlens')).content)
  for (const k of names) assert.ok(skill.content.includes(k), 'missing skill reference ' + k)
  summary.skill = { name: skill.name, provider: skill.provider }
  const run = async (k, args = {}) => JSON.parse(await invoke('chemlens_' + k, args))
  const conflict = '槲皮素 | CID 2244'
  const interactions = await run('proteins', { id: '红霉素', q: 'MLNR' })
  assert.equal(interactions.rows[0].uniprot, 'O43193')
  assert.ok(interactions.rows[0].examples.some((r) => r.pmid === '36921049' && r.record.endsWith('/8IBU')))
  summary.interactionExample = interactions.rows[0]
  const lookup = await run('lookup', { ids: ['槲皮素', '117-39-5', '槲皮素二水合物', conflict, '117-39-9'] })
  assert.deepEqual(
    lookup.rows.map((r) => r.status),
    ['confirmed', 'confirmed', 'related', 'conflict', 'invalid'],
  )
  assert.equal(lookup.rows[0].match.chembl, 'CHEMBL50')
  assert.equal(lookup.rows[0].match.key, lookup.rows[1].match.key)
  assert.notEqual(lookup.rows[0].match.key, lookup.rows[2].match.key)
  assert.equal(lookup.rows[3].match, null)
  summary.lookup = lookup.stats
  const props = await run('properties', { id: 'CCO', kind: 'smiles' })
  assert.equal(props.computed.key, 'LFQSCWFLJHTTHZ-UHFFFAOYSA-N')
  assert.equal(props.computed.formula, 'C2H6O')
  assert.ok(props.computed.mw > 46 && props.computed.mw < 47)
  summary.localStructure = { formula: props.computed.formula, mw: props.computed.mw }
  const sample = await run('activity', { id: 'CHEMBL50', limit: 4 })
  assert.equal(sample.chembl, 'CHEMBL50')
  assert.equal(sample.rows.length, 4)
  assert.ok(sample.rows.every((x) => x.chembl === sample.chembl && x.id && x.assay))
  const filtered = await run('activity', { id: 'CHEMBL50', standardType: 'IC50', limit: 5 })
  assert.ok(filtered.rows.length && filtered.rows.every((x) => x.standardType === 'IC50'))
  const withheld = await run('activity', { id: conflict })
  assert.equal(withheld.row.status, 'conflict')
  assert.ok(!withheld.rows?.length)
  const targets = await run('targets', { id: 'CID 5280343', limit: 4 })
  assert.ok(targets.items > 0 && targets.rows.every((t) => t.id && t.count > 0))
  assert.equal(targets.items, sample.matching.targets)
  summary.evidence = {
    loaded: sample.loaded,
    summary: sample.matching,
    matchingIC50: filtered.items,
    conflictSuppressed: true,
  }

  const form = await run('template')
  const books = await receipt(form, 'xlsx', 'template')
  assert.deepEqual(Object.keys(books), ['输入', '填写说明', '示例'])
  const example = { path: basename(form.path), sheet: '示例' }
  const columns = await run('inspect', example)
  assert.deepEqual(columns.visibleSheets, Object.keys(books))
  assert.ok(columns.canAutoSelect)
  const xlsxBatch = await run('batch', { ...example, idColumn: columns.idColumns[0].header })
  const checked = await receipt(xlsxBatch, 'xlsx', 'XLSX import')
  assert.deepEqual(Object.keys(checked), sheets)
  assert.equal(xlsxBatch.stats.total, books['示例'].length)
  assert.equal(checked[sheets[1]].length, xlsxBatch.stats.total)
  assert.ok(xlsxBatch.stats.duplicates > 0 && xlsxBatch.stats.related > 0)
  assert.equal(hash(await readFile(form.path)), form.sha256)

  await writeFile('identity.csv', csvText, { flag: 'wx' })
  await writeFile('identity.sdf', sdf, { flag: 'wx' })
  const csvInfo = await run('inspect', { path: 'identity.csv' })
  assert.equal(csvInfo.idColumns[0].header, '化合物')
  const csvBatch = await run('batch', { path: 'identity.csv', format: 'csv' })
  assert.equal(csvBatch.stats.conflict, 1)
  const textRows = await receipt(csvBatch, 'csv', 'CSV import')
  assert.deepEqual(
    textRows.map((x) => x['状态']),
    ['已确认', '已确认', '信息冲突', '需检查'],
  )
  assert.equal(textRows[3]['原始输入'], "'=1+1")
  assert.equal(await readFile('identity.csv', 'utf8'), csvText)
  const sdfInfo = await run('inspect', { path: 'identity.sdf' })
  assert.equal(sdfInfo.format, 'sdf')
  const structureBatch = await run('batch', { path: 'identity.sdf', format: 'xlsx' })
  const structureRows = await receipt(structureBatch, 'xlsx', 'SDF import')
  assert.deepEqual(
    structureRows[sheets[1]].map((x) => x['状态']),
    ['已确认', '已确认', '信息冲突'],
  )
  assert.equal(structureRows[sheets[1]][0]['PubChem CID'], '962')
  assert.equal(await readFile('identity.sdf', 'utf8'), sdf)
  summary.imports = { xlsx: xlsxBatch.stats, csv: csvBatch.stats, sdf: structureBatch.stats }

  const ids = ['CHEMBL50', '117-39-5', conflict]
  const excel = await receipt(await run('export', { ids, format: 'xlsx' }), 'xlsx', 'XLSX export')
  const csv = await receipt(await run('export', { ids, format: 'csv' }), 'csv', 'CSV export')
  assert.deepEqual(Object.keys(excel), sheets)
  assert.equal(excel[sheets[4]].length, sample.loaded)
  assert.ok(excel[sheets[4]].every((x) => x['ChEMBL ID'] === 'CHEMBL50'))
  assert.deepEqual(
    csv.map((x) => x['状态']),
    excel[sheets[1]].map((x) => x['状态']),
  )
  assert.equal(csv[2]['ChEMBL ID'], '')
  assert.equal(excel[sheets[1]][1]['同一身份首行'], '1')
  const measured = excel[sheets[4]].find((x) => x['测量 ID'] === String(sample.rows[0].id))
  assert.ok(measured)
  assert.equal(measured['关系符'], sample.rows[0].relation ?? '')
  assert.equal(measured['实验 ID'], sample.rows[0].assay)
  assert.equal(measured['文献 ID'], sample.rows[0].doc ?? '')
  for (const k of expected) assert.ok(summary.calls[k] > 0)
  summary.status = 'PASS'
  console.log(JSON.stringify(summary, null, 2))
} finally {
  await shell.fiber.dispose()
}
