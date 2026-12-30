import assert from 'node:assert/strict'
import test from 'node:test'
import { strFromU8, strToU8, zipSync, unzipSync } from 'fflate'
import { inspectTable, readTable, writeWorkbook, issueOf } from '../src/table.js'
import { template, report, csv } from '../src/report.js'

const csvRows = (source, opts = {}) => readTable(Buffer.from(source), { format: 'csv', ...opts })
const column = (bytes, sheet, idColumn) =>
  readTable(bytes, { format: 'xlsx', sheet, idColumn }).rows.map((r) => r.input)
test('CSV + TSV · UTF-8 BOM, embedded quotes and newlines, empty inputs and source row numbers', () => {
  const first = csvRows('\ufeff备注,化合物\r\n"多行\r\n备注","  A, ""B"""\r\n\r\nX, \r\nY,5280343\r\n\r\n')
  assert.equal(first.idColumn, '化合物')
  assert.deepEqual(
    first.rows.map((r) => [r.row, r.input, r.issue, r.kind]),
    [
      [2, '  A, "B"', '', 'auto'],
      [3, '', 'empty', 'auto'],
      [4, ' ', 'empty', 'auto'],
      [5, '5280343', '', 'auto'],
    ],
  )
  const tsv = csvRows('备注\tPubChem_CID\nA\t5280343', { format: 'tsv' })
  assert.deepEqual(tsv.rows, [{ row: 2, input: '5280343', issue: '', kind: 'cid' }])
  assert.equal(csvRows('名称\nCAS: 117-39-5').rows[0].kind, 'name')
  assert.equal(csvRows('CAS RN\n117-39-5').rows[0].kind, 'cas')
  assert.equal(csvRows('117-39-5\n50-00-0', { headerless: true }).rows[0].row, 1)
})
test('Columns · explicit selection required for ambiguity, omitted or duplicate names', () => {
  const data = Buffer.from('中文名,ChEMBL_ID,记录人\n测试,50,人')
  const view = inspectTable(data, { format: 'csv' })
  assert.equal(view.canAutoSelect, false)
  assert.deepEqual(view.idColumns, [
    { header: '中文名', kind: 'name' },
    { header: 'ChEMBL_ID', kind: 'chembl' },
  ])
  assert.throws(() => csvRows(data), /多个/)
  assert.equal(csvRows(data, { idColumn: 'ChEMBL_ID' }).rows[0].kind, 'chembl')
  assert.throws(() => csvRows('CAS,CAS\n1,2', { idColumn: 'CAS' }), /重复/)
  assert.throws(() => csvRows('ABC\n未知内容'), /表头/)
  assert.equal(csvRows('ABC\n001', { idColumn: 'ABC' }).rows[0].input, '001')
  assert.throws(() => csvRows('化合物\n"bad'), /引号/)
  assert.throws(() => csvRows('化合物\nA,B'), /非空列/)
  assert.throws(() => csvRows(Buffer.from([0xfe, 0xff, 0xe4])), /UTF-8/)
  assert.throws(() => csvRows('化合物\nA', { sheet: 'a' }), /XLSX/)
})
test('Blocked input · dates, formulas, error values. CAS and chiral notation remain valid', () => {
  assert.deepEqual(
    [
      '2023-02-21',
      '=A1',
      '@SUM(X)',
      '+1',
      '-SUM(A1)',
      '#N/A',
      '117-39-5',
      '50-00-0',
      '(-)-Menthol',
      'C[C@@H](Cl)Br',
    ].map(issueOf),
    ['date', 'formula', 'formula', 'formula', 'formula', 'error', '', '', '', ''],
  )
  const files = unzipSync(writeWorkbook([{ name: 's', rows: [['化合物']] }]))
  files['xl/sharedStrings.xml'] = strToU8(
    '<sst><si><r><t>槲</t></r><rPh><t>hu</t></rPh><r><t>皮素</t></r></si></sst>',
  )
  files['xl/styles.xml'] = strToU8(
    '<styleSheet><cellXfs><xf numFmtId="0"/><xf numFmtId="14"/></cellXfs></styleSheet>',
  )
  files['xl/worksheets/sheet1.xml'] = strToU8(
    '<worksheet><sheetData><row><c t="str"><v>化合物</v></c></row>' +
      '<row><c t="s"><v>0</v></c></row><row r="4"><c><f>SUM(A1:A3)</f><v>5280343</v></c></row>' +
      '<row><c s="1"><v>44221</v></c></row><row><c t="e"><v>#REF!</v></c></row>' +
      '<row><c t="d"><v>2024-02-17</v></c></row></sheetData></worksheet>',
  )
  const { rows } = readTable(zipSync(files), { format: 'xlsx' })
  assert.deepEqual(
    rows.map((r) => r.issue),
    ['', 'empty', 'formula', 'date', 'error', 'date'],
  )
  assert.equal(rows[0].input, '槲皮素')
  assert.equal(rows[2].input, '=SUM(A1:A3)')
})
test('XLSX · visible sheets only, independent template, plain text, external worksheet rejected', () => {
  const data = template()
  const meta = inspectTable(data, { format: 'xlsx' })
  assert.deepEqual(meta.visibleSheets, ['输入', '填写说明', '示例'])
  assert.equal(meta.canAutoSelect, true)
  assert.equal(readTable(data, { format: 'xlsx', sheet: '示例' }).rows[0].input, '槲皮素')
  const f = unzipSync(data)
  f['xl/workbook.xml'] = strToU8(
    strFromU8(f['xl/workbook.xml']).replace('<sheet name="输入"', '<sheet state="veryHidden" name="输入"'),
  )
  assert.equal(inspectTable(zipSync(f), { format: 'xlsx' }).hiddenSheets, 1)
  assert.throws(() => readTable(zipSync(f), { format: 'xlsx', sheet: '输入' }), /工作表/)
  f['xl/_rels/workbook.xml.rels'] = strToU8(
    strFromU8(f['xl/_rels/workbook.xml.rels']).replace('Id="rId3"', 'Id="rId3" TargetMode="External"'),
  )
  assert.throws(() => readTable(zipSync(f), { format: 'xlsx', sheet: '示例' }), /工作表/)
  const plain = writeWorkbook([
    { name: 'A & B', rows: [['输入'], ['=A1'], ['A & B < C'], ['_x000D_'], [' \r\n '], ['-1+1']] },
  ])
  assert.deepEqual(column(plain, 'A & B', '输入'), ['=A1', 'A & B < C', '_x000D_', ' \r\n ', '-1+1'])
})
test('Guardrails · invalid XML, large shared-string amplification, invalid ZIP, high row count and columns', () => {
  const files = unzipSync(writeWorkbook([{ name: 's', rows: [['输入']] }]))
  files['xl/sharedStrings.xml'] = strToU8('<sst><si><t>' + 'A'.repeat(32767) + '</t></si></sst>')
  files['xl/worksheets/sheet1.xml'] = strToU8(
    '<worksheet><sheetData><row><c t="str"><v>输入</v></c></row>' +
      '<row><c t="s"><v>0</v></c></row>'.repeat(130) +
      '</sheetData></worksheet>',
  )
  assert.throws(() => readTable(zipSync(files), { format: 'xlsx' }), /文本过长/)
  files['xl/workbook.xml'] = strToU8('<!DOCTYPE workbook [<!ENTITY X "bad">]><workbook>&X;</workbook>')
  assert.throws(() => readTable(zipSync(files), { format: 'xlsx' }), /文档类型/)
  assert.throws(() => readTable(Buffer.from('oops'), { format: 'xlsx' }), /XLSX/)
  assert.throws(() => readTable(new Uint8Array(12 * 1024 * 1024 + 1), { format: 'xlsx' }), /12 MiB/)
  assert.equal(csvRows('输入\n' + 'a\n'.repeat(10000)).rows.length, 10000)
  assert.throws(() => csvRows('输入\n' + 'a\n'.repeat(10001)), /10000/)
  assert.throws(() => csvRows('输入' + ',a'.repeat(256)), /256/)
  assert.throws(() => writeWorkbook([{ name: 'bad/name', rows: [['输入']] }]), /名称/)
  assert.throws(() => writeWorkbook([{ name: 'A', rows: [['输入'], ['A'.repeat(32768)]] }]), /32767/)
})
test('SDF · preserve mol blocks, prioritize explicit identifiers and flag conflicts', () => {
  const mol =
    'Item\nChemLens\n\n  1  0  0  0  0  0  0  0  0  0999 V2000\n    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0\nM  END\n'
  const seq = [
    mol + '> <PUBCHEM_COMPOUND_CID>\n962\n\n>  <INCHIKEY>\nXLYOFNOQVPJJNP-UHFFFAOYSA-N\n\n',
    mol,
    mol + '>  <CID>\n962\n\n>  <CID>\n700\n\n',
    'Bad record\n',
    mol + '> <CHembl_ID>\nCHEMBL1\n\n',
  ]
  const { rows } = readTable(Buffer.from(seq.join('$$$$\n').replace(/\n/g, '\r\n')), { format: 'sdf' })
  assert.deepEqual(
    rows.map((r) => r.kind),
    ['key', 'mol', 'cid', 'mol', 'chembl'],
  )
  assert.equal(rows[0].molblock, mol)
  assert.equal(rows[0].input, 'XLYOFNOQVPJJNP-UHFFFAOYSA-N')
  assert.deepEqual(
    rows.map((r) => r.issue),
    ['', '', 'structure', 'structure', ''],
  )
  assert.equal(rows[2].molblock, undefined)
  assert.equal(rows[4].row, 5)
})
const fixture = () => {
  // All measurements are synthetic and used solely to test export logic.
  const c = {
    zh: '示例分子 A',
    name: 'A',
    key: 'keyA',
    chembl: 'CHEMBL900000001',
    cid: 1,
    mw: 50,
    charge: 0,
    source: 'synthetic',
  }
  const t = { ...c, zh: '示例分子 B', key: 'keyB', chembl: 'CHEMBL900000002', cid: 2, parent: c.key }
  const m = {
    chembl: c.chembl,
    targetId: 'CHEMBL900000010',
    target: 'Test',
    gene: 'TEST',
    organism: 'Test organism',
    standardType: 'IC50',
    value: '10000',
    unit: 'nM',
    relation: '>',
    rawType: 'IC50',
    rawValue: '10.00',
    rawUnit: 'μM',
    rawRelation: '>',
    assay: 'CHEMBL900000011',
    assayType: 'B',
    doc: 'CHEMBL900000012',
    doi: '10.9999/TEST&x',
    pmid: '1',
    confidence: 0,
  }
  const row = { row: 2, input: 'A', status: 'confirmed', reason: '精确', match: c, candidates: [c] }
  return {
    rows: [
      row,
      { ...row, row: 3, input: '示例分子 A' },
      { ...row, row: 4, input: '示例分子 B', status: 'related', match: t, candidates: [t] },
      { ...row, row: 5, input: '歧义', status: 'ambiguous', match: null, candidates: [c, t] },
      { row: 6, input: '=HYPERLINK("https://example.invalid")', issue: 'formula', status: 'invalid' },
      { row: 7, input: '未知', status: 'unmatched' },
    ],
    activities: {
      [c.chembl]: {
        rows: [
          { ...m, id: 1 },
          { ...m, id: 2, standardType: 'Ki', duplicate: true },
          { ...m, id: 3, chembl: t.chembl },
        ],
        partial: true,
        total: 9,
        version: 'mock',
        date: '2026-10-01',
      },
    },
  }
}
test('Report · seven linked worksheets, one row per selected measurement, no leakage across identities', () => {
  const data = report(fixture(), { sources: ['synthetic'] }, { file: 'Test.xlsx' })
  const view = inspectTable(data, { format: 'xlsx' })
  assert.equal(view.visibleSheets.length, 8)
  assert.deepEqual(column(data, '02 身份核对', '原行号'), ['2', '3', '4', '5', '6', '7'])
  assert.deepEqual(column(data, '02 身份核对', '状态'), [
    '已确认',
    '已确认',
    '关联形式',
    '待确认',
    '需检查',
    '未匹配',
  ])
  assert.deepEqual(column(data, '02 身份核对', '证据范围'), ['部分返回', '部分返回', '未查询', '', '', ''])
  assert.equal(column(data, '02 身份核对', '同一身份首行')[1], '2')
  assert.deepEqual(column(data, '03 理化性质', '形式电荷'), ['0', '0'])
  assert.deepEqual(column(data, '04 靶点汇总', '标准指标'), ['IC50', 'Ki'])
  assert.deepEqual(column(data, '04 靶点汇总', '基因符号'), ['TEST', 'TEST'])
  assert.deepEqual(column(data, '05 活性明细', '测量 ID'), ['1', '2'])
  assert.deepEqual(column(data, '05 活性明细', '关系符'), ['>', '>'])
  assert.deepEqual(column(data, '05 活性明细', '原始值'), ['10.00', '10.00'])
  assert.deepEqual(column(data, '05 活性明细', '疑似重复'), ['', '是'])
  assert.deepEqual(column(data, '05 活性明细', '靶点映射置信分'), ['0', '0'])
  assert.equal(column(data, '06 待复核项', '需复核项').filter((s) => s === '待确认').length, 2)
  assert.ok(column(data, '07 数据来源', '备注').some((s) => s.includes('剔除 1 条')))
  const parts = unzipSync(data)
  const cells = strFromU8(parts['xl/worksheets/sheet2.xml'])
  assert.match(cells, /state="frozen"/)
  assert.match(cells, /autoFilter/)
  assert.doesNotMatch(cells, /<f[ >]/)
  assert.match(strFromU8(parts['xl/worksheets/sheet1.xml']), /location="&apos;02 身份核对&apos;!A1"/)
  assert.match(strFromU8(parts['xl/worksheets/sheet1.xml']), /conditionalFormatting sqref="B3"/)
  assert.match(strFromU8(parts['xl/worksheets/sheet1.xml']), /<c r="B3" s="11"><v>0\.5<\/v>/)
  assert.match(strFromU8(parts['xl/worksheets/sheet4.xml']), /conditionalFormatting sqref="O2:O3"/)
  const links = strFromU8(parts['xl/worksheets/_rels/sheet5.xml.rels'])
  assert.match(links, /doi\.org\/10\.9999\/TEST&amp;x/)
  assert.match(links, /activity\.json\?activity_id=1/)
  assert.match(links, /chembl\/explore\/compound\/CHEMBL900000001/)
  assert.match(links, /chembl\/explore\/target\/CHEMBL900000010/)
  assert.match(links, /chembl\/explore\/assay\/CHEMBL900000011/)
  assert.match(links, /chembl\/explore\/document\/CHEMBL900000012/)
  assert.doesNotMatch(links, /example\.invalid/)
})
test('CSV · BOM, quote escaping, neutralization and original row ordering', () => {
  const samples = ['=HYPERLINK("x")', ' +cmd', '@foo', '-2+3', '\tfoo', '＝SUM(A1)', 'a,"b"']
  const bytes = csv({ rows: samples.map((input, i) => ({ input, row: i + 1, status: 'invalid' })) })
  assert.deepEqual(Array.from(bytes.slice(0, 3)), [239, 187, 191])
  const actual = csvRows(bytes, { idColumn: '原始输入' }).rows
  assert.deepEqual(
    actual.map((r) => r.input),
    samples.map((s, i) => (i < 6 ? "'" + s : s)),
  )
})
test('Report · exclude one ChEMBL ID mapped to inconsistent structures; empty, failed and absent data remain distinct', () => {
  const result = fixture()
  result.rows[2].match = { ...result.rows[2].match, chembl: result.rows[0].match.chembl }
  const data = report(result)
  assert.equal(column(data, '02 身份核对', '证据范围')[0], '映射冲突')
  assert.throws(() => column(data, '05 活性明细', '测量 ID'), /数据行/)
  const next = fixture()
  const cid = next.rows[0].match.chembl
  next.activities[cid] = { rows: [], total: 0, partial: false }
  assert.equal(column(report(next), '02 身份核对', '证据范围')[0], '未检出')
  next.activities[cid] = { rows: [], error: 'offline', note: '未联网' }
  assert.equal(column(report(next), '02 身份核对', '证据范围')[0], '查询失败')
})
