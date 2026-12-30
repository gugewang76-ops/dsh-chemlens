import { queryFor } from './identifiers.js'
import { keyRE, chemRE, idOf, parseQuery, matched } from './engine.js'
import { reconcile } from './online.js'
import { combinePages } from './evidence.js'
import { evidenceId } from './proteins.js'

export const channels = ['identity', 'activity', 'structures', 'binding', 'mechanisms']
export const proteinChannels = channels.slice(2)
export const lookupNames = {
  identity: '分子身份',
  activity: '活性测量',
  binding: '单蛋白实验',
  mechanisms: '作用机制',
  structures: 'PDB 结构',
}
function identityQuery(row) {
  if (!row?.parts) return queryFor(row)
  if (row.blockOnline || row.status !== 'unmatched' || row.parts.length > 5 || row.parts.length < 2)
    return null
  const parts = row.parts.map((p) => (p.match ? { match: p.match } : queryFor(p)))
  return parts.every(Boolean) ? { parts } : null
}
export function needsIdentity(row) {
  const m = row?.match
  return !row?.checked && !!identityQuery(row) && (!m || !m.chembl || (m.refresh && !m.live))
}
export function plan({ row, enabled, busy, tab, detail, live, proteins, jobs }) {
  if (!row || !enabled || busy) return []
  const ops = [],
    m = row.match
  const add = (op) => {
    if (!jobs[op]) ops.push(op)
  }
  if (needsIdentity(row)) add('identity')
  if (!m || m.disputed || !detail || detail.id !== idOf(m) || detail.blockEvidence) return ops
  if (chemRE.test(m.chembl)) {
    if (!live && (!detail.activity?.rows?.length || detail.activity?.refresh)) add('activity')
    if (tab === 'proteins') {
      if (!proteins?.binding) add('binding')
      if (!proteins?.mechanisms) add('mechanisms')
    }
  }
  if (tab === 'proteins' && keyRE.test(m.key) && !proteins?.structures) add('structures')
  return ops
}

export function argsFor(op, row, offset = 0) {
  if (op === 'identity') return identityQuery(row)
  if (op === 'structures') return { key: row?.match?.key }
  if (!chemRE.test(row?.match?.chembl)) return null
  return { chembl: row.match.chembl, offset, progressive: true }
}
// Preserve verified joins only for identical source records. Never carry an
// earlier protein or citation onto a different assay, ligand or structure.
export function retainMetadata(result, fallback, op) {
  if (
    !fallback?.rows?.length ||
    !result.rows.length ||
    result.offset ||
    (!result.metadataPartial && !result.partial && op !== 'structures')
  )
    return result
  const old = new Map(fallback.rows.map((r) => [evidenceId(r), r]))
  let supplemented = false
  const rows = result.rows.map((r) => {
    const v = old.get(evidenceId(r))
    if (
      !v ||
      r.chembl !== v.chembl ||
      v.targetId !== r.targetId ||
      v.assay !== r.assay ||
      v.doc !== r.doc ||
      (r.pdb && (v.key !== r.key || v.chain !== r.chain)) ||
      (v.uniprot && r.uniprot && v.uniprot !== r.uniprot) ||
      (v.pmid && r.pmid && v.pmid !== r.pmid) ||
      (v.doi && r.doi && v.doi !== r.doi)
    )
      return r
    const out = { ...r }
    const fields = ['gene', 'pmid', 'doi', 'year', 'paper', 'journal']
    if (
      result.metadataPartial &&
      !r.componentAccessions?.length &&
      (!r.targetType || r.targetType === v.targetType)
    )
      fields.push('uniprot', 'targetType', 'confidence', 'assayOrganism', 'cell')
    for (const field of fields)
      if ((out[field] === '' || out[field] == null) && v[field] != null && v[field] !== '') {
        out[field] = v[field]
        supplemented = true
      }
    return out
  })
  return supplemented
    ? {
        ...result,
        rows,
        supplemented: true,
        note: [result.note, '部分字段沿用同一记录的已核实信息。'].filter(Boolean).join(' '),
      }
    : result
}
// A multi-ID row is reconciled on the client. Only missing individual public
// identifiers are sent, and only when every part is safe to check.
async function checkParts(request, parts, signal) {
  let combined
  for (const item of [...parts].sort((a, b) => Number(!!b.match) - Number(!!a.match))) {
    signal.throwIfAborted()
    if (!item.match && combined?.match) {
      const { kind, value } = parseQuery(item.input, item.kind)
      if (['cid', 'chembl', 'chebi', 'key', 'cas'].includes(kind) && String(combined.match[kind]) === value)
        continue
    }
    const next = item.match
      ? matched(1, '', 'auto', [item.match], '已核对')
      : await request('identity', item, signal)
    signal.throwIfAborted()
    if (!next.match || !keyRE.test(next.match.key) || next.match.disputed)
      return {
        status: 'unmatched',
        match: null,
        candidates: [],
        reason: '部分标识未能唯一核实，已暂停关联。请逐项核对。',
      }
    combined = combined ? reconcile(combined, next) : next
    if (!combined.match) return { ...combined, reason: '各项标识的查询结果不一致，已暂停关联活性。' }
  }
  return { ...combined, reason: '多项标识已核对，指向同一完整结构。' }
}
export async function fetchPage(request, op, arg, base, signal, preview) {
  signal.throwIfAborted()
  if (op === 'identity' && arg.parts) return checkParts(request, arg.parts, signal)
  const first = await request(op, arg, signal)
  signal.throwIfAborted()
  if (op === 'identity') return first
  function validated(page) {
    if (!Array.isArray(page?.rows)) throw Error('返回的记录格式异常。')
    if (op === 'structures') {
      if (page.key !== arg.key || page.rows.some((r) => r.key !== arg.key))
        throw Error('结构与所选分子不一致。')
      return page
    }
    if (page.rows.some((r) => r.chembl !== arg.chembl)) throw Error('证据与所选分子不一致。')
    if (op === 'mechanisms') return page
    if (page.offset !== arg.offset) throw Error('分页位置已变更。')
    return combinePages(base, page)
  }
  const { annotationId, ...page } = first
  if (!annotationId || !['activity', 'binding'].includes(op)) return validated(page)
  const quick = validated(page)
  preview(quick)
  try {
    const joined = await request(
      'annotations',
      { id: annotationId, chembl: arg.chembl, offset: arg.offset },
      signal,
    )
    signal.throwIfAborted()
    if (
      joined.total !== page.total ||
      joined.rows?.length !== page.rows.length ||
      joined.rows.some((r, i) => r.id !== page.rows[i].id)
    )
      throw Error('补全详情时测量编号发生变化。')
    return validated(joined)
  } catch (e) {
    signal.throwIfAborted()
    return { ...quick, metadataPartial: true, note: '已保留测量，暂时未能补全关联信息。' + e.message }
  }
}
