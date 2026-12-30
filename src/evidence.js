import { unique } from './engine.js'
export const assayNames = { B: '结合', F: '功能', A: 'ADME', T: '毒性', P: '理化', U: '未分类' }
export const colors = { B: '#2376ed', F: '#0aa699', A: '#8462dc', T: '#ec8354', P: '#00a7cf', U: '#94a6c3' }
export const chemURL = (type, id) =>
  'https://www.ebi.ac.uk/chembl/explore/' + type + '/' + encodeURIComponent(id)
export const pubURL = (id) => 'https://pubchem.ncbi.nlm.nih.gov/compound/' + encodeURIComponent(id)
export const refURL = (r) =>
  r.pmid
    ? 'https://pubmed.ncbi.nlm.nih.gov/' + encodeURIComponent(r.pmid) + '/'
    : r.doi
      ? 'https://doi.org/' + encodeURIComponent(r.doi).replaceAll('%2F', '/')
      : r.doc
        ? chemURL('document', r.doc)
        : null
export const isSet = (x) => x !== null && x !== undefined && x !== ''
export function measure(r, raw = false) {
  const [t, rel, v, u, top, txt] = raw
    ? [r.rawType, r.rawRelation, r.rawValue, r.rawUnit, r.rawUpperValue, r.rawTextValue]
    : [r.standardType, r.relation, r.value, r.unit, r.upperValue, r.textValue]
  const val = isSet(v) ? String(v) + (isSet(top) ? ' – ' + top : '') : txt
  return [t, isSet(val) ? rel : null, val, isSet(val) ? u : null].filter(isSet).join(' ') || '—'
}
export function groups(rows, get) {
  const map = new Map()
  for (const r of rows) {
    const k = get(r)
    if (!k) continue
    if (!map.has(k)) map.set(k, [])
    map.get(k).push(r)
  }
  return [...map.entries()].sort((a, b) => b[1].length - a[1].length)
}
export const targets = (rows) =>
  groups(rows, (r) => r.targetId).map(([id, rs]) => {
    const pick = (k) => rs.find((r) => isSet(r[k]))?.[k]
    return {
      id,
      name: pick('target') || id,
      gene: pick('gene'),
      type: pick('targetType'),
      organism: pick('organism'),
      uniprot: pick('uniprot'),
      count: rs.length,
      types: unique(rs.map((r) => r.standardType)),
      assays: unique(rs.map((r) => r.assay)).length,
      docs: unique(rs.map((r) => r.doc || r.pmid || r.doi)).length,
    }
  })
export function evidenceStats(rows) {
  return {
    records: rows.length,
    targets: unique(rows.map((r) => r.targetId)).length,
    assays: unique(rows.map((r) => r.assay)).length,
    docs: unique(rows.map((r) => r.doc || r.pmid || r.doi)).length,
  }
}
export const pointValue = (r) => {
  if (
    r.relation !== '=' ||
    !isSet(r.value) ||
    isSet(r.upperValue) ||
    r.duplicate ||
    (r.validity && r.validity !== 'Manually validated')
  )
    return null
  const mult = new Map([
    ['pM', 0.001],
    ['nM', 1],
    ['uM', 1e3],
    ['μM', 1e3],
    ['µM', 1e3],
    ['mM', 1e6],
    ['M', 1e9],
  ]).get(r.unit)
  const val = Number(r.value) * mult
  return Number.isFinite(val) && val > 0 ? val : null
}
export function filterRows(rows, { targetId, organism, standardType, assayType, q, exact } = {}) {
  const search = String(q || '')
    .trim()
    .toLowerCase()
  return rows.filter(
    (r) =>
      (!targetId || targetId === r.targetId) &&
      (!organism || r.organism === organism) &&
      (!standardType || standardType === r.standardType) &&
      (!assayType || assayType === r.assayType) &&
      (!exact || pointValue(r) !== null) &&
      (!search ||
        [
          r.target,
          r.gene,
          r.targetId,
          r.assay,
          r.pmid,
          r.doi,
          r.doc,
          r.id,
          r.standardType,
          r.description,
          r.uniprot,
          r.cell,
          r.comment,
          r.mutation,
        ]
          .join(' ')
          .toLowerCase()
          .includes(search)),
  )
}
export const sourceNames = [
  'PubChem · https://pubchem.ncbi.nlm.nih.gov/',
  'ChEBI 258 · https://www.ebi.ac.uk/chebi/',
  'UniChem · https://www.ebi.ac.uk/unichem/',
  'ChEMBL 37 · https://www.ebi.ac.uk/chembl/ · CC BY-SA 3.0',
  'PDB 结构 · https://www.rcsb.org/ · PDBe 接触链 https://www.ebi.ac.uk/pdbe/',
  'UniProt · https://www.uniprot.org/ · CC BY 4.0',
  'Wikidata 中文名 · https://www.wikidata.org/ · CC0',
  'RDKit.js 2026.09.3 · 本地结构与描述符',
]
export function combinePages(a, b) {
  if (!a || !b.offset) return b
  if (
    a.total !== b.total ||
    b.offset !== a.nextOffset ||
    b.offset !== a.rows.length ||
    b.rows.some((r) => r.chembl !== a.rows[0]?.chembl)
  )
    throw Error('分页范围或分子发生变化，请还原快照后重新查询。')
  const rows = [...new Map([...a.rows, ...b.rows].map((r) => [r.id, r])).values()]
  if (rows.length !== a.rows.length + b.rows.length) throw Error('数据源出现跨页重复，请重新查询。')
  const meta = a.metadataPartial || b.metadataPartial
  return {
    ...b,
    offset: 0,
    rows,
    metadataPartial: meta,
    partial: !!(b.nextOffset != null || b.total == null || rows.length < b.total),
    note: meta ? '部分关联信息未取回。' : undefined,
  }
}
