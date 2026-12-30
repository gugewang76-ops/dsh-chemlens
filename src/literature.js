const field = (s, n) =>
  typeof s === 'string'
    ? s
        .replace(/<\/?(?:sub|sup|i|b|em|strong)>/gi, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, n)
    : ''
export function paperFrom(record) {
  const paper = field(record?.title, 450)
  if (!paper || /^(to be published|unpublished|not published)\.?$/i.test(paper)) return {}
  const journal = field(
    record?.journal_info?.ISO_abbreviation || record?.journal_info?.pdb_abbreviation || record?.journal,
    90,
  )
  return { paper, ...(journal ? { journal } : {}) }
}
export function primaryPaper(papers) {
  if (!Array.isArray(papers)) return undefined
  return papers.length === 1 ? papers[0] : papers.find((c) => c.is_primary === true)
}
export function samePaper(row, entry) {
  if (!entry) return false
  const pmid = String(entry.pubmed_id || '')
  const doi = (entry.doi || '').toLowerCase()
  if (row.pmid && pmid && String(row.pmid) !== pmid) return false
  if (row.doi && doi && row.doi.toLowerCase() !== doi) return false
  return !!(
    (row.pmid && pmid === String(row.pmid)) ||
    (row.doi && doi === row.doi.toLowerCase()) ||
    (row.doc && entry.document_chembl_id === row.doc)
  )
}
