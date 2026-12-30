import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CloudDownload,
  Database,
  Download,
  FileDown,
  FileSpreadsheet,
  FlaskConical,
  Globe2,
  Info,
  Layers3,
  ListFilter,
  Maximize2,
  MessageCircle,
  Network,
  Link2,
  PanelRightOpen,
  ScanSearch,
  Search,
  ShieldCheck,
  Table2,
  TriangleAlert,
  X,
  LoaderCircle,
  ChartPie,
  ChevronsRight,
  SquareArrowOutUpRight,
} from 'lucide-react'
import { bridge } from './bridge.js'
import { displayName, matched, idOf, parseQuery, states } from './engine.js'
import { usePublicData } from './use-public-data.js'
import { LookupStatus, ProteinView } from './protein-view.jsx'
import supplement from './protein-view.css'
import { queryFor } from './identifiers.js'
import { chemURL, pubURL, isSet } from './evidence.js'
import {
  Status,
  CopyButton,
  Link,
  Pair,
  Modal,
  Loading,
  save,
  cardSvg,
  saveSvg,
  svgUri,
  Identity,
  Record,
  fmt,
  formula,
} from './ui.jsx'
import { Evidence, Overview, Properties, Targets } from './views.jsx'
import { SearchPanel, Batch } from './search.jsx'
import logo from '../assets/icon.svg'
import baseCss from './app.css'
import responsive from './responsive.css'
const css = baseCss + responsive + supplement
export class Boundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <div style={{ padding: 32 }}>
        显示异常。<button onClick={() => this.setState({ failed: false })}>重新打开 ChemLens</button>
      </div>
    ) : (
      this.props.children
    )
  }
}
const start = { mode: 'single', q: '槲皮素', kind: 'auto', paste: '', file: null, preview: null, options: {} }
const blank = { rows: [], active: 0, bulk: false, info: {} }
const tabs = [
  ['home', '活性概览', ChartPie],
  ['properties', '理化性质', FlaskConical],
  ['evidence', '实验记录', Table2],
  ['targets', '靶点图谱', Network],
  ['proteins', '已报道互作蛋白', Link2],
]
const normal = (v) => (v?.length > 54 ? v.slice(0, 52) + '…' : v)
function Hero({ row, m, d, open, go, search, more, back, online, query, askAI }) {
  const svg = d?.structureData?.svg
  return (
    <>
      <div className="hero">
        <button className="molecule" disabled={!svg} onClick={open} title="放大结构与保存身份卡">
          <span className="stamp">2D</span>
          {svg ? (
            <>
              <img alt={displayName(m) + ' 二维结构'} src={svgUri(svg)} />
              <span className="expand">
                <Maximize2 />
              </span>
            </>
          ) : d ? (
            <span className="hint">{d.problem || '未收录结构'}</span>
          ) : (
            <Loading>绘制结构</Loading>
          )}
        </button>
        <div className="summary">
          <div className="headline">
            <h1 title={displayName(m)}>{normal(displayName(m))}</h1>
            <Status value={row.status} reason={row.reason} />
            {m.form && m.form !== '母体' && <span className="tag">{m.form}</span>}
          </div>
          <div className="othername" title={m.zh ? m.name : m.iupac}>
            {m.zh ? m.name : m.iupac || m.name}
          </div>
          <div className="metrics">
            {[
              ['分子式', formula(m.formula)],
              ['分子量', fmt(m.mw)],
              ['XLogP', fmt(m.logp)],
              ['TPSA', fmt(m.tpsa)],
            ].map(([label, v], i) => (
              <div key={label} title={v}>
                <div>
                  {label}
                  {i === 1 ? <small> g/mol</small> : i === 3 ? <small> Å²</small> : null}
                </div>
                <b>{v}</b>
              </div>
            ))}
          </div>
          <div className="ids">
            {[
              ['CAS', m.cas],
              ['CID', m.cid, m.cid && pubURL(m.cid)],
              ['ChEMBL', m.chembl, m.chembl && chemURL('compound', m.chembl)],
            ].map(([label, v, url]) => (
              <span key={label}>
                <small>{label}</small>
                <Link url={url}>{v || '—'}</Link>
                <CopyButton value={v} label={label} />
              </span>
            ))}
          </div>
          <div className="tools">
            <button className="btn tint" onClick={open}>
              <PanelRightOpen />
              身份详情
            </button>
            <CopyButton value={m.smiles} text="复制 SMILES" />
            {askAI && (
              <button className="link" onClick={askAI}>
                <MessageCircle />
                对话
              </button>
            )}
          </div>
        </div>
      </div>
      {(d?.related?.length > 0 || m.parent) && (
        <div className="related">
          <Layers3 />
          <span>关联形态</span>
          {(d?.related || []).map((x) => (
            <button
              key={idOf(x)}
              className="link"
              onClick={() => search(x.cid ? 'CID ' + x.cid : x.key, displayName(x))}
            >
              {displayName(x)} <ArrowUpRight />
            </button>
          ))}
          <small>不同形态的活性分开统计</small>
        </div>
      )}
      {row.reason?.includes('。') && <p className="hint">{row.reason}</p>}
      {more && (
        <div className="related">
          <button className="link" onClick={back}>
            <ArrowLeft />
            重选候选
          </button>
        </div>
      )}
    </>
  )
}
function NoMatch({ row, choices, lookup }) {
  const pending = lookup.looking
  if (pending)
    return (
      <div className="panel problem search-progress">
        <div className="headline">
          <h2>{normal(row.input)}</h2>
        </div>
        <Loading>本地未命中，正在核对公开数据库中的分子身份…</Loading>
        <button className="link" onClick={() => lookup.stop('identity')}>
          停止查询
        </button>
      </div>
    )
  return (
    <div className="panel problem">
      <div className="headline">
        <h2>{normal(row.input) || '空白行'}</h2>
        <Status value={row.status} />
      </div>
      <p>{row.reason}</p>
      <LookupStatus lookup={lookup} ops={['identity']} />
      {row.computed && (
        <>
          <p className="hint">本地计算 · 尚未完成数据库身份确认</p>
          <dl className="details">
            <Pair label="InChIKey" value={row.computed.key} copy />
            {row.computed.smiles && <Pair label="SMILES" value={row.computed.smiles} copy />}
            {row.computed.mw && <Pair label="分子量" value={fmt(row.computed.mw) + ' g/mol'} />}
            <Pair label="cLogP" value={row.computed.logp} />
          </dl>
        </>
      )}
      {row.candidates.map((m, i) => (
        <div className="candidate" key={idOf(m) + i}>
          <div>
            <h3>{displayName(m)}</h3>
            <p>
              {m.name} · {formula(m.formula)} · {m.form || '数据库登记形式'}
            </p>
            <p>
              CAS {m.cas || '—'}　CID {m.cid || '—'}
            </p>
            <small>{m.key}</small>
          </div>
          {row.status === 'ambiguous' ? (
            <button className="btn" onClick={() => choices(m)}>
              选择此项 <ChevronRight />
            </button>
          ) : (
            <Link url={m.cid && pubURL(m.cid)}>查看来源</Link>
          )}
        </div>
      ))}
      <p className="hint">
        只有明确匹配的分子才能关联活性。可尝试复制完整 InChIKey、英文名或 PubChem CID 再查。
      </p>
    </div>
  )
}
function Help({ meta, online }) {
  return (
    <div className="help">
      <h3>核对身份</h3>
      <p>
        名称、CAS、CID、ChEMBL、ChEBI、SMILES、InChI 与完整 InChIKey 都可查询。已知是 SMILES
        时可手动指定，区分大小写。同一行输入“槲皮素 | 117-39-5”可检查名称和编号是否一致。
      </p>
      <h3>查看实验</h3>
      <p>
        点击环形图、条形图或靶点进入明细。选择一个浓度指标可查看分布，点开任意记录核对测试形式、关系符、原始单位和文献。靶点与模型包含细胞系、物种和未核实对象。请勿把记录数当作活性强度。
      </p>
      <h3>已报道互作蛋白</h3>
      <p>
        按完整结构标识核对 PDB 配体，列出 PDBe 记录的接触链和 UniProt 蛋白。ChEMBL 分列直接互作注释、Ki / Kd
        亲和力测量及 IC₅₀
        抑制测量。细胞、复合物和归属不明确的实验保留在实验记录中。抑制测量本身不能证明直接结合。
      </p>
      <h3>批量与导出</h3>
      <p>
        每行一个输入，或导入 CSV、TSV、XLSX、SDF 文件。文件上限 12 MiB、10,000 行。Excel
        包含全部输入、已确认分子的已载入证据和来源。不导出未载入的在线分页。CSV 仅含身份核对。
      </p>
      <h3>本地数据 · {meta.date}</h3>
      <p>
        {fmt(meta.size)} 个分子，其中 {fmt(meta.zhCount)} 个有中文名。{meta.activityMolecules} 个分子附带{' '}
        {fmt(meta.activitySize)} 条实验测量样本。未收录不表示无活性。
      </p>
      <h3>数据与隐私</h3>
      <p>
        输入建议和结构解析在本地进行，文件与历史不写入浏览器存储。
        {online
          ? '默认在提交查询或打开某一行详情后自动补全缺失信息。只向 PubChem、Wikidata、ChEBI、UniChem、ChEMBL、PDB 和 UniProt 发送当前名称或必要的标识，结构在本地转成 InChIKey。打开互作蛋白时自动补充结构和实验证据。保密项目请先关闭「自动联网」。点击“对话”会把标识放入 DSH 草稿，发送后适用模型服务的数据规则。'
          : '此独立版不会联网查询。外部链接在浏览器中另行打开。如需联网补查请使用 DSH 插件版。'}
      </p>
      <p>
        身份信息来自 <Link url="https://pubchem.ncbi.nlm.nih.gov/">PubChem</Link>、
        <Link url="https://www.ebi.ac.uk/chebi/">ChEBI 258</Link> 和{' '}
        <Link url="https://www.ebi.ac.uk/unichem/">UniChem</Link>。生物活性摘自{' '}
        <Link url="https://www.ebi.ac.uk/chembl/">ChEMBL 37</Link>，按{' '}
        <Link url="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</Link>{' '}
        整理。结构与本地描述符由 RDKit.js 生成。
      </p>
      {!online && (
        <button
          className="btn"
          onClick={() =>
            save(
              document.getElementById('cl-credits').textContent,
              'ChemLens-来源与许可.txt',
              'text/plain;charset=utf-8',
            )
          }
        >
          <Download />
          数据说明与许可
        </button>
      )}
    </div>
  )
}
export function App({ load, online, session, compose }) {
  const [s, setS] = useState(session.s || start),
    [book, setBook] = useState(session.book || blank),
    [tab, setTab] = useState(session.tab || 'home'),
    [filter, setFilter] = useState(session.filter || {}),
    [meta, setMeta] = useState(null),
    [detail, showDetail] = useState(null),
    [history, setHistory] = useState(session.history || []),
    [cursor, setCursor] = useState(session.cursor || {}),
    [modal, setModal] = useState(null),
    [busy, setBusy] = useState(false),
    [notice, tell] = useState(''),
    [problem, setProblem] = useState(''),
    [retry, again] = useState(0)
  const work = useRef(),
    timer = useRef(),
    container = useRef(),
    counter = useRef(0),
    right = useRef()
  const { rows, active, bulk, info } = book
  const row = rows[active],
    m = row?.match,
    cm = m?.chembl
  const d = detail?.id === idOf(m) && detail.cm === cm ? detail : null
  const lookup = usePublicData({ online, session, row, active, busy, tab, meta, d, setBook, notify })
  const {
    enabled,
    live,
    proteins,
    data,
    page,
    extra,
    reset: abort,
    query,
    running,
    looking,
    waiting,
  } = lookup
  const list = data?.rows || []
  const ask = (op, x) => work.current.ask(op, x)
  const patch = (p) => setS((old) => ({ ...old, ...p }))
  function notify(v) {
    tell(v)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => tell(''), 5800)
  }
  const close = () => setModal(null)
  const jump = () =>
    requestAnimationFrame(() => {
      if (container.current?.clientWidth < 860) right.current?.scrollIntoView({ block: 'start' })
      else if (container.current) container.current.scrollTop = 0
    })
  useEffect(() => {
    Object.assign(session, { s, book, tab, filter, live, history, cursor })
  }, [s, book, tab, filter, live, history, cursor])
  useEffect(() => {
    const worker = bridge(load)
    work.current = worker
    let current = true
    worker
      .init()
      .then(async (meta) => {
        const result = book.rows.length
          ? null
          : await worker.ask('lookup', { rows: [{ row: 1, input: '槲皮素' }] })
        if (!current) return
        if (result) setBook({ ...blank, ...result })
        setMeta(meta)
      })
      .catch((e) => {
        if (current) setProblem(e.message)
      })
    return () => {
      current = false
      worker.close()
      clearTimeout(timer.current)
    }
  }, [retry])
  useEffect(() => {
    if (!m || !meta) return
    let alive = true
    ask('detail', { m })
      .then((res) => {
        if (alive) showDetail({ ...res, id: idOf(m), cm: m.chembl })
      })
      .catch((e) => {
        if (alive) {
          showDetail({ id: idOf(m), cm: m.chembl, problem: e.message })
          notify(e.message)
        }
      })
    setHistory((h) => [m, ...h.filter((t) => idOf(t) !== idOf(m))].slice(0, 5))
    return () => {
      alive = false
    }
  }, [m, meta])
  function current(index) {
    abort()
    setTab('home')
    setFilter({})
    close()
    setBook((b) => ({ ...b, active: index }))
    jump()
  }
  function replace(r) {
    abort()
    setBook((b) => ({ ...b, rows: b.rows.map((old, i) => (i === b.active ? r : old)) }))
    setFilter({})
    setTab('home')
    close()
  }
  async function run(mode = s.mode, source, kind = s.kind, label) {
    const token = ++counter.current
    setBusy(true)
    abort()
    tell('')
    close()
    try {
      let result
      if (mode === 'file') {
        if (!s.file || !s.options.idColumn) throw Error('请选择一个输入文件及列。')
        result = await ask('batch', {
          bytes: new Uint8Array(await s.file.arrayBuffer()),
          file: s.file.name,
          options: s.options,
        })
      } else {
        const raw = source ?? (mode === 'single' ? s.q : s.paste)
        if (!raw.trim() || raw.length > 4194304) throw Error('请输入需要核对的化合物，最多 4 MiB。')
        const entries =
          mode === 'single' ? [raw.trim()] : raw.replace(/\r\n?/g, '\n').replace(/\n+$/, '').split('\n')
        result = await ask('lookup', {
          rows: entries.map((input, i) => ({ row: i + 1, input, kind, issue: input.trim() ? '' : 'empty' })),
        })
        if (label && result.rows[0].match)
          result.rows[0].reason = '已选择 ' + label + ' · ' + result.rows[0].reason
      }
      if (token !== counter.current) return
      setBook({ ...blank, ...result, bulk: mode !== 'single', active: mode === 'single' ? 0 : -1 })
      setCursor({})
      setTab('home')
      setFilter({})
      jump()
    } catch (e) {
      if (token === counter.current) notify(e.message)
    } finally {
      if (token === counter.current) setBusy(false)
    }
  }
  function search(input, label) {
    patch({ q: label || input, kind: 'auto', mode: 'single' })
    run('single', input, 'auto', label)
  }
  function go(f) {
    setFilter(f || {})
    setTab('evidence')
  }
  function show(r) {
    setModal({ type: 'record', r })
  }
  function open() {
    setModal({ type: 'identity' })
  }
  async function saveImage(f, card) {
    try {
      const svg = d.structureData.svg
      await saveSvg(
        card ? cardSvg(m, svg) : svg,
        'ChemLens-' + (m.cid || m.key) + (card ? '-身份卡' : '-结构'),
        f,
      )
    } catch (e) {
      notify(e.message)
    }
  }
  async function download(format) {
    close()
    try {
      const bytes = await ask(format === 'template' ? 'template' : 'report', {
        rows,
        live,
        proteins,
        info,
        format,
      })
      const name =
        'ChemLens-' +
        (format === 'template' ? '模板' : bulk ? '批量核对' : m?.cid || '核对') +
        (format === 'csv' ? '.csv' : '.xlsx')
      save(
        bytes,
        name,
        format === 'csv'
          ? 'text/csv;charset=utf-8'
          : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      )
      notify('已生成 ' + name)
    } catch (e) {
      notify(e.message)
    }
  }
  function pick(m) {
    replace({
      ...matched(row.row, row.input, row.kind, [m], '手动选择 · ' + (m.cid ? 'CID ' + m.cid : m.key)),
      before: row,
    })
  }
  const help = () => setModal({ type: 'help' })
  const labels = {
    help: '使用指南与数据来源',
    record: '实验与文献证据',
    identity: '化合物身份证',
    export: '导出结果',
  }
  return (
    <div className="cl-app" ref={container}>
      <style>{css}</style>
      <main className="cl-main">
        <header className="cl-header">
          <div className="brand">
            <img src={logo} alt="" />
            <strong>化合物身份与活性助手</strong>
            <span>ChemLens</span>
          </div>
          <div className="tools">
            <button className="privacy" title="数据与隐私" onClick={help} disabled={!meta}>
              <ShieldCheck />
              {online ? '数据来源' : '离线版'}
            </button>
            <button className="btn" onClick={() => download('template')} disabled={!meta}>
              <FileDown />
              下载模板
            </button>
            <button
              className="btn"
              disabled={!rows.length || busy}
              onClick={() => setModal({ type: 'export' })}
            >
              <Download />
              导出结果
              <ChevronDown />
            </button>
            <button
              aria-label="帮助"
              title="使用指南与数据来源"
              className="icon"
              onClick={help}
              disabled={!meta}
            >
              <CircleHelp />
            </button>
          </div>
        </header>
        {!meta ? (
          problem ? (
            <div className="panel empty">
              {problem}
              <button
                className="link"
                onClick={() => {
                  setProblem('')
                  again((x) => x + 1)
                }}
              >
                重新载入
              </button>
            </div>
          ) : (
            <Loading>正在打开本地化合物索引…</Loading>
          )
        ) : (
          <div className="split">
            <SearchPanel
              {...{
                s,
                meta,
                patch,
                run,
                search,
                ask,
                notify,
                busy,
                history,
                setHistory,
                help,
                online,
                enabled,
                toggle: lookup.toggle,
              }}
              mode={s.mode}
              switchMode={(mode) => patch({ mode, kind: 'auto' })}
            />
            <div className="right" ref={right}>
              {bulk && row && (
                <div className="batchnav">
                  <button className="link" onClick={() => current(-1)}>
                    <ArrowLeft />
                    返回核对表
                  </button>
                  <span>
                    第 {row.row} 行 · {normal(row.input)}
                  </span>
                  <button
                    className="icon"
                    disabled={active <= 0}
                    onClick={() => current(active - 1)}
                    aria-label="上一条"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    className="icon"
                    disabled={active >= rows.length - 1}
                    onClick={() => current(active + 1)}
                    aria-label="下一条"
                  >
                    <ChevronRight />
                  </button>
                </div>
              )}
              {bulk && !row ? (
                <Batch rows={rows} info={info} open={current} cursor={cursor} setCursor={setCursor} />
              ) : m ? (
                <>
                  <section className="panel top">
                    <div className="section-head">
                      <h2>化合物身份证</h2>
                      <div className="tools">
                        {enabled && queryFor(row) && !looking && (
                          <button
                            className="link"
                            disabled={running('identity')}
                            onClick={() => query('identity')}
                          >
                            <Globe2 />
                            刷新身份
                          </button>
                        )}
                        <button
                          className="link"
                          disabled={!d?.structureData?.svg}
                          onClick={() => saveImage('png', true)}
                        >
                          <Download />
                          保存身份卡
                        </button>
                      </div>
                    </div>
                    <LookupStatus lookup={lookup} ops={['identity']} />
                    <Hero
                      {...{ m, row, d, open, search, online }}
                      more={row.before}
                      back={() => replace(row.before)}
                      askAI={
                        compose
                          ? () =>
                              compose(
                                '/chemlens 请核对 ' +
                                  (m.cid ? 'CID ' + m.cid : m.key) +
                                  ' 的身份，按实验类型和物种列出已收录的活性证据与文献来源，说明查询覆盖范围。',
                              )
                          : null
                      }
                    />
                  </section>
                  <section className="panel lower">
                    <nav className="viewtabs" aria-label="分子详情">
                      {tabs.map(([v, t, Icon]) => (
                        <button
                          key={v}
                          className={tab === v ? 'on' : ''}
                          aria-label={t}
                          aria-pressed={tab === v}
                          onClick={() => {
                            setFilter({})
                            setTab(v)
                          }}
                        >
                          <Icon />
                          {v === 'proteins' ? (
                            <span>
                              <span className="long-label">已报道</span>互作蛋白
                            </span>
                          ) : (
                            t
                          )}
                        </button>
                      ))}
                    </nav>
                    {tab !== 'properties' && tab !== 'proteins' && (
                      <>
                        <div className="coverage">
                          <div>
                            <Database />
                            <span>
                              {page
                                ? '联网结果'
                                : data
                                  ? '本地快照'
                                  : looking
                                    ? '正在核对分子编号'
                                    : waiting
                                      ? '正在检索 ChEMBL'
                                      : enabled
                                        ? 'ChEMBL'
                                        : '本地记录'}
                              {data
                                ? ' · ' +
                                  fmt(list.length) +
                                  (isSet(data.total) ? ' / ' + fmt(data.total) : '') +
                                  ' 条测量'
                                : ''}
                            </span>
                            {data?.partial && <span className="tag">部分记录</span>}
                          </div>
                          {enabled && cm && !m.disputed && !waiting && !d?.blockEvidence && data && (
                            <div className="tools">
                              {page && d?.activity && (
                                <button
                                  className="link"
                                  onClick={() => {
                                    lookup.restore()
                                    setFilter({})
                                  }}
                                >
                                  还原快照
                                </button>
                              )}
                              <button
                                className="link"
                                onClick={() => query('activity', page?.nextOffset || 0)}
                              >
                                <CloudDownload />
                                {page?.nextOffset ? '再取 100 条' : '刷新活性'}
                              </button>
                            </div>
                          )}
                        </div>
                        <LookupStatus lookup={lookup} ops={['activity']} />
                      </>
                    )}
                    {!d ? (
                      <Loading>读取本地记录…</Loading>
                    ) : tab === 'properties' ? (
                      <Properties m={m} calc={d.structureData} />
                    ) : d.blockEvidence || m.disputed ? (
                      <div className="empty">
                        <TriangleAlert />
                        <h3>结构或标识存在冲突</h3>
                        <p>已暂停证据关联，请先核对身份。</p>
                      </div>
                    ) : tab === 'proteins' ? (
                      <ProteinView key={idOf(m)} {...{ m, lookup, show }} />
                    ) : !list.length && (waiting || looking) ? (
                      <div className="loading-rows" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </div>
                    ) : !list.length && lookup.jobs.activity?.error ? (
                      <p className="hint">本次未能取回测量记录，仍可查看理化性质与独立的蛋白结构来源。</p>
                    ) : !list.length ? (
                      <div className="empty">
                        <Database size={28} />
                        <h3>
                          {!cm
                            ? '此形态尚未关联 ChEMBL 编号'
                            : page
                              ? '本次查询无测量记录'
                              : '当前本地记录未收录该分子的活性'}
                        </h3>
                        <p>未查到记录不能判定化合物无活性。{!online && '可通过 DSH 插件版联网补查。'}</p>
                        {cm ? (
                          <Link url={chemURL('compound', cm)}>在 ChEMBL 中查看</Link>
                        ) : m.cid ? (
                          <Link url={pubURL(m.cid)}>在 PubChem 中查看</Link>
                        ) : null}
                      </div>
                    ) : (
                      <>
                        {tab === 'home' ? (
                          <Overview {...{ rows: list, go, show }} choose={() => setTab('targets')} />
                        ) : tab === 'evidence' ? (
                          <Evidence {...{ rows: list, filter, setFilter, show, go }} />
                        ) : (
                          <Targets
                            key={cm}
                            rows={list}
                            m={m}
                            go={go}
                            source={
                              (data.version || 'ChEMBL') + ' · ' + data.date?.slice(0, 10) + ' · CC BY-SA 3.0'
                            }
                          />
                        )}
                        <p className="hint source-note">
                          <Info />
                          {[
                            data.version || 'ChEMBL',
                            data.date?.slice(0, 10),
                            data.metadataPartial ? '部分关联字段未取回' : '',
                            data.note || '图表仅统计已载入记录，数量不代表活性强度。',
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </>
                    )}
                  </section>
                </>
              ) : row ? (
                <NoMatch row={row} choices={pick} lookup={lookup} />
              ) : null}
            </div>
          </div>
        )}
        <footer className="cl-footer">
          <Link url="https://pubchem.ncbi.nlm.nih.gov/">PubChem</Link>
          <Link url="https://www.ebi.ac.uk/chebi/">ChEBI 258</Link>
          <Link url="https://www.ebi.ac.uk/unichem/">UniChem</Link>
          <Link url="https://www.ebi.ac.uk/chembl/">ChEMBL 37</Link>
          <Link url="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</Link>
          <span>RDKit.js</span>
        </footer>
      </main>
      {notice && (
        <div className="toast" role="status">
          {notice}
          <button onClick={() => tell('')} aria-label="关闭提示">
            <X />
          </button>
        </div>
      )}
      {modal && (
        <Modal
          title={labels[modal.type]}
          close={close}
          wide={modal.type === 'identity' || modal.type === 'record'}
        >
          {modal.type === 'help' ? (
            <Help meta={meta} online={online} />
          ) : modal.type === 'identity' ? (
            <Identity m={m} row={row} diagram={d?.structureData?.svg} saveImage={saveImage} />
          ) : modal.type === 'record' ? (
            <Record r={modal.r} />
          ) : (
            <>
              <p>共 {rows.length} 行。保留原始输入、复核项和已载入的实验记录，页面筛选不影响导出。</p>
              {['xlsx', 'csv'].map((f) => (
                <button className="export-row" key={f} onClick={() => download(f)}>
                  <FileSpreadsheet />
                  <div>
                    <b>{f === 'xlsx' ? 'Excel 完整报告' : 'CSV 身份表'}</b>
                    <small>
                      {f === 'xlsx'
                        ? '八张工作表，含互作蛋白、实验明细与文献链接'
                        : '适合继续整理编号和核对结果'}
                    </small>
                  </div>
                  <Download />
                </button>
              ))}
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
