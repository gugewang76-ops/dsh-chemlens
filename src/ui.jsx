import React, { useRef, useState, useEffect } from 'react'
import {
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  ShieldCheck,
  TriangleAlert,
  Clock,
  BookOpen,
  Download,
  ScanSearch,
  LoaderCircle,
} from 'lucide-react'
import { states, displayName } from './engine.js'
import { isSet, chemURL, pubURL, refURL, measure, assayNames } from './evidence.js'
export const fmt = (v, max = 3) =>
  isSet(v) && Number.isFinite(+v) ? Number(v).toLocaleString('en-US', { maximumFractionDigits: max }) : '—'
export const formula = (v) => v?.replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[c]) || '—'
export const shortSpecies = (s) =>
  ({
    'Homo sapiens': '人',
    'Mus musculus': '小鼠',
    'Rattus norvegicus': '大鼠',
    'Bos taurus': '牛',
    'Oryctolagus cuniculus': '家兔',
    'Sus scrofa': '猪',
    'Canis lupus familiaris': '犬',
  })[s] ||
  s ||
  '未标注'
export const titleTarget = (s) =>
  ({ Unchecked: '未核实对象', Unassigned: '未分配对象', Unknown: '未知对象' })[s] || s || '未指定'
export const targetType = (s) =>
  ({
    'SINGLE PROTEIN': '单一蛋白',
    'PROTEIN COMPLEX': '蛋白复合物',
    'PROTEIN FAMILY': '蛋白家族',
    'CELL-LINE': '细胞系',
    ORGANISM: '生物体',
    TISSUE: '组织',
    UNCHECKED: '未核实',
    UNKNOWN: '未知',
  })[s] ||
  s ||
  '未标注'
export function Status({ value, reason }) {
  const ok = ['confirmed', 'related'].includes(value)
  return (
    <span className={'state ' + value} title={reason}>
      {ok ? <Check size={14} strokeWidth={2.7} /> : <TriangleAlert size={13} />}
      {states[value]}
    </span>
  )
}
export function Link({ url, children }) {
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalLink size={12} />
    </a>
  ) : (
    <>{children}</>
  )
}
export function CopyButton({ value, label, text }) {
  const [status, set] = useState(0)
  const t = useRef()
  useEffect(() => () => clearTimeout(t.current), [])
  if (!isSet(value)) return null
  async function go(e) {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(String(value))
      set(1)
    } catch {
      const el = document.createElement('textarea')
      el.value = String(value)
      el.style.cssText = 'position:fixed;opacity:0;top:0'
      ;(e.target.closest('dialog') || document.body).append(el)
      el.select()
      const ok = document.execCommand('copy')
      el.remove()
      set(ok ? 1 : 2)
    }
    clearTimeout(t.current)
    t.current = setTimeout(() => set(0), 1600)
  }
  const title = status === 1 ? '已复制' : status === 2 ? '请手动复制' : '复制' + (label || text || '')
  return (
    <button
      type="button"
      onClick={go}
      className={'copy ' + (status === 1 ? 'copied' : '') + (text ? ' labeled' : '')}
      aria-label={title}
      title={title}
    >
      {status === 1 ? <Check size={14} /> : <Copy size={14} />}
      {(status && text) || status === 2 ? title : text || null}
    </button>
  )
}
export function Pair({ label, value, url, copy = false }) {
  return (
    <div className="pair">
      <dt>{label}</dt>
      <dd>
        <Link url={url}>{isSet(value) ? value : '—'}</Link>
        {copy && <CopyButton value={value} label={label} />}
      </dd>
    </div>
  )
}
export function Modal({ title, close, children, wide }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      className={'cl-modal' + (wide ? ' wide' : '')}
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const b = e.currentTarget.getBoundingClientRect()
          if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close()
        }
      }}
    >
      <header>
        <h2>{title}</h2>
        <button className="icon" aria-label="关闭" onClick={close}>
          <X />
        </button>
      </header>
      <div className="dialog-body">{children}</div>
    </dialog>
  )
}
export function Pager({ page, total, size, set }) {
  const n = Math.ceil(total / size)
  if (n < 2) return null
  return (
    <div className="pager">
      <span>共 {fmt(total)} 条</span>
      <button className="icon" disabled={!page} onClick={() => set(page - 1)} aria-label="上一页">
        <ChevronLeft />
      </button>
      <label>
        <select aria-label="跳至第几页" value={page} onChange={(e) => set(+e.target.value)}>
          {Array.from({ length: n }, (_, p) => (
            <option key={p} value={p}>
              {p + 1}
            </option>
          ))}
        </select>{' '}
        / {n}
      </label>
      <button className="icon" disabled={page >= n - 1} onClick={() => set(page + 1)} aria-label="下一页">
        <ChevronRight />
      </button>
    </div>
  )
}
export function Loading({ children }) {
  return (
    <div className="loading" role="status">
      <LoaderCircle className="spin" size={23} />
      {children}
    </div>
  )
}
export function save(bytes, name, type = 'application/octet-stream') {
  const u = URL.createObjectURL(new Blob([bytes], { type }))
  const a = document.createElement('a')
  a.href = u
  a.download = name
  a.rel = 'noopener'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(u), 45000)
}
export const svgUri = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
const escapeXml = (s) =>
  String(s ?? '—')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export function cardSvg(m, svg) {
  const name = displayName(m)
  const info = [
    ['分子式', formula(m.formula)],
    ['分子量', fmt(m.mw) + ' g/mol'],
    ['CAS', m.cas],
    ['PubChem CID', m.cid],
    ['ChEMBL', m.chembl],
    ['ChEBI', m.chebi],
  ]
  const inner = svg.replace('<svg ', '<svg x="32" y="135" ')
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="555" viewBox="0 0 1020 555"><rect width="1020" height="555" fill="#f1f7ff"/><rect x="18" y="18" width="984" height="519" rx="24" fill="white"/><g font-family="Arial,Microsoft YaHei,Noto Sans CJK SC,sans-serif" fill="#17365a"><text x="55" y="84" font-size="35" font-weight="bold">' +
    escapeXml(name.slice(0, 26)) +
    '</text><text x="824" y="80" font-size="25" fill="#1c6ce5" font-weight="bold">ChemLens</text><text x="55" y="120" font-size="19">' +
    escapeXml((m.zh ? m.name : m.iupac)?.slice(0, 78) || '') +
    '</text>' +
    inner +
    info
      .map(
        ([k, v], i) =>
          '<text x="520" y="' +
          (169 + i * 43) +
          '" font-size="18" fill="#59718f">' +
          k +
          '</text><text x="705" y="' +
          (169 + i * 43) +
          '" font-size="20" font-weight="bold">' +
          escapeXml(String(v || '—').slice(0, 22)) +
          '</text>',
      )
      .join('') +
    '<path d="M55 426H956" stroke="#d8e5f6"/><text x="55" y="467" font-size="21">InChIKey　' +
    escapeXml(m.key) +
    '</text><text x="55" y="508" font-size="16" fill="#59718f">' +
    escapeXml(String(m.source || '').slice(0, 86)) +
    '　·　' +
    new Date().toISOString().slice(0, 10) +
    '</text></g></svg>'
  )
}
export async function saveSvg(svg, name, format) {
  if (format === 'svg') return save(svg, name + '.svg', 'image/svg+xml;charset=utf-8')
  const image = new Image()
  image.src = svgUri(svg)
  await image.decode()
  const c = document.createElement('canvas')
  c.width = image.width * 2
  c.height = image.height * 2
  const ctx = c.getContext('2d')
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.drawImage(image, 0, 0, c.width, c.height)
  const png = await new Promise((ok) => c.toBlob(ok, 'image/png'))
  if (!png) throw Error('无法转换 PNG，请改用 SVG。')
  save(png, name + '.png', 'image/png')
}
export function Identity({ m, row, diagram, saveImage }) {
  return (
    <>
      <div className="headline">
        <h2>{displayName(m)}</h2>
        <Status value={row.status} reason={row.reason} />
      </div>
      <p className="hint">{row.reason}</p>
      {diagram && (
        <div className="fullstructure">
          <img src={svgUri(diagram)} alt="二维结构" />
        </div>
      )}
      {diagram && (
        <div className="tools middle">
          {['png', 'svg'].map((f) => (
            <button className="btn" key={f} onClick={() => saveImage(f, true)}>
              <Download />
              身份卡 {f.toUpperCase()}
            </button>
          ))}
          <button className="btn" onClick={() => saveImage('svg', false)}>
            仅结构 SVG
          </button>
        </div>
      )}
      <dl className="details">
        <Pair label="英文名" value={m.name} copy />
        <Pair label="分子式" value={m.formula} copy />
        <Pair label="形态" value={m.form || '数据库登记形式'} />
        <Pair
          label="CAS"
          value={m.cas}
          copy
          url={m.casSource?.startsWith('https://pubchem.ncbi.nlm.nih.gov/') ? m.casSource : null}
        />
        {m.extraCas?.length > 0 && (
          <Pair label="其他关联编号" value={m.extraCas.join('、') + '（需复核）'} url={m.extraCasSource} />
        )}
        <Pair label="PubChem CID" value={m.cid} url={m.cid && pubURL(m.cid)} copy />
        <Pair label="ChEMBL" value={m.chembl} url={m.chembl && chemURL('compound', m.chembl)} copy />
        <Pair label="ChEBI" value={m.chebi} url={m.chebi && 'https://www.ebi.ac.uk/chebi/' + m.chebi} copy />
        <Pair label="InChIKey" value={m.key} copy />
        <Pair label="SMILES" value={m.smiles} copy />
        <Pair label="InChI" value={m.inchi} copy />
        <Pair label="IUPAC" value={m.iupac} copy />
        <Pair label="别名" value={m.aliases?.join(' · ')} />
        <Pair label="数据来源" value={m.source} />
        {m.wd && (
          <Pair
            label="中文名来源"
            value={'Wikidata · ' + m.wd}
            url={'https://www.wikidata.org/wiki/' + encodeURIComponent(m.wd)}
          />
        )}
      </dl>
      <p className="hint">
        CAS 为来源数据库中的交叉引用或同义名，需结合结构核实。数据库条目不代表对手中试剂的实物鉴定。
      </p>
    </>
  )
}
export function Record({ r }) {
  return (
    <>
      <div className="headline">
        <h2>{measure(r)}</h2>
        <span className="tag">{assayNames[r.assayType] || '未分类'}实验</span>
      </div>
      <p className="desc" lang="en">
        {r.description || '暂无实验描述'}
      </p>
      {(r.validity || r.duplicate) && (
        <p className="notice">
          {r.validity} {r.duplicate ? '疑似重复记录' : ''}
        </p>
      )}
      <dl className="details">
        <Pair label="原始测量" value={measure(r, true)} />
        <Pair label="标准化" value={measure(r)} />
        <Pair label="pChEMBL" value={r.pchembl} />
        <Pair label="受试分子" value={r.chembl} url={chemURL('compound', r.chembl)} />
        <Pair label="实验编号" value={r.assay} url={r.assay && chemURL('assay', r.assay)} />
        <Pair
          label="测量编号"
          value={r.id}
          url={'https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id=' + r.id}
        />
        <Pair label="实验对象" value={r.target} url={r.targetId && chemURL('target', r.targetId)} />
        <Pair label="对象类型" value={targetType(r.targetType)} />
        <Pair label="靶点物种" value={r.organism} />
        <Pair label="实验物种" value={r.assayOrganism} />
        <Pair label="基因符号" value={r.gene} copy />
        <Pair
          label="UniProt"
          value={r.uniprot}
          url={r.uniprot && 'https://www.uniprot.org/uniprotkb/' + encodeURIComponent(r.uniprot) + '/entry'}
          copy
        />
        <Pair label="细胞系" value={r.cell} />
        <Pair label="突变" value={r.mutation} />
        <Pair label="作用注释" value={r.actionType} />
        <Pair
          label="靶点映射分"
          value={isSet(r.confidence) ? r.confidence + ' / 9，仅反映实验与靶点的映射可信度' : '—'}
        />
        <Pair label="记录备注" value={r.comment} />
        <Pair
          label="文献"
          value={[r.doc, r.year].filter(Boolean).join(' · ')}
          url={r.doc && chemURL('document', r.doc)}
        />
        <Pair label="PMID" value={r.pmid} url={r.pmid && refURL(r)} copy />
        <Pair label="DOI" value={r.doi} url={r.doi && refURL({ doi: r.doi })} copy />
        <Pair label="来源" value={r.source} />
      </dl>
    </>
  )
}
