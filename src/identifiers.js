import { keyRE, chemRE, unique, validCas } from './engine.js'
import aliases from '../data/zh-crossrefs.json' with { type: 'json' }

// A reviewed name resolves a particular stereoisomer. These are lookup hints,
// never measurements or substitutes for checking the returned structure.
const reviewed = [
  {
    names: ['红霉素', '红霉素A', '红霉素 A', '紅黴素', '紅黴素A', '紅黴素 A'],
    wd: 'Q213511',
    zh: '红霉素',
    cid: 12560,
    key: 'ULGZDMOVFRHVEP-RWJQBGPGSA-N',
    chebi: 'CHEBI:42355',
    chembl: 'CHEMBL532',
    cas: '114-07-8',
    reviewedCas: true,
  },
]
const wd = 'https://www.wikidata.org/w/api.php?format=json&'
const canonical = (s) =>
  String(s || '')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
const claims = (item, prop, valid) =>
  unique(
    (item.claims?.[prop] || [])
      .filter((c) => c.rank !== 'deprecated' && c.mainsnak?.snaktype === 'value')
      .map((c) => c.mainsnak.datavalue?.value)
      .filter((v) => typeof v === 'string' && valid(v)),
  )
const cidRE = /^[1-9]\d{0,10}$/
export async function chineseHints(name, get, { fresh = false } = {}) {
  const label = canonical(name)
  const known = reviewed.find((x) => x.names.some((n) => canonical(n) === label))
  if (known) return [known]
  if (!/\p{Script=Han}/u.test(label) || label.length > 90) return []
  if (!fresh) {
    const verified = aliases.rows.find((x) => canonical(x.zh) === label)
    if (verified) return [verified]
  }
  const reply = await get(
    wd + 'action=wbsearchentities&language=zh&uselang=zh&limit=8&search=' + encodeURIComponent(name),
  )
  if (!Array.isArray(reply?.search)) throw Error('中文名称服务暂不可用。')
  const items = unique(
    reply.search
      .filter((r) => /^Q[1-9]\d*$/.test(r.id) && [r.match?.text, r.label].some((s) => canonical(s) === label))
      .map((r) => r.id),
  ).slice(0, 8)
  if (!items.length) return []
  const details = await get(
    wd +
      'action=wbgetentities&props=claims%7Clabels%7Caliases&languages=zh%7Czh-hans%7Czh-hant%7Czh-cn%7Czh-tw%7Czh-hk%7Czh-sg&ids=' +
      items.join('%7C'),
  )
  if (!details?.entities) throw Error('未收到可核实的中文名称记录。')
  const hints = []
  for (const id of items) {
    const x = details.entities[id]
    if (!x || x.id !== id) continue
    const names = [...Object.values(x.labels || {}), ...Object.values(x.aliases || {}).flat()]
    const matched = reply.search.find((r) => r.id === id)?.match
    if (
      !names.some((n) => canonical(n.value) === label) &&
      !(matched?.language?.startsWith('zh') && canonical(matched.text) === label)
    )
      continue
    const keys = claims(x, 'P235', (v) => keyRE.test(v))
    const cids = claims(x, 'P662', (v) => cidRE.test(v))
    if (keys.length !== 1 || !cids.length || cids.length > 8) continue
    const cas = claims(x, 'P231', validCas)
    for (const cid of cids)
      hints.push({ wd: id, zh: name, cid: +cid, key: keys[0], cas: cas.length === 1 ? cas[0] : undefined })
  }
  return hints
}
export async function readChebi(id, get) {
  if (!/^CHEBI:[1-9]\d{0,10}$/.test(id)) throw Error('请检查 ChEBI 编号。')
  const x = await get('https://www.ebi.ac.uk/chebi/backend/api/public/compound/' + id.slice(6) + '/')
  if (!x) return null
  const s = x.default_structure,
    p = x.chemical_data
  if (x.chebi_accession !== id || !keyRE.test(s?.standard_inchi_key) || s.is_r_group)
    throw Error('ChEBI 未提供与编号一致的唯一结构。')
  return {
    chebi: id,
    key: s.standard_inchi_key,
    name: x.ascii_name || x.name,
    smiles: s.smiles,
    inchi: s.standard_inchi,
    formula: p?.formula,
    mw: p?.mass || undefined,
    mass: p?.monoisotopic_mass || undefined,
    source: 'ChEBI · ' + new Date().toISOString().slice(0, 10),
    live: true,
  }
}

// The client transmits only the identifier needed for a submitted lookup.
// Never transmit the text of an unresolved structure or a whole file/row.
export function queryFor(row) {
  if (
    !row ||
    row.issue ||
    row.status === 'conflict' ||
    row.status === 'ambiguous' ||
    row.status === 'invalid' ||
    row.match?.disputed ||
    row.blockOnline
  )
    return null
  if (row.match?.refresh && row.kind === 'name' && row.match.zh === row.input)
    return { input: row.input, kind: 'name' }
  const key = row.match?.key || row.computed?.key
  if (keyRE.test(key)) return { input: key, kind: 'key' }
  if (row.match && chemRE.test(row.match.chembl)) return { input: row.match.chembl, kind: 'chembl' }
  if (
    row.status !== 'unmatched' ||
    row.candidates?.length ||
    !['name', 'key', 'cas', 'cid', 'chembl', 'chebi'].includes(row.kind)
  )
    return null
  const v = row.input?.trim()
  if (
    !v ||
    v.length > 240 ||
    /[\u0000-\u001f]|\s+\|\s+/.test(v) ||
    /^(?:[a-z][a-z\d+.-]*:\/\/|file:|[A-Za-z]:[\\/]|[\\/]|\.{1,2}[\\/]|~[\\/])/i.test(v)
  )
    return null
  return { input: v, kind: row.kind }
}
