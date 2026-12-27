import React, { useMemo, useState, useEffect } from 'react'
import {
  ArrowRight,
  ChevronRight,
  BookOpen,
  Maximize2,
  FlaskConical,
  Activity,
  Network,
  Search,
  RotateCcw,
  Globe2,
  Info,
  Filter,
  ChevronDown,
  ChartNoAxesColumn,
  Table2,
  Database,
  ExternalLink,
} from 'lucide-react'
import { displayName, unique } from './engine.js'
import {
  groups,
  evidenceStats,
  targets,
  filterRows,
  isSet,
  pointValue,
  assayNames,
  colors,
  measure,
  refURL,
  chemURL,
} from './evidence.js'
import { fmt, shortSpecies, targetType, titleTarget, Link, Pager, Pair, CopyButton, saveSvg } from './ui.jsx'

export function Donut({ entries, count, center = '测量记录', choose, unit = '条' }) {
  const [focus, pick] = useState(null)
  let cumulative = 0
  const selected = entries.find((x) => x.key === focus)
  return (
    <div className="ringGroup">
      <div className="ring">
        <svg viewBox="0 0 120 120" role="group" aria-label={center + '分布'}>
          <circle cx="60" cy="60" r="49" stroke="#ebf3ff" strokeWidth="13" fill="none" />
          {entries.map(({ key, label, n, color }) => {
            const ratio = n / count,
              offset = cumulative
            cumulative += ratio
            const length = Math.max(
              0.09,
              ratio * 100 - (entries.length === 1 ? 0 : Math.min(0.85, ratio * 25)),
            )
            return (
              <circle
                key={key}
                cx="60"
                cy="60"
                r="49"
                fill="none"
                pathLength="100"
                stroke={color}
                strokeWidth={focus === key ? 16 : 13}
                strokeDasharray={length + ' ' + (100 - length)}
                strokeDashoffset={-100 * offset}
                transform="rotate(-90 60 60)"
                role="button"
                aria-label={label + ' ' + n + unit}
                onClick={() => choose(key)}
                onMouseEnter={() => pick(key)}
                onMouseLeave={() => pick(null)}
              >
                <title>
                  {label} · {n} {unit}
                </title>
              </circle>
            )
          })}
        </svg>
        <button title="查看对应记录" onClick={() => choose(focus || '')}>
          <b>{fmt(selected?.n ?? count)}</b>
          <span>{selected?.label || center}</span>
        </button>
      </div>
      <div className="ringLegend">
        {entries.map(({ key, n, label, color }) => (
          <button
            key={key}
            onClick={() => choose(key)}
            onMouseEnter={() => pick(key)}
            onMouseLeave={() => pick(null)}
            onFocus={() => pick(key)}
            onBlur={() => pick(null)}
          >
            <i style={{ background: color }} />
            <span>{label}</span>
            <b>{fmt(n)}</b>
            <small>{((100 * n) / count).toFixed(1)}%</small>
          </button>
        ))}
      </div>
    </div>
  )
}
export function Overview({ rows, go, show, choose }) {
  const [axis, setAxis] = useState('standardType')
  const counts = evidenceStats(rows)
  const bars = groups(rows, (r) => r[axis]).slice(0, 5)
  const ring = groups(rows, (r) => r.assayType || 'U').map(([key, v]) => ({
    key,
    label: assayNames[key] || key,
    n: v.length,
    color: colors[key] || colors.U,
  }))
  return (
    <>
      <div className="overview-grid">
        <section>
          <div className="section-head">
            <h3>实验类型</h3>
            <span>按测量条数</span>
          </div>
          <Donut entries={ring} count={rows.length} choose={(key) => go({ assayType: key })} />
        </section>
        <section>
          <div className="section-head">
            <h3>{axis === 'standardType' ? '常见指标' : '靶点物种'}</h3>
            <div className="segments tiny">
              <button className={axis === 'standardType' ? 'on' : ''} onClick={() => setAxis('standardType')}>
                指标
              </button>
              <button className={axis === 'organism' ? 'on' : ''} onClick={() => setAxis('organism')}>
                物种
              </button>
            </div>
          </div>
          <div className="bars">
            {bars.map(([k, v], i) => (
              <button
                key={k}
                onClick={() => go({ [axis]: k })}
                title={k + ' · ' + v.length + ' 条，点击筛选'}
              >
                <span>{axis === 'organism' ? shortSpecies(k) : k}</span>
                <i>
                  <b style={{ width: (100 * v.length) / bars[0][1].length + '%', opacity: 1 - i * 0.08 }} />
                </i>
                <strong>{fmt(v.length)}</strong>
              </button>
            ))}
            {!bars.length && <p className="muted">缺少物种注释</p>}
          </div>
        </section>
      </div>
      <div className="overview-links">
        <button onClick={() => go({})}>
          <FlaskConical />
          <span>实验编号</span>
          <b>{fmt(counts.assays)}</b>
          <ChevronRight />
        </button>
        <button onClick={choose}>
          <Network />
          <span>靶点与模型</span>
          <b>{fmt(counts.targets)}</b>
          <ChevronRight />
        </button>
        <button onClick={() => go({ view: 'refs' })}>
          <BookOpen />
          <span>文献记录</span>
          <b>{fmt(counts.docs)}</b>
          <ChevronRight />
        </button>
      </div>
      <div className="section-head soft-top">
        <h3>实验记录</h3>
        <button className="link" onClick={() => go({})}>
          查看全部 {fmt(rows.length)} 条 <ArrowRight />
        </button>
      </div>
      <EvidenceTable rows={rows.slice(0, 4)} show={show} />
    </>
  )
}
function EvidenceTable({ rows, show }) {
  return (
    <div className="scroll-table">
      <table className="measurements">
        <thead>
          <tr>
            <th>靶点或模型</th>
            <th>物种</th>
            <th>实验</th>
            <th>标准化测量</th>
            <th>文献</th>
            <th aria-label="查看" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} onClick={() => show(r)}>
              <td>
                <button title={r.target} className="link one">
                  {r.gene || titleTarget(r.target)}
                </button>
                <small>{r.gene ? r.target : r.targetId || '—'}</small>
              </td>
              <td title={r.organism}>{shortSpecies(r.organism)}</td>
              <td>
                <span className="assay">
                  <i style={{ background: colors[r.assayType] || colors.U }} />
                  {assayNames[r.assayType] || r.assayType || '—'}
                </span>
              </td>
              <td>
                <strong>{measure(r)}</strong>
                {(r.validity || r.duplicate) && (
                  <small className="caution">{r.duplicate ? '疑似重复' : '有质量标记'}</small>
                )}
              </td>
              <td>
                {r.year || '—'}
                {r.pmid && <small>PMID {r.pmid}</small>}
              </td>
              <td>
                <ChevronRight size={15} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
function Documents({ rows, go }) {
  const [page, set] = useState(0)
  const docs = groups(rows, (r) => r.doc || r.pmid || r.doi)
  return (
    <>
      <p className="hint">以文献编号分组，同一篇文献可含多个实验。共 {docs.length} 项。</p>
      {docs.slice(page * 8, page * 8 + 8).map(([k, v]) => {
        const r = v[0]
        return (
          <div className="doc" key={k}>
            <BookOpen />
            <div>
              <Link url={refURL(r)}>{r.pmid ? 'PMID ' + r.pmid : r.doi || k}</Link>
              <small>
                {[
                  r.year,
                  r.doc,
                  unique(v.map((r) => r.standardType))
                    .slice(0, 5)
                    .join('、'),
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </small>
            </div>
            <button className="link" onClick={() => go({ q: k })}>
              {v.length} 条<ChevronRight />
            </button>
          </div>
        )
      })}
      <Pager page={page} set={set} size={8} total={docs.length} />
    </>
  )
}
export function Properties({ m, calc }) {
  const list = [
    ['分子量', 'mw', 'g/mol'],
    ['精确质量', 'mass', 'Da'],
    ['脂溶性', 'logp', ''],
    ['拓扑极性表面积', 'tpsa', 'Å²'],
    ['氢键供体', 'hbd', ''],
    ['氢键受体', 'hba', ''],
    ['可旋转键', 'rot', ''],
    ['重原子', 'heavy', ''],
    ['环数', 'rings', ''],
    ['形式电荷', 'charge', ''],
  ]
  const ref = [
    ['mw', 500, '分子量'],
    ['logp', 5, 'LogP'],
    ['hbd', 5, '氢键供体'],
    ['hba', 10, '氢键受体'],
  ]
  return (
    <div className="properties">
      <h3>结构描述符</h3>
      <p className="hint">来源值与本地 RDKit 计算分列。XLogP 与 Crippen cLogP 使用不同算法。</p>
      <div className="scroll-table">
        <table>
          <thead>
            <tr>
              <th>理化性质</th>
              <th>数据库值</th>
              <th>本地计算</th>
              <th>单位</th>
            </tr>
          </thead>
          <tbody>
            {list.map(([label, key, unit]) => (
              <tr key={key}>
                <td>{label}</td>
                <td>
                  {key === 'logp' && isSet(m[key]) ? 'XLogP ' : ''}
                  {fmt(m[key], key === 'mass' ? 7 : 3)}
                </td>
                <td>
                  {key === 'logp' && isSet(calc?.[key]) ? 'cLogP ' : ''}
                  {fmt(calc?.[key], key === 'mass' ? 7 : 3)}
                </td>
                <td>{unit || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>五规则参考</h3>
      <p className="hint">按本地 RDKit 值标示四项上限。仅作理化性质参考，不能判断疗效、毒性或实际溶解度。</p>
      <div className="rules">
        {ref.map(([key, max, label]) => {
          const v = calc?.[key],
            ok = isSet(v)
          return (
            <div key={key}>
              <div>
                <span>{label}</span>
                <b>
                  {fmt(v)} <small>/ {max}</small>
                </b>
              </div>
              <div className="meter">
                <i
                  style={{
                    width: (ok ? Math.min(Math.max(v / max, 0), 1.23) * 80 : 0) + '%',
                    background: v > max ? '#e58d29' : undefined,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
      <p className="hint">
        {m.source} {calc && ' · ' + calc.source}
      </p>
      {calc?.unspecified > 0 && (
        <p className="notice">结构含 {calc.unspecified} 个未指定的立体中心，请核对具体异构体。</p>
      )}
    </div>
  )
}
function Distribution({ rows, show }) {
  const pts = rows.map((r) => [r, pointValue(r)]).filter((p) => p[1] !== null)
  const [spot, set] = useState(null)
  if (!pts.length)
    return <p className="hint">此筛选下没有可绘制的精确浓度。范围值、质量标记与非浓度单位仍保留在下表。</p>
  const logs = pts.map((x) => Math.log10(x[1])),
    lo = Math.floor(Math.min(...logs)),
    hi = Math.max(lo + 1, Math.ceil(Math.max(...logs)))
  const pos = (v) => (v - lo) / (hi - lo)
  const active = pts.find((x) => x[0].id === spot)
  const bins = Array(36).fill(0)
  return (
    <div className="distribution">
      <div className="section-head">
        <h3>浓度分布</h3>
        <span>nM · 对数轴 · {pts.length} 条精确值</span>
      </div>
      <div className="plot">
        {Array.from({ length: hi - lo + 1 }, (_, i) => i)
          .filter((i) => i % Math.max(1, Math.ceil((hi - lo) / 5)) === 0)
          .map((i) => (
            <i key={i} style={{ left: 100 * pos(lo + i) + '%' }}>
              <span>
                10<sup>{lo + i}</sup>
              </span>
            </i>
          ))}
        {pts.map(([r, v], i) => {
          const x = pos(logs[i]),
            bin = Math.round(x * 35),
            y = bins[bin]++ % 7
          return (
            <button
              key={r.id}
              aria-label={r.target + ' ' + measure(r)}
              title={r.target + ' · ' + measure(r)}
              onMouseEnter={() => set(r.id)}
              onFocus={() => set(r.id)}
              onClick={() => show(r)}
              style={{
                left: 100 * x + '%',
                bottom: 8 + 12 * y + 'px',
                background: colors[r.assayType] || colors.U,
              }}
            />
          )
        })}
      </div>
      <p className="hint">
        {active
          ? titleTarget(active[0].target) + ' · ' + measure(active[0]) + ' · ' + active[0].assay
          : '点选圆点查看实验。纵向错位仅为减少重叠，不能跨体系比较效力。'}
      </p>
    </div>
  )
}
export function Evidence({ rows, filter, setFilter, show, go }) {
  const [page, setPage] = useState(0)
  useEffect(() => setPage(0), [filter, rows])
  const subset = useMemo(() => filterRows(rows, filter), [rows, filter])
  const change = (k, v) => setFilter((old) => ({ ...old, [k]: v }))
  const dims = [
    ['standardType', '全部指标'],
    ['assayType', '全部实验'],
    ['organism', '全部物种'],
  ]
  const target = rows.find((r) => r.targetId === filter.targetId && filter.targetId)
  return (
    <>
      <div className="section-head">
        <h3>
          {filter.view === 'refs' ? '来源文献' : '活性明细'}{' '}
          <small>
            已筛选 {fmt(subset.length)} / {fmt(rows.length)} 条
          </small>
        </h3>
        <div className="segments tiny">
          <button className={filter.view !== 'refs' ? 'on' : ''} onClick={() => change('view', '')}>
            记录
          </button>
          <button className={filter.view === 'refs' ? 'on' : ''} onClick={() => change('view', 'refs')}>
            文献
          </button>
        </div>
      </div>
      <div className="filter-row">
        <label className="search">
          <Search />
          <input
            aria-label="筛选靶点或文献"
            type="search"
            placeholder="靶点、基因、PMID…"
            value={filter.q || ''}
            onChange={(e) => change('q', e.target.value)}
          />
        </label>
        {dims.map(([k, title]) => (
          <select
            key={k}
            aria-label={title}
            value={filter[k] || ''}
            onChange={(e) => change(k, e.target.value)}
          >
            <option value="">{title}</option>
            {groups(rows, (r) => r[k]).map(([v, items]) => (
              <option key={v} value={v}>
                {k === 'assayType' ? assayNames[v] || v : k === 'organism' ? shortSpecies(v) : v} (
                {items.length})
              </option>
            ))}
          </select>
        ))}
        <button className="icon" onClick={() => setFilter({})} aria-label="清空筛选" title="清空筛选">
          <RotateCcw />
        </button>
      </div>
      {target && (
        <button className="pill" onClick={() => change('targetId', '')}>
          {target.target} · {target.targetId} ×
        </button>
      )}
      {!subset.length ? (
        <p className="empty">
          没有符合当前筛选条件的记录。
          <button className="link" onClick={() => setFilter({})}>
            清空筛选
          </button>
        </p>
      ) : filter.view === 'refs' ? (
        <Documents key={JSON.stringify(filter)} rows={subset} go={go} />
      ) : (
        <>
          {filter.standardType && <Distribution rows={subset} show={show} />}
          <p className="hint">选择单个指标可查看浓度分布。点击任意行查看原始数值、实验条件和文献。</p>
          <EvidenceTable rows={subset.slice(page * 10, page * 10 + 10)} show={show} />
          <Pager page={page} set={setPage} total={subset.length} size={10} />
        </>
      )}
    </>
  )
}
export function Targets({ rows, m, go, source }) {
  const diagram = React.useRef()
  const [expanded, zoom] = useState(false),
    [failed, error] = useState(false)
  useEffect(() => {
    if (!expanded) return
    function esc(e) {
      if (e.key === 'Escape') zoom(false)
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [expanded])
  function download(format) {
    const g = diagram.current.cloneNode(true)
    g.setAttribute('width', 1080)
    g.setAttribute('height', 543)
    g.setAttribute('viewBox', '0 -27 720 362')
    g.setAttribute('font-family', 'Arial, Microsoft YaHei, Noto Sans CJK SC, sans-serif')
    const add = (name, attrs, label) => {
      const n = document.createElementNS('http://www.w3.org/2000/svg', name)
      Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v))
      if (label) n.textContent = label
      g.appendChild(n)
      return n
    }
    g.prepend(add('rect', { x: 0, y: -27, width: 720, height: 362, fill: '#f6faff' }))
    add(
      'text',
      { x: 16, y: -6, 'font-size': 14, fill: '#173459' },
      displayName(m).slice(0, 25) +
        ' · 靶点与模型　' +
        (page + 1) +
        ' / ' +
        Math.ceil(data.length / 8) +
        ' 页',
    )
    add(
      'text',
      { x: 16, y: 324, 'font-size': 11, fill: '#526d90' },
      source + '　·　' + m.chembl + '　·　展示已载入的实验关联，连线不代表直接结合。',
    )
    g.querySelectorAll('g').forEach((group) => {
      const selected = group.classList.contains('active')
      group.setAttribute('fill', '#24456b')
      const path = group.querySelector('path'),
        rect = group.querySelector('rect')
      path.setAttribute('stroke', selected ? '#3985f7' : '#adc8ec')
      path.setAttribute('fill', 'none')
      rect.setAttribute('stroke', selected ? '#3985f7' : '#cfdef4')
      rect.setAttribute('fill', selected ? '#e8f3ff' : 'white')
    })
    saveSvg(
      new XMLSerializer().serializeToString(g),
      'ChemLens-' + m.chembl + '-靶点与模型-' + (page + 1),
      format,
    ).catch(() => error(true))
  }
  const [text, setText] = useState(''),
    [protein, only] = useState(false),
    [page, setPage] = useState(0),
    [current, pick] = useState(null)
  const data = useMemo(
    () =>
      targets(rows)
        .filter(
          (t) =>
            (!protein || t.type === 'SINGLE PROTEIN') &&
            [t.id, t.name, t.gene, t.organism, t.uniprot]
              .join(' ')
              .toLowerCase()
              .includes(text.trim().toLowerCase()),
        )
        .sort(
          (a, b) =>
            Number(b.type === 'SINGLE PROTEIN') - Number(a.type === 'SINGLE PROTEIN') || b.count - a.count,
        ),
    [rows, protein, text],
  )
  const visible = data.slice(page * 8, page * 8 + 8)
  const selected = visible.find((x) => x.id === current) || visible[0]
  const genes = unique(data.filter((t) => t.type === 'SINGLE PROTEIN' && t.gene).map((t) => t.gene))
  const species = unique(data.filter((t) => t.type === 'SINGLE PROTEIN' && t.gene).map((t) => t.organism))
  return (
    <>
      <div className="section-head">
        <h3>
          靶点与模型 <small>{data.length} 项</small>
        </h3>
        <div className="segments tiny">
          <button
            className={!protein ? 'on' : ''}
            onClick={() => {
              only(false)
              setPage(0)
            }}
          >
            全部
          </button>
          <button
            className={protein ? 'on' : ''}
            onClick={() => {
              only(true)
              setPage(0)
            }}
          >
            单一蛋白
          </button>
        </div>
      </div>
      <div className="filter-row">
        <label className="search">
          <Search />
          <input
            type="search"
            placeholder="名称、基因、物种、UniProt 编号"
            aria-label="查找靶点"
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setPage(0)
            }}
          />
        </label>
        {genes.length > 0 && species.length === 1 && (
          <CopyButton value={genes.join('\n')} text={'复制 ' + shortSpecies(species[0]) + '基因名'} />
        )}
      </div>
      {!selected ? (
        <p className="empty">没有符合条件的实验对象。</p>
      ) : (
        <>
          <div className={'network' + (expanded ? ' expanded' : '')}>
            <div className="map-tools">
              {failed && <span>导出失败，请重试</span>}
              <button className="link" onClick={() => zoom(!expanded)}>
                <Maximize2 />
                {expanded ? '退出放大' : '放大图谱'}
              </button>
              <button className="link" onClick={() => download('png')}>
                保存 PNG
              </button>
              <button className="link" onClick={() => download('svg')}>
                保存 SVG
              </button>
            </div>
            <svg ref={diagram} viewBox="0 0 720 306" role="group" aria-label="靶点与实验模型关系图">
              {visible.map((t, i) => {
                const side = i % 2 ? 1 : -1,
                  x = 360 + side * 228,
                  y = 44 + Math.floor(i / 2) * 73,
                  active = selected === t,
                  name = t.gene || titleTarget(t.name)
                return (
                  <g
                    role="button"
                    tabIndex="0"
                    aria-label={name + ' ' + t.count + ' 条'}
                    key={t.id}
                    className={active ? 'active' : ''}
                    onClick={() => pick(t.id)}
                    onKeyDown={(e) => {
                      if (['Enter', ' '].includes(e.key)) {
                        e.preventDefault()
                        pick(t.id)
                      }
                    }}
                  >
                    <title>{name + ' · ' + shortSpecies(t.organism) + ' · ' + t.count + ' 条'}</title>
                    <path
                      d={
                        'M360 153 C' +
                        (360 + side * 102) +
                        ' 153 ' +
                        (360 + side * 76) +
                        ' ' +
                        y +
                        ' ' +
                        (x - side * 97) +
                        ' ' +
                        y
                      }
                      strokeWidth={active ? 3 : 1.7}
                    />
                    <rect x={x - 106} y={y - 28} width="212" height="56" rx="12" />
                    <text x={x - 91} y={y - 4} fontSize="14.5" fontWeight="650">
                      {name.length > 22 ? name.slice(0, 21) + '…' : name}
                    </text>
                    <text x={x - 91} y={y + 16} fontSize="12.5">
                      {shortSpecies(t.organism).length > 16
                        ? shortSpecies(t.organism).slice(0, 15) + '…'
                        : shortSpecies(t.organism)}{' '}
                      · {t.count} 条
                    </text>
                  </g>
                )
              })}
              <circle cx="360" cy="153" r="67" fill="#e0edff" />
              <circle cx="360" cy="153" r="58" fill="#236ee1" />
              <text x="360" y="152" fill="white" textAnchor="middle" fontWeight="700" fontSize="16">
                {displayName(m).slice(0, 9)}
              </text>
              <text x="360" y="174" fill="white" textAnchor="middle" fontSize="12">
                {m.chembl}
              </text>
            </svg>
            <div className="mobile-targets">
              {visible.map((t) => (
                <button className={selected === t ? 'on' : ''} key={t.id} onClick={() => pick(t.id)}>
                  {t.gene || titleTarget(t.name)} · {shortSpecies(t.organism)} ({t.count})
                </button>
              ))}
            </div>
            <div className="node-detail">
              <div>
                <Link url={chemURL('target', selected.id)}>{titleTarget(selected.name)}</Link>
                <p>
                  {targetType(selected.type)} · {shortSpecies(selected.organism)} · {selected.assays} 个实验 ·{' '}
                  {selected.docs} 项文献
                </p>
                {selected.uniprot && (
                  <Link
                    url={
                      'https://www.uniprot.org/uniprotkb/' + encodeURIComponent(selected.uniprot) + '/entry'
                    }
                  >
                    {selected.uniprot}
                  </Link>
                )}{' '}
                {selected.gene && <CopyButton value={selected.gene} text={selected.gene} />}
              </div>
              <button className="btn" onClick={() => go({ targetId: selected.id })}>
                查看 {selected.count} 条记录
                <ArrowRight />
              </button>
            </div>
          </div>
          <Pager page={page} set={setPage} size={8} total={data.length} />
          <p className="hint">
            每页最多 8
            个对象，单一蛋白优先。连线表示有相应实验记录，不能证明直接结合或调控关系。点选节点后可查看对应实验。
          </p>
        </>
      )}
    </>
  )
}
