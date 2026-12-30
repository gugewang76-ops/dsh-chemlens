import { build } from 'esbuild'
import { readFileSync as read, writeFileSync as write, mkdirSync, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { Resvg } from '@resvg/resvg-js'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const readJSON = (p) => JSON.parse(read(p, 'utf8'))
const pkg = readJSON('package.json')
const raw = readJSON('data/compounds.json'),
  activities = readJSON('data/activities.json')
const snapshot = readJSON('data/identity-meta.json')
const bindings = readJSON('data/protein-snapshots.json')
const structures = readJSON('data/structure-snapshots.json')
const bibliography = readJSON('data/protein-sources.json')
for (const { molecule: m, activity, binding } of readJSON('data/reference.json')) {
  if (
    raw.some((x) => x.key === m.key || x.cid === m.cid) ||
    activity.key !== m.key ||
    binding.key !== m.key ||
    binding.rows.some((r) => r.chembl !== m.chembl)
  )
    throw Error('补充快照标识冲突')
  raw.push(m)
  activities[m.chembl] = activity
  bindings[m.chembl] = { ...bindings[m.chembl], key: m.key, binding }
}
const proteins = {}
for (const m of raw) {
  const extra = bindings[m.chembl],
    pdb = structures[m.key]
  if (!extra && !pdb) continue
  if (
    (extra &&
      (extra.key !== m.key ||
        ['binding', 'mechanisms'].some((k) => extra[k]?.rows?.some((r) => r.chembl !== m.chembl)))) ||
    (pdb && (pdb.key !== m.key || pdb.rows.some((r) => r.key !== m.key)))
  )
    throw Error('互作证据标识冲突 ' + m.key)
  proteins[m.key] = { ...extra, structures: pdb }
}
for (const group of [
  ...Object.values(activities),
  ...Object.values(bindings).map((x) => x.binding),
  ...Object.values(structures),
]) {
  for (const r of group?.rows || []) {
    const citation = bibliography[r.pdb || r.doc]
    if (!citation?.paper) continue
    if (r.pmid && citation.pmid && r.pmid !== citation.pmid) continue
    if (r.doi && citation.doi && r.doi.toLowerCase() !== citation.doi.toLowerCase()) continue
    if (r.pdb && !((r.pmid && citation.pmid) || (r.doi && citation.doi))) continue
    r.paper = citation.paper
    if (citation.journal) r.journal = citation.journal
  }
}
const date = (snapshot.date || snapshot.retrieved || snapshot.snapshot || new Date().toISOString()).slice(
  0,
  10,
)
const ids = new Set(raw.map((m) => m.chembl))
if (!raw.length || !Object.keys(activities).length) throw Error('缺少离线数据')
for (const [id, a] of Object.entries(activities)) {
  if (!ids.has(id) || !a.key || raw.find((m) => m.chembl === id)?.key !== a.key)
    throw Error('活性对应结构未核实 ' + id)
  if (a.rows.some((r) => r.chembl !== id)) throw Error('活性混入其他分子 ' + id)
}
for (const p of ['lib', 'build/' + pkg.version, 'assets']) mkdirSync(p, { recursive: true })
let credits = '# ChemLens ' + pkg.version + ' · 数据与第三方组件\n\n'
for (const p of ['IDENTITY.md', 'ACTIVITY.md', 'scripts/saxes-license.txt', 'scripts/rdkit-license.txt']) {
  if (existsSync(p))
    credits += '\n\n' + (p.includes('rdkit') ? '## RDKit.js 2026.9.3\n\n' : '') + read(p, 'utf8').trim()
}
for (const name of ['lucide-react', 'fflate', 'xmlchars', 'react', 'react-dom', 'scheduler']) {
  const dir = 'node_modules/' + name + '/'
  credits +=
    '\n\n## ' + name + ' ' + readJSON(dir + 'package.json').version + '\n\n' + read(dir + 'LICENSE', 'utf8')
}
write('THIRD_PARTY.md', credits)
const icon = new Resvg(read('assets/icon.svg'), { fitTo: { mode: 'width', value: 256 } }).render().asPng()
write('assets/icon.png', icon)
const zip = (v) => gzipSync(v, { level: 9 }).toString('base64')
const object = {
  data: zip(JSON.stringify({ molecules: raw, activities, proteins, date })),
  wasm: zip(read(require.resolve('@rdkit/rdkit/RDKit_minimal.wasm'))),
}
const literal = JSON.stringify(object)
const header = 'window.__ModuleLoader__.load({id:' + JSON.stringify(pkg.name) + ','
write(
  'lib/client.data.js',
  header + 'chunk:"client.data.js",factory:require=>(/*PAYLOAD*/' + literal + '/*END*/)});\n',
)
const banner =
  'import {createRequire as makeRequire} from "node:module";import {fileURLToPath as filePath} from "node:url";const require=makeRequire(import.meta.url),__dirname=filePath(new URL(".",import.meta.url)),__filename=filePath(import.meta.url);'
const common = {
  bundle: true,
  preserveSymlinks: true,
  charset: 'utf8',
  legalComments: 'inline',
  alias: { fflate: 'fflate/browser' },
}
await build({
  ...common,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  entryPoints: ['src/host.js'],
  outfile: 'index.js',
  banner: { js: banner },
})
const conf = {
  ...common,
  platform: 'browser',
  target: 'es2022',
  format: 'iife',
  minify: true,
  loader: { '.css': 'text', '.svg': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
  write: false,
}
async function pack(s, extra = {}) {
  return (await build({ ...conf, entryPoints: ['src/' + s], ...extra })).outputFiles[0].text
}
const worker = await pack('browser-worker.js', {
  external: ['fs', 'path', 'node:fs', 'node:path', 'crypto', 'node:crypto', 'url', 'node:url'],
  define: { ...conf.define, 'globalThis.process': 'undefined' },
})
conf.define.__CL_WORKER__ = JSON.stringify(worker)
const client = await pack('client.jsx', { format: 'cjs', external: ['react'] })
write(
  'lib/client.js',
  header +
    'factory:require=>{var module={exports:{}};var exports=module.exports;const __LOAD_CL__=()=>require.async("./client.data.js");' +
    client +
    ';return module.exports},meta:()=>({})});\n',
)
const preview = await pack('preview.jsx')
const esc = (s) => s.replace(/<\/script/gi, '<\\/script')
const policy =
  "default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; worker-src blob:; img-src data: blob:; base-uri 'none'; connect-src 'none'; form-action 'none'"
write(
  'build/' + pkg.version + '/ChemLens.html',
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="' +
    policy +
    '"><title>化合物身份与活性助手 · ChemLens ' +
    pkg.version +
    '</title><link rel="icon" href="data:image/png;base64,' +
    icon.toString('base64') +
    '"><style>body,html,#root{margin:0;width:100%;height:100%;overflow:hidden}</style></head><body><div id="root"></div><script type="text/plain" id="cl-data">' +
    literal +
    '</script><script type="text/plain" id="cl-credits">' +
    esc(credits) +
    '</script><script>' +
    esc(preview) +
    '</script></body></html>',
)
console.log(
  'Built',
  pkg.name,
  pkg.version,
  'molecules',
  raw.length,
  'activity sets',
  Object.keys(activities).length,
  'payload',
  literal.length,
  createHash('sha256').update(literal).digest('hex'),
)
