// The bounded XML/CSV reader and ZIP packaging adapt the user's GeneID 0.2.1.
// No filenames from the workbook are ever written to disk.
import { SaxesParser } from 'saxes'
import { unzipSync, zipSync, strToU8 } from 'fflate'
import { parseSdf, sdfColumn } from './sdf.js'

const MiB = 1024 * 1024
const maxCell = 32767,
  maxColumns = 256,
  maxRows = 10000
const fail = (message) => {
  throw Error('ChemLens · ' + message)
}
const key = (value) =>
  String(value ?? '')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[\s._-]/g, '')
const kinds = new Map(
  Object.entries({
    auto: [
      'id',
      'input',
      'query',
      'identifier',
      'compound',
      'compounds',
      'molecule',
      'chemical',
      'drug',
      'compound identifier',
      'compound id',
      'chemical id',
      '输入',
      '原始输入',
      '待查化合物',
      '化合物',
      '化合物或编号',
      '化合物标识符',
      '化合物编号',
      '查询值',
      '编号',
      '标识符',
    ],
    name: [
      'name',
      'compound name',
      'molecule name',
      'chemical name',
      'alias',
      'drug name',
      'iupac name',
      '中文名',
      '中文名称',
      '化合物名',
      '化合物名称',
      '英文名',
      '英文名称',
      '名称',
      '标准名称',
      '药物名称',
      '别名',
      '化学名',
      '化学名称',
      '分子名',
      '分子名称',
    ],
    cid: ['cid', 'pubchem', 'pubchem id', 'pubchem cid', 'pubchem compound cid', 'pubchem编号'],
    cas: [
      'cas',
      'cas no.',
      'cas rn',
      'cas registry number',
      'cas number',
      'cas号',
      'cas编号',
      'cas登录号',
      'cas#',
      'cas登记号',
    ],
    key: ['inchi key', 'standard inchi key', 'pubchem iupac inchi key'],
    inchi: ['inchi', 'standard inchi', 'pubchem iupac inchi'],
    smiles: [
      'smiles',
      'isomeric smiles',
      'canonical smiles',
      'pubchem smiles',
      'pubchem isomeric smiles',
      '异构smiles',
      '结构smiles',
    ],
    chembl: ['chembl', 'chembl id', 'chembl编号', 'molecule chembl id', 'chembl molecule id'],
    chebi: ['chebi', 'chebi id', 'chebi编号'],
  }).flatMap(([kind, names]) => names.map((name) => [key(name), kind])),
)
export const columnKindFor = (name) => kinds.get(key(name)) || 'auto'
export function issueOf(raw) {
  const text = String(raw ?? '').trim()
  if (!text) return 'empty'
  // CAS triples always end in a single check digit and are not dates.
  if (/^\d{2,7}-\d{2}-\d$/.test(text)) return ''
  if (/^[=+@]|^-(?:[=+@-]|\d+\s*[+*/]|[a-z_]+\s*\()/i.test(text)) return 'formula'
  if (
    /^#(?:N\/A|REF!|DIV\/0!|NAME\?|VALUE!|NUM!|NULL!)$/i.test(text) ||
    /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(text)
  )
    return 'error'
  if (
    /^(?:\d{4}[-/.年]\d{1,2}[-/.月]\d{1,2}日?|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4})(?:[ t]\d{1,2}:\d{2}.*)?$/i.test(
      text,
    )
  )
    return 'date'
  return ''
}

function parseDelimited(text, separator, accept) {
  let cells = [],
    field = '',
    quoted = false,
    closed = false,
    row = 1
  function finishCell() {
    if (cells.length === maxColumns || field.length > maxCell)
      fail('列数超过 256 或单元格超过 32767 个字符。')
    cells.push({ value: field })
    field = ''
    closed = false
  }
  function finishRow() {
    finishCell()
    accept(row++, cells)
    cells = []
  }
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c !== '"') field += c
      else if (text[i + 1] === '"') {
        field += '"'
        i++
      } else {
        quoted = false
        closed = true
      }
    } else if (c === separator) finishCell()
    else if (c === '\r' || c === '\n') {
      if (c === '\r' && text[i + 1] === '\n') i++
      finishRow()
    } else if (closed || (c === '"' && field.length)) fail('第 ' + row + ' 行的双引号位置有误。')
    else if (c === '"') quoted = true
    else field += c
    if (field.length > maxCell) fail('单元格超过 32767 个字符。')
  }
  if (quoted) fail('文本表格含未闭合的引号。')
  if (field || closed || cells.length) finishRow()
}

function utf8(bytes) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    fail('无法解码，请另存为 UTF-8 或标准 XLSX。')
  }
}

function parseXml(bytes, open, close, chars) {
  if (!bytes) fail('XLSX 缺少必要的工作簿或工作表。')
  const parser = new SaxesParser()
  let depth = 0
  const local = (name) => name.slice(name.indexOf(':') + 1)
  parser.on('doctype', () => fail('XLSX 不允许 XML 文档类型声明。'))
  parser.on('error', () => fail('XLSX 内部 XML 格式错误。'))
  parser.on('opentag', ({ name, attributes }) => {
    if (++depth > 64) fail('XLSX 内部 XML 嵌套过深。')
    open(local(name), attributes)
  })
  parser.on('closetag', ({ name }) => {
    depth--
    close?.(local(name))
  })
  if (chars) {
    parser.on('text', chars)
    parser.on('cdata', chars)
  }
  parser.write(utf8(bytes)).close()
}

// Do not expand embedded objects, links, pictures, or arbitrary ZIP paths.
function workbookParts(buffer) {
  let total = 0,
    compressed = 0,
    count = 0
  const seen = new Set()
  try {
    const files = unzipSync(buffer, {
      filter({ name, size, originalSize, compression }) {
        if (++count > 2048) fail('XLSX 压缩包条目过多。')
        if (
          !/^xl\/(?:workbook\.xml|_rels\/workbook\.xml\.rels|styles\.xml|sharedStrings\.xml|worksheets\/[\w.-]+\.xml)$/.test(
            name,
          )
        )
          return false
        if (
          !Number.isSafeInteger(originalSize) ||
          originalSize < 0 ||
          !Number.isSafeInteger(size) ||
          size < 0 ||
          ![0, 8].includes(compression)
        )
          fail('XLSX 内部文件大小或压缩方式异常。')
        total += originalSize
        compressed += size
        if (
          total > 48 * MiB ||
          compressed > buffer.length ||
          (!compression && size !== originalSize) ||
          seen.has(name)
        )
          fail('XLSX 内部文件超过 48 MiB、大小异常或有重名文件。')
        seen.add(name)
        return true
      },
    })
    if (Object.values(files).reduce((sum, x) => sum + x.length, 0) !== total)
      fail('XLSX 实际解压大小不一致。')
    return files
  } catch (e) {
    if (e.message.startsWith('ChemLens')) throw e
    fail('无法打开 XLSX，请使用未加密的有效 .xlsx 文件。')
  }
}

const unescapeCell = (s) => s.replace(/_x([\da-f]{4})_/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))

function sharedStrings(bytes) {
  const strings = []
  if (!bytes) return strings
  let value = '',
    text = false,
    phonetic = false
  parseXml(
    bytes,
    (name) => {
      if (name === 'si') value = ''
      if (name === 'rPh') phonetic = true
      if (name === 't' && !phonetic) text = true
    },
    (name) => {
      if (name === 'si') {
        if (strings.length >= 500000 || value.length > maxCell) fail('XLSX 共享字符串超限。')
        strings.push(unescapeCell(value))
      }
      if (name === 'rPh') phonetic = false
      if (name === 't') text = false
    },
    (s) => {
      if (text) value += s
    },
  )
  return strings
}

function dateStyles(bytes) {
  const formats = new Map(),
    date = []
  if (!bytes) return date
  let cellXfs = false
  parseXml(
    bytes,
    (name, a) => {
      if (name === 'numFmt') {
        if (a.formatCode?.length > 1024) fail('XLSX 单元格格式过长。')
        const fmt = (a.formatCode || '').replace(/"[^"]*"|\\.|\[[^\]]*\]/g, '')
        formats.set(+a.numFmtId, /[ymdhs]/i.test(fmt) || /\[[hms]+\]/i.test(a.formatCode || ''))
      }
      if (name === 'cellXfs') cellXfs = true
      if (cellXfs && name === 'xf') {
        const n = +a.numFmtId
        date.push(
          formats.get(n) ??
            ((n >= 14 && n <= 22) || (n >= 27 && n <= 36) || (n >= 45 && n <= 47) || (n >= 50 && n <= 58)),
        )
      }
    },
    (name) => {
      if (name === 'cellXfs') cellXfs = false
    },
  )
  return date
}

function parseWorkbook(buffer, requested, accept, onSheets) {
  const parts = workbookParts(buffer)
  const sheets = [],
    paths = new Map()
  parseXml(parts['xl/workbook.xml'], (name, a) => {
    if (name === 'sheet')
      sheets.push({
        name: a.name,
        hidden: ['hidden', 'veryHidden'].includes(a.state),
        rel: a['r:id'] ?? a[Object.keys(a).find((k) => k.endsWith(':id'))],
      })
  })
  const visible = sheets.filter((s) => !s.hidden)
  if (
    !visible.length ||
    visible.some((s) => !s.name || s.name.length > 31) ||
    new Set(visible.map((s) => s.name.toLowerCase())).size !== visible.length
  )
    fail('需要名称有效且唯一的可见工作表。')
  const sheet = requested ? visible.find((s) => s.name === requested) : visible[0]
  onSheets?.(
    visible.map((s) => s.name),
    sheets.length - visible.length,
    sheet?.name,
  )
  if (!sheet) fail('未找到所选工作表，请核对表名。')
  parseXml(parts['xl/_rels/workbook.xml.rels'], (name, a) => {
    if (
      name === 'Relationship' &&
      a.TargetMode !== 'External' &&
      a.Target &&
      a.Type?.endsWith('/worksheet')
    ) {
      if (paths.has(a.Id)) fail('工作表引用重复。')
      paths.set(a.Id, a.Target.startsWith('/') ? a.Target.slice(1) : 'xl/' + a.Target.replace(/^\.\//, ''))
    }
  })
  if (!/^xl\/worksheets\/[\w.-]+\.xml$/.test(paths.get(sheet.rel))) fail('所选页面不是可读取的工作表。')
  const strings = sharedStrings(parts['xl/sharedStrings.xml']),
    dates = dateStyles(parts['xl/styles.xml'])
  let n = 0,
    row,
    index,
    cell,
    accumulating,
    phonetic = false
  parseXml(
    parts[paths.get(sheet.rel)],
    (name, a) => {
      if (name === 'row') {
        const next = a.r === undefined ? n + 1 : +a.r
        if (!Number.isInteger(next) || next <= n || row || next > 1048576) fail('工作表行号重复或无效。')
        n = next
        row = []
      } else if (name === 'c' && row) {
        index = row.length
        if (a.r) {
          const ref = /^([A-Z]{1,3})(\d+)$/.exec(a.r)
          if (!ref || +ref[2] !== n) fail('单元格地址无效。')
          index = 0
          for (const c of ref[1]) index = index * 26 + c.charCodeAt(0) - 64
          index--
        }
        if (cell || index >= maxColumns || row[index]) fail('工作表列数超过 256 或存在重复单元格。')
        cell = { type: a.t || 'n', style: +a.s || 0, value: '' }
      } else if (cell) {
        if (name === 'rPh') phonetic = true
        if (name === 'f') {
          cell.formula = ''
          accumulating = 'formula'
        }
        if (name === 'v' || (name === 't' && !phonetic)) accumulating = 'value'
      }
    },
    (name) => {
      if (name === 'row' && row) {
        accept(n, row)
        row = null
      }
      if (name === 'rPh') phonetic = false
      if (['t', 'v', 'f'].includes(name)) accumulating = undefined
      if (name !== 'c' || !cell) return
      let { value, type, style, formula } = cell,
        issue = ''
      if (formula !== undefined) {
        issue = 'formula'
        value = '=' + formula
      } else if (type === 's') {
        if (!/^\d+$/.test(value) || strings[+value] === undefined) fail('共享字符串索引无效。')
        value = strings[+value]
      } else if (type === 'inlineStr' || type === 'str') value = unescapeCell(value)
      else if (!['n', 'd'].includes(type)) issue = 'error'
      else if (value && (type === 'd' || dates[style])) issue = 'date'
      else if (value && style !== 0 && dates[style] === undefined) issue = 'error'
      if (value.length > maxCell) fail('单元格超过 32767 个字符。')
      row[index] = { value, issue }
      cell = undefined
    },
    (s) => {
      if (accumulating && cell) {
        cell[accumulating] += s
        if (cell[accumulating].length > maxCell) fail('单元格超过 32767 个字符。')
      }
    },
  )
  return sheet.name
}

function parseTable(input, { format, sheet, idColumn, headerless = false } = {}, preview = false) {
  const bytes = input instanceof ArrayBuffer ? new Uint8Array(input) : input
  if (!(bytes instanceof Uint8Array) || !bytes.length || bytes.length > 12 * MiB)
    fail('请选择 12 MiB 以内的非空文件。')
  format = String(format || '')
    .toLowerCase()
    .replace(/^\./, '')
  if (!['xlsx', 'csv', 'tsv', 'sdf'].includes(format)) fail('请选择 CSV、TSV、XLSX 或 SDF 文件。')
  for (const opt of [sheet, idColumn])
    if (opt != null && typeof opt !== 'string') fail('工作表与列名须使用文本。')
  if (sheet && format !== 'xlsx') fail('仅 XLSX 可指定工作表。')
  if (headerless && !['csv', 'tsv'].includes(format)) fail('无表头模式仅限 CSV 和 TSV。')
  if (format === 'sdf') {
    if (idColumn && idColumn !== sdfColumn) fail('SDF 由结构或标识符自动识别。')
    const meta = {
      format,
      headers: [sdfColumn],
      sheet: '',
      visibleSheets: [],
      hiddenSheets: 0,
      idColumns: [{ header: sdfColumn, kind: 'auto' }],
      canAutoSelect: true,
      columnCount: 1,
    }
    const text = utf8(bytes)
    if (preview) return meta
    const rows = parseSdf(text)
    for (const row of rows) if (row.kind !== 'mol') row.issue ||= issueOf(row.input)
    return { ...meta, idColumn: sdfColumn, columnKind: 'auto', rows }
  }
  const start = headerless ? 1 : 2
  const rows = [],
    stop = Symbol('headers')
  const meta = { format, sheet: '', visibleSheets: [], hiddenSheets: 0 }
  let index,
    columnKind,
    total = 0
  function accept(n, cells) {
    if (!meta.headers) {
      if (n !== 1 || cells.every((c) => !c?.value?.trim())) fail('第一行需要表头或有效输入。')
      if (
        !headerless &&
        cells.some((c) => c?.issue || issueOf(c?.value) === 'formula' || c?.value?.length > 160)
      )
        fail('请使用 160 字符以内的纯文本表头。')
      const headers = Array.from(cells, (c, i) =>
        headerless ? '第 ' + (i + 1) + ' 列' : c?.value?.trim() || '',
      )
      const idColumns = headers
        .filter((h) => kinds.has(key(h)))
        .map((header) => ({ header, kind: columnKindFor(header) }))
      if (headerless && headers.length === 1) idColumns.push({ header: headers[0], kind: 'auto' })
      Object.assign(meta, {
        headers,
        idColumns,
        canAutoSelect: idColumns.length === 1,
        columnCount: headers.length,
      })
      if (preview) throw stop
      const selected = idColumn?.trim() || (meta.canAutoSelect ? idColumns[0].header : '')
      if (!selected && idColumns.length > 1) fail('识别到多个化合物列，请选择一列。')
      if (!selected || !headers.includes(selected)) fail('未找到化合物列，请指定有效表头或使用“化合物”列。')
      if (headers.indexOf(selected) !== headers.lastIndexOf(selected))
        fail('所选列名重复，请修改表头后重试。')
      index = headers.indexOf(selected)
      columnKind = columnKindFor(selected)
      if (!headerless) return
    }
    // Ignore trailing blank formatting, but reconstruct all intervening blank rows.
    if (!cells.some((c) => c?.value || c?.issue)) return
    if (n - start >= maxRows) fail('每次最多处理 10000 行数据，请拆分表格。')
    if (
      cells.length > meta.headers.length &&
      cells.slice(meta.headers.length).some((c) => c?.value || c?.issue)
    )
      fail('第 ' + n + ' 行多出非空列，请检查表头、分隔符及含逗号的名称是否已加双引号。')
    const cell = cells[index]
    const value = cell?.value || ''
    total += value.length
    if (total > 4 * MiB) fail('输入列的文本过长，请拆分表格。')
    while (rows.length < n - start)
      rows.push({ row: rows.length + start, input: '', issue: 'empty', kind: columnKind })
    rows.push({ row: n, input: value, issue: cell?.issue || issueOf(value), kind: columnKind })
  }
  try {
    if (format === 'xlsx')
      parseWorkbook(bytes, sheet, accept, (visibleSheets, hiddenSheets, name) =>
        Object.assign(meta, { sheet: name, visibleSheets, hiddenSheets }),
      )
    else parseDelimited(utf8(bytes), format === 'csv' ? ',' : '\t', accept)
  } catch (e) {
    if (e !== stop) throw e
  }
  if (!meta.headers || (!preview && !rows.length)) fail('表格缺少表头或有效数据行。')
  if (preview) return meta
  return { ...meta, idColumn: meta.headers[index], columnKind, rows }
}
export const readTable = (bytes, options) => parseTable(bytes, options)
export const inspectTable = (bytes, options) => parseTable(bytes, options, true)

const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.'
const xml = (body) => strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + body)
const attr = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const relationships = (entries) =>
  xml(
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      entries
        .map(
          ([kind, target], i) =>
            '<Relationship Id="rId' +
            (i + 1) +
            '" Type="' +
            rel +
            '/' +
            kind +
            '" Target="' +
            attr(target) +
            '"' +
            (kind === 'hyperlink' ? ' TargetMode="External"' : '') +
            '/>',
        )
        .join('') +
      '</Relationships>',
  )
function column(index) {
  let text = ''
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26))
    text = String.fromCharCode(65 + ((n - 1) % 26)) + text
  return text
}

const fonts = [
  ['213F56'],
  ['FFFFFF', '<b/>'],
  ['096956', '<b/>'],
  ['905400', '<b/>'],
  ['A33443', '<b/>'],
  ['1152AA', '<u/>'],
  ['124864', '<b/>'],
  ['175D91', '<b/>'],
]
const fills = ['0F5075', 'F1F8FC', 'D8F4E9', 'FFF0C9', 'FFE4E7', 'DBF1F5', 'E3F0FF']
// xf tuple: font, background, number format, alignment
const xfs = [
  [0, 0],
  [1, 2],
  [0, 3],
  [2, 4, 0, 'center'],
  [3, 5, 0, 'center'],
  [4, 6, 0, 'center'],
  [0, 0, 49],
  [5, 0],
  [5, 3],
  [6, 7],
  [7, 8, 0, 'center'],
  [6, 0, 10, 'right'],
]
const styleXml =
  '<styleSheet xmlns="' +
  main +
  '"><fonts count="' +
  fonts.length +
  '">' +
  fonts
    .map(
      ([color, style = '']) =>
        '<font>' + style + '<sz val="11"/><color rgb="FF' + color + '"/><name val="Microsoft YaHei"/></font>',
    )
    .join('') +
  '</fonts><fills count="' +
  (fills.length + 2) +
  '"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
  fills
    .map(
      (c) =>
        '<fill><patternFill patternType="solid"><fgColor rgb="FF' +
        c +
        '"/><bgColor indexed="64"/></patternFill></fill>',
    )
    .join('') +
  '</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
  '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
  '<cellXfs count="' +
  xfs.length +
  '">' +
  xfs
    .map(
      ([font, fill, fmt = 0, align = 'general']) =>
        '<xf numFmtId="' +
        fmt +
        '" fontId="' +
        font +
        '" fillId="' +
        fill +
        '" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1">' +
        '<alignment horizontal="' +
        align +
        '" vertical="center" wrapText="1"/></xf>',
    )
    .join('') +
  '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'

const statusStyles = new Map([
  ['已确认', 3],
  ['关联形式', 10],
  ['待确认', 4],
  ['未匹配', 4],
  ['需检查', 5],
  ['信息冲突', 5],
  ['部分返回', 4],
  ['未查询', 4],
  ['未映射', 4],
  ['映射冲突', 5],
  ['查询失败', 5],
])
function safeText(text) {
  return attr(
    text
      .replace(/_x([\da-f]{4})_/gi, '_x005F_x$1_')
      .replace(
        /[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,
        (c) => '_x' + c.charCodeAt(0).toString(16).padStart(4, '0') + '_',
      ),
  ).replaceAll('\r', '&#13;')
}
const span = (text) => text.replace(/[^\x00-\x7f]/g, 'xx').length
const trusted =
  /^https:\/\/(?:www\.ebi\.ac\.uk|pubchem\.ncbi\.nlm\.nih\.gov|pubmed\.ncbi\.nlm\.nih\.gov|www\.uniprot\.org|www\.rcsb\.org|www\.wikidata\.org|doi\.org|creativecommons\.org)\/[^\\\s\x00-\x1f]*$/i
// Numeric scales keep overview counts comparable and retain the exact value for sorting.
function renderBars(bars = []) {
  return bars
    .map(([range, max, color], i) => {
      if (
        !/^[A-Z]+\d+(?::[A-Z]+\d+)?$/.test(range) ||
        !Number.isFinite(max) ||
        max <= 0 ||
        !/^[0-9A-F]{6}$/.test(color)
      )
        fail('数据条配置无效。')
      return (
        '<conditionalFormatting sqref="' +
        range +
        '"><cfRule type="dataBar" priority="' +
        (i + 1) +
        '">' +
        '<dataBar minLength="0" maxLength="100" showValue="1"><cfvo type="num" val="0"/>' +
        '<cfvo type="num" val="' +
        max +
        '"/><color rgb="FF' +
        color +
        '"/></dataBar></cfRule></conditionalFormatting>'
      )
    })
    .join('')
}
function renderSheet(rows, options, relations, budget) {
  const count = rows[0]?.length
  if (!count || count > maxColumns || rows.length > 1048576) fail('工作表行列数无效。')
  if ((budget.cells += rows.length * count) > 620000) fail('导出明细过多，请分批处理。')
  const range = 'A1:' + column(count - 1) + rows.length
  const widths = rows[0].map((h, i) => Math.min(90, Math.max(options.widths?.[i] || 13, span(h) + 5)))
  if (!options.widths)
    for (const row of rows.slice(1, 150))
      row.forEach((v, i) => (widths[i] = Math.max(widths[i], Math.min(54, span(String(v ?? '')) + 4))))
  const letters = rows[0].map((_, i) => column(i))
  const statusCols = rows[0].map((h) => ['状态', '需复核项', '证据范围'].includes(h))
  const data = [],
    hyperlinks = []
  for (const [r, row] of rows.entries()) {
    if (row.length > count) fail('数据超过表头列数。')
    let line = '',
      height = r ? 23 : 32
    for (let i = 0; i < count; i++) {
      const value = row[i] ?? '',
        s = String(value),
        address = letters[i] + (r + 1)
      if (s.length > maxCell) fail('第 ' + (r + 1) + ' 行的单元格超过 32767 个字符。')
      let style = r ? (r % 2 ? 0 : 2) : 1
      if (r && statusCols[i] && s) style = statusStyles.get(s) ?? style
      if (r && i === 0 && options.labelColumn) style = 9
      if (r && options.percentCells?.includes(address)) style = 11
      const dest = r && s && options.link?.(row, i, r)
      if (dest && typeof dest === 'string') {
        if (trusted.test(dest) && dest.length < 1900) {
          relations.push(['hyperlink', dest])
          hyperlinks.push('<hyperlink ref="' + address + '" r:id="rId' + relations.length + '"/>')
          style = r % 2 ? 7 : 8
        } else if (/^#\d\d [\u4e00-\u9fff]+$/.test(dest)) {
          hyperlinks.push(
            '<hyperlink ref="' + address + '" location="&apos;' + dest.slice(1) + '&apos;!A1"/>',
          )
          style = r % 2 ? 7 : 8
        }
      }
      if (r) height = Math.max(height, Math.min(78, Math.ceil(span(s) / Math.max(6, widths[i] - 2)) * 17 + 5))
      line += '<c r="' + address + '" s="' + style + '"'
      // Incoming strings always remain literal; never write formulas, even for URLs.
      if (Number.isFinite(value)) line += '><v>' + value + '</v></c>'
      else if (!s) line += '/>'
      else line += ' t="inlineStr"><is><t xml:space="preserve">' + safeText(s) + '</t></is></c>'
    }
    if ((budget.chars += line.length) > 44 * MiB || hyperlinks.length > 64000)
      fail('表格输出体积超限，请分批处理。')
    data.push('<row r="' + (r + 1) + '" ht="' + height + '" customHeight="1">' + line + '</row>')
  }
  const freeze = Math.min(options.freeze || 0, count - 1)
  return xml(
    '<worksheet xmlns="' +
      main +
      '" xmlns:r="' +
      rel +
      '">' +
      '<sheetPr><tabColor rgb="FF' +
      (options.color || '0D90A0') +
      '"/></sheetPr><dimension ref="' +
      range +
      '"/>' +
      '<sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ' +
      (freeze ? 'xSplit="' + freeze + '" ' : '') +
      'ySplit="1" topLeftCell="' +
      column(freeze) +
      '2" activePane="' +
      (freeze ? 'bottomRight' : 'bottomLeft') +
      '" state="frozen"/></sheetView></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="23"/><cols>' +
      widths
        .map(
          (w, i) =>
            '<col min="' +
            (i + 1) +
            '" max="' +
            (i + 1) +
            '" width="' +
            w +
            '" customWidth="1"' +
            (options.textColumns?.includes(i) ? ' style="6"' : '') +
            '/>',
        )
        .join('') +
      '</cols><sheetData>' +
      data.join('') +
      '</sheetData>' +
      (options.filter === false ? '' : '<autoFilter ref="' + range + '"/>') +
      renderBars(options.bars) +
      (hyperlinks.length ? '<hyperlinks>' + hyperlinks.join('') + '</hyperlinks>' : '') +
      '<pageMargins left="0.35" right="0.35" top="0.55" bottom="0.55" header="0.25" footer="0.25"/>' +
      '<pageSetup orientation="landscape"/>' +
      '</worksheet>',
  )
}
export function writeWorkbook(sheets) {
  if (!sheets.length) fail('缺少输出工作表。')
  const files = {
    '_rels/.rels': relationships([['officeDocument', 'xl/workbook.xml']]),
    'xl/styles.xml': xml(styleXml),
  }
  const budget = { cells: 0, chars: 0 }
  const names = new Set(),
    tags = [],
    links = [],
    types = []
  for (const [index, { name, rows }] of sheets.entries()) {
    if (!name || name.length > 31 || /[:\\/?*[\]\x00-\x1f]|^'|'$/.test(name) || names.has(name.toLowerCase()))
      fail('工作表名称重复或无效。')
    names.add(name.toLowerCase())
    const id = index + 1,
      target = 'worksheets/sheet' + id + '.xml'
    tags.push('<sheet name="' + attr(name) + '" sheetId="' + id + '" r:id="rId' + id + '"/>')
    links.push(['worksheet', target])
    types.push('<Override PartName="/xl/' + target + '" ContentType="' + mime + 'worksheet+xml"/>')
    const external = []
    files['xl/' + target] = renderSheet(rows, sheets[index], external, budget)
    if (external.length) files['xl/worksheets/_rels/sheet' + id + '.xml.rels'] = relationships(external)
  }
  files['xl/workbook.xml'] = xml(
    '<workbook xmlns="' +
      main +
      '" xmlns:r="' +
      rel +
      '"><bookViews><workbookView/></bookViews><sheets>' +
      tags.join('') +
      '</sheets></workbook>',
  )
  files['xl/_rels/workbook.xml.rels'] = relationships([...links, ['styles', 'styles.xml']])
  files['[Content_Types].xml'] = xml(
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="' +
      mime +
      'sheet.main+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="' +
      mime +
      'styles+xml"/>' +
      types.join('') +
      '</Types>',
  )
  // ZIP entries use local DOS time. A constant local date makes identical reports reproducible across time zones.
  const packed = zipSync(files, { level: 4, mtime: new Date(2000, 0, 1) })
  return typeof Buffer === 'undefined'
    ? packed
    : Buffer.from(packed.buffer, packed.byteOffset, packed.byteLength)
}
