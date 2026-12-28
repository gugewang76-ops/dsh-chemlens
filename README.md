# 化合物身份与活性助手 · ChemLens

在 DeepSeek Harness 里核对小分子名称、结构和数据库编号，查看 ChEMBL 实验记录并追溯原文。支持中文和英文输入、SMILES、CAS、InChIKey、PubChem CID、ChEMBL 和 ChEBI 编号。可直接使用侧栏，无需配模型或安装 Python。

[下载插件 0.1.0](https://github.com/gugewang76-ops/dsh-chemlens/releases/download/v0.1.0/dsh-chemlens-0.1.0.tgz) · [下载独立离线版](https://github.com/gugewang76-ops/dsh-chemlens/releases/download/v0.1.0/ChemLens.html) · [Excel 示例](https://github.com/gugewang76-ops/dsh-chemlens/releases/download/v0.1.0/ChemLens-example.xlsx) · [使用与隐私](PRIVACY.md)

![ChemLens 用槲皮素展示结构、实验类型分布和指标筛选](screens/overview.png)

## 安装

适用于 DeepSeek Harness（DSH）0.3.0-rc.5 至 0.4.0 之前版本，实测 0.3.0-rc.5。安装时请核对作者 `gugewang76-ops`、包名 `dsh-chemlens` 和版本 `0.1.0`。以下方式任选一种。

- **从 npm 安装**。在「插件 → 添加插件」输入 `dsh-chemlens@0.1.0`，选择「npm 官方源」，点击「安装 → 立即启用」。[npm 版本页](https://www.npmjs.com/package/dsh-chemlens/v/0.1.0)
- **从「发现」搜索**。在「插件 → 实验性插件」启用「自定义插件索引」，选择「发现 → 添加索引源」，粘贴下方作者索引。搜索 `ChemLens` 或「化合物」，核对包名和版本后安装。该索引从 npm 获取预编译包。
- **从文件安装**。下载上方 .tgz 文件，选择本地安装。离线命令行用户可在安装包所在目录执行 `dsh plugin --profile desktop add --offline ./dsh-chemlens-0.1.0.tgz`。

```text
https://raw.githubusercontent.com/gugewang76-ops/dsh-chemlens/main/npm-index.json
```

如需备用地址，可使用 [npm 作者索引的 CDN 镜像](https://cdn.jsdelivr.net/gh/gugewang76-ops/dsh-chemlens@main/npm-index.json)。原有的 [Git 作者索引](https://raw.githubusercontent.com/gugewang76-ops/dsh-chemlens/main/index.json) 仍指向 0.1.0 的固定提交。选择一个来源即可。

按宿主提示重新加载后，从侧栏或「更多」打开「化合物身份与活性助手」。单文件版下载后用支持 WebAssembly 和 Web Workers 的新版浏览器打开。独立版仅使用内置数据，联网核对和对话需使用 DSH。

## 用槲皮素试一次

1. 首页显示「槲皮素」。点击结构图可以核对完整 InChIKey、编号及来源，下载身份卡 PNG 或 SVG。切换「槲皮素二水合物」时可看到独立的结构、分子式和质量。
2. 在「活性概览」点击结合实验的扇区，或选择 IC50 条形，进入对应明细。继续按物种、基因、细胞系、实验编号或 PMID 筛选。选择单一指标后，若有可换算的精确浓度，点图会显示每条测量。点击图中圆点或表格行查看[原始测量和文献](screens/record.png)。
3. 在[靶点图谱](screens/targets.png)切换「单一蛋白」，选择一个节点，查看对应实验、物种、UniProt 与文章。可以放大、用 Esc 退出或按页保存图片。连线表示存在实验关联，可能涉及功能实验，不能直接推定结合或作用机制。
4. 在「批量」点「载入示例」，查看同一分子的三个写法、二水合物、歧义名称、编号冲突和未收录项。点击环图筛选，进入一行复核后可返回原筛选位置。导出 Excel 会保留所有输入。

## 在对话中使用

- `/chemlens 核对槲皮素、117-39-5 和槲皮素二水合物，说明哪些指向同一结构。`
- `/chemlens 只用本地数据，列出咖啡因的人源结合实验，保留原始单位、关系符和文献编号。`
- `/chemlens 允许联网，用 CHEMBL50 查询第一批实验记录，说明覆盖范围和缺失字段。`
- `/chemlens 检查 compounds.xlsx 的可见工作表和列名，按化合物列核对并导出 Excel。`

| 工具 | 用途 |
| --- | --- |
| `chemlens_lookup` | 逐条核对 1 至 20 个输入，列出候选与形态关系 |
| `chemlens_properties` | 对照数据库属性和 RDKit 本地计算 |
| `chemlens_activity`、`chemlens_targets` | 查测量、靶点和模型，支持物种、指标与标识筛选 |
| `chemlens_inspect`、`chemlens_batch` | 检查表头，核对工作区文件并创建报告 |
| `chemlens_template`、`chemlens_export` | 创建模板或导出名单 |

## 数据边界

| 内置内容 | 覆盖 |
| --- | --- |
| [化合物身份](IDENTITY.md) | 10,795 个结构，716 个中文主名，44,996 条别名，8,349 个 ChEMBL 分子编号 |
| [实验样本](ACTIVITY.md) | ChEMBL 37 的 19 个分子，1,928 条测量，1,499 个实验，340 个靶点与模型，408 个文档编号 |
| [批量与导出](REPORT.md) | XLSX、CSV、TSV、SDF，最多 10,000 行或记录，12 MiB。Excel 含七张表，CSV 仅导出身份表 |

本地索引有选择地收录常用小分子。中文名覆盖有限，未命中时可试英文名或完整编号。名称匹配仅限当前索引。多项标识用两侧留空格的竖线分隔，例如 `槲皮素 | 117-39-5`。名称歧义、编号冲突时暂停关联活性。手动选择候选会单独标明。

活性快照只覆盖部分记录，按分子保留来源编号。槲皮素收录当时的前 240 / 2,978 条。DSH 中点击「联网查活性」可从头逐页读取，每次最多 100 条。网络数据可能更新。未测定、库中未收录、仅部分取回及连接错误应分别理解。数字多寡也会受到研究热度影响。

未合并不同终点、实验模型和物种的效力数值。图中浓度换算限定于正值、等号、可识别的摩尔浓度单位，并排除范围值、疑似重复和异常标记。所有原始记录仍在明细中可查。数据仅供研究资料核对。

## 开发与验证

工程含预构建插件。开发者如需复建，请使用 Node.js 24 与 npm，先运行 `npm ci`、`npm test` 和 `npm run build`。生成的单文件在 `build/ChemLens.html`，插件包可用 `npm pack --ignore-scripts --pack-destination build` 生成。仅从随附快照构建时无需重新下载数据库。

[测试说明](VALIDATION.md) · [数据与第三方许可](THIRD_PARTY.md) · [身份数据库](IDENTITY.md) · [ChEMBL 37 数据和署名](ACTIVITY.md)

ChemLens resolves small-molecule identifiers and displays experimental bioactivity records with links to the source assays and publications. The panel is in Chinese. Local data are bundled. Online checks are optional in DSH.
