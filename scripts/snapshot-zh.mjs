// Refresh public name hints only. No input history or user data.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { createIndex, unique, chemRE } from '../src/engine.js'
import { chineseHints } from '../src/identifiers.js'
import { request, crossref } from '../src/online.js'
const folder = process.argv[2]
if (!folder) throw Error('Pass a directory for public verification samples.')
mkdirSync(folder, { recursive: true })
const names = `奥美拉唑 氟西汀 罗红霉素 克拉霉素 阿奇霉素 氯霉素 阿莫西林 青霉素G 雷贝拉唑 兰索拉唑 泮托拉唑
阿托伐他汀 瑞舒伐他汀 辛伐他汀 洛伐他汀 普伐他汀 氯雷他定 地氯雷他定 西替利嗪 氯沙坦 缬沙坦 氨氯地平
双氯芬酸 布洛芬 萘普生 塞来昔布 吲哚美辛 美洛昔康 对乙酰氨基酚 阿司匹林 维生素C 维生素D3 叶酸 核黄素
氢化可的松 泼尼松 地塞米松 雌二醇 褪黑素 左旋多巴 多巴胺 血清素 普萘洛尔 美托洛尔 阿替洛尔 卡维地洛
舍曲林 帕罗西汀 西酞普兰 艾司西酞普兰 安非他酮 文拉法辛 度洛西汀 氯氮平 利培酮 奥氮平 卡马西平
二甲双胍 恩格列净 达格列净 西格列汀 利拉鲁肽 吡格列酮 格列美脲 别嘌醇 秋水仙碱 非布司他
雷帕霉素 他克莫司 环孢素 甲氨蝶呤 他莫昔芬 伊马替尼 吉非替尼 厄洛替尼 索拉非尼 舒尼替尼
小檗碱 绿原酸 槲皮素 芦丁 姜黄素 白藜芦醇 山奈酚 木犀草素 芹菜素 杨梅素 儿茶素 茶氨酸 茶碱
黄芩苷 黄芩素 葛根素 橙皮苷 柚皮苷 甘草酸 丹参酮IIA 丹参酮ⅡA 阿魏酸 咖啡酸 没食子酸 迷迭香酸
谷胱甘肽 乙酰半胱氨酸 左旋肉碱 熊去氧胆酸 透明质酸 辅酶Q10 香草醛 靛蓝 辣椒素 大黄素`.split(/\s+/)
const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
const db = createIndex(read('data/compounds.json'))
const bag = []
const get = (url, body) => request(url, AbortSignal.timeout(13000), body)
for (const name of unique(names)) {
  if (db.find('name', name).length) continue
  const file = join(folder, encodeURIComponent(name) + '.json')
  try {
    const hints = existsSync(file) ? read(file) : await chineseHints(name, get, { fresh: true })
    if (hints.length) writeFileSync(file, JSON.stringify(hints))
    if (
      !hints.length ||
      unique(hints.map((x) => x.key)).length !== 1 ||
      unique(hints.map((x) => x.cid)).length !== 1
    )
      continue
    bag.push(hints[0])
    console.log('mapped', name, hints[0].cid)
  } catch (e) {
    console.log('unavailable', name, e.message)
  }
}
const verified = []
for (let i = 0; i < bag.length; i += 30) {
  const slice = bag.slice(i, i + 30)
  const props = await get(
    'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/' +
      unique(slice.map((x) => x.cid)).join(',') +
      '/property/InChIKey/JSON',
  )
  for (const { zh, wd, cid, key, cas } of slice) {
    if (!props?.PropertyTable?.Properties?.some((p) => p.CID === cid && p.InChIKey === key)) continue
    const known = db.find('key', key)
    const ids = unique(known.map((x) => x.chembl).filter((x) => chemRE.test(x)))
    const row = { zh, wd, cid, key, cas }
    if (ids.length === 1) row.chembl = ids[0]
    if (!known.length) {
      const file = join(folder, key + '-xref.json')
      try {
        const sample = join(folder, '..', 'wd-' + cid + '.json')
        const prev = existsSync(sample) ? read(sample)?.match : null
        const saved =
          prev?.key === key &&
          prev.cid === cid &&
          prev.wd === wd &&
          prev.source?.includes('UniChem') &&
          !prev.disputed &&
          chemRE.test(prev.chembl)
        const refs = existsSync(file)
          ? read(file)
          : saved
            ? { chembl: prev.chembl, chebi: prev.chebi }
            : await crossref(key, get)
        if (!refs.multiple && chemRE.test(refs.chembl)) {
          row.chembl = refs.chembl
          if (refs.chebi) row.chebi = refs.chebi
          writeFileSync(file, JSON.stringify(refs))
        }
      } catch {
        console.log('No confirmed ChEMBL mapping', zh)
      }
    }
    if (verified.some((r) => r.zh.normalize('NFKC') === zh.normalize('NFKC'))) continue
    verified.push(row)
  }
}
if (verified.length < 3) throw Error('Insufficient verified records')
writeFileSync(
  'data/zh-crossrefs.json',
  JSON.stringify({ verified: new Date().toISOString().slice(0, 10), rows: verified }, null, 2) + '\n',
)
console.log('Verified exact WD + PubChem keys', verified.length)
