import { keyRE, unique } from './engine.js'
import { request, crossref } from './online.js'
import { paperFrom, primaryPaper } from './literature.js'

const ebi = 'https://www.ebi.ac.uk/pdbe/'
const code = /^[0-9A-Z]{3,5}$/
const entry = /^[1-9][a-z0-9]{3}$/i
const accession = /^[A-Z0-9]{6,10}(?:-\d+)?$/
const text = (v) => (typeof v === 'string' ? v.trim().slice(0, 220) : '')
const group = (ids, limit) =>
  Array.from({ length: Math.ceil(ids.length / limit) }, (_, i) => ids.slice(i * limit, (i + 1) * limit))
async function componentIds(key, get) {
  const query = {
    query: {
      type: 'terminal',
      service: 'text_chem',
      parameters: { attribute: 'rcsb_chem_comp_descriptor.InChIKey', operator: 'exact_match', value: key },
    },
    return_type: 'mol_definition',
  }
  try {
    const response = await get(
      'https://search.rcsb.org/rcsbsearch/v2/query?json=' + encodeURIComponent(JSON.stringify(query)),
    )
    if (!response) return { ids: [] }
    if (response.result_type !== 'mol_definition' || !Array.isArray(response.result_set))
      throw Error('PDB 配体检索返回格式异常。')
    return {
      ids: unique(response.result_set.map((x) => x.identifier).filter((s) => code.test(s))),
      total: response.total_count,
    }
  } catch (err) {
    const fallback = await crossref(key, get)
    if (!fallback.ligands?.length) throw err
    return { ids: fallback.ligands, fromUniChem: true }
  }
}
// A structure is linked to its interacting chain only, not all polymers deposited with the ligand.
export async function fetchStructures(key, { signal, fetcher = request } = {}) {
  if (!keyRE.test(key)) throw Error('PDB 结构检索需要完整 InChIKey。')
  const get = (url, body) => {
    signal?.throwIfAborted()
    return fetcher(url, signal, body)
  }
  const { ids, total, fromUniChem } = await componentIds(key, get)
  const map = new Map(),
    notes = new Set()
  if (fromUniChem) notes.add('配体编号来自 UniChem')
  if (ids.length > 4 || total > ids.length) notes.add('仅核对前 4 种配体编号')
  let successes = 0
  for (const ligand of ids.slice(0, 4)) {
    try {
      const summary = await get(ebi + 'api/pdb/compound/summary/' + ligand)
      if (
        !summary?.[ligand]?.some((x) => x.inchi_key === key && x.release_status === 'REL' && !x.superseded_by)
      ) {
        notes.add('已跳过未能核对完整结构的配体')
        continue
      }
      const result = await get(ebi + 'graph-api/compound/uniprot/' + ligand)
      if (result && !Array.isArray(result[ligand])) throw Error('PDBe 未返回接触链列表。')
      successes++
      for (const p of result?.[ligand] || []) {
        if (!accession.test(p.uniprot_id) || !text(p.name)) continue
        for (const c of p.interacting_chains || []) {
          const chain = text(c.auth_asym_id) || text(c.struct_asym_id)
          if (!entry.test(c.pdb_id) || !chain) continue
          const pdb = c.pdb_id.toUpperCase(),
            id = p.uniprot_id + '|' + pdb + '|' + ligand
          if (!map.has(id))
            map.set(id, {
              key,
              pdb,
              ligand,
              uniprot: p.uniprot_id,
              target: text(p.name),
              organism: text(p.organism?.scientific_name),
              chains: [],
              source: 'PDBe · PDB',
            })
          map.get(id).chains.push(chain)
        }
      }
    } catch (e) {
      signal?.throwIfAborted()
      notes.add('部分结构来源暂不可用')
    }
  }
  if (ids.length && !successes) throw Error('未能核实 PDB 配体与接触蛋白，已保留其他证据。')
  const all = [...map.values()]
    .map(({ chains, ...r }) => ({ ...r, chain: unique(chains).sort().join(', ') }))
    .sort(
      (a, b) =>
        Number(b.organism === 'Homo sapiens') - Number(a.organism === 'Homo sapiens') ||
        a.pdb.localeCompare(b.pdb, 'en'),
    )
  const rows = all.slice(0, 120)
  if (all.length > rows.length) notes.add('列出前 120 条结构证据，人源优先')
  const pdbs = unique(rows.map((r) => r.pdb.toLowerCase())),
    proteins = unique(rows.map((r) => r.uniprot.split('-')[0]))
  const tasks = []
  for (const batch of group(pdbs, 24))
    tasks.push(async () => {
      const citations = await get(ebi + 'api/pdb/entry/publications/' + batch.join(','))
      for (const row of rows) {
        const pdb = row.pdb.toLowerCase()
        if (!batch.includes(pdb)) continue
        const papers = citations?.[pdb] || []
        // Multiple publications may include secondary references. In that case link the structure itself.
        const paper = primaryPaper(papers)
        if (!paper) continue
        if (/^[1-9]\d{0,9}$/.test(paper.pubmed_id)) row.pmid = String(paper.pubmed_id)
        if (/^10\.\d{4,9}\/[^\s\\]+$/i.test(paper.doi)) row.doi = paper.doi
        if (/^\d{4}$/.test(paper.journal_info?.year)) row.year = Number(paper.journal_info.year)
        if (row.pmid || row.doi) Object.assign(row, paperFrom(paper))
      }
    })
  for (const batch of group(proteins, 60))
    tasks.push(async () => {
      const response = await get(
        'https://rest.uniprot.org/uniprotkb/accessions?accessions=' +
          batch.join(',') +
          '&fields=accession,gene_primary&format=json',
      )
      for (const p of response?.results || []) {
        const gene = text(p.genes?.[0]?.geneName?.value)
        if (!gene || p.genes.length !== 1 || !batch.includes(p.primaryAccession)) continue
        for (const r of rows) if (r.uniprot.split('-')[0] === p.primaryAccession) r.gene = gene
      }
    })
  async function worker() {
    while (tasks.length) {
      try {
        await tasks.shift()()
      } catch {
        signal?.throwIfAborted()
        notes.add('部分文献或基因符号未取回')
      }
    }
  }
  await Promise.all([worker(), worker(), worker()])
  signal?.throwIfAborted()
  return {
    key,
    rows,
    total: all.length,
    date: new Date().toISOString(),
    partial: all.length > rows.length || notes.size > 0,
    note: [...notes].join('。'),
  }
}
