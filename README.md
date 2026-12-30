# 化合物身份与活性助手 · ChemLens 0.2.0

在 DeepSeek Harness 里核对小分子名称、结构和数据库编号，查看 ChEMBL 实验记录并追溯原文。支持中文和英文输入、SMILES、CAS、InChIKey、PubChem CID、ChEMBL 和 ChEBI 编号。可直接使用侧栏，无需配模型或安装 Python。

[使用与隐私](PRIVACY.md) · [证据来源和筛选标准](ACTIVITY.md) · [表格说明](REPORT.md)

![ChemLens 展示化合物身份与实验分布](screens/overview.png)

## 安装和升级

**首次安装**　在 DeepSeek Harness（DSH）打开「插件 → 添加插件」，输入 `dsh-chemlens@0.2.0`，点击「安装 → 立即启用」。从左侧栏或「更多」打开「化合物身份与活性助手」。

**从 0.1.0 升级**　在「插件 → 我的」选中「化合物身份与活性助手」，在「版本信息」点「重新检查」，再点「升级到 0.2.0 → 更新」。看到「已更新到 0.2.0」后点「完成」。若使用 Git 安装，请回到[原 Git 索引](https://raw.githubusercontent.com/gugewang76-ops/dsh-chemlens/main/index.json)选择更新，并按提示重载。

**从「插件市场」安装**　使用 DSH Market 的用户可以搜索 `ChemLens`，找到 `gugewang76-ops` 的 `dsh-chemlens`，点「安装」。如果卡片版本还没刷新，展开「指定版本」，只输入 `0.2.0`，点「确认安装」。安装完成后按提示刷新或重启，在「插件 → 我的」核对实际版本。若没有「指定版本」，用上方「添加插件」入口。

**从自定义索引搜索**　在「插件 → 发现」搜索 `ChemLens`、`dsh-chemlens` 或「化合物身份与活性助手」，核对作者 `gugewang76-ops`、版本 **0.2.0**。未看到「发现」可在「插件 → 实验性」启用「自定义插件索引」。如果市场暂时只显示旧版，可在「添加索引源」粘贴以下地址，再刷新并搜索。

```text
https://raw.githubusercontent.com/gugewang76-ops/dsh-chemlens/main/npm-index.json
```

**桌面版请在应用内操作。** DSH 0.4.0-rc.2 由桌面应用管理 `desktop` 配置，命令行会拒绝直接写入。请使用上方的「添加插件」或「我的」。若安装包附带的旧说明提到命令行管理桌面配置，请以本页为准。[下载分步图解](https://github.com/gugewang76-ops/dsh-chemlens/releases/download/v0.2.0/ChemLens-0.2.0-Guide.html)（下载后用浏览器打开）。

**命令行 Web 版**　仅在使用 DSH 的 `web` 配置时运行下列命令。该操作只影响 Web 版。

```sh
dsh plugin --profile web add --ignore-scripts --registry https://registry.npmjs.org dsh-chemlens@0.2.0
```

[npm 版本页](https://www.npmjs.com/package/dsh-chemlens/v/0.2.0) · [下载插件包](https://github.com/gugewang76-ops/dsh-chemlens/releases/download/v0.2.0/dsh-chemlens-0.2.0.tgz) · [离线版、模板与校验值](https://github.com/gugewang76-ops/dsh-chemlens/releases/tag/v0.2.0)

离线使用时，在 DSH 中选择「本地安装」，打开 `dsh-chemlens-0.2.0.tgz`。保留文件以便宿主重建依赖。

**联网提示**　提交单个查询后，缺失的身份、活性和蛋白来源会按需自动联网补全。处理保密化合物前请先切换为「仅本地」。[查看发送哪些数据](PRIVACY.md)

单文件 `ChemLens.html` 支持新版浏览器中的 WebAssembly 与 Web Workers，仅使用内置数据。自动查询与对话需要 DSH 插件版。

## 查看互作蛋白和论文

1. 在「快速体验」选「红霉素」，进入「已报道互作蛋白」，搜索 `MLNR`。可以看到接触链、物种、[UniProt O43193](https://www.uniprot.org/uniprotkb/O43193/entry)、[PDB 8IBU](https://www.rcsb.org/structure/8IBU) 和[对应论文](https://pubmed.ncbi.nlm.nih.gov/36921049/)。
2. 试着按基因、蛋白名称、文献标题、PMID 或 DOI 搜索，再筛选物种、证据类型。卡片将结构接触、直接互作注释、亲和力和抑制测量分列。同一个蛋白可展开多条来源。文献链接缺失时可追溯原始数据库记录。
3. 在 DSH 中提交「奥美拉唑」体验索引外检索。确认唯一身份后自动查询缺少的活性，先显示测量，再补充靶点和文献。切到蛋白页时自动查结构、单蛋白实验和机制记录。
4. 保密项目请在提交前把「自动联网」切换为「仅本地」。输入建议与文件批量核对始终在本机进行。打开一行详情时会按当前开关补全该行。

![互作蛋白按证据、物种和来源筛选](screens/erythromycin.png)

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
| `chemlens_proteins` | 按结构和单蛋白证据列出已报道互作、文献和原始数据库链接 |
| `chemlens_inspect`、`chemlens_batch` | 检查表头，核对工作区文件并创建报告 |
| `chemlens_template`、`chemlens_export` | 创建模板或导出名单 |

## 数据边界

| 内置内容 | 覆盖 |
| --- | --- |
| [化合物身份](IDENTITY.md) | 10,796 个结构，717 个中文主名，另有 25 条供联网核对的中文查找线索 |
| [实验样本](ACTIVITY.md) | 20 个分子，共 2,028 条常规测量。单蛋白实验、作用机制和 PDB 结构单独补充并按来源去重 |
| [批量与导出](REPORT.md) | XLSX、CSV、TSV、SDF，最多 10,000 行或记录，12 MiB。Excel 含八张表，CSV 仅导出身份表 |

本地索引有选择地收录常用小分子。中文名覆盖有限，未命中时可试英文名或完整编号。中文名联网核对会检查公开编号和完整结构键。多项标识用两侧留空格的竖线分隔，例如 `槲皮素 | 117-39-5`。名称歧义、编号冲突时暂停关联活性。手动选择候选会单独标明。

活性快照只覆盖部分记录，按分子保留来源编号。槲皮素收录当时的前 240 / 2,978 条。没有可用快照时，DSH 自动读取首批测量。有记录后可按需刷新或查看更多，每次最多 100 条。网络数据可能更新。未测定、库中未收录、仅部分取回及连接错误应分别理解。数字多寡也会受到研究热度影响。

未合并不同终点、实验模型和物种的效力数值。图中浓度换算限定于正值、等号、可识别的摩尔浓度单位，并排除范围值、疑似重复和异常标记。所有原始记录仍在明细中可查。数据仅供研究资料核对。

## 开发与验证

工程含预构建插件。开发者如需复建，请使用 Node.js 24 与 npm，先运行 `npm ci`、`npm test` 和 `npm run build`。生成的单文件在 `build/0.2.0/ChemLens.html`，插件包可用 `npm pack --ignore-scripts --pack-destination build/0.2.0` 生成。仅从随附快照构建时无需重新下载数据库。

[测试说明](VALIDATION.md) · [数据与第三方许可](THIRD_PARTY.md) · [身份数据库](IDENTITY.md) · [ChEMBL 37 数据和署名](ACTIVITY.md)

ChemLens resolves small-molecule identifiers and displays experimental bioactivity records with links to the source assays and publications. The panel is in Chinese. Local data are bundled. The DSH panel automatically looks up missing public records after submission. Turn off automatic lookup for confidential work.
