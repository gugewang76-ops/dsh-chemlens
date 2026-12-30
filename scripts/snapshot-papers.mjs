// Small, provenance-checked bibliography for the local evidence examples.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { request } from '../src/online.js'
import { unique } from '../src/engine.js'
import { proteinRecords } from '../src/proteins.js'
import { samePaper, primaryPaper, paperFrom } from '../src/literature.js'
const read = (f) => JSON.parse(readFileSync(f, 'utf8')),
  db = (n) => read('data/' + n + '.json')
const dir = process.argv[2] || join(homedir(), 'workspace/dsh-chemlens/work/0.2.0/papers')
mkdirSync(dir, { recursive: true })
const a = db('activities'),
  b = db('protein-snapshots'),
  s = db('structure-snapshots')
for (const ref of db('reference')) {
  a[ref.molecule.chembl] = ref.activity
  b[ref.molecule.chembl] = { binding: ref.binding }
}
const records = Object.entries(a).flatMap(([cm, act]) =>
  proteinRecords(cm, act.rows, { ...b[cm], structures: s[act.key] }, act.key),
)
const tasks = []
const entries = new Map()
async function fetchGroup(key, url, ids) {
  try {
    return await request(url)
  } catch (e) {
    if (key !== 'doc' || ids.length <= 10 || e.status === 429) throw e
    const documents = []
    for (let i = 0; i < ids.length; i += 10) {
      const part = ids.slice(i, i + 10)
      const short = url
        .replace(ids.join(','), part.join(','))
        .replace('&limit=' + ids.length, '&limit=' + part.length)
      const response = await request(short)
      if (!Array.isArray(response?.documents)) throw e
      documents.push(...response.documents)
    }
    return { documents }
  }
}
for (const key of ['doc', 'pdb']) {
  const codes = unique(records.map((r) => r[key])).sort()
  const size = key === 'doc' ? 50 : 22
  for (let i = 0; i < codes.length; i += size) {
    const slice = codes.slice(i, i + size)
    const url =
      'https://www.ebi.ac.uk/' +
      (key === 'doc'
        ? 'chembl/api/data/document.json?document_chembl_id__in=' +
          slice.join(',') +
          '&limit=' +
          slice.length +
          '&only=document_chembl_id,pubmed_id,doi,year,title,journal'
        : 'pdbe/api/pdb/entry/publications/' + slice.join(',').toLowerCase())
    tasks.push(async () => {
      const file = join(dir, key + '-' + i + '.json')
      const cached = existsSync(file) ? read(file) : null
      const reply = cached?.url === url ? cached.reply : await fetchGroup(key, url, slice)
      if (!reply) throw Error('Missing response')
      if (!cached || cached.url !== url) writeFileSync(file, JSON.stringify({ url, reply }))
      let n = 0
      for (const id of slice) {
        const x =
          key === 'doc'
            ? reply?.documents?.find((d) => d.document_chembl_id === id)
            : primaryPaper(reply[id.toLowerCase()])
        if (!x || !records.some((r) => r[key] === id && samePaper(r, x))) continue
        const article = paperFrom(x)
        if (!article.paper) continue
        entries.set(id, { ...article, pmid: String(x.pubmed_id || ''), doi: x.doi || '' })
        n++
      }
      console.log(key, i, n, slice.length)
    })
  }
}
async function work() {
  while (tasks.length) {
    try {
      await tasks.shift()()
    } catch (e) {
      console.warn('Skipped', e.message)
    }
  }
}
await Promise.all([work(), work()])
const out = Object.fromEntries([...entries].sort(([a], [b]) => a.localeCompare(b, 'en')))
const count = records.filter((r) => out[r.doc || r.pdb]).length
console.log('Bibliography indexed', entries.size, 'records covered', count, 'of', records.length)
if (count < 20) throw Error('Not enough source records')
writeFileSync('data/protein-sources.json', JSON.stringify(out) + '\n')
