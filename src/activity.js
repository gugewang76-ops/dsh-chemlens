// ChEMBL measurements, kept distinct from identity matching and mechanism annotations.
// Use exact molecule IDs only. Never use parent_molecule_chembl_id or a similarity hit.
import { paperFrom } from './literature.js'
const API = 'https://www.ebi.ac.uk/chembl/api/data/'
const ID = /^CHEMBL[1-9]\d{0,11}$/
const FIELDS = {
  assay: 'assay_chembl_id,confidence_score,assay_organism,assay_cell_type,assay_type',
  document: 'document_chembl_id,pubmed_id,doi,year,title,journal',
  target: 'target_chembl_id,target_type,target_components,pref_name,organism',
}
const names = { assay: '实验', document: '文献', target: '靶点' }
const str = (v) => (typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '')
const chemblId = (v) => (ID.test(str(v)) ? str(v) : '')
const number = (v) => (str(v) && Number.isFinite(Number(v)) ? Number(v) : null)
const identifier = (v) => (/^[1-9]\d{0,18}$/.test(str(v)) ? str(v) : '')
const unique = (values) => [...new Set(values.filter(Boolean))]

function abortError() {
  return new DOMException('已取消 ChEMBL 查询', 'AbortError')
}

function checkCancelled(signal) {
  if (signal?.aborted) throw abortError()
}

function requireId(value) {
  const id = chemblId(str(value).toUpperCase())
  if (!id) throw new TypeError('需要已核对的 ChEMBL 分子编号，例如 CHEMBL50。')
  return id
}

// Export this normalizer so the snapshot uses the same identity checks and columns.
export function normalizeActivities(chembl, activities, related = {}) {
  const id = requireId(chembl)
  if (!Array.isArray(activities)) throw new Error('缺少 ChEMBL 测量列表。')
  const tables = {}
  for (const kind of Object.keys(FIELDS)) {
    tables[kind] = new Map()
    for (const item of related[kind] || []) {
      const key = chemblId(item?.[kind + '_chembl_id'])
      if (key) tables[kind].set(key, item)
    }
  }
  const seen = new Set()
  return activities.map((a) => {
    if (a?.molecule_chembl_id !== id) throw new Error('ChEMBL 返回了与所选分子编号不一致的测量，已停止载入。')
    const aid = identifier(a.activity_id)
    if (!aid || seen.has(aid)) throw new Error('ChEMBL 测量编号缺失或重复，已停止载入。')
    seen.add(aid)
    const assay = chemblId(a.assay_chembl_id)
    const targetId = chemblId(a.target_chembl_id)
    const doc = chemblId(a.document_chembl_id)
    const s = tables.assay.get(assay)
    const t = tables.target.get(targetId)
    const d = tables.document.get(doc)
    const accessions = unique(
      (Array.isArray(t?.target_components) ? t.target_components : [])
        .filter((c) => c?.component_type === 'PROTEIN')
        .map((c) => str(c.accession))
        .filter((v) => /^[A-Z0-9]{6,10}(?:-\d+)?$/.test(v)),
    )
    const single =
      t?.target_type === 'SINGLE PROTEIN' &&
      t?.target_components?.length === 1 &&
      t.target_components[0]?.component_type === 'PROTEIN'
    const synonyms = single && t.target_components[0].target_component_synonyms
    const genes = unique(
      (Array.isArray(synonyms) ? synonyms : [])
        .filter((g) => g?.syn_type === 'GENE_SYMBOL')
        .map((g) => str(g.component_synonym)),
    )
    const confidence = number(s?.confidence_score)
    const score = Number.isInteger(confidence) && confidence >= 0 && confidence <= 9 ? confidence : null
    const row = {
      id: aid,
      chembl: id,
      assay,
      assayType: str(a.assay_type) || str(s?.assay_type),
      description: str(a.assay_description),
      assayOrganism: str(s?.assay_organism),
      cell: str(s?.assay_cell_type),
      mutation: str(a.assay_variant_mutation),
      variantAccession: str(a.assay_variant_accession),
      actionType: str(a.action_type),
      confidence: score,
      targetId,
      target: str(a.target_pref_name) || str(t?.pref_name),
      organism: str(a.target_organism) || str(t?.organism),
      targetType: str(t?.target_type),
      // Linking an entire complex to one component would misattribute the result.
      uniprot: single && accessions.length === 1 ? accessions[0] : '',
      gene: genes.length === 1 ? genes[0] : '',
      standardType: str(a.standard_type),
      relation: str(a.standard_relation),
      value: str(a.standard_value),
      upperValue: str(a.standard_upper_value),
      textValue: str(a.standard_text_value),
      unit: str(a.standard_units),
      rawType: str(a.type),
      rawRelation: str(a.relation),
      rawValue: str(a.value),
      rawUpperValue: str(a.upper_value),
      rawTextValue: str(a.text_value),
      rawUnit: str(a.units),
      pchembl: str(a.pchembl_value),
      comment: str(a.activity_comment),
      validity: str(a.data_validity_comment),
      duplicate: a.potential_duplicate === true || str(a.potential_duplicate) === '1',
      doc,
      pmid: identifier(d?.pubmed_id),
      doi: /^10\.\d{4,9}\/\S+$/i.test(str(d?.doi)) ? str(d.doi) : '',
      year: number(a.document_year) ?? number(d?.year),
      ...paperFrom(d),
      srcId: str(a.src_id),
      source: 'ChEMBL',
    }
    if (accessions.length && !row.uniprot) row.componentAccessions = accessions
    return row
  })
}

// Retry one early transport interruption without exceeding the request's budget.
async function getJSON(url, context) {
  const deadline = Math.min(context.deadline, Date.now() + context.timeoutMs)
  try {
    return await requestJSON(url, context)
  } catch (error) {
    checkCancelled(context.signal)
    if (!error.retryable || deadline - Date.now() < 2500) throw error
    await new Promise((resolve) => setTimeout(resolve, 350))
    checkCancelled(context.signal)
    return requestJSON(url, { ...context, deadline })
  }
}

async function requestJSON(url, context) {
  const { fetcher, signal, timeoutMs, deadline } = context
  checkCancelled(signal)
  const ms = Math.min(timeoutMs, deadline - Date.now())
  if (ms <= 0) throw new Error('ChEMBL 查询已超时，请稍后重试。')
  const controller = new AbortController()
  let timer, onAbort
  const stop = new Promise((_, reject) => {
    onAbort = () => {
      reject(abortError())
      controller.abort()
    }
    signal?.addEventListener('abort', onAbort, { once: true })
    timer = setTimeout(() => {
      reject(Object.assign(new Error('ChEMBL 查询已超时，请稍后重试。'), { code: 'CHEMBL_TIMEOUT' }))
      controller.abort()
    }, ms)
  })
  async function fetchData() {
    let response
    try {
      response = await fetcher(url, {
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'no-referrer',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      })
    } catch {
      checkCancelled(signal)
      const error = new Error('无法连接 ChEMBL，请检查网络或稍后重试。')
      error.retryable = true
      throw error
    }
    if (!response?.ok) {
      if (response?.status === 429) throw new Error('ChEMBL 请求过于频繁，请稍后重试。')
      const error = new Error(
        'ChEMBL 请求失败（HTTP ' + (number(response?.status) || '未知') + '），请稍后重试。',
      )
      error.retryable = [502, 503, 504].includes(response?.status)
      throw error
    }
    if (Number(response.headers?.get?.('content-length')) > 12_000_000)
      throw new Error('ChEMBL 响应过大，请缩小单次查询范围。')
    try {
      return await response.json()
    } catch {
      throw new Error('未收到可读取的 ChEMBL 数据，请稍后重试。')
    }
  }
  try {
    return await Promise.race([fetchData(), stop])
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', onAbort)
  }
}

function validPage(page, offset, expected) {
  const meta = page?.page_meta
  return (
    Array.isArray(page?.activities) &&
    page.activities.length <= expected &&
    Number.isSafeInteger(meta?.total_count) &&
    meta.total_count >= 0 &&
    meta.offset === offset &&
    (!page.activities.length || offset + page.activities.length <= meta.total_count)
  )
}

async function getRelated(activities, context) {
  const related = { assay: [], document: [], target: [] }
  const missing = new Set()
  const queue = []
  for (const kind of Object.keys(FIELDS)) {
    const key = kind + '_chembl_id'
    const all = unique(activities.map((a) => chemblId(a[key])))
    for (let i = 0; i < all.length; i += 80) {
      const ids = all.slice(i, i + 80)
      queue.push({ kind, key, ids })
    }
  }
  async function worker() {
    while (queue.length) {
      checkCancelled(context.signal)
      const { kind, key, ids } = queue.shift()
      const url =
        API +
        kind +
        '.json?' +
        key +
        '__in=' +
        ids.join(',') +
        '&limit=' +
        ids.length +
        '&only=' +
        FIELDS[kind]
      try {
        const data = (await getJSON(url, context))?.[kind + 's']
        if (!Array.isArray(data)) throw new Error('缺少 ChEMBL 关联数据。')
        const expected = new Set(ids)
        for (const item of data) {
          if (expected.delete(item?.[key])) related[kind].push(item)
        }
        if (expected.size) missing.add(kind)
      } catch {
        checkCancelled(context.signal)
        missing.add(kind)
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(3, queue.length) }, worker))
  return {
    related,
    missing: Object.keys(FIELDS)
      .filter((k) => missing.has(k))
      .map((k) => names[k]),
  }
}

/**
 * Return an exact ChEMBL molecule activity window. A first-page error rejects the
 * call. An interrupted later page returns its contiguous prefix with a warning.
 * The caller decides whether previously displayed entries should be replaced.
 */
export async function fetchActivities(
  chembl,
  {
    signal,
    limit = 100,
    offset = 0,
    fetcher = globalThis.fetch,
    timeoutMs = 30000,
    binding = false,
    defer = false,
  } = {},
) {
  const id = requireId(chembl)
  if (!Number.isInteger(limit) || limit < 1 || limit > 500)
    throw new RangeError('每次可查询 1–500 条 ChEMBL 测量。')
  if (!Number.isInteger(offset) || offset < 0 || offset > 10_000_000)
    throw new RangeError('ChEMBL 起始位置无效。')
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 120000)
    throw new RangeError('ChEMBL 超时时间无效。')
  if (typeof fetcher !== 'function') throw new Error('当前环境不支持联网，请使用本地快照。')
  const context = { fetcher, signal, timeoutMs, deadline: Date.now() + 2 * timeoutMs + 5000 }
  checkCancelled(signal)
  let total = null
  const activities = []
  const seen = new Set()
  const notes = []
  while (activities.length < limit) {
    const position = offset + activities.length
    const size = Math.min(limit - activities.length, 100)
    // Reconstruct the URL locally. Do not follow response-supplied pagination links.
    const url =
      API +
      'activity.json?molecule_chembl_id=' +
      id +
      '&limit=' +
      size +
      '&offset=' +
      position +
      '&order_by=activity_id' +
      (binding ? '&assay_type=B&standard_type__in=Ki,Kd,IC50&standard_relation=%3D' : '')
    let page
    try {
      page = await getJSON(url, context)
    } catch (error) {
      checkCancelled(signal)
      if (activities.length === 0) throw error
      notes.push('后续页查询中断。' + error.message)
      break
    }
    if (!validPage(page, position, size)) throw new Error('ChEMBL 分页信息异常，无法确认查询范围。')
    if (total != null && total !== page.page_meta.total_count)
      throw new Error('ChEMBL 记录数在查询时发生变化，请重新载入。')
    total = page.page_meta.total_count
    if (!page.activities.length && position < total) throw new Error('ChEMBL 返回了缺失的分页，请重试。')
    for (const row of page.activities) {
      if (row?.molecule_chembl_id !== id) throw new Error('ChEMBL 数据与所选分子编号不符，已停止载入。')
      const key = identifier(row.activity_id)
      if (!key || seen.has(key)) throw new Error('ChEMBL 测量编号缺失或重复，已停止载入。')
      seen.add(key)
      activities.push(row)
    }
    if (offset + activities.length >= total) break
  }
  checkCancelled(signal)
  if (defer && activities.length) {
    const end = offset + activities.length
    const preview = {
      rows: normalizeActivities(id, activities),
      total,
      offset,
      nextOffset: end < total ? end : null,
      partial: offset > 0 || end < total,
      metadataPartial: true,
      date: new Date().toISOString(),
      note: '已载入测量，部分靶点、实验或文献详情尚缺。',
    }
    return {
      preview,
      complete: (s) => complete({ ...context, signal: s, deadline: Date.now() + timeoutMs + 4500 }),
    }
  }
  return complete(context)
  async function complete(current) {
    const { related, missing } = await getRelated(activities, current)
    checkCancelled(current.signal)
    const rows = normalizeActivities(id, activities, related)
    const end = offset + rows.length
    const partial = offset > 0 || end < total
    if (partial && rows.length)
      notes.push('当前为第 ' + (offset + 1) + '–' + end + ' 条，共 ' + total + ' 条。')
    if (partial && !rows.length) notes.push('已到末页，共 ' + total + ' 条。')
    if (missing.length) notes.push('部分' + missing.join('、') + '详情暂未取回，保留测量编号和原始记录。')
    return {
      rows,
      total,
      partial,
      offset,
      nextOffset: end < total ? end : null,
      metadataPartial: missing.length > 0,
      date: new Date().toISOString(),
      note: notes.join(''),
    }
  }
}

// Mechanism curation and activity measurements have different denominators.
// Require a direct annotation and a single protein. Never infer subunit binding.
export async function fetchMechanisms(
  chembl,
  { signal, fetcher = globalThis.fetch, timeoutMs = 26000 } = {},
) {
  const id = requireId(chembl)
  const ctx = { signal, fetcher, timeoutMs, deadline: Date.now() + 2 * timeoutMs + 3000 }
  const url = API + 'mechanism.json?molecule_chembl_id=' + id + '&limit=100'
  let result
  try {
    result = await getJSON(url, ctx)
  } catch (error) {
    checkCancelled(signal)
    if (error.code !== 'CHEMBL_TIMEOUT') throw error
    // A slow first response should not drop the other evidence channels.
    // Keep the original total budget and leave time for target annotation.
    result = await requestJSON(url, { ...ctx, timeoutMs: Math.min(timeoutMs, 18000) })
  }
  if (
    !Array.isArray(result?.mechanisms) ||
    result.mechanisms.length > 100 ||
    result.mechanisms.some((m) => m?.molecule_chembl_id !== id)
  )
    throw Error('ChEMBL 机制记录与受试分子不匹配。')
  const candidates = result.mechanisms.filter(
    (m) =>
      Number(m.direct_interaction) === 1 &&
      identifier(m.mec_id) &&
      chemblId(m.target_chembl_id) &&
      str(m.mechanism_of_action),
  )
  const { related, missing } = await getRelated(
    candidates.map((m) => ({ target_chembl_id: m.target_chembl_id })),
    ctx,
  )
  const rows = []
  for (const m of candidates) {
    const t = related.target.find((t) => t.target_chembl_id === m.target_chembl_id)
    if (t?.target_type !== 'SINGLE PROTEIN' || t.target_components?.length !== 1) continue
    const p = t.target_components[0]
    if (p?.component_type !== 'PROTEIN' || !str(p.accession)) continue
    const genes = unique(
      (p.target_component_synonyms || [])
        .filter((s) => s.syn_type === 'GENE_SYMBOL')
        .map((s) => str(s.component_synonym)),
    )
    const pmids = unique(
      (m.mechanism_refs || []).filter((x) => /^pubmed$/i.test(x.ref_type)).map((x) => identifier(x.ref_id)),
    )
    rows.push({
      chembl: id,
      mechanismId: identifier(m.mec_id),
      direct: true,
      mechanism: str(m.mechanism_of_action),
      actionType: str(m.action_type),
      source: 'ChEMBL · 作用机制',
      variantAccession: str(m.variant_sequence?.accession),
      mutation: str(m.variant_sequence?.mutation),
      targetId: t.target_chembl_id,
      targetType: t.target_type,
      target: str(t.pref_name),
      gene: genes.length === 1 ? genes[0] : '',
      uniprot: str(p.accession),
      organism: str(t.organism),
      pmids,
      pmid: pmids[0] || '',
    })
  }
  const partial = missing.length > 0 || result.page_meta?.total_count > result.mechanisms.length
  return {
    rows,
    partial,
    metadataPartial: missing.length > 0,
    date: new Date().toISOString(),
    note: partial ? '部分作用机制或关联蛋白详情未取回。' : '',
  }
}
