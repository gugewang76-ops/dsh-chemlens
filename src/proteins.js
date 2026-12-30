import { chemRE, keyRE, unique } from './engine.js'
import { measure, pointValue, refURL, chemURL } from './evidence.js'

export const proteinKinds = {
  structure: '结构接触',
  mechanism: '直接互作注释',
  affinity: '亲和力测量',
  inhibition: '抑制测量',
}
const rank = { structure: 0, mechanism: 1, affinity: 2, inhibition: 3 }
const pid = /^[1-9]\d{0,18}$/
const accession = /^(?:[OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9](?:[A-Z][A-Z0-9]{2}[0-9]){1,2})(?:-\d+)?$/
const negative =
  /\b(?:inactive|inconclusive|inconclusive activity|not (?:active|determined|detected|tested|inhibitory)|no (?:activity|inhibition|binding|effect|interaction)|non[- ]?binder|negative|undetermined|inaccurate|interference|unreliable|invalid)\b/i

// Score 9 describes target assignment, not the strength or biological relevance of the effect.
export function evidenceKind(r, cm) {
  if (
    !chemRE.test(cm) ||
    r?.chembl !== cm ||
    r.targetType !== 'SINGLE PROTEIN' ||
    !chemRE.test(r.targetId) ||
    !accession.test(r.uniprot) ||
    !r.target ||
    r.componentAccessions?.length ||
    r.duplicate ||
    (r.validity && r.validity !== 'Manually validated') ||
    (r.variantAccession && r.variantAccession.split('-')[0] !== r.uniprot.split('-')[0])
  )
    return null
  if (r.mechanismId) return r.direct === true && pid.test(r.mechanismId) && r.mechanism ? 'mechanism' : null
  if (
    !pid.test(r.id) ||
    !chemRE.test(r.assay) ||
    r.confidence !== 9 ||
    r.assayType !== 'B' ||
    pointValue(r) === null ||
    negative.test([r.comment, r.textValue, r.rawTextValue].join(' ')) ||
    (r.mutation && /multiple|unspecified/i.test(r.mutation))
  )
    return null
  if (['Kd', 'Ki'].includes(r.standardType)) return 'affinity'
  if (r.standardType === 'IC50') return 'inhibition'
  return null
}

export const proteinText = (r) => (r.pdb ? 'PDB ' + r.pdb + ' · 链 ' + r.chain : r.mechanism || measure(r))
export const primarySource = (r) => {
  if (r.pmid && pid.test(r.pmid)) return { label: 'PMID ' + r.pmid, url: refURL({ pmid: r.pmid }) }
  if (r.doi && /^10\.\d{4,9}\/[^\s\\]+$/i.test(r.doi))
    return { label: 'DOI ' + r.doi, url: refURL({ doi: r.doi }) }
  if (chemRE.test(r.doc)) return { label: '文献 ' + r.doc, url: chemURL('document', r.doc) }
  if (r.pdb) return { label: 'PDB ' + r.pdb, url: pdbURL(r.pdb) }
  if (r.mechanismId) return { label: 'ChEMBL 机制 #' + r.mechanismId, url: mechanismURL(r.mechanismId) }
  return { label: '实验 ' + r.assay, url: chemURL('assay', r.assay) }
}
export const mechanismURL = (id) =>
  'https://www.ebi.ac.uk/chembl/api/data/mechanism/' + encodeURIComponent(id) + '.json'
export const proteinURL = (id) => 'https://www.uniprot.org/uniprotkb/' + encodeURIComponent(id) + '/entry'
export const pdbURL = (id) => 'https://www.rcsb.org/structure/' + encodeURIComponent(id)
export const evidenceId = (r) =>
  r.pdb ? 'p' + r.pdb + '-' + r.ligand + '-' + r.uniprot : r.mechanismId ? 'm' + r.mechanismId : 'a' + r.id
export const sourceTags = (r) => unique([r.pmid, ...(r.pmids || [])].filter((s) => pid.test(s)))
export const proteinCitations = (r) => {
  const ids = sourceTags(r)
  return ids.length
    ? ids.map((x) => 'pmid:' + x)
    : r.doi
      ? ['doi:' + r.doi.toLowerCase()]
      : r.doc
        ? [r.doc]
        : []
}
export function proteinRecords(cm, rows = [], extra = {}, key) {
  const byId = new Map()
  const attached = key && extra?.key && extra.key !== key ? {} : extra
  const checked = (source) => (source?.key && key && source.key !== key ? [] : source?.rows)
  for (const set of [rows, checked(attached?.binding), checked(attached?.mechanisms)]) {
    for (const r of set || []) {
      if (r?.chembl !== cm) continue
      const k = evidenceId(r),
        previous = byId.get(k)
      if (previous && previous.targetId !== r.targetId) continue
      // Keep more complete metadata when a freshly retrieved page is missing joins.
      if (previous && !evidenceKind(r, cm) && !r.targetType && !r.validity && !r.duplicate) continue
      const same =
        previous &&
        previous.doc === r.doc &&
        previous.assay === r.assay &&
        !(previous.pmid && r.pmid && previous.pmid !== r.pmid) &&
        !(previous.doi && r.doi && previous.doi !== r.doi)
      const e = { ...r }
      if (same)
        for (const k of ['pmid', 'doi', 'paper', 'journal']) if (!e[k] && previous[k]) e[k] = previous[k]
      const kind = evidenceKind(e, cm)
      if (kind) byId.set(k, { ...e, kind })
      else byId.delete(k)
    }
  }
  for (const r of checked(attached?.structures) || []) {
    if (
      keyRE.test(key) &&
      r.key === key &&
      accession.test(r.uniprot) &&
      r.target &&
      r.chain &&
      /^[A-Z0-9]{3,5}$/.test(r.ligand) &&
      /^[1-9][A-Z0-9]{3}$/.test(r.pdb)
    )
      byId.set(evidenceId(r), { ...r, kind: 'structure' })
  }
  return [...byId.values()].sort(
    (a, b) =>
      rank[a.kind] - rank[b.kind] ||
      (b.year || 0) - (a.year || 0) ||
      evidenceId(a).localeCompare(evidenceId(b), 'en'),
  )
}
export function groupProteins(records, { kind, q, organism } = {}) {
  const text = (q || '').trim().toLowerCase(),
    result = new Map()
  for (const r of records) {
    if ((kind && r.kind !== kind) || (organism && r.organism !== organism)) continue
    const key = [r.uniprot, r.organism || '', r.mutation || '', r.variantAccession || ''].join('|')
    if (!result.has(key))
      result.set(key, {
        key,
        name: r.target,
        gene: r.gene,
        uniprot: r.uniprot,
        organism: r.organism,
        mutation: r.mutation,
        variant: r.variantAccession,
        rows: [],
      })
    const item = result.get(key)
    item.gene ||= r.gene
    item.rows.push(r)
  }
  const matches = (r) =>
    [
      r.gene,
      r.target,
      r.uniprot,
      r.targetId,
      r.organism,
      r.mutation,
      r.variantAccession,
      r.mechanism,
      r.assay,
      r.doc,
      r.id,
      r.doi,
      r.pdb,
      r.ligand,
      r.paper,
      r.journal,
      ...sourceTags(r),
    ]
      .join(' ')
      .toLowerCase()
      .includes(text)
  return [...result.values()]
    .filter((g) => !text || g.rows.some(matches))
    .map((g) =>
      text ? { ...g, rows: g.rows.slice().sort((a, b) => Number(matches(b)) - Number(matches(a))) } : g,
    )
    .map((g) => ({
      ...g,
      kinds: unique(g.rows.map((r) => r.kind)),
      citations: unique(g.rows.flatMap(proteinCitations)),
    }))
    .sort(
      (a, b) =>
        rank[a.kinds[0]] - rank[b.kinds[0]] ||
        b.citations.length - a.citations.length ||
        b.rows.length - a.rows.length ||
        (a.gene || a.name).localeCompare(b.gene || b.name, 'en'),
    )
}
