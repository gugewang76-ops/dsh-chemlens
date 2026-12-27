// Read SDF records only. Structure interpretation belongs to the caller's chemistry engine.
// Preserve mol blocks byte for byte except for newline normalization. Never infer a molecule
// from a vendor's arbitrary record title or flatten stereochemistry via a connectivity field.
const priorities = [
  ['key', ['inchikey', 'standardinchikey', 'pubchemiupacinchikey', 'pubcheminchikey']],
  ['inchi', ['inchi', 'standardinchi', 'pubchemiupacinchi', 'pubcheminchi']],
  ['smiles', ['isomericsmiles', 'pubchemisomericsmiles', 'pubchemsmiles']],
  ['cid', ['cid', 'pubchemcid', 'pubchemcompoundcid', 'pubchemid']],
  ['chembl', ['chembl', 'chemblid', 'moleculechemblid']],
  ['chebi', ['chebi', 'chebiid']],
  ['cas', ['cas', 'casrn', 'casnumber', 'casregistrynumber', 'cas号']],
]
const normalize = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[\s_-]/g, '')
const maxMol = 180000
const fail = (message) => {
  throw new Error('ChemLens · ' + message)
}
export const sdfColumn = '结构或标识符'
export function parseSdf(text) {
  const rows = []
  const normal = text.replace(/\r\n?/g, '\n')
  let total = 0
  const records = normal.split(/^\${4}[ \t]*(?:\n|$)/gm, 10002)
  if (records.length > 10001) fail('每次最多导入 10000 条 SDF 记录。')
  for (const record of records) {
    if (!record.trim()) continue
    if (rows.length >= 10000) fail('每次最多导入 10000 条 SDF 记录。')
    const row = rows.length + 1
    if (record.length > 2 * 1024 * 1024) fail('第 ' + row + ' 条 SDF 记录过大，请先去除大段附加说明。')
    const end = /^M  END[ \t]*(?:\n|$)/m.exec(record)
    const molblock = end ? record.slice(0, end.index + end[0].length) : ''
    if (!molblock || molblock.length > maxMol || !/V(?:2|3)000[ \t]*$/m.test(molblock)) {
      rows.push({ row, input: 'SDF #' + row, kind: 'mol', issue: 'structure' })
      continue
    }
    const fields = new Map()
    const sections = record
      .slice(molblock.length)
      .split(/^>[ \t]*(?:\([^)\n]*\)[ \t]*)?<([^>\n]{1,160})>[^\n]*\n/gm)
    for (let i = 1; i + 1 < sections.length; i += 2) {
      const k = normalize(sections[i])
      const value = sections[i + 1].trim()
      if (!value) continue
      if (!fields.has(k)) fields.set(k, new Set())
      fields.get(k).add(value)
    }
    let input = '',
      kind = '',
      issue = ''
    for (const [type, keys] of priorities) {
      const values = new Set()
      for (const key of keys) for (const value of fields.get(key) || []) values.add(value)
      if (!values.size) continue
      input = [...values][0]
      kind = type
      if (values.size > 1 || /[\n\r]/.test(input)) issue = 'structure'
      break
    }
    if (!kind) {
      // Do not rely on generic 'SMILES' when a molecule with stereochemistry was supplied.
      kind = 'mol'
      input = molblock.split('\n', 1)[0].trim() || 'SDF #' + row
    }
    total += input.length
    if (input.length > 32767 || total > 4 * 1024 * 1024) fail('SDF 标识符过长，请检查数据字段。')
    rows.push({ row, input, kind, issue, ...(!issue ? { molblock } : {}) })
  }
  if (!rows.length) fail('没有可读取的 SDF 记录。')
  return rows
}
