import React, { useRef, useState, useEffect } from 'react'
import {
  Search,
  X,
  FileSpreadsheet,
  Upload,
  Clock,
  ChevronRight,
  RotateCcw,
  AlignLeft,
  FileText,
  ArrowRight,
  History,
  ArrowUpRight,
  Layers3,
  Cloud,
  ShieldCheck,
  Trash2,
  ArrowLeft,
  ClipboardList,
  Info,
  Globe2,
  LoaderCircle,
} from 'lucide-react'
import { kinds, states, statuses, stats, idOf, displayName } from './engine.js'
import { Donut } from './views.jsx'
import { fmt, Status, Pager, CopyButton } from './ui.jsx'
const batchExample =
  '槲皮素\nQuercetin\n117-39-5\n槲皮素二水合物\n咖啡因\n阿司匹林\n儿茶素\n槲皮素 | 50-78-2\nCL-未收录'
export function SearchPanel({
  mode,
  switchMode,
  s,
  patch,
  ask,
  run,
  search,
  history,
  setHistory,
  notify,
  busy,
  meta,
  help,
  reset,
  online,
  enabled,
  toggle,
  live,
  network,
}) {
  const { q, kind, paste, file, preview, options } = s
  const [suggest, setSuggest] = useState([]),
    [focus, setFocus] = useState(false),
    [idx, point] = useState(-1),
    [drag, drop] = useState(false)
  const ref = useRef(),
    input = useRef(),
    seq = useRef(0)
  useEffect(() => {
    let ok = true
    const id = setTimeout(async () => {
      if (focus && mode === 'single' && kind === 'auto' && q.trim() && q.length <= 90 && !q.includes(' | ')) {
        try {
          const items = await ask('suggest', { q })
          if (ok) setSuggest(items)
        } catch {}
      } else if (ok) setSuggest([])
      if (ok) point(-1)
    }, 125)
    return () => {
      ok = false
      clearTimeout(id)
    }
  }, [q, focus, mode, kind])
  async function inspect(f, config = {}) {
    const token = ++seq.current
    if (!f) return
    const format = f.name.split('.').pop().toLowerCase()
    if (!['csv', 'tsv', 'xlsx', 'sdf'].includes(format) || !f.size || f.size > 12 * 1024 ** 2) {
      notify('请选择非空的 CSV、TSV、XLSX 或 SDF，最大 12 MiB。')
      return
    }
    const opts = { ...config, format }
    patch({ file: f, preview: null, options: opts })
    try {
      const bytes = new Uint8Array(await f.arrayBuffer()),
        p = await ask('inspect', { bytes, options: opts })
      if (token !== seq.current) return
      patch({
        preview: p,
        options: {
          ...opts,
          sheet: p.sheet || undefined,
          idColumn: p.canAutoSelect ? p.idColumns[0].header : p.headers.length === 1 ? p.headers[0] : '',
        },
      })
    } catch (e) {
      if (token === seq.current) {
        notify(e.message)
        patch({ file: null, preview: null })
      }
    }
  }
  const choose = (m) => {
    setFocus(false)
    setSuggest([])
    search(m.cid ? 'CID ' + m.cid : m.key, displayName(m))
  }
  const submit = () => {
    setFocus(false)
    if (focus && idx >= 0 && suggest[idx]) return choose(suggest[idx])
    run()
  }
  const can = mode === 'single' ? q.trim() : mode === 'paste' ? paste.trim() : preview && options.idColumn
  return (
    <aside>
      <div className="panel entry">
        <div className="section-head">
          <h2>查询化合物</h2>
          <button
            className="link muted"
            onClick={() => {
              setFocus(false)
              if (mode === 'single') search('槲皮素')
              else {
                switchMode('paste')
                patch({ paste: batchExample, kind: 'auto' })
                run('paste', batchExample, 'auto')
              }
            }}
          >
            <RotateCcw />
            载入示例
          </button>
        </div>
        <div className="segments mode">
          {[
            ['single', Search, '单个'],
            ['paste', AlignLeft, '批量'],
            ['file', FileSpreadsheet, '文件'],
          ].map(([key, Icon, label]) => (
            <button
              key={key}
              className={mode === key ? 'on' : ''}
              aria-pressed={mode === key}
              onClick={() => switchMode(key)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
        {mode === 'single' ? (
          <>
            <div
              className="auto"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false)
              }}
            >
              <label className="field-label" htmlFor="cl-input">
                名称、编号或结构
              </label>
              <div className="search big">
                <Search />
                <input
                  id="cl-input"
                  ref={input}
                  autoComplete="off"
                  value={q}
                  onChange={(e) => {
                    patch({ q: e.target.value })
                    setFocus(true)
                  }}
                  onFocus={() => setFocus(true)}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      submit()
                    }
                    if (e.key === 'Escape') {
                      setFocus(false)
                      point(-1)
                    }
                    if (['ArrowDown', 'ArrowUp'].includes(e.key) && suggest.length) {
                      e.preventDefault()
                      point((idx + (e.key === 'ArrowDown' ? 1 : -1) + suggest.length) % suggest.length)
                    }
                  }}
                  placeholder="名称 / CAS / SMILES"
                />
                {q && (
                  <button
                    aria-label="清空输入"
                    onClick={() => {
                      patch({ q: '' })
                      setSuggest([])
                      input.current?.focus()
                    }}
                  >
                    <X />
                  </button>
                )}
              </div>
              {focus && suggest.length > 0 && (
                <div className="suggest">
                  {suggest.map((m, i) => (
                    <button
                      key={idOf(m)}
                      className={idx === i ? 'on' : ''}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => choose(m)}
                    >
                      <span>
                        <b>{displayName(m)}</b>
                        <small>{[m.cas, m.cid && 'CID ' + m.cid].filter(Boolean).join(' · ')}</small>
                      </span>
                      <ArrowUpRight />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : mode === 'paste' ? (
          <>
            <label className="field-label" htmlFor="cl-many">
              每行一个化合物
            </label>
            <textarea
              id="cl-many"
              value={paste}
              placeholder={'槲皮素\n50-78-2\nCID 2519'}
              onChange={(e) => patch({ paste: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit()
              }}
            />
            <div className="section-head footnote">
              <span>{paste ? paste.split(/\r?\n/).length : 0} 行 · Ctrl + Enter</span>
              <button className="link" onClick={() => patch({ paste: '' })}>
                清空
              </button>
            </div>
          </>
        ) : (
          <>
            <input
              hidden
              type="file"
              accept=".csv,.tsv,.xlsx,.sdf"
              ref={ref}
              onChange={(e) => {
                inspect(e.target.files?.[0])
                e.target.value = ''
              }}
            />
            <button
              className={'filebox' + (drag ? ' hover' : '')}
              onClick={() => ref.current.click()}
              onDragOver={(e) => {
                e.preventDefault()
                drop(true)
              }}
              onDragLeave={() => drop(false)}
              onDrop={(e) => {
                e.preventDefault()
                drop(false)
                inspect(e.dataTransfer.files[0])
              }}
            >
              <Upload />
              <strong>{file?.name || '选择或拖入本地文件'}</strong>
              <small>{file ? '点击更换文件' : 'CSV · TSV · XLSX · SDF'}</small>
            </button>
            {file && !preview && <p className="hint">正在读取文件…</p>}
            {preview && options.format !== 'sdf' && (
              <>
                {preview.visibleSheets?.length > 0 && (
                  <label className="field-label">
                    工作表
                    <select
                      value={options.sheet || ''}
                      onChange={(e) =>
                        inspect(file, { sheet: e.target.value, headerless: options.headerless })
                      }
                    >
                      {preview.visibleSheets.map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="field-label">
                  化合物列
                  <select
                    value={options.idColumn || ''}
                    onChange={(e) => patch({ options: { ...options, idColumn: e.target.value } })}
                  >
                    <option value="">请选择列</option>
                    {preview.headers.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={!!options.headerless}
                    onChange={(e) => inspect(file, { sheet: options.sheet, headerless: e.target.checked })}
                  />
                  第一行也是数据
                </label>
              </>
            )}
          </>
        )}
        {mode !== 'file' && (
          <label className="field-label">
            输入类型
            <select value={kind} onChange={(e) => patch({ kind: e.target.value })}>
              {Object.entries(kinds)
                .filter(([k]) => k !== 'mol')
                .map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
            </select>
          </label>
        )}
        {online && (
          <div className="auto-net">
            <button type="button" role="switch" aria-checked={enabled} aria-label="自动联网" onClick={toggle}>
              <i aria-hidden="true" />
              {enabled ? '自动联网' : '仅本地'}
            </button>
            <span>
              {!enabled
                ? '不发起外部查询'
                : mode === 'single'
                  ? '仅发送当前查询标识'
                  : '仅补全打开的单行详情'}
            </span>
          </div>
        )}
        <button className="primary" disabled={busy || !can} onClick={submit}>
          {busy ? <LoaderCircle className="spin" /> : <Search />}
          {busy ? '正在核对…' : mode === 'single' ? '查询化合物' : '开始核对'}
        </button>
        {mode === 'single' && (
          <>
            <span className="field-label">快速体验</span>
            <div className="examples">
              {['槲皮素', '咖啡因', '阿司匹林', '红霉素', '山奈酚', '芦丁', '布洛芬'].map((x) => (
                <button className={'pill' + (q === x ? ' on' : '')} key={x} onClick={() => search(x)}>
                  {x}
                </button>
              ))}
            </div>
          </>
        )}
        {mode !== 'single' && (
          <p className="hint">
            上限 10,000 行。用「名称 | CAS」交叉核对，保留竖线两边的空格。整表在本地处理。
          </p>
        )}
      </div>
      <div className="panel recent">
        <div className="section-head">
          <h3>
            <History />
            最近查看
          </h3>
          {history.length > 0 && (
            <button className="link muted" onClick={() => setHistory([])}>
              清空
            </button>
          )}
        </div>
        {history.length ? (
          history.map((m) => (
            <button
              className="recentItem"
              key={idOf(m)}
              onClick={() => search(m.cid ? 'CID ' + m.cid : m.key, displayName(m))}
            >
              <span>{displayName(m)}</span>
              <small>{m.cas || m.chembl || ''}</small>
              <ChevronRight />
            </button>
          ))
        ) : (
          <p className="hint">查询后可在这里切换分子。历史只保留在当前面板。</p>
        )}
      </div>
      <div className="leftnote">
        <button className="link" onClick={help}>
          <ShieldCheck />
          数据与隐私
        </button>
        <span>v{meta.version}</span>
        <p>本地收录 {fmt(meta.size)} 个分子</p>
      </div>
    </aside>
  )
}
export function Batch({ rows, open, info, cursor, setCursor }) {
  const counts = useMemoCounts(rows)
  const { state = '', q = '', page = 0 } = cursor
  const tones = ['#287af4', '#16ac99', '#efaa3a', '#e65e77', '#8ca3c4', '#9766dd']
  const entries = statuses
    .map((key, i) => ({ key, label: states[key], n: counts[key], color: tones[i] }))
    .filter((x) => x.n)
  const list = rows
    .map((r, i) => [r, i])
    .filter(
      ([r]) =>
        (!state || state === r.status) &&
        (!q ||
          [r.input, r.match?.zh, r.match?.name, r.match?.cid, r.match?.chembl]
            .join(' ')
            .toLowerCase()
            .includes(q.toLowerCase())),
    )
  return (
    <div className="panel batch">
      <div className="section-head">
        <h2>逐行核对</h2>
        <span>{[info.file, info.sheet, info.idColumn].filter(Boolean).join(' · ') || '粘贴的名单'}</span>
      </div>
      <div className="batch-summary">
        <Donut
          entries={entries}
          count={rows.length}
          center="总行数"
          unit="行"
          choose={(key) => setCursor({ state: key })}
        />
        <section>
          <p>
            唯一结构 <b>{counts.unique}</b>
          </p>
          <p>
            重复结构行 <b>{counts.duplicates}</b>
          </p>
          <p>
            需复核 <b>{rows.length - counts.confirmed - counts.related}</b>
          </p>
          <small>按已匹配的完整结构编号统计</small>
        </section>
      </div>
      <div className="filter-row">
        <label className="search">
          <Search />
          <input
            type="search"
            placeholder="搜索原始输入、名称、编号"
            aria-label="搜索核对结果"
            value={q}
            onChange={(e) => setCursor({ state, q: e.target.value })}
          />
        </label>
        <select aria-label="筛选判定" value={state} onChange={(e) => setCursor({ state: e.target.value, q })}>
          <option value="">全部 {rows.length} 行</option>
          {entries.map((t) => (
            <option value={t.key} key={t.key}>
              {t.label} {t.n}
            </option>
          ))}
        </select>
        <button className="icon" title="清空筛选" onClick={() => setCursor({})}>
          <RotateCcw />
        </button>
      </div>
      <div className="scroll-table">
        <table className="batch-table">
          <thead>
            <tr>
              <th>行</th>
              <th>原始输入</th>
              <th>判定</th>
              <th>匹配结果</th>
              <th>CAS 号</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {list.slice(page * 12, page * 12 + 12).map(([r, i]) => (
              <tr key={i} onClick={() => open(i)}>
                <td>{r.row}</td>
                <td title={r.input}>
                  <button className="link one">{r.input || '空行'}</button>
                </td>
                <td>
                  <Status value={r.status} reason={r.reason} />
                </td>
                <td>
                  {r.match ? (
                    <>
                      <b>{displayName(r.match)}</b>
                      <small>{r.match.cid ? 'CID ' + r.match.cid : r.match.chembl}</small>
                    </>
                  ) : r.candidates?.length ? (
                    r.candidates.length + ' 个候选'
                  ) : (
                    r.reason
                  )}
                </td>
                <td>{r.match?.cas || '—'}</td>
                <td>
                  <ChevronRight size={15} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!list.length && <div className="empty">筛选后无记录</div>}
      <Pager page={page} set={(p) => setCursor({ state, q, page: p })} total={list.length} size={12} />
      <p className="hint">
        点击一行查看身份与证据。Excel 保留完整原表顺序、所有复核项和已载入的活性，不受当前筛选影响。
      </p>
    </div>
  )
}
function useMemoCounts(rows) {
  return React.useMemo(() => stats(rows), [rows])
}
