import { keyRE, chemRE, matched, parseQuery, validCas, unique } from './engine.js'
export const endpoint = '/api/chemlens/v1/query'
const pc = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/'
const ebi = 'https://www.ebi.ac.uk/'
const props =
  'Title,SMILES,InChIKey,InChI,IUPACName,MolecularFormula,MolecularWeight,ExactMass,Charge,XLogP,TPSA,HBondDonorCount,HBondAcceptorCount,RotatableBondCount'
const last = new Map()
async function request(url, signal, body) {
  const host = new URL(url).hostname
  const now = Date.now(),
    due = Math.max(now, (last.get(host) || 0) + (host.startsWith('pubchem') ? 275 : 200))
  if (due - now > 8000) throw Error('查询较多，请稍后重试。')
  last.set(host, due)
  if (due > now) await new Promise((ok) => setTimeout(ok, due - now))
  const timed = AbortSignal.timeout(18500)
  const r = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: signal ? AbortSignal.any([signal, timed]) : timed,
    redirect: 'error',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  })
  if (r.status === 404) return null
  if (!r.ok) throw Error('数据库暂不可用（HTTP ' + r.status + '）。')
  if (Number(r.headers.get('Content-Length')) > 3500000) throw Error('响应过大，请改用具体编号。')
  const reader = r.body.getReader(),
    dec = new TextDecoder()
  let s = '',
    n = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    if ((n += value.length) > 3500000) {
      await reader.cancel()
      throw Error('响应过大，请改用具体编号。')
    }
    s += dec.decode(value, { stream: true })
  }
  return JSON.parse(s + dec.decode())
}
const clean = (s) => (typeof s === 'string' ? s.slice(0, 4096).trim() : undefined)
const num = (v) => (v !== '' && v != null && Number.isFinite(+v) ? +v : undefined)
const date = () => new Date().toISOString().slice(0, 10)
function fromPc(p) {
  return {
    cid: p.CID,
    key: clean(p.InChIKey),
    name: clean(p.Title),
    smiles: clean(p.SMILES),
    inchi: clean(p.InChI),
    iupac: clean(p.IUPACName),
    formula: clean(p.MolecularFormula),
    mw: num(p.MolecularWeight),
    mass: num(p.ExactMass),
    charge: num(p.Charge),
    logp: num(p.XLogP),
    tpsa: num(p.TPSA),
    hbd: num(p.HBondDonorCount),
    hba: num(p.HBondAcceptorCount),
    rot: num(p.RotatableBondCount),
    source: 'PubChem · ' + date(),
    live: true,
  }
}
async function cheml(id, get) {
  const m = await get(ebi + 'chembl/api/data/molecule/' + id + '.json')
  if (!m) return null
  const st = m.molecule_structures || {},
    p = m.molecule_properties || {}
  if (
    !chemRE.test(m.molecule_chembl_id) ||
    !keyRE.test(st.standard_inchi_key) ||
    ![m.molecule_chembl_id, st.standard_inchi_key].includes(id)
  )
    throw Error('ChEMBL 未提供可核对的精确结构。')
  return {
    name: clean(m.pref_name),
    chembl: m.molecule_chembl_id,
    smiles: clean(st.canonical_smiles),
    key: st.standard_inchi_key,
    inchi: clean(st.standard_inchi),
    mw: num(p.full_mwt),
    formula: clean(p.full_molformula),
    aliases: (m.molecule_synonyms || [])
      .map((x) => clean(x.molecule_synonym))
      .filter(Boolean)
      .slice(0, 20),
    source: 'ChEMBL · ' + date(),
    live: true,
  }
}
export async function crossref(key, get) {
  if (!keyRE.test(key)) throw Error('需要完整的 InChIKey。')
  const res = await get(ebi + 'unichem/api/v1/compounds', { type: 'inchikey', compound: key })
  if (res === null) return {}
  if (!Array.isArray(res.compounds)) throw Error('UniChem 格式变化。')
  const refs = res.compounds.filter(
    (c) => (c.standardInchiKey || c.inchikey || c.standard_inchi_key || c.inchiKey) === key,
  )
  if (res.compounds.length && !refs.length) throw Error('UniChem 未返回一致的 InChIKey。')
  const ids = (k) =>
    unique(
      refs
        .flatMap((c) => c.sources || [])
        .filter((s) => s.shortName === k)
        .map((s) => String(s.compoundId)),
    )
  const cm = ids('chembl').filter((x) => chemRE.test(x)),
    cb = ids('chebi').filter((x) => /^CHEBI:\d+$/.test(x)),
    cid = ids('pubchem').filter((x) => /^\d+$/.test(x))
  return {
    chembl: cm.length === 1 ? cm[0] : undefined,
    chebi: cb.length === 1 ? cb[0] : undefined,
    cid: cid.length === 1 ? +cid[0] : undefined,
    multiple: cm.length > 1,
  }
}
export async function onlineIdentity({ input, kind = 'auto' }, signal, fetchJson = request) {
  if (typeof input !== 'string' || input.length > 240 || /\s+\|\s+/.test(input))
    throw Error('联网一次仅核对一个名称、CAS 或公开编号。')
  const q = parseQuery(input, kind)
  if (!['cid', 'cas', 'chembl', 'name', 'key'].includes(q.kind) || q.value === '.' || q.value === '..')
    throw Error('请先在本地解析，再用完整 InChIKey 联网核对。')
  const get = (url, body) => fetchJson(url, signal, body)
  const missing = {
    row: 1,
    input,
    kind: q.kind,
    status: 'unmatched',
    match: null,
    candidates: [],
    reason: '此查询未返回精确匹配的公开结构。',
  }
  let hits = [],
    seed,
    warning = [],
    ids = []
  if (q.kind === 'chembl') {
    seed = await cheml(q.value, get)
    if (!seed) return missing
  }
  const key = seed?.key || (q.kind === 'key' ? q.value : null)
  try {
    if (q.kind === 'cid') ids = [Number(q.value)]
    else {
      const result = await get(
        pc + (key ? 'inchikey/' + key : 'name/' + encodeURIComponent(q.value)) + '/cids/JSON',
      )
      if (result && !Array.isArray(result.IdentifierList?.CID)) throw Error('PubChem 编号响应格式异常。')
      ids = unique(result?.IdentifierList?.CID || []).filter((x) => Number.isSafeInteger(x) && x > 0)
    }
    if (ids.length) {
      const properties = await get(pc + 'cid/' + ids.slice(0, 10).join(',') + '/property/' + props + '/JSON')
      if (!Array.isArray(properties?.PropertyTable?.Properties)) throw Error('PubChem 缺少属性记录。')
      hits = properties.PropertyTable.Properties.filter(
        (p) => ids.includes(p.CID) && keyRE.test(p.InChIKey) && (!key || p.InChIKey === key),
      ).map(fromPc)
    }
  } catch (e) {
    if (!seed) throw e
    warning.push('PubChem 补查未完成')
  }
  if (seed)
    hits = hits.length
      ? hits.map((m) => ({
          ...m,
          chembl: seed.chembl,
          name: m.name || seed.name,
          source: m.source + ' / ChEMBL',
        }))
      : [seed]
  if (!hits.length && key && !seed) {
    const backup = await cheml(key, get)
    if (backup) hits = [backup]
  }
  if (!hits.length) return missing
  if (ids.length > 1 || hits.length > 1)
    return {
      ...missing,
      candidates: hits,
      status: 'ambiguous',
      reason: 'PubChem 返回 ' + ids.length + ' 个编号，列出前 10 个可核实结构，请选择具体条目。',
    }
  const m = hits[0]
  await Promise.all([
    (async () => {
      try {
        const x = await crossref(m.key, get)
        if (x.multiple || (m.chembl && x.chembl && m.chembl !== x.chembl)) {
          warning.push('ChEMBL 映射存在歧义，已停用活性关联')
          delete m.chembl
          m.disputed = true
        } else if (x.chembl) m.chembl = x.chembl
        if (x.chebi) m.chebi = x.chebi
        if (x.chembl || x.chebi) m.source += ' / UniChem'
      } catch {
        warning.push('UniChem 映射暂不可用')
      }
      if (!m.chembl && !m.disputed) {
        try {
          const t = await cheml(m.key, get)
          if (t) {
            m.chembl = t.chembl
            m.source += ' / ChEMBL'
          }
        } catch {
          warning.push('ChEMBL 补查未完成')
        }
      }
    })(),
    (async () => {
      if (!m.cid) return
      try {
        const s = await get(pc + 'cid/' + m.cid + '/synonyms/JSON')
        const aliases = (s?.InformationList?.Information?.find((x) => x.CID === m.cid)?.Synonym || [])
          .map(clean)
          .filter(Boolean)
        const cas = unique(aliases.filter(validCas))
        m.aliases = aliases.slice(0, 16)
        if (cas.length === 1) m.cas = cas[0]
        if (cas.length > 1) warning.push('同义名列表含多个 CAS，未选定')
      } catch {
        warning.push('别名补查未完成')
      }
    })(),
  ])
  signal?.throwIfAborted()
  const reason = ['联网核对 · ' + m.source, ...warning].join('。')
  if (q.kind === 'cas' && m.cas !== q.value)
    return {
      ...missing,
      status: 'ambiguous',
      reason: reason + '。未核实唯一 CAS，请复核来源。',
      candidates: hits,
    }
  return matched(1, input, q.kind, hits, reason)
}
export function reconcile(local, remote) {
  const m = remote.match
  if (
    local?.match &&
    m &&
    (local.match.key !== m.key ||
      (m.chembl && local.match.chembl && local.match.chembl !== m.chembl) ||
      (m.cid && local.match.cid && String(m.cid) !== String(local.match.cid)))
  ) {
    return {
      ...remote,
      status: 'conflict',
      row: local.row,
      input: local.input,
      match: null,
      candidates: [local.match, m],
      reason: '本地与联网标识不一致，请核对后再查询活性。',
    }
  }
  if (!local) return remote
  const found = { ...remote, input: local.input, row: local.row, kind: local.kind }
  if (!local.match || !m) return found
  const combined = {
    ...local.match,
    ...Object.fromEntries(Object.entries(m).filter(([k, v]) => v != null && v !== '' && k !== 'aliases')),
    aliases: unique([...(local.match.aliases || []), ...(m.aliases || [])]),
    source: m.source + ' + 本地索引',
  }
  if (m.disputed) delete combined.chembl
  return matched(local.row, local.input, local.kind, [combined], remote.reason)
}
