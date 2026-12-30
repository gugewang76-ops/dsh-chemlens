import React, { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Database,
  DownloadCloud,
  FileSearch,
  LoaderCircle,
  RotateCw,
  Search,
  Shapes,
  TriangleAlert,
} from 'lucide-react'
import { Link, Pager, fmt, shortSpecies } from './ui.jsx'
import { chemURL, refURL } from './evidence.js'
import { unique } from './engine.js'
import { lookupNames, proteinChannels } from './lookup-plan.js'
import {
  groupProteins,
  proteinRecords,
  proteinKinds,
  primarySource,
  proteinText,
  proteinCitations,
  proteinURL,
  pdbURL,
  mechanismURL,
  evidenceId,
  sourceTags,
} from './proteins.js'

export function LookupStatus({ lookup, ops }) {
  const pending = ops.filter((k) => lookup.jobs[k]?.busy)
  const failures = ops.filter((k) => lookup.jobs[k]?.error || lookup.jobs[k]?.note)
  const protein = ops.includes('binding')
  const status = pending.map((k) => (lookup.jobs[k].annotating ? '靶点与文献' : lookupNames[k]))
  return (
    <>
      {pending.length > 0 && (
        <div className="network-busy" role="status">
          <LoaderCircle className="spin" size={16} />
          <span>
            正在{protein ? '补充' : '查询'}
            {unique(status).join('、')}…
          </span>
          <button className="link" onClick={() => pending.forEach(lookup.stop)}>
            停止
          </button>
        </div>
      )}
      {failures.length > 0 && (
        <div className="cl-warning" role="status">
          <TriangleAlert size={15} />
          <div>
            {failures.map((k) => (
              <p key={k}>
                {lookupNames[k]} · {lookup.jobs[k].error || lookup.jobs[k].note}
              </p>
            ))}
          </div>
          {lookup.enabled && failures.some((k) => lookup.jobs[k].error) && (
            <button
              className="link"
              onClick={() =>
                failures
                  .filter((k) => lookup.jobs[k].error)
                  .forEach((k) => lookup.query(k, lookup.jobs[k].offset || 0))
              }
            >
              重试
            </button>
          )}
        </div>
      )}
    </>
  )
}
function EvidenceLinks({ r, show }) {
  const ref = primarySource(r),
    pmids = sourceTags(r)
  return (
    <div className="protein-line">
      <div className="protein-assay">
        <span className={'protein-type ' + r.kind}>{proteinKinds[r.kind]}</span>
        {r.pdb ? (
          <Link url={pdbURL(r.pdb)}>{proteinText(r)}</Link>
        ) : r.mechanismId ? (
          <Link url={mechanismURL(r.mechanismId)}>{r.mechanism}</Link>
        ) : (
          <button className="link" onClick={() => show(r)} title="查看原始实验与文献">
            {proteinText(r)} <ArrowUpRight size={14} />
          </button>
        )}
      </div>
      <div className="protein-source">
        {r.year && <span>{r.year}</span>}
        {!((r.pdb && !r.pmid && !r.doi) || (r.mechanismId && !r.pmid && !r.doi)) && (
          <Link url={ref.url}>{ref.label}</Link>
        )}
        {pmids.slice(1).map((x) => (
          <Link key={x} url={refURL({ pmid: x })}>
            PMID {x}
          </Link>
        ))}
        {r.doi && r.pmid && <Link url={refURL({ doi: r.doi })}>DOI</Link>}
        {r.pdb ? (
          <Link url={'https://www.rcsb.org/ligand/' + r.ligand}>配体 {r.ligand}</Link>
        ) : r.mechanismId ? (
          <Link url={chemURL('target', r.targetId)}>靶点 {r.targetId}</Link>
        ) : (
          <Link url={chemURL('assay', r.assay)}>ChEMBL {r.assay}</Link>
        )}
      </div>
      {r.paper && (
        <div className="protein-paper">
          <BookOpen size={14} aria-hidden="true" />
          <span>
            {r.journal && <strong>{r.journal} · </strong>}
            {r.paper}
          </span>
        </div>
      )}
    </div>
  )
}
function ProteinCard({ g, show }) {
  const [expanded, set] = useState(false)
  const first = g.rows[0],
    name = g.gene || g.name
  const visible = expanded ? g.rows : [first]
  const others = g.rows.length - 1
  const target = unique(g.rows.map((r) => r.targetId))
  return (
    <article className="protein-card">
      <div className="protein-title">
        <div className="protein-name">
          <h3 title={g.name}>{name}</h3>
          {g.gene && <span>{g.name}</span>}
        </div>
        <div className="protein-id">
          <span title={g.organism}>{shortSpecies(g.organism)}</span>
          <Link url={proteinURL(g.uniprot)}>UniProt {g.uniprot}</Link>
        </div>
      </div>
      {(g.variant || g.mutation) && (
        <p className="variant">变体 · {[g.variant, g.mutation].filter(Boolean).join(' / ')}</p>
      )}
      {visible.map((r) => (
        <EvidenceLinks key={evidenceId(r)} {...{ r, show }} />
      ))}
      {others > 0 && (
        <div className="protein-more">
          <span>
            {g.kinds.map((k) => proteinKinds[k]).join('、')} · {g.rows.length} 条证据
            {g.citations.length > 0 ? ' · ' + g.citations.length + ' 篇文献' : ''}
          </span>
          <button className="link" aria-expanded={expanded} onClick={() => set((v) => !v)}>
            {expanded ? '收起' : '查看其余 ' + others + ' 条'}
            {expanded ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
      )}
      {expanded && target.length > 0 && (
        <div className="protein-source">
          {target.map((t) => (
            <Link url={chemURL('target', t)} key={t}>
              ChEMBL 靶点 {t}
            </Link>
          ))}
        </div>
      )}
    </article>
  )
}

export function ProteinView({ m, lookup, show }) {
  const { data, extra, enabled, running, query, jobs } = lookup
  const [q, search] = useState(''),
    [kind, choose] = useState(''),
    [organism, select] = useState(''),
    [page, setPage] = useState(0)
  const records = useMemo(
    () => proteinRecords(m.chembl, data?.rows, extra, m.key),
    [m.chembl, m.key, data, extra.binding, extra.mechanisms, extra.structures],
  )
  const all = useMemo(() => groupProteins(records), [records])
  const species = unique(all.map((g) => g.organism)).sort(
    (a, b) => Number(b === 'Homo sapiens') - Number(a === 'Homo sapiens') || a.localeCompare(b, 'en'),
  )
  const shown = groupProteins(records, { q, kind, organism })
  const citations = unique(records.flatMap(proteinCitations))
  const n = 8,
    position = Math.max(0, Math.min(page, Math.ceil(shown.length / n) - 1))
  const channels = proteinChannels.filter((k) => (k === 'structures' ? m.key : m.chembl))
  const busy = channels.some(running)
  const pending = enabled && (busy || channels.some((k) => !jobs[k] && !lookup.proteins[m.key]?.[k]))
  const filtered = !!(kind || organism || q)
  const reset = () => {
    setPage(0)
    select('')
    choose('')
    search('')
  }
  const supplemental = channels.filter((k) => extra[k])
  const partial = supplemental.some((k) => extra[k].partial || extra[k].metadataPartial)
  const viaWeb = supplemental.some((k) => !extra[k].fromCache) || !!lookup.page
  const hasLocal =
    supplemental.some((k) => extra[k].fromCache || extra[k].supplemented) || (!lookup.page && !!data)
  const coverage = viaWeb ? (hasLocal ? '本地与联网' : '联网结果') : '本地快照'
  const binding = lookup.proteins[m.key]?.binding
  return (
    <div className="protein-view">
      <div className="coverage">
        <div>
          <Database />
          <span>
            {records.length ? coverage + ' · ' : ''}
            {m.chembl ? 'ChEMBL · ' : ''}PDBe · UniProt
          </span>
          {(partial || data?.partial) && <span className="tag">部分记录</span>}
        </div>
        {enabled && !pending && (
          <div className="tools">
            {binding?.nextOffset != null && (
              <button className="link" onClick={() => query('binding', binding.nextOffset)}>
                <DownloadCloud />
                更多实验
              </button>
            )}
            <button className="link" onClick={() => channels.forEach((k) => query(k))}>
              <RotateCw />
              刷新
            </button>
          </div>
        )}
      </div>
      <LookupStatus lookup={lookup} ops={proteinChannels} />
      {records.length > 0 ? (
        <div>
          <div className="protein-summary">
            <div>
              <Shapes />
              <b>{fmt(all.length)}</b>
              <span>蛋白条目</span>
            </div>
            <div>
              <FileSearch />
              <b>{fmt(records.length)}</b>
              <span>证据</span>
            </div>
            <div>
              <BookOpen />
              <b>{fmt(citations.length)}</b>
              <span>文献记录</span>
            </div>
          </div>
          <div className="protein-filters">
            <div className="search">
              <Search />
              <input
                aria-label="搜索互作蛋白"
                placeholder="基因、蛋白、编号或文献"
                value={q}
                onChange={(e) => {
                  search(e.target.value)
                  setPage(0)
                }}
              />
            </div>
            <select
              aria-label="互作证据类型"
              value={kind}
              onChange={(e) => {
                choose(e.target.value)
                setPage(0)
              }}
            >
              <option value="">全部证据</option>
              {Object.entries(proteinKinds)
                .filter(([k]) => records.some((r) => r.kind === k))
                .map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
            </select>
            <select
              aria-label="蛋白物种"
              value={organism}
              onChange={(e) => {
                select(e.target.value)
                setPage(0)
              }}
            >
              <option value="">全部物种</option>
              {species.map((s) => (
                <option key={s} value={s}>
                  {shortSpecies(s)}
                  {shortSpecies(s) !== s ? ' · ' + s : ''}
                </option>
              ))}
            </select>
          </div>
          {filtered && (
            <div className="protein-more">
              <span>
                符合条件的蛋白条目 {shown.length} / {all.length}
              </span>
              <button className="link" onClick={reset}>
                清空筛选
              </button>
            </div>
          )}
          <p className="protein-caption">
            按 UniProt、物种及变体分组。结构接触、亲和力与抑制测量分列，IC₅₀ 不能单独证明直接结合。
          </p>
          {!shown.length ? (
            <p className="hint">没有匹配当前筛选的记录。</p>
          ) : (
            shown
              .slice(position * n, position * n + n)
              .map((g) => <ProteinCard key={g.key + '|' + kind} {...{ g, show }} />)
          )}
          <Pager page={position} total={shown.length} size={n} set={setPage} />
        </div>
      ) : pending || lookup.looking || lookup.waiting ? (
        <div className="loading-rows" aria-label="正在收集互作证据">
          <i />
          <i />
          <i />
        </div>
      ) : (
        <div className="empty">
          <Shapes />
          <h3>
            {channels.some((k) => jobs[k]?.error)
              ? '暂未取回可核实的蛋白证据'
              : '当前证据中没有符合条件的互作蛋白'}
          </h3>
          <p>仅列出有结构接触、直接互作注释或明确归属的单蛋白测量。没有收录不代表不存在互作。</p>
        </div>
      )}
      <details className="protein-method">
        <summary>查看来源、覆盖范围与收录标准</summary>
        <p>PDBe 只收录完整 InChIKey 一致、有接触链及 UniProt 编号的结构。结构中的接触不等于生理作用。</p>
        <p>
          ChEMBL 只采用标为直接互作的单蛋白机制注释，或实验类型 B、靶点归属评分 9、有效精确值的 Kd、Ki 和 IC₅₀
          记录。去除疑似重复、阴性和异常测量。评分描述靶点归属，不代表作用强度。
        </p>
        <p>
          在已加载的 {fmt(data?.rows?.length || 0)}{' '}
          条活性记录之外独立检索互作证据。同一测量按编号去重。来源未提供论文时可查数据库原始条目。
        </p>
        {supplemental.map((k) => (
          <p key={k}>
            {lookupNames[k]} · {extra[k].fromCache ? '本地' : '联网'} · {extra[k].date?.slice(0, 10)}
            {k === 'binding'
              ? ' · 已查 ' +
                fmt(extra[k].read ?? extra[k].rows.length) +
                ' / ' +
                fmt(extra[k].total) +
                ' 条结合实验测量'
              : ''}{' '}
            {extra[k].note || ''}
          </p>
        ))}
        <div className="protein-source">
          <Link url="https://www.ebi.ac.uk/pdbe/">PDBe</Link>
          <Link url="https://www.uniprot.org/">UniProt</Link>
          {m.chembl && <Link url={chemURL('compound', m.chembl)}>ChEMBL {m.chembl}</Link>}
        </div>
      </details>
    </div>
  )
}
