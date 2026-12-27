import { writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
const pkg = createRequire(import.meta.url)('../package.json')
const hash = process.argv[2]
if (!/^[a-f0-9]{40}$/.test(hash)) throw Error('Provide the full release commit.')
const url = 'https://github.com/gugewang76-ops/dsh-chemlens'
const publishTimestamp = Number(
  execFileSync('git', ['show', '-s', '--format=%ct', hash], { encoding: 'utf8' }).trim(),
)
const description = {
  zh: 'ChemLens 化合物身份与活性助手，核对中文名称、CAS、SMILES 与结构，查看 ChEMBL 实验及文献，批量导出 Excel。',
  en: 'Verify compound identities, inspect experimental bioactivity and export records with source links.',
}
const plugin = {
  name: pkg.name,
  title: { zh: 'ChemLens 化合物身份与活性助手', en: 'ChemLens · Compound Identity and Activity' },
  description,
  author: pkg.author,
  homepage: url + '#readme',
  repository: { url },
  metadata: {
    category: 'tools',
    keywords: [
      '化合物',
      '化合物身份',
      '生物活性',
      '靶点',
      '分子结构',
      'PubChem',
      'ChEMBL',
      'CAS',
      'SMILES',
      'InChIKey',
      'ChemLens',
    ],
  },
  icon: 'https://raw.githubusercontent.com/gugewang76-ops/dsh-chemlens/main/assets/icon.png',
  versions: [
    {
      version: pkg.version,
      publishTimestamp,
      source: { type: 'git', url, commit: hash },
      engines: pkg.engines,
    },
  ],
}
writeFileSync(
  'index.json',
  JSON.stringify(
    {
      format: 1,
      title: { zh: 'ChemLens 作者索引', en: 'ChemLens by gugewang76-ops' },
      description,
      metadata: { categories: { tools: { title: { zh: '研究工具', en: 'Research tools' } } } },
      plugins: [plugin],
    },
    null,
    2,
  ) + '\n',
)
