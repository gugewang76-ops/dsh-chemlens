import { writeWorkbook } from './table.js'
import { proteinRecords, proteinKinds, proteinText, mechanismURL, pdbURL, sourceTags } from './proteins.js'

const labels = {
  confirmed: '已确认',
  related: '关联形式',
  ambiguous: '待确认',
  conflict: '信息冲突',
  unmatched: '未匹配',
  invalid: '需检查',
}
const suggestions = {
  formula: '请复制原始值并粘贴为纯文本。公式及缓存值均未作为编号。',
  date: '请回到原始文件检查日期自动转换，重新导入文本格式的编号。',
  error: '请核对错误值、控制字符或非文本单元格。',
  structure: '请核对 SDF 结构、属性冲突或重复字段。',
  empty: '请补充这一行的输入。',
  ambiguous: '请用完整结构标识符、盐型或权威编号区分候选。',
  conflict: '请核对名称、编号、立体化学和水合状态。',
  unmatched: '请检查拼写和数据库覆盖范围。未命中不表示该化合物不存在。',
  invalid: '请核对格式，每行只放一个标识符。',
  related: '请确认形态。母体与关联形式的活性记录按各自编号分开。',
}
const kindNames = {
  auto: '混合识别',
  name: '名称',
  key: 'InChIKey',
  inchi: 'InChI',
  smiles: 'SMILES',
  mol: 'SDF 结构',
  cas: 'CAS',
  cid: 'PubChem CID',
  chebi: 'ChEBI',
  chembl: 'ChEMBL',
}
const sheetNames = [
  '01 查询概览',
  '02 身份核对',
  '03 理化性质',
  '04 靶点汇总',
  '05 活性明细',
  '06 待复核项',
  '07 数据来源',
  '08 互作蛋白',
]
const idHead = [
  '原行号',
  '原始输入',
  '状态',
  '中文名',
  '英文名',
  '分子式',
  'CAS 号',
  'PubChem CID',
  'ChEMBL ID',
  'ChEBI ID',
  '形态',
  '匹配依据',
  '重复输入首行',
  '同一身份首行',
  '证据范围',
  '测量记录数',
  '完整 InChIKey',
  'SMILES',
  'InChI',
  'IUPAC 名称',
  '母体 InChIKey',
  '候选数',
  '输入类型',
  '身份来源',
]
const propertiesHead = [
  '首次原行号',
  '化合物',
  '分子式',
  '分子量 (g/mol)',
  '精确质量 (Da)',
  'LogP',
  'TPSA (Å²)',
  '氢键供体',
  '氢键受体',
  '可旋转键',
  '形式电荷',
  '形态',
  '完整 InChIKey',
  'PubChem CID',
  'ChEMBL ID',
  '性质来源',
]
const targetHead = [
  'ChEMBL ID',
  '化合物',
  '靶点',
  '基因符号',
  '靶点物种',
  '靶点类型',
  '靶点 ID',
  'UniProt',
  '突变',
  '实验类型',
  '细胞系',
  '标准指标',
  '实验物种',
  '变体编号',
  '测量记录数',
  '实验数',
  '文献记录数',
  '疑似重复数',
  '证据范围',
]
const activityHead = [
  'ChEMBL ID',
  '化合物',
  '测量 ID',
  '靶点',
  '靶点物种',
  '标准指标',
  '关系符',
  '标准值',
  '标准上限',
  '标准单位',
  '标准文本',
  '原始指标',
  '原始关系符',
  '原始值',
  '原始上限',
  '原始单位',
  '原始文本',
  'pChEMBL',
  '活性注释',
  '有效性注释',
  '疑似重复',
  '实验 ID',
  '实验类型',
  '实验描述',
  '实验物种',
  '细胞系',
  '作用方式',
  '突变',
  '靶点 ID',
  '靶点类型',
  'UniProt',
  '基因符号',
  '靶点映射置信分',
  '文献 ID',
  'PMID',
  'DOI',
  '年份',
  '数据库',
  '来源编号',
  '证据范围',
  '数据版本',
  '数据日期',
  '变体编号',
  '靶点组分编号',
]
const reviewHead = [
  '原行号',
  '原始输入',
  '需复核项',
  '原因',
  '复核建议',
  '候选序号',
  '候选中文名',
  '候选英文名',
  '形态',
  '分子式',
  'CAS 号',
  'PubChem CID',
  'ChEMBL ID',
  '完整 InChIKey',
  '候选来源',
]
const present = (v) => v !== '' && v != null
const text = (v) => (Array.isArray(v) ? v.join(' | ') : (v ?? ''))
const title = (c) => c.zh || c.name || c.key || c.chembl || c.cid || ''
const chembl = (id) => /^CHEMBL[1-9]\d*$/.test(id || '')
const duplicate = (v) => [1, true, '1', 'true', 'Y'].includes(v)
const flag = (v) =>
  !present(v) ? '' : duplicate(v) ? '是' : [0, false, '0', 'false', 'N'].includes(v) ? '否' : text(v)
const id = (v) => (present(v) ? String(v) : '')
const empty = () => new Set()
const check = (n) => {
  if (n > 10000) throw Error('ChemLens · 单次最多导出 10000 行输入，请分批处理。')
}
const getNumber = (v) => {
  if (
    typeof v !== 'string' ||
    !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(v) ||
    v.replace(/\D/g, '').length > 15
  )
    return v
  const n = Number(v)
  return Number.isFinite(n) && (n !== 0 || !/[1-9]/.test(v.split(/[eE]/)[0])) ? n : v
}
const makeUrl = (header, value) => {
  if (!present(value)) return ''
  const s = String(value)
  if (header === 'PDB 结构' && /^[1-9][A-Z0-9]{3}$/.test(s)) return pdbURL(s)
  if (header === '机制 ID' && /^[1-9]\d{0,18}$/.test(s)) return mechanismURL(s)
  if (header === '配体' && /^[A-Z0-9]{3,5}$/.test(s)) return 'https://www.rcsb.org/ligand/' + s
  if (header === 'PubChem CID' && /^\d+$/.test(s)) return 'https://pubchem.ncbi.nlm.nih.gov/compound/' + s
  if (header === 'ChEBI ID' && /^CHEBI:\d+$/i.test(s)) return 'https://www.ebi.ac.uk/chebi/' + s
  if (header === '测量 ID' && /^\d+$/.test(s))
    return 'https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id=' + s
  const type = { 'ChEMBL ID': 'compound', '靶点 ID': 'target', '文献 ID': 'document', '实验 ID': 'assay' }[
    header
  ]
  if (type && chembl(s)) return 'https://www.ebi.ac.uk/chembl/explore/' + type + '/' + s
  if (header === 'PMID' && /^[1-9]\d*$/.test(s)) return 'https://pubmed.ncbi.nlm.nih.gov/' + s + '/'
  if (header === 'DOI' && /^10\.\d{4,9}\/[^\s\\]+$/.test(s))
    return 'https://doi.org/' + s.replace(/[#?]/g, encodeURIComponent)
  if (header === 'UniProt' && /^[A-Z0-9]{6,10}(-\d+)?$/.test(s))
    return 'https://www.uniprot.org/uniprotkb/' + s + '/entry'
  return ''
}
const linkFor = (head) => (row, i) => makeUrl(head[i], row[i])
const compoundKey = (c, row) =>
  c.key
    ? 'key:' + c.key
    : c.inchi
      ? 'inchi:' + c.inchi
      : c.cid
        ? 'cid:' + c.cid
        : c.chembl
          ? 'chembl:' + c.chembl
          : c.chebi
            ? 'chebi:' + c.chebi
            : 'row:' + row
const isMatched = (r) => ['confirmed', 'related'].includes(r.status) && r.match && !r.issue
function recordsFor(data, cid, conflict) {
  if (!cid) return { scope: '未映射', rows: [], note: '无确切 ChEMBL 分子编号。' }
  if (conflict)
    return { scope: '映射冲突', rows: [], note: '不同身份指向相同 ChEMBL 编号，请核对结构。未计入测量。' }
  if (!data || !Array.isArray(data.rows))
    return { scope: '未查询', rows: [], note: data?.note || '本次未提供该分子的活性数据。' }
  const rows = data.rows.filter((a) => a?.chembl === cid)
  const rejected = data.rows.length - rows.length
  const partial = !!data.partial || rejected > 0 || Number(data.total) > rows.length
  const scope = data.error
    ? '查询失败'
    : partial
      ? '部分返回'
      : rows.length
        ? '已返回'
        : data.total === 0
          ? '未检出'
          : '待核实'
  const note = [
    data.note,
    data.metadataPartial && !data.note && '部分关联信息未取回。',
    rejected && '剔除 ' + rejected + ' 条缺少精确分子编号或编号不一致的测量。',
  ]
    .filter(Boolean)
    .join(' ')
  return { ...data, rows, scope, note }
}
const countOf = (e) => e.rows.length || (['未检出', '已返回'].includes(e.scope) ? 0 : '')
function auditData({ rows = [], activities = {} }) {
  check(rows.length)
  const audit = [idHead],
    checked = [],
    entities = new Map(),
    seenInputs = new Map(),
    owners = new Map(),
    evidence = new Map(),
    tally = {}
  let repeats = 0
  for (const r of rows) {
    const c = isMatched(r) ? r.match : null
    const original = r.kind === 'mol' ? '' : String(r.input ?? '').trim()
    const inputFirst = original && seenInputs.get(original)
    if (original && !inputFirst) seenInputs.set(original, r.row)
    if (inputFirst) repeats++
    const status = c
      ? r.status
      : ['invalid', 'ambiguous', 'conflict', 'unmatched'].includes(r.status)
        ? r.status
        : 'invalid'
    tally[status] = (tally[status] || 0) + 1
    const unique = c && compoundKey(c, r.row)
    const same = c && entities.get(unique)?.row
    if (c && !same) entities.set(unique, { row: r.row, c })
    const cid = c && chembl(c.chembl) ? c.chembl : ''
    if (cid) {
      if (!owners.has(cid)) owners.set(cid, new Set())
      owners.get(cid).add(unique)
    }
    checked.push({ r, c, status, cid, same, inputFirst })
  }
  for (const { r, c, status, cid, same, inputFirst } of checked) {
    if (cid && !evidence.has(cid))
      evidence.set(cid, {
        c,
        ...recordsFor(
          activities?.[cid],
          cid,
          owners.get(cid).size > 1 ||
            !!(activities?.[cid]?.key && c.key && activities[cid].key !== c.key) ||
            !!c.disputed,
        ),
      })
    const e = evidence.get(cid)
    audit.push([
      r.row,
      r.input,
      labels[status],
      c?.zh,
      c?.name,
      c?.formula,
      text(c?.cas),
      id(c?.cid),
      c?.chembl,
      c?.chebi,
      c?.form,
      r.reason,
      inputFirst,
      same,
      e?.scope ?? (c ? '未映射' : ''),
      e ? countOf(e) : '',
      c?.key,
      c?.smiles,
      c?.inchi,
      c?.iupac,
      c?.parent,
      r.candidates?.length ?? (c ? 1 : 0),
      kindNames[r.kind] || r.kind,
      text(c?.source),
    ])
  }
  return { checked, audit, entities, evidence, tally, repeats }
}
function activityData(evidence) {
  const activities = [activityHead],
    targets = [targetHead],
    groups = new Map()
  const knownTargets = empty(),
    knownDocs = empty(),
    assays = empty()
  let nPartial = 0
  for (const [cid, e] of evidence) {
    if (e.scope === '部分返回') nPartial++
    for (const a of e.rows) {
      if (activities.length > 12000) throw Error('ChemLens · 活性记录超过 12000 条，请按分子分批导出。')
      const name = title(e.c)
      activities.push([
        cid,
        name,
        id(a.id),
        a.target,
        a.organism,
        a.standardType,
        a.relation,
        getNumber(a.value),
        getNumber(a.upperValue),
        a.unit,
        a.textValue,
        a.rawType,
        a.rawRelation,
        a.rawValue,
        a.rawUpperValue,
        a.rawUnit,
        a.rawTextValue,
        getNumber(a.pchembl),
        a.comment,
        a.validity,
        flag(a.duplicate),
        a.assay,
        a.assayType,
        a.description,
        a.assayOrganism,
        a.cell,
        a.actionType,
        a.mutation,
        a.targetId,
        a.targetType,
        text(a.uniprot),
        text(a.gene),
        getNumber(a.confidence),
        a.doc,
        id(a.pmid),
        a.doi,
        a.year,
        text(a.source),
        a.srcId,
        e.scope,
        e.version,
        e.date,
        a.variantAccession,
        text(a.componentAccessions),
      ])
      // Counts only. Distinct endpoints, organisms, targets and experimental contexts stay separate.
      if (a.assay) assays.add(a.assay)
      const document = a.doc || a.pmid || a.doi
      if (document) knownDocs.add(document)
      if (!a.targetId && !a.target) continue
      const fields = [
        cid,
        name,
        a.target,
        text(a.gene),
        a.organism,
        a.targetType,
        a.targetId,
        text(a.uniprot),
        a.mutation,
        a.assayType,
        a.cell,
        a.standardType,
        a.assayOrganism,
        a.variantAccession,
      ]
      const k = JSON.stringify(fields)
      if (!groups.has(k))
        groups.set(k, { fields, n: 0, d: 0, assays: empty(), docs: empty(), scope: e.scope })
      const g = groups.get(k)
      g.n++
      if (duplicate(a.duplicate)) g.d++
      if (a.assay) g.assays.add(a.assay)
      if (document) g.docs.add(document)
      if (a.targetId) knownTargets.add(a.targetId)
    }
  }
  for (const g of groups.values()) targets.push([...g.fields, g.n, g.assays.size, g.docs.size, g.d, g.scope])
  return { activities, targets, nPartial, knownTargets, knownDocs, assays }
}
function reviewData(checked, evidence) {
  const review = [reviewHead]
  for (const { r, c, status, same, cid } of checked) {
    const base = [r.row, r.input]
    if (same)
      review.push([
        ...base,
        '身份重复',
        '首次出现于第 ' + same + ' 行',
        '原始输入逐行保留，同一分子编号的测量只列一次。',
      ])
    if (evidence.get(cid)?.scope === '映射冲突')
      review.push([...base, '映射冲突', cid, '请核对被测化合物编号及完整 InChIKey。'])
    if (status === 'confirmed') continue
    const lead = [...base, labels[status], r.reason, suggestions[r.issue] || suggestions[status]]
    const options = r.candidates?.length ? r.candidates : c ? [c] : []
    if (!options.length) review.push(lead)
    for (const [i, x] of options.entries()) {
      if (review.length > 20000) throw Error('ChemLens · 待复核候选较多，请分批导出。')
      review.push([
        ...lead,
        i + 1,
        x.zh,
        x.name,
        x.form,
        x.formula,
        text(x.cas),
        id(x.cid),
        x.chembl,
        x.key,
        text(x.source),
      ])
    }
  }
  return review
}

function propertiesData(entities, checked) {
  const rows = [propertiesHead]
  const add = (row, c, name) =>
    rows.push([
      row,
      name,
      c.formula,
      ...[c.mw, c.mass, c.logp, c.tpsa, c.hbd, c.hba, c.rot, c.charge].map(getNumber),
      c.form,
      c.key,
      id(c.cid),
      c.chembl,
      text(c.source),
    ])
  for (const { c, row } of entities.values()) add(row, c, title(c))
  for (const { r, c, status } of checked)
    if (status === 'unmatched' && !c && r.computed) add(r.row, r.computed, '未匹配 · 本地结构计算')
  return rows
}
function sourceData(meta, info, evidence) {
  const rows = [
    ['项目', '内容', 'ChEMBL ID', '证据范围', '本次记录数', '来源总数', '版本', '数据日期', '备注'],
    [
      '软件',
      'ChemLens',
      '',
      '',
      '',
      '',
      meta.version || '0.2.0',
      meta.date,
      '数据日期、来源版本和收录范围可能因记录不同。',
    ],
    [
      '输入来源',
      info.file || '直接输入',
      '',
      '',
      '',
      '',
      '',
      '',
      '输入数据不回写。表格行号包含表头，SDF 行号指记录序号。',
    ],
    ['工作表', info.sheet],
    ['读取列', info.idColumn],
    [
      '匹配规则',
      '身份优先',
      '',
      '',
      '',
      '',
      '',
      '',
      '仅为已确认或已明确形态的化合物关联精确分子编号的测量。多候选、信息冲突、未命中及输入异常请查待复核项。',
    ],
    [
      '实验记录',
      'ChEMBL',
      '',
      '',
      '',
      '',
      '',
      '',
      '实验与靶点的映射置信分不等于作用强度。保留限定符及异常、疑似重复记录。原始值与标准值分列。',
    ],
    [
      '实验类型',
      'ChEMBL 分类',
      '',
      '',
      '',
      '',
      '',
      '',
      'B 结合，F 功能，A 吸收分布代谢排泄，T 毒性，P 理化，U 未分类。',
    ],
    [
      '基因与蛋白',
      '靶点注释',
      '',
      '',
      '',
      '',
      '',
      '',
      '靶点组分编号仅表示组成信息，不能据此推断化合物直接作用于各个组分。',
    ],
    [
      '靶点汇总',
      '仅作计数',
      '',
      '',
      '',
      '',
      '',
      '',
      '靶点汇总按受试化合物、靶点和实验上下文分组。实验数和文献记录数按非空编号分别去重。无靶点信息的测量仍保留在活性明细中。',
    ],
    [
      '空白字段',
      '无可用值',
      '',
      '',
      '',
      '',
      '',
      '',
      '未查询、未检出、未完成或未提供不代表无活性。定性判定仅适用于相应实验。',
    ],
    [
      '属性说明',
      '见性质来源',
      '',
      '',
      '',
      '',
      '',
      '',
      '不同来源的理化属性可能采用不同计算方式。结构计算结果不能代替实验测量。',
    ],
  ]
  for (const source of Array.isArray(meta.sources) ? meta.sources : [])
    rows.push(['数据与方法', text(source)])
  for (const [cid, e] of evidence) {
    rows.push(['活性数据', title(e.c), cid, e.scope, countOf(e), e.total, e.version, e.date, e.note])
  }
  return rows
}
const proteinHead = [
  '化合物',
  'ChEMBL ID',
  'InChIKey',
  '基因',
  '蛋白名称',
  '物种',
  'UniProt',
  '变体',
  '证据类型',
  '测量或结构',
  '来源',
  'PMID',
  'DOI',
  '文献 ID',
  '年份',
  'PDB 结构',
  '配体',
  '接触链',
  '靶点 ID',
  '实验 ID',
  '测量 ID',
  '机制 ID',
  '其他 PMID',
  '来源日期',
  '范围说明',
  '期刊',
  '文献标题',
]
function proteinSheet(entities, evidence, extra = {}) {
  const table = [proteinHead]
  for (const { c } of entities.values()) {
    if (!c.key || c.disputed) continue
    const cm = c.chembl
    const data = evidence.get(cm)
    if (data?.scope === '映射冲突' || (data?.key && data.key !== c.key)) continue
    const ex = Object.hasOwn(extra, c.key) ? extra[c.key] : {}
    for (const r of proteinRecords(cm, data?.rows || [], ex, c.key)) {
      if (table.length > 20000) throw Error('互作证据超过 20000 条，请分批导出。')
      const source = r.pdb
        ? ex.structures
        : r.mechanismId
          ? ex.mechanisms
          : ex.binding?.rows?.some((x) => x.id === r.id)
            ? ex.binding
            : data
      table.push([
        title(c),
        cm,
        c.key,
        r.gene,
        r.target,
        r.organism,
        r.uniprot,
        r.mutation || r.variantAccession,
        proteinKinds[r.kind],
        proteinText(r),
        r.source,
        id(r.pmid),
        r.doi,
        r.doc,
        r.year,
        r.pdb,
        r.ligand,
        r.chain,
        r.targetId,
        r.assay,
        id(r.id),
        r.mechanismId,
        sourceTags(r).slice(1).join(', '),
        source?.date?.slice(0, 10),
        r.pdb
          ? '结构接触不等于生理作用'
          : r.kind === 'inhibition'
            ? '抑制测量不能单独证明直接结合'
            : r.mechanismId
              ? '数据库直接互作注释'
              : '结合实验中的亲和力测量',
        r.journal,
        r.paper,
      ])
    }
  }
  return table
}
export function report(result, meta = {}, info = {}) {
  const { audit, checked, entities, evidence, tally, repeats } = auditData(result)
  const { activities, targets, nPartial, knownTargets, assays, knownDocs } = activityData(evidence)
  const properties = propertiesData(entities, checked)
  const review = reviewData(checked, evidence)
  const sources = sourceData(meta, info, evidence)
  const proteinRows = proteinSheet(entities, evidence, result.proteins)
  sources.push([
    '互作蛋白',
    '已加载证据',
    '',
    '按结构及测量去重',
    proteinRows.length - 1,
    '',
    '',
    '',
    '保留经完整 InChIKey 核实的 PDBe 接触链、ChEMBL 单蛋白直接互作注释及归属评分 9 的有效结合实验。文献和实验编号可点击。',
  ])
  const n = checked.length
  const matched = (tally.confirmed || 0) + (tally.related || 0)
  const overview = [
    ['ChemLens ' + (meta.version || '0.2.0'), '本次结果', '如何阅读', '快速跳转'],
    ['输入总行数', n, '保留原始行号和中间空白行。蓝色下划线可跳转到对应工作表或原始记录。', sheetNames[1]],
    ['身份核对通过率', n ? matched / n : '', '已确认和关联形式行数占输入总行数的比例，保留重复输入。'],
    ['已确认', tally.confirmed || 0, '此行对应一个明确的化合物。'],
    ['关联形式', tally.related || 0, '已识别出具体形态。请核对与母体的差异。', sheetNames[5]],
    ['不同化合物', entities.size, '已确认与关联形式按完整结构标识或可用的数据库编号去重。', sheetNames[2]],
    ['同一身份重复行', matched - entities.size, '包括不同名称或编号指向同一化合物的后续行。'],
    ['重复输入行', repeats, '去掉首尾空白后相同的后续输入。纯结构记录的标题不参与计数。'],
    ['身份未确认', n - matched, '以下四种状态都不自动带入活性。', sheetNames[5]],
    ['待确认', tally.ambiguous || 0, '有多个候选，需进一步区分。'],
    ['信息冲突', tally.conflict || 0, '标识间冲突，请核对原始资料。'],
    ['未匹配', tally.unmatched || 0, '本次未找到对应条目。'],
    ['需检查', tally.invalid || 0, '含公式、空白、格式异常等输入。'],
    ['靶点编号数', knownTargets.size, '非空的不同靶点编号，包含不同靶点类型。', sheetNames[3]],
    [
      '测量记录数',
      activities.length - 1,
      '按确切受试分子编号各列一次，保留疑似重复的来源记录。',
      sheetNames[4],
    ],
    ['实验编号数', assays.size, '按实验 ID 去重。测量条数不等于实验次数。'],
    [
      '文献记录数',
      knownDocs.size,
      '按 ChEMBL 文献 ID 去重，缺失时取 PMID 或 DOI。来源可能含数据库提交记录。',
    ],
    [
      '部分返回的分子数',
      nPartial,
      '以上统计限本次导出的记录。请留意缺失、未查询或截断的结果。',
      sheetNames[6],
    ],
    [
      '蛋白互作证据数',
      proteinRows.length - 1,
      '每条结构、机制或测量各列一行，可能包含同一蛋白的多条证据。覆盖范围限已加载记录。',
      sheetNames[7],
    ],
  ]
  return writeWorkbook([
    {
      name: sheetNames[0],
      rows: overview,
      widths: [28, 21, 73, 23],
      filter: false,
      percentCells: ['B3'],
      bars: n
        ? [
            ['B3', 1, '53C6B4'],
            ['B4:B5', n, '8CDCCB'],
            ['B6', n, '83C5E8'],
            ['B7:B8', n, 'A2C8F2'],
            ['B9:B10', n, 'F8CE7C'],
            ['B11', n, 'FDA69B'],
            ['B12', n, 'F8CE7C'],
            ['B13', n, 'FDA69B'],
          ]
        : [],
      labelColumn: true,
      color: '115C86',
      link: (row, i) => (i === 3 ? '#' + row[i] : ''),
    },
    {
      name: sheetNames[1],
      rows: audit,
      freeze: 2,
      widths: [
        12, 30, 15, 22, 30, 17, 18, 18, 19, 18, 18, 42, 19, 19, 15, 16, 36, 49, 49, 56, 36, 12, 17, 30,
      ],
      link: linkFor(idHead),
    },
    {
      name: sheetNames[2],
      rows: properties,
      freeze: 2,
      widths: [15, 26, 19, 19, 19, 14, 16, 14, 14, 15, 14, 20, 36, 18, 20, 39],
      link: linkFor(propertiesHead),
    },
    {
      name: sheetNames[3],
      rows: targets,
      bars:
        targets.length > 1
          ? [['O2:O' + targets.length, Math.max(...targets.slice(1).map((row) => row[14])), '8CDCCB']]
          : [],
      freeze: 2,
      widths: [19, 22, 35, 17, 23, 24, 19, 19, 18, 16, 18, 17, 22, 18, 18, 13, 18, 18, 17],
      color: '137A96',
      link: linkFor(targetHead),
    },
    {
      name: sheetNames[4],
      rows: activities,
      freeze: 2,
      widths: [
        19, 22, 17, 36, 23, 16, 13, 16, 16, 15, 26, 16, 16, 16, 16, 15, 26, 16, 30, 30, 14, 19, 16, 65, 22,
        18, 20, 18, 19, 25, 20, 17, 23, 20, 16, 39, 12, 29, 16, 15, 20, 25, 18, 36,
      ],
      color: '137A96',
      link: linkFor(activityHead),
    },
    {
      name: sheetNames[5],
      rows: review,
      freeze: 2,
      widths: [12, 29, 16, 38, 44, 16, 21, 30, 16, 18, 18, 18, 19, 36, 30],
      color: 'D18C35',
      link: linkFor(reviewHead),
    },
    {
      name: sheetNames[6],
      rows: sources,
      freeze: 1,
      widths: [20, 40, 19, 15, 16, 14, 22, 30, 64],
      color: '526E86',
      labelColumn: true,
      link: (row, i) =>
        i === 1 && row[0] === '数据与方法'
          ? String(row[1]).match(/https:\/\/\S+/)?.[0]
          : makeUrl(sources[0][i], row[i]),
    },
    {
      name: sheetNames[7],
      rows: proteinRows,
      freeze: 2,
      widths: [
        24, 18, 35, 16, 40, 23, 18, 19, 18, 29, 22, 16, 35, 20, 12, 16, 14, 20, 19, 19, 19, 17, 28, 18, 39,
        23, 72,
      ],
      color: '07867D',
      link: linkFor(proteinHead),
    },
  ])
}

// Excel and other spreadsheet readers can parse even quoted CSV fields as formulas.
// Neutralize potentially executable text, including leading whitespace and full-width variants.
const csvField = (value) => {
  let s = String(value ?? '')
  if (typeof value === 'string' && (/^[\s\x00-\x1f]*[=+@-]/.test(s.normalize('NFKC')) || /^[\t\r\n]/.test(s)))
    s = "'" + s
  return '"' + s.replaceAll('"', '""') + '"'
}
export function csv(result, meta = {}, info = {}) {
  const { audit } = auditData(result)
  let size = 0
  const lines = audit.map((row) => {
    const line = row.map(csvField).join(',')
    if ((size += line.length) > 32 * 1024 * 1024) throw Error('ChemLens · CSV 数据较多，请拆分后导出。')
    return line
  })
  return new TextEncoder().encode('\uFEFF' + lines.join('\r\n') + '\r\n')
}

export function template() {
  return writeWorkbook([
    {
      name: '输入',
      rows: [['化合物或编号', '备注（不参与检索）']],
      widths: [54, 42],
      textColumns: [0, 1],
      filter: false,
    },
    {
      name: '填写说明',
      labelColumn: true,
      filter: false,
      widths: [24, 78],
      rows: [
        ['ChemLens 0.2.0', '填写说明'],
        ['第一步', '打开「输入」，从第 2 行开始填写。第一列输入化合物名称或标识符，每行一项。'],
        ['编号', '混合输入时建议保留 CID、CHEMBL 或 CHEBI 前缀。裸数字按 PubChem CID 识别。'],
        ['结构', '可填写完整 InChIKey、InChI 或 SMILES。输入 SMILES 时建议加上 SMILES: 前缀。'],
        ['格式', '输入列已设为文本，请粘贴为值。公式和日期单元格会被拦截。'],
        ['第二步', '将表格保存为 XLSX，在 ChemLens 中导入并核对工作表和列名。原始文件不会被改写。'],
        ['第三步', '查看身份核对和待复核项。需要活性记录时请检查对应分子的证据范围。'],
        ['试用', '切换到「示例」工作表可单独核对示例。'],
      ],
    },
    {
      name: '示例',
      widths: [40, 40],
      textColumns: [0, 1],
      rows: [
        ['化合物或编号', '备注（不参与检索）'],
        ['槲皮素', '中文名'],
        ['Quercetin', '英文名'],
        ['CID 5280343', 'PubChem CID'],
        ['槲皮素二水合物', '核对具体形态'],
        ['未收录示例 X-001', '演示待复核输入'],
      ],
    },
  ])
}
