import { structure } from './chemistry.js'
export const states = {
  confirmed: '已确认',
  related: '关联形式',
  ambiguous: '待确认',
  conflict: '信息冲突',
  unmatched: '未匹配',
  invalid: '需检查',
}
export const kinds = {
  auto: '自动识别',
  name: '中文名 / 英文名',
  cas: 'CAS 号',
  cid: 'PubChem CID',
  chembl: 'ChEMBL ID',
  chebi: 'ChEBI ID',
  key: 'InChIKey',
  smiles: 'SMILES',
  inchi: 'InChI',
  mol: 'MolBlock',
}
export const statuses = ['confirmed', 'related', 'ambiguous', 'conflict', 'unmatched', 'invalid']
export const keyRE = /^[A-Z]{14}-[A-Z]{10}-[A-Z]$/
export const chemRE = /^CHEMBL[1-9]\d{0,10}$/
const casRE = /^\d{2,7}-\d{2}-\d$/
const text = (v) =>
  String(v ?? '')
    .normalize('NFKC')
    .replace(/[‐‑‒–−]/g, '-')
    .trim()
const norm = (v) => text(v).replace(/\s+/g, ' ').toLowerCase()
export function validCas(v) {
  const s = v.replaceAll('-', '')
  return (
    casRE.test(v) &&
    s
      .slice(0, -1)
      .split('')
      .reverse()
      .reduce((t, c, i) => t + Number(c) * (i + 1), 0) %
      10 ===
      Number(s.at(-1))
  )
}
export function parseQuery(input, kind = 'auto') {
  let s = text(input)
  if (!s || s.length > 4096 || /[\u0000-\u001f]/.test(s)) throw Error('请输入一个有效标识，长度不超过 4096。')
  if (!Object.hasOwn(kinds, kind)) throw Error('输入类型无效')
  if (kind === 'auto') {
    if (/^(pubchem\s*)?cid[\s:]*\d+$/i.test(s) || /^\d+$/.test(s)) kind = 'cid'
    else if (/^chembl[\s:]*\d+$/i.test(s)) kind = 'chembl'
    else if (/^chebi[\s:]*\d+$/i.test(s)) kind = 'chebi'
    else if (/^cas[\s:]/i.test(s) || casRE.test(s)) kind = 'cas'
    else if (/^inchikey[\s=:]/i.test(s) || keyRE.test(s.toUpperCase())) kind = 'key'
    else if (/^InChI=/.test(s)) kind = 'inchi'
    else if (/^smiles[\s:]/i.test(s)) kind = 'smiles'
    else kind = 'name'
  }
  let value = s
  if (kind === 'cid') {
    value = s.replace(/^(pubchem\s*)?cid[\s:]*/i, '')
    if (!/^[1-9]\d{0,10}$/.test(value)) throw Error('请检查 PubChem CID 数字。')
  } else if (kind === 'chembl' || kind === 'chebi') {
    const no = s.replace(kind === 'chembl' ? /^chembl[\s:]*/i : /^chebi[\s:]*/i, '')
    if (!/^[1-9]\d{0,10}$/.test(no)) throw Error('请检查数据库编号。')
    value = (kind === 'chembl' ? 'CHEMBL' : 'CHEBI:') + no
  } else if (kind === 'cas') {
    value = s.replace(/^cas(?:\s*rn)?[\s:]*/i, '')
    if (!validCas(value)) throw Error('CAS 格式或校验位有误，请核对原文。')
  } else if (kind === 'key') {
    value = s.replace(/^inchikey[\s=:]*/i, '').toUpperCase()
    if (!keyRE.test(value)) throw Error('需要完整的 InChIKey，不能仅凭前 14 位确认结构。')
  } else if (kind === 'smiles') value = s.replace(/^smiles[\s:]*/i, '')
  else if (kind === 'inchi' && !s.startsWith('InChI=')) throw Error('InChI 应以 InChI= 开头。')
  return { kind, value }
}
export const plausibleSMILES = (s) =>
  !!s &&
  s.length <= 4096 &&
  !/\s/.test(s) &&
  /^(?:Br|Cl|[BCNOFPSI]|[cnospb]|\[)/.test(s) &&
  /^[A-Za-z@0-9+\\/%=#$.:*()[\]\-]+$/.test(s) &&
  (/[\[\]=#@()]|[cnos]\d/i.test(s) || /^(?:Br|Cl|[BCNOFPSI]|[cnospb]|[0-9./\\-])+$/.test(s))
export const displayName = (m) => m?.zh || m?.name || m?.chembl || (m?.cid ? 'CID ' + m.cid : '本地结构')
export const unique = (xs) => [...new Set(xs.filter((x) => x !== undefined && x !== null && x !== ''))]
export const idOf = (m) => m?.key || m?.chembl || (m?.cid ? 'CID' + m.cid : '')
const clues = (m) => [m.zh, m.name, ...(m.aliases || []), m.iupac]
const chemKeys = ['cid', 'key', 'chembl', 'cas', 'chebi', 'smiles', 'inchi']
export function createIndex(molecules, rdkit) {
  const map = new Map(),
    forms = new Map(),
    short = []
  const add = (store, k, m) => {
    const list = store.get(k)
    if (!list) store.set(k, [m])
    else if (!list.includes(m)) list.push(m)
  }
  for (const m of molecules) {
    for (const k of chemKeys) if (m[k]) add(map, k + ':' + m[k], m)
    if (m.altSmiles) add(map, 'smiles:' + m.altSmiles, m)
    for (const c of m.extraCas || []) add(map, 'cas:' + c, m)
    if (m.parent && m.parent !== m.key) add(forms, m.parent, m)
    const names = unique(clues(m).map(norm))
    for (const n of names) add(map, 'name:' + n, m)
    short.push([
      m,
      [...names.slice(0, 8), ...['cid', 'cas', 'chembl', 'chebi', 'key'].map((k) => norm(m[k]))].filter(
        Boolean,
      ),
    ])
  }
  const find = (kind, value) => map.get(kind + ':' + (kind === 'name' ? norm(value) : value)) || []
  function related(m) {
    const parent = m.parent || m.key
    return [...find('key', parent), ...(forms.get(parent) || [])].filter((x) => x.key !== m.key)
  }
  function suggest(s) {
    const q = norm(s)
    if (!q || q.length > 90) return []
    const ranks = [[], [], [], []]
    for (const [m, a] of short) {
      const i = a.findIndex((n) => n.startsWith(q))
      if (i >= 0) ranks[a[i] === q ? 0 : i < 2 ? 1 : 2].push(m)
      else if (q.length > 1 && ranks[3].length < 8 && a.some((n) => n.includes(q))) ranks[3].push(m)
    }
    return ranks.flat().slice(0, 7)
  }
  async function lookup(item) {
    const { input, row = 1, kind = 'auto', issue, molblock } = item
    let q, computed
    const fail = (reason) => ({
      row,
      input,
      kind: q?.kind || kind,
      status: 'invalid',
      issue,
      reason,
      match: null,
      candidates: [],
    })
    if (issue && !(issue === 'structure' && molblock))
      return fail(
        {
          empty: '空白输入',
          formula: '公式单元格，请先粘贴为值',
          date: '疑似被表格转换为日期',
          error: '单元格含错误',
          structure: '缺少可解析的结构',
        }[issue] || '请检查输入',
      )
    if (kind === 'auto' && typeof input === 'string' && /\s+\|\s+/.test(input)) {
      const parts = input.split(/\s+\|\s+/)
      if (parts.length > 5) return fail('每行最多核对 5 个标识。')
      const refs = await Promise.all(parts.map((t) => lookup({ row, input: t })))
      const all = unique(refs.flatMap((r) => r.candidates))
      const good = all.filter((m) => refs.every((r) => r.candidates.some((x) => idOf(x) === idOf(m))))
      if (good.length === 1) return { ...matched(row, input, 'auto', good, '多项标识指向同一条目') }
      if (refs.some((r) => r.status === 'invalid')) return fail('有标识格式无效，请检查各项输入。')
      const known = unique(refs.filter((r) => r.match).map((r) => idOf(r.match)))
      if (known.length > 1)
        return {
          row,
          input,
          kind,
          status: 'conflict',
          match: null,
          candidates: all,
          reason: '已有标识指向不同结构，已暂停关联活性。',
        }
      if (refs.some((r) => !r.candidates.length))
        return {
          row,
          input,
          kind,
          parts: refs,
          blockOnline: !!molblock,
          status: 'unmatched',
          reason: '至少有一个标识未核实，请拆行检查。',
          match: null,
          candidates: all,
        }
      return {
        row,
        input,
        kind,
        status: good.length ? 'ambiguous' : 'conflict',
        reason: good.length ? '交集仍有多个候选' : '同一行的标识指向不同结构，已暂停关联活性。',
        match: null,
        candidates: good.length ? good : all,
      }
    }
    try {
      if (molblock && kind !== 'mol') {
        const s = structure(await rdkit(), molblock)
        const r = await lookup({ row, input, kind })
        const m = find('key', s.key)
        if (r.match?.key === s.key) return { ...r, reason: 'SDF 结构与标识符一致 · ' + r.reason }
        if (!r.candidates.length && r.computed?.key === s.key) return r
        const conflict = !!(r.computed || r.candidates.length) && !r.candidates.some((x) => x.key === s.key)
        return {
          row,
          input,
          kind,
          match: null,
          status: conflict ? 'conflict' : 'unmatched',
          reason: conflict ? 'SDF 结构与附带标识冲突，已暂停关联活性。' : 'SDF 结构和附带标识尚未同时核实。',
          blockOnline: true,
          candidates: unique([...m, ...r.candidates]),
        }
      }
      q = parseQuery(input, kind)
      let hits = find(q.kind, q.value)
      if (q.kind === 'cas' && hits.some((m) => m.extraCas?.includes(q.value)))
        return {
          row,
          input,
          kind: q.kind,
          status: 'ambiguous',
          match: null,
          candidates: hits,
          reason: '仅在补充来源找到关联 CAS，需核实形态和结构。',
        }
      let reason = kinds[q.kind] + '精确匹配'
      if (
        !hits.length &&
        (['smiles', 'mol', 'inchi'].includes(q.kind) ||
          (kind === 'auto' && q.kind === 'name' && plausibleSMILES(q.value)))
      ) {
        if (q.kind === 'name') q.kind = 'smiles'
        if (q.kind === 'smiles' && /\s/.test(q.value)) return fail('SMILES 不能含尾随名称或空格。')
        const rd = await rdkit()
        let key
        if (q.kind === 'inchi') {
          key = rd.get_inchikey_for_inchi(q.value)
          if (!keyRE.test(key)) return fail('InChI 无法转为完整 InChIKey。')
          computed = { key }
        } else {
          computed = structure(rd, molblock || q.value)
          key = computed.key
        }
        hits = find('key', key)
        reason = '由 ' + kinds[q.kind] + ' 生成的完整 InChIKey 一致'
      }
      if (!hits.length)
        return {
          row,
          input,
          kind: q.kind,
          match: null,
          candidates: [],
          status: 'unmatched',
          computed,
          reason: computed ? '结构可解析，本地暂无对应条目。' : '本地索引没有匹配的条目。',
        }
      return matched(row, input, q.kind, hits, reason)
    } catch (e) {
      return fail(e.message || '无法核对')
    }
  }
  async function resolve(rows) {
    if (!Array.isArray(rows) || !rows.length || rows.length > 10000)
      throw Error('一次可核对 1 至 10,000 行。')
    const cache = new Map(),
      out = []
    for (const item of rows) {
      const k = JSON.stringify([item.input, item.kind, item.issue])
      if (!item.molblock && cache.has(k)) out.push({ ...cache.get(k), row: item.row })
      else {
        const r = await lookup(item)
        out.push(r)
        if (!item.molblock) cache.set(k, r)
      }
    }
    return out
  }
  return { lookup, find, resolve, suggest, related }
}
export function matched(row, input, kind, hits, reason) {
  const candidates = [...new Map(hits.map((m) => [idOf(m), m])).values()]
  const match = candidates.length === 1 ? candidates[0] : null
  return {
    row,
    input,
    kind,
    match,
    candidates,
    status: !match ? 'ambiguous' : match.parent && match.parent !== match.key ? 'related' : 'confirmed',
    reason: match ? reason : reason + '，有多个候选，请核实具体形态。',
  }
}
export function selected(rows, db) {
  const keys = new Set(rows.map((r) => r.match?.chembl).filter(Boolean))
  return Object.fromEntries([...keys].filter((k) => chemRE.test(k) && db[k]).map((k) => [k, db[k]]))
}
export function stats(rows) {
  const seen = new Set(),
    counts = Object.fromEntries(statuses.map((k) => [k, 0]))
  let duplicates = 0
  for (const r of rows) {
    counts[r.status]++
    if (r.match) {
      const id = idOf(r.match)
      if (seen.has(id)) duplicates++
      seen.add(id)
    }
  }
  return { ...counts, unique: seen.size, duplicates, total: rows.length }
}
