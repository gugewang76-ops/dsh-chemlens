import { readFileSync } from 'node:fs'
import { basename, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash, randomUUID } from 'node:crypto'
import { openDb } from './service.js'
import { fetchActivities, fetchMechanisms } from './activity.js'
import { fetchStructures } from './structures.js'
import {
  proteinRecords,
  groupProteins,
  primarySource,
  proteinText,
  proteinKinds,
  proteinURL,
  pdbURL,
  mechanismURL,
} from './proteins.js'
import { queryFor } from './identifiers.js'
import { endpoint, onlineIdentity, reconcile } from './online.js'
import { stats, selected, chemRE, kinds, displayName } from './engine.js'
import { targets, filterRows, evidenceStats } from './evidence.js'
export const name = 'chemlens'
export const inject = ['skills', 'tools', 'fs', 'workingDirectory']
const provider = 'dsh-chemlens'
const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: value }] }
const str = (description, maxLength = 240) => ({ type: 'string', maxLength, description, minLength: 1 })
const num = (description, minimum, maximum) => ({ type: 'integer', minimum, maximum, description })
const flag = (description) => ({ type: 'boolean', description })
const schema = (properties, required = []) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
})
const id = str('一个原始名称、CAS、CID、ChEMBL、ChEBI、SMILES、InChI 或 InChIKey。', 4096)
const kind = {
  type: 'string',
  enum: Object.keys(kinds).filter((k) => k !== 'mol'),
  description: '默认自动识别，已知结构字符串可指定 smiles。',
}
const ids = {
  type: 'array',
  items: id,
  minItems: 1,
  maxItems: 20,
  description: '每个元素一条输入，可用空格竖线空格连接需交叉验证的名称与编号。',
}
const live = flag('仅在用户允许联网查询公开标识时设为 true。默认 false，使用离线记录。')
const check = (v, msg) => {
  if (!v) throw Error(msg)
}
const getError = (e) =>
  e.name === 'TimeoutError'
    ? '联网超时，现有本地结果不变。'
    : e.name === 'AbortError'
      ? '已取消联网。'
      : e instanceof TypeError || e instanceof SyntaxError
        ? '数据源连接失败或返回格式异常，请稍后再试。'
        : e.message
const textOut = (x) => {
  const s = JSON.stringify(x)
  check(s.length <= 62000, '候选或实验记录过多，请减少条数或导出报告。')
  return s
}
export function loadDb() {
  const raw = readFileSync(new URL('./lib/client.data.js', import.meta.url), 'utf8')
  return openDb(JSON.parse(raw.split('/*PAYLOAD*/')[1].split('/*END*/')[0]))
}
async function lookup(db, args, signal) {
  const arr = args.ids || [args.id]
  check(
    Array.isArray(arr) &&
      arr.length > 0 &&
      arr.length <= 20 &&
      arr.every((x) => typeof x === 'string' && x.trim().length > 0 && x.length <= 4096),
    '请提供 1–20 条名称或编号。',
  )
  check(!args.live || arr.length === 1, '联网一次只发送一个公开标识。')
  const rows = await db.index.resolve(
    arr.map((input, i) => ({ row: i + 1, input, kind: args.kind || 'auto' })),
  )
  if (args.live) {
    const r = rows[0]
    if (!['conflict', 'invalid', 'ambiguous'].includes(r.status) && !r.input.includes(' | ')) {
      const q = queryFor(r)
      if (!q) return rows
      try {
        const result = await onlineIdentity(q, signal)
        if (r.match && result.status === 'unmatched') r.networkNote = '联网未找到对应结构。保留本地记录。'
        else rows[0] = reconcile(r, result)
      } catch (e) {
        signal?.throwIfAborted()
        r.networkNote = getError(e)
      }
    }
  }
  return rows
}
export function panelRoute() {
  let active = 0
  const pending = new Map()
  const send = (body, status = 200) =>
    Response.json(body, {
      status,
      headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    })
  return {
    path: endpoint,
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(req) {
      if (
        req.method !== 'POST' ||
        req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json' ||
        req.headers.get('sec-fetch-site') === 'cross-site'
      )
        return send({ error: '请在 DSH 内请求。' }, 403)
      if (active >= 5) return send({ error: '查询繁忙，请稍后再试。' }, 429)
      active++
      try {
        const body = await req.text()
        check(body.length <= 4096, '请求过长。')
        const x = JSON.parse(body),
          signal = AbortSignal.any([req.signal, AbortSignal.timeout(62000)])
        if (x.op === 'health') return send({ ok: true, result: { version: '0.2.0' } })
        if (x.op === 'identity') return send({ ok: true, result: await onlineIdentity(x, signal) })
        if (x.op === 'structures') {
          check(typeof x.key === 'string', '结构标识格式不正确。')
          return send({ ok: true, result: await fetchStructures(x.key, { signal }) })
        }
        if (x.op === 'mechanisms') {
          check(typeof x.chembl === 'string' && chemRE.test(x.chembl), '请核对分子编号。')
          return send({ ok: true, result: await fetchMechanisms(x.chembl, { signal }) })
        }
        for (const [id, job] of pending) if (job.expires <= Date.now()) pending.delete(id)
        if (x.op === 'annotations') {
          const job = pending.get(x.id)
          check(job && job.cm === x.chembl && job.offset === x.offset, '查询已过期，请刷新记录。')
          pending.delete(x.id)
          return send({ ok: true, result: await job.load(signal) })
        }
        if (x.op === 'activity' || x.op === 'binding') {
          check(
            typeof x.chembl === 'string' &&
              chemRE.test(x.chembl) &&
              Number.isInteger(x.offset) &&
              x.offset >= 0 &&
              x.offset <= 1000000,
            '请核对分子编号或分页参数。',
          )
          const data = await fetchActivities(x.chembl, {
            signal,
            offset: x.offset,
            limit: 100,
            binding: x.op === 'binding',
            timeoutMs: x.progressive === true ? 42000 : 27000,
            defer: x.progressive === true,
          })
          if (!data.preview) return send({ ok: true, result: data })
          const id = randomUUID()
          while (pending.size >= 15) pending.delete(pending.keys().next().value)
          pending.set(id, {
            cm: x.chembl,
            offset: x.offset,
            expires: Date.now() + 90000,
            load: data.complete,
          })
          return send({ ok: true, result: { ...data.preview, annotationId: id } })
        }
        throw Error('未知查询。')
      } catch (e) {
        return send({ ok: false, error: getError(e) }, 400)
      } finally {
        active--
      }
    },
  }
}
async function workspace(ctx, exec, write) {
  const { signal } = exec
  signal?.throwIfAborted()
  check(!exec.host, '文件工具只操作本机工作区。')
  const cwd = exec.agent ? await ctx.workingDirectory.ensure(exec.agent, signal) : process.cwd()
  check(cwd, '请先选择工作区。')
  const fs = ctx.fs,
    opts = { cwd, signal }
  const root = await fs.resolve(cwd, opts)
  const policy = ctx.get('sandboxPolicy')?.resolve(exec.agent ? { session: exec.agent.session } : {})
  if (write)
    check(
      policy?.mode !== 'read-only' && (fs.sandboxMode === undefined || policy),
      '工作区只读或尚未获得写入权限。',
    )
  return { fs, root, opts, signal, policy }
}
async function inputFile(ctx, args, exec, write) {
  const env = await workspace(ctx, exec, write)
  const { fs, root, opts, signal } = env
  const p = args.path
  check(
    typeof p === 'string' &&
      p.length <= 1024 &&
      !/[\x00-\x1f]|^[\\/]{2}|(^|[\\/])\.\.([\\/]|$)/.test(p) &&
      !p.replace(/^[a-z]:[\\/]/i, '').includes(':'),
    '请指定本机工作区内的表格。',
  )
  const format = extname(p).slice(1).toLowerCase()
  check(['csv', 'tsv', 'xlsx', 'sdf'].includes(format), '支持 CSV、TSV、XLSX 和 SDF。')
  const fp = await fs.resolve(p, opts)
  check(fs.contains(root, fp), '输入超出工作区。')
  const stat = await fs.stat(fp, signal)
  check(stat?.type === 'file' && stat.size <= 12 * 1024 ** 2, '文件不存在或超过 12 MiB。')
  const bytes = await fs.readBytes(fp, signal, 12 * 1024 ** 2)
  const { sheet, idColumn, headerless } = args
  return { env, data: { file: basename(p), bytes, options: { format, sheet, idColumn, headerless } } }
}
async function save(env, bytes, format) {
  const { fs, root, opts, signal, policy } = env
  check(['csv', 'xlsx'].includes(format), '文件格式无效。')
  const file =
    'ChemLens-' +
    new Date().toISOString().replace(/\D/g, '').slice(0, 14) +
    '-' +
    randomUUID().slice(0, 8) +
    '.' +
    format
  const target = await fs.resolve(file, opts)
  check(fs.contains(root, target), '输出超出工作区。')
  signal?.throwIfAborted()
  await fs.writeBytes(target, bytes, { kind: 'createIfAbsent' }, signal, policy)
  return {
    path: fs.processPath(target),
    bytes: bytes.length,
    sha256: createHash('sha256').update(bytes).digest('hex'),
  }
}
export function apply(ctx) {
  const file = new URL('./skills/chemlens/SKILL.md', import.meta.url)
  const raw = readFileSync(file, 'utf8').replaceAll('\r', '')
  const meta = {
    name,
    provider,
    source: 'bundled',
    description: raw.match(/^description: (.+)$/m)[1],
    invocation: { userInvocable: true, modelInvocable: true },
    resourceBase: { kind: 'directory', path: fileURLToPath(new URL('.', file)).replaceAll('\\', '/') },
  }
  ctx.skills.registerProvider(() => ({
    name: provider,
    async list() {
      return { complete: true, candidates: [{ ...meta, rank: 625, locator: fileURLToPath(file) }] }
    },
    async get(c) {
      if (c.name === name) return { ...meta, content: raw.split('\n---\n').slice(1).join('\n---\n') }
    },
  }))
  ctx.inject?.(['connection'], (c) => {
    c.effect(() => c.connection.fetch.register(panelRoute()), 'ChemLens public data queries')
  })
  let service
  function add(key, description, parameters, fn) {
    ctx.tools.register({
      name: 'chemlens_' + key,
      description,
      parameters,
      output,
      async execute(args = {}, exec = {}) {
        const signal = exec.signal
          ? AbortSignal.any([exec.signal, AbortSignal.timeout(90000)])
          : AbortSignal.timeout(90000)
        signal.throwIfAborted()
        const db = (service ??= loadDb())
        return textOut(await fn(db, args, { ...exec, signal }))
      },
    })
  }
  add(
    'lookup',
    '批量核对名称、编号或结构，保留候选和冲突。默认离线，live 时仅一条。',
    schema({ ids, kind, live }, ['ids']),
    async (db, a, e) => {
      const rows = await lookup(db, a, e.signal)
      return {
        meta: db.meta,
        stats: stats(rows),
        rows: rows.map((r) =>
          r.match ? { ...r, candidates: undefined, related: db.index.related(r.match).slice(0, 10) } : r,
        ),
      }
    },
  )
  add(
    'properties',
    '查询理化属性和本地 RDKit 描述符，未匹配的有效 SMILES 也可在本地计算。',
    schema({ id, kind, live }, ['id']),
    async (db, a, e) => {
      const [r] = await lookup(db, a, e.signal)
      if (!r.match) return r
      const { structureData, problem } = await db.task('detail', { m: r.match })
      if (structureData) delete structureData.svg
      return { row: { ...r, candidates: undefined }, computed: structureData, problem }
    },
  )
  const activityFields = {
    id,
    kind,
    live,
    targetId: str('按靶点 ChEMBL ID 筛选'),
    organism: str('靶点物种，使用数据库拉丁名'),
    standardType: str('终点，如 IC50'),
    assayType: str('B 结合，F 功能，T 毒性等'),
    q: str('靶点、实验描述或文献关键词'),
    limit: num('展示条数，默认 12', 1, 40),
    page: num('已取回数据的展示页，从 1 开始', 1, 10000),
    offset: num('联网时的起始记录号，从 0 开始，每次取回至多 100 条', 0, 1000000),
  }
  for (const key of ['activity', 'targets'])
    add(
      key,
      key === 'activity'
        ? '读取指定分子的 ChEMBL 测量、实验、文献与质量标记。未收录不等于无活性。'
        : '列出所取回的实验靶点及记录数，表型实验不能推定直接靶点。',
      schema(activityFields, ['id']),
      async (db, a, e) => {
        let [r] = await lookup(db, { ...a, live: false }, e.signal)
        if (!r.match?.chembl && a.live) [r] = await lookup(db, a, e.signal)
        if (!r.match?.chembl) return { row: r, note: '当前未确认唯一的 ChEMBL 分子编号，未查询活性。' }
        const m = r.match,
          cm = m.chembl
        let data = db.activities[cm],
          networkNote
        if (a.live)
          try {
            data = await fetchActivities(cm, { signal: e.signal, limit: 100, offset: a.offset || 0 })
          } catch (error) {
            e.signal.throwIfAborted()
            networkNote = getError(error) + ' 仅返回已有本地记录。'
          }
        if (!data) return { match: m, networkNote, note: '未收录离线实验样本，未判断活性。' }
        const { rows, ...coverage } = data
        const filtered = filterRows(rows, a)
        const out = key === 'targets' ? targets(filtered) : filtered
        const limit = a.limit || 12,
          start = ((a.page || 1) - 1) * limit
        return {
          compound: displayName(m),
          key: m.key,
          chembl: cm,
          networkNote,
          coverage,
          loaded: rows.length,
          matching: evidenceStats(filtered),
          items: out.length,
          rows: out.slice(start, start + limit),
          more: start + limit < out.length,
        }
      },
    )
  add(
    'proteins',
    '按明确的化合物结构列出已报道互作蛋白、物种、证据类型、UniProt 及论文或数据库来源。抑制测量不单独证明直接结合。',
    schema(
      {
        id,
        kind,
        live,
        q: str('基因、UniProt、PDB 或文献标识'),
        organism: str('蛋白物种拉丁名'),
        evidence: { type: 'string', enum: Object.keys(proteinKinds) },
        limit: num('每页蛋白数，默认 8', 1, 20),
        page: num('结果页，从 1 开始', 1, 10000),
      },
      ['id'],
    ),
    async (db, a, e) => {
      let [r] = await lookup(db, { ...a, live: false }, e.signal)
      if (a.live && !r.match?.chembl) [r] = await lookup(db, a, e.signal)
      if (!r.match || r.match.disputed) return { row: r, note: '未确认唯一身份，未关联蛋白。' }
      const m = r.match,
        cm = m.chembl,
        key = m.key
      const ex = { ...db.proteins[key] },
        notes = []
      if (a.live) {
        const tasks = { structures: () => fetchStructures(key, { signal: e.signal }) }
        if (cm) {
          tasks.binding = () => fetchActivities(cm, { signal: e.signal, binding: true, timeoutMs: 34000 })
          tasks.mechanisms = () => fetchMechanisms(cm, { signal: e.signal })
        }
        await Promise.all(
          Object.entries(tasks).map(async ([k, run]) => {
            try {
              const v = await run()
              if (v.rows.length || !ex[k]) ex[k] = v
            } catch (err) {
              e.signal.throwIfAborted()
              notes.push(k + ' · ' + getError(err))
            }
          }),
        )
      }
      const records = proteinRecords(
        cm,
        db.activities[cm]?.key === key ? db.activities[cm].rows : [],
        ex,
        key,
      )
      const groups = groupProteins(records, { q: a.q, kind: a.evidence, organism: a.organism })
      const limit = Math.min(20, Math.max(1, a.limit || 8)),
        start = Math.max(0, (a.page || 1) - 1) * limit
      return {
        compound: displayName(m),
        key,
        chembl: cm,
        items: groups.length,
        notes,
        scope: '仅限已加载的公开证据。结构接触不等于生理效应，抑制测量不单独证明直接结合。',
        rows: groups
          .slice(start, start + limit)
          .map(({ rows, ...g }) => ({
            ...g,
            citations: g.citations.length,
            uniprotUrl: proteinURL(g.uniprot),
            count: rows.length,
            examples: rows
              .slice(0, 3)
              .map((t) => ({
                kind: proteinKinds[t.kind],
                result: proteinText(t),
                source: t.source,
                reference: primarySource(t),
                pmid: t.pmid,
                doi: t.doi,
                paper: t.paper,
                journal: t.journal,
                record: t.pdb
                  ? pdbURL(t.pdb)
                  : t.mechanismId
                    ? mechanismURL(t.mechanismId)
                    : 'https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id=' + t.id,
              })),
          })),
        more: start + limit < groups.length,
      }
    },
  )
  const columns = {
    path: str('本机工作区内的 CSV、TSV、XLSX 或 SDF。', 1024),
    sheet: str('可见工作表名', 31),
    idColumn: str('要核对的输入列名'),
    headerless: flag('没有表头，默认 false。'),
  }
  const format = { type: 'string', enum: ['xlsx', 'csv'], description: 'Excel 八表或仅身份 CSV。' }
  add(
    'inspect',
    '仅检查文件中的可见工作表、列名与可识别类型。',
    schema(columns, ['path']),
    async (db, a, e) => db.task('inspect', (await inputFile(ctx, a, e, false)).data),
  )
  add(
    'batch',
    '按本机文件逐行核对身份，在本机工作区新建报告。全程离线。',
    schema({ ...columns, format }, ['path']),
    async (db, a, e) => {
      const { env, data } = await inputFile(ctx, a, e, true)
      const { rows, info } = await db.task('batch', data)
      return {
        stats: stats(rows),
        info,
        meta: db.meta,
        ...(await save(env, db.makeReport(rows, {}, info, a.format), a.format || 'xlsx')),
      }
    },
  )
  add(
    'export',
    '按给定名单导出本地身份与离线实验。显式 live 可按单个公开分子补查一次最多 100 条活性。',
    schema({ ids, kind, format, live }, ['ids']),
    async (db, a, e) => {
      const rows = await lookup(db, a, e.signal),
        extra = {}
      const cm = rows[0]?.match?.chembl
      if (a.live && cm && a.format !== 'csv')
        extra[cm] = await fetchActivities(cm, { limit: 100, signal: e.signal })
      return {
        stats: stats(rows),
        networkNote: rows[0]?.networkNote,
        meta: db.meta,
        ...(await save(
          await workspace(ctx, e, true),
          db.makeReport(rows, extra, {}, a.format),
          a.format || 'xlsx',
        )),
      }
    },
  )
  add('template', '在工作区新建一份 ChemLens 身份核对 Excel 模板。', schema({}), async (db, a, e) =>
    save(await workspace(ctx, e, true), await db.task('template'), 'xlsx'),
  )
}
