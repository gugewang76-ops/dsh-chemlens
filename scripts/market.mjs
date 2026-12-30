// Run from the repository root after creating the release commit.
// For npm, pass the public registry's time[version] only after checking the tarball.
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const [hash, releasedAt] = process.argv.slice(2)
assert.match(hash ?? '', /^[a-f0-9]{40}$/, 'Provide the full release commit.')
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const pkg = JSON.parse(git('show', hash + ':package.json'))
assert.equal(pkg.name, 'dsh-chemlens')
assert.match(pkg.version, /^\d+\.\d+\.\d+$/)
const url = 'https://github.com/gugewang76-ops/dsh-chemlens'
const description = {
  zh: 'ChemLens 化合物身份与活性助手，核对中英文名、CAS 与结构，自动补全活性，按互作蛋白查看实验和文献，导出 Excel。',
  en: 'Resolve compound identifiers, look up bioactivity and trace reported protein interactions to experiments and publications.',
}
const keywords = [
  'ChemLens', '化合物', '化合物身份与活性助手', '化合物身份', '生物活性', '互作蛋白',
  '靶点', '分子结构', 'PubChem', 'ChEMBL', 'UniProt', 'PDB', 'CAS', 'SMILES', 'InChIKey',
]
function update(file, source, publishTimestamp) {
  assert.ok(Number.isSafeInteger(publishTimestamp) && publishTimestamp > 0)
  const doc = JSON.parse(readFileSync(file, 'utf8'))
  assert.equal(doc.format, 1)
  const entry = doc.plugins.find((p) => p.name === pkg.name)
  assert.equal(entry.repository.url, url)
  assert.ok(entry.versions.every((v) => v.source.type === source.type))
  const older = entry.versions.filter((v) => v.version !== pkg.version)
  assert.ok(older.every((v) => v.publishTimestamp <= publishTimestamp), 'Refuse to roll back an index')
  const current = { version: pkg.version, publishTimestamp, source, engines: pkg.engines }
  const prior = entry.versions.find((v) => v.version === pkg.version)
  if (prior) assert.deepEqual(current, prior, 'Published version metadata changed')
  // Keep the catalog tile usable even on networks where raw.githubusercontent.com is slow.
  const svg = git('show', hash + ':assets/icon.svg')
  assert.ok(Buffer.byteLength(svg) < 4096 && !/<script|<image|href=|onload=/i.test(svg))
  entry.icon = 'data:image/svg+xml;base64,' + Buffer.from(svg, 'utf8').toString('base64')
  entry.description = description
  entry.keywords = keywords
  entry.metadata = { category: 'tools' }
  entry.versions = [current, ...older]
  if (source.type === 'git') doc.description = description
  writeFileSync(file, JSON.stringify(doc, null, 2) + '\n')
}

update('index.json', { type: 'git', url, commit: hash }, Number(git('show', '-s', '--format=%ct', hash)))
if (releasedAt) {
  update('npm-index.json', { type: 'npm' }, Math.floor(Date.parse(releasedAt) / 1000))
}
