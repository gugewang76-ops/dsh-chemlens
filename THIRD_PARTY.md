# ChemLens 0.2.0 · 数据与第三方组件



# ChemLens 0.2.0 化合物身份数据

## 本版补充和自动查找

本版在下列基础索引上增加一个完整结构的本地备份。红霉素的 [PubChem CID 12560](https://pubchem.ncbi.nlm.nih.gov/compound/12560)、[ChEBI 42355](https://www.ebi.ac.uk/chebi/CHEBI:42355)、[CHEMBL532](https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL532) 与 [Wikidata Q213511](https://www.wikidata.org/wiki/Q213511) 经完整 InChIKey 核对。本版共 10,796 个分子，717 个具有中文主名。

当中文名在本地索引中没有匹配时，DSH 面板优先使用 2026-12-30 复核过的 25 条中文名查找线索，也会查询 [Wikidata 的结构化数据](https://www.wikidata.org/wiki/Wikidata:Licensing)。保留精确名称或别名的候选，核对 PubChem CID 和完整 InChIKey。线索来自 Wikidata 的 P235、P662 和 P231，旧的弃用声明不参与匹配。中文名条目、别名与数据库结构不一致时不会自动合并。名称匹配有覆盖限制，不能保证别名或内部代号可解析。

DSH 根据标识类别调用 [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest)、ChEBI 或 ChEMBL，通过 UniChem 与完整结构键核对编号。网络不可用和没有匹配的提示分开。更多说明见[数据与隐私](PRIVACY.md)。

## 基础索引

2026-12-27 的本地索引包含 **10,795 个不同的 PubChem CID**，每条记录有完整的标准 InChIKey、InChI 和 SMILES。本地索引只覆盖一部分常用化合物，未命中时请核对名称、形态与数据库编号。

## 数据覆盖

| 字段 | 条数 | 如何理解 |
| --- | ---: | --- |
| 中文主名 | 716 | ChemLens 为常见试剂、代谢物、药物和天然产物整理的检索词。其他条目保留英文名。 |
| 别名 | 44,996 | 按记录统计。检索词可能对应多个结构。 |
| PubChem CID | 10,795 | 逐个核对完整结构键。 |
| ChEBI 主编号 | 10,794 | 须与 PubChem 的完整结构键吻合。 |
| ChEMBL 分子编号 | 8,349 | 分子编号仅用于定位，具体活性须另查对应记录。 |
| 主 CAS 号 | 10,607 | 涵盖 10,564 个不同编号，其中 42 个关联了多个结构。 |
| IUPAC 名称 | 10,756 | PubChem 计算名称。 |
| XLogP | 10,196 | PubChem 的计算值，缺失时留空。 |
| 分子式、分子量、精确质量、形式电荷、TPSA、供体数、受体数和可旋转键数 | 10,795 | PubChem 的结构描述符和计算属性。 |
| 备用 SMILES | 8,995 | 来源于 ChEBI，写法与 PubChem 不同，完整结构键相同。 |
| 母体与其他形态 | 59 对 | 仅在本地能够交叉核对的盐型和水合物，其他多组分记录保留原结构。 |

## 对照实例

- 槲皮素的 [CID 5280343](https://pubchem.ncbi.nlm.nih.gov/compound/5280343)、[CHEBI:16243](https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:16243) 和 [CHEMBL50](https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL50/) 对应相同的完整结构键。二水合物 [CID 5284452](https://pubchem.ncbi.nlm.nih.gov/compound/5284452) 保留独立身份。
- [葡萄糖 CID 5793](https://pubchem.ncbi.nlm.nih.gov/compound/5793) 记录的是 D 型吡喃环，未指定异头构型。[CHEBI:4167](https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:4167) 给出 2280-44-6。[PubChem 的 CAS 注释](https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/5793/JSON?heading=CAS) 还列出 50-99-7 等编号。此处将 50-99-7 保留为额外候选，具体样品仍需结合原始结构确认。
- 「儿茶素」「柚皮素」「白藜芦醇」可分别命中未指定构型和特定构型。查询时应保留候选差异。
- [二甲双胍](https://pubchem.ncbi.nlm.nih.gov/compound/4091)与[盐酸二甲双胍](https://pubchem.ncbi.nlm.nih.gov/compound/14219)具有不同的键和分子量。对照关系不转移活性记录。

## 筛选与核验

1. 从 ChEBI 258 取通过检查的三星条目及少量单独复核的示例。以 UniChem 的 ChEBI 到 PubChem、ChEMBL 到 ChEBI 对照表生成候选。通用列表仅使用单一映射，优先保留交叉引用多、名称简洁、带 CAS 或 ChEMBL 号的记录。补充中文目录与示例时，允许多映射中的一个指定候选进入结构复核。
2. 从 PubChem PUG REST 分 97 批读取 10,852 个公开 CID 的结构与属性。优先保留能核对 ChEBI 默认结构的记录。槲皮素二水合物由 PubChem 单独补入。49 个候选因 ChEBI 结构键缺失或与 PubChem 不符而排除，另有 8 个因 SMILES 或 InChI 未通过核验而排除。
3. 以 RDKit 2026.09.3 从 PubChem SMILES 和 InChI 分别生成并核对标准 InChIKey。备用 SMILES 同样接受检查。所有保留记录的 CID 和完整结构键各自唯一。标准 InChI 可能对不同互变异构或质子化表示进行规范化，未标明的立体化学仍然未知。
4. 取 ChEBI 的 CHECKED 或 OK 状态 CAS 记录，校验格式与校验位。一个实体含多个不同 CAS 号时，主 CAS 留空。槲皮素二水合物的 [6151-25-3](https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/5284452/JSON?heading=CAS) 和葡萄糖的额外候选另据 PubChem PUG View 多个来源核对。CAS 校验位只能核对号码格式。请同时核对完整结构和供应商凭证。
5. 已知盐或水合物仅在名称提示对应形态、附加组分识别明确、其余成分恰好为一个中性分子且其完整结构键命中本地母体时，才标出母体。保留原有分子式、质量及来源。此处理不对任意分子脱盐。
6. 中文词表以 ChEBI 名称或指定 ChEBI 编号、PubChem CID 和核过的英文名称定位。另收录 PubChem 标题和经筛选的 ChEBI 英文别名。原库别名可能含缩写、通名或旧名，不能单独证明样品身份。

## 来源和许可

- [ChEBI 258](https://www.ebi.ac.uk/chebi/) 由 EMBL-EBI 发布，2026-12-17 更新。[公开平面表](https://ftp.ebi.ac.uk/pub/databases/chebi/flat_files/)依据 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。ChemLens 选取部分条目，清理名称格式并关联其他公开编号。
- [UniChem](https://www.ebi.ac.uk/unichem/) 由 EMBL-EBI 发布。采用 2026-12-26 UTC 的 [ChEMBL 到 ChEBI](https://ftp.ebi.ac.uk/pub/databases/chembl/UniChem/data/wholeSourceMapping/src_id1/src1src7.txt.gz) 和 [ChEBI 到 PubChem](https://ftp.ebi.ac.uk/pub/databases/chembl/UniChem/data/wholeSourceMapping/src_id7/src7src22.txt.gz) 编号对照，经本项目筛选及结构复核。[许可为 CC BY 4.0](https://ftp.ebi.ac.uk/pub/databases/chembl/UniChem/data/README)。
- [PubChem](https://pubchem.ncbi.nlm.nih.gov/) 由美国国家生物技术信息中心 NCBI 提供。通过 [PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest) 读取化合物属性，通过 [PUG View](https://pubchem.ncbi.nlm.nih.gov/docs/pug-view) 核查特定编号。引用时应保留来源和 CID，并遵循[数据使用说明](https://pubchem.ncbi.nlm.nih.gov/docs/downloads)及原始提供方条款。
- [ChEMBL 37](https://www.ebi.ac.uk/chembl/) 由 EMBL-EBI 发布。19 个重点示例另据 ChEMBL 分子记录核对编号和完整结构键。改编的 ChEMBL 数据采用 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 并保留分子编号和版本。[Mendez 等，2019，Nucleic Acids Research](https://doi.org/10.1093/nar/gky1075)。[ChEMBL 37 署名要求](https://ftp.ebi.ac.uk/pub/databases/chembl/ChEMBLdb/releases/chembl_37/REQUIRED.ATTRIBUTION)。
- [RDKit](https://www.rdkit.org/) 用于构建阶段的分子解析及结构交叉核验。本地数据包含 ChemLens 编制的中文名称和关系标记。上述机构并未为这些新增内容背书。

## 维护与复验

运行插件无需安装 Python。维护者可用 Python 3.11 和 RDKit 2026.09.3，在工程根目录执行以下命令复验数据。请保留断言检查。

```sh
python scripts/identity.py check
```

如需复建，在工程目录以外准备独立的工作区。将 [ChEBI 258](https://ftp.ebi.ac.uk/pub/databases/chebi/flat_files/) 的 compounds、chemical_data、database_accession、structures、names 和 status 六张压缩表放入 `chebi/`，保留 `.tsv.gz` 后缀。将 UniChem 的 `src1src7.txt.gz`、`src7src22.txt.gz` 放入 `unichem/`。原始响应存放于 `pubchem/` 和 `cas-*.json`。从同一份原始快照离线复建只需执行 build 和 check。若需重新联网采集公开编号，先安装 requests 2.34.2 再执行 fetch。来源可能更新，必须重新检查筛选结果和来源版本。

```sh
export CHEMLENS_IDENTITY=/path/to/external/identity-workspace
python scripts/identity.py fetch
python scripts/identity.py build
python scripts/identity.py check
```

[身份数据清单](data/identity-meta.json) 包含输入文件和中文词表的 SHA-256、字段覆盖和筛选统计。复建时先在独立副本中核对清单。工作区的 `rejected.json` 保存未通过候选及原因，仅用于质量复核。

# ChemLens 0.2.0 活性和互作蛋白证据

## 已报道互作蛋白

新版将常规测量样本扩展到 20 个受试分子、2,028 条测量。下文的 19 个分子为基础样本，补充的红霉素记录来自 [CHEMBL532](https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL532)。单独的蛋白证据来自以下检索，按来源编号去重，和常规活性测量有交集，两者计数不相加。

- **结构接触**。通过 [RCSB PDB](https://search.rcsb.org/) 的完整 InChIKey 匹配，或用 UniChem 交叉定位配体。使用 [PDBe](https://www.ebi.ac.uk/pdbe/) 复核已发布的化学组分及实际记录的接触链。仅把接触链对应的蛋白列入结果。结构接触本身不能说明生理作用。
- **直接互作注释**。仅列出 ChEMBL 记录为直接互作、靶点唯一且只有一个蛋白组分的机制条目。保留机制原始编号和可核实的 PMID。
- **亲和力与抑制测量**。在 ChEMBL 精确受试分子数据中只保留 B 类实验、单蛋白、靶点归属评分 9、具有明确的等号和正摩尔浓度的 Ki、Kd 或 IC₅₀。剔除范围、无效、阴性和疑似重复的记录。IC₅₀ 归于抑制测量，不能单独证明直接结合。[ChEMBL 评分说明](https://chembl.gitbook.io/chembl-interface-documentation/frequently-asked-questions/chembl-data-questions)
- **来源**。按 UniProt 编号、物种及变体分组，核对论文编号与文献记录后提取标题和期刊。论文不明确时保留结构、测量、实验或机制记录的入口。以红霉素为例，可从 [8IBU](https://www.rcsb.org/structure/8IBU) 追溯至 [PubMed 36921049](https://pubmed.ncbi.nlm.nih.gov/36921049/)。
- **范围**。只统计已加载且符合条件的证据。常规活性、结合实验和机制分别检索，每批最多 100 条。PDB 核对至多 4 个配体编号、展示至多 120 条结构证据，人源优先。已收录的数量受来源覆盖和数据更新时间影响。没有合格记录无法证明没有互作。

本版根据 2026-12-30 取得的公开记录筛选、汇总和关联。结构与接触链来自 wwPDB、RCSB PDB 和 PDBe，参见 [PDB 使用政策](https://www.rcsb.org/pages/policies) 与 [PDBe 的 CC0 数据声明](https://www.ebi.ac.uk/pdbe/about/public-data-access-statement)。UniProt Consortium 的蛋白标识和基因名称由 [UniProt](https://www.uniprot.org/api-documentation/) 提供，其适用部分按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。ChEMBL 的来源、版本和署名见下。快照只保存结构化题录字段，未打包论文或摘要。

## DSH 联网加载

确认单个分子后，面板自动获取缺失的活性。先按测量编号展示第一批数据，随后补充实验、靶点和文献。各页共享同一份已加载结果。打开「已报道互作蛋白」时另行并发请求三种来源。超时、取消和部分返回不会清空已有结果。点击「更多实验」或「再取 100 条」获取后续页，导出只覆盖已加载的内容。

## 数据、署名与再利用

化合物测量来自欧洲生物信息研究所 EMBL-EBI 的 [ChEMBL 37](https://www.ebi.ac.uk/chembl/)。ChemLens 选取了部分测量，通过实验、靶点和文献编号关联元数据，将字段整理成供面板和表格使用的结构。原始数据与本次整理出的 ChEMBL 活性快照均按 [CC BY-SA 3.0 Unported](https://creativecommons.org/licenses/by-sa/3.0/) 提供。再分发这些数据或改编结果时，请保留来源、版本、许可和改动说明，并依该许可共享改编的数据。

- [ChEMBL 37 发行说明与署名要求](https://ftp.ebi.ac.uk/pub/databases/chembl/ChEMBLdb/releases/chembl_37/README)
- [ChEMBL 官方数据许可全文](https://ftp.ebi.ac.uk/pub/databases/chembl/ChEMBLdb/releases/chembl_37/LICENSE)
- [数据库论文，Zdrazil 等，Nucleic Acids Research](https://doi.org/10.1093/nar/gkad1004)

## 怎样读这些结果

每一行是一条测量。同一分子在同一靶点上可能有多条实验结果，记录多寡不能反映效力高低。请先核对受试分子编号，再比较物种、实验体系、测量终点、单位、关系符和原始条件。不同终点或条件下的数值不宜合并。

- 分子按精确的 `molecule_chembl_id` 查询。盐型、水合物和母体各自保留来源记录，名称或结构相似不会触发合并。
- 实验类型沿用 ChEMBL 分类。B 为结合，F 为功能，A 为 ADME，T 为毒性，P 为理化，U 为未分类。功能或表型记录不能单独证明直接结合。
- 靶点编号也可能代表细胞、组织、物种、蛋白家族、复合物或未核定对象。基因和 UniProt 捷径仅在明确的单一蛋白、单一组分且相应标识唯一时显示。靶点物种与实验物种分列。
- `confidence_score` 是实验与靶点对应关系的置信分。它不衡量活性强度或论文质量。ChEMBL 对同源蛋白的映射可能与实验物种不同。
- 原始结果与数据库标准化结果分别保留。上、下界、区间、原始文本、定性评价、异常提示及疑似重复标记都应随记录核对。pChEMBL 仅展示数据库提供的值。无记录、请求失败和实验判定无活性含义不同。
- 活性编号可查证原行，例如 [ChEMBL 测量 59656](https://www.ebi.ac.uk/chembl/api/data/activity/59656.json)。文献记录可能来自公开论文、专利或其他数据提交，不一定有 PMID 或 DOI。

详见 [ChEMBL 实验与活性字段说明](https://chembl.gitbook.io/chembl-interface-documentation/frequently-asked-questions/chembl-data-questions) 和 [化合物及盐型说明](https://chembl.gitbook.io/chembl-interface-documentation/frequently-asked-questions/drug-and-compound-questions)。

## 离线覆盖

2026 年 12 月 27 日采集的 19 种化合物样本共有 1,928 条测量、1,499 个实验编号、340 个靶点或模型编号和 408 个文档编号。按 [ChEMBL 来源分类](https://chembl.gitbook.io/chembl-interface-documentation/frequently-asked-questions/document-and-data-source-questions)，其中 1,883 条来自科学文献（来源编号 1），45 条由 ChEMBL 从 PubChem BioAssay 收录（来源编号 7）。同一实验可能有多种指标，多条测量也可能出自同一文档。

| 示例 | 每种收录的测量数 |
| --- | ---: |
| 槲皮素 | 240 |
| 山奈酚、木犀草素、芹菜素、芦丁、咖啡因、阿司匹林、布洛芬 | 128 |
| 反式白藜芦醇、姜黄素、二甲双胍、对乙酰氨基酚、(S)-柚皮素、染料木素、大豆苷元、(S)-橙皮素、未指定构型的儿茶素、黄芩素、桑色素 | 72 |

本版快照采用预先选定分子在 ChEMBL 37 中的首个结果页，依查询响应顺序保留。该样本未按活性、文献年份或阳性结果筛选，不能当作全面综述。各分子的 `date` 是测量页采集时间，`total` 是当时该分子在库中的记录数。离线未收录某个分子仅代表快照覆盖不足。联网检索使用查询当时的数据库，结果和总数可能发生变化。

## 联网处理

活性模块仅向 [ChEMBL Data Web Services](https://chembl.gitbook.io/chembl-interface-documentation/web-services/chembl-data-web-services) 发送选定分子的 ChEMBL 编号、返回的实验/靶点/文献编号、分页及字段参数。请求不会附带本地文件、名称列表或原始结构。访问外部服务时对方能获得网络连接元数据。该说明仅适用于活性模块。

每批最多 500 条，单页最多 100 条。程序按测量编号升序取回。首个请求失败时返回错误。后续页遇到网络错误时保留已经核对的连续部分，并附未完成提示。测量编号重复、页码错位、分子编号不符或总数中途变化时中止。若部分关联信息未能补齐，则明确标记并保留测量本身。分子详情不等于活性证据。

## 复核与构建

在工程根目录运行下列命令。数据抓取需要 Python 3、requests 和联网，整理与测试需要 Node.js 24。原始缓存默认保留在 `~/workspace/dsh-chemlens/activities`，也可通过 `CHEMLENS_ACTIVITY_DIR` 指定。构建脚本固定 ChEMBL 版本，版本变更时须重新核对完整 InChIKey 及覆盖。已有该版 `selected.json` 时可跳过第一行直接离线打包。

```sh
python3 scripts/activity-pull.py
node scripts/activity-pack.mjs
node scripts/activity-audit.mjs
node --test test/activity.test.mjs
```

快照保留每个分子的原始查询 URL 和测量页 SHA-256，便于在服务器缓存中核查。构建预览命令 `node scripts/activity-pack.mjs --preview` 只在工作目录写出预览文件，预览不作发行数据使用。

## saxes 6.0.0 · ISC

Copyright Louis-Dominique Dubeau and contributors to saxes

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

## RDKit.js 2026.9.3

BSD 3-Clause License

Copyright (c) 2006-2015, Rational Discovery LLC, Greg Landrum, and Julie Penzotti and others
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## lucide-react 1.96.0

ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## fflate 0.8.4

MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## xmlchars 2.2.0

Copyright Louis-Dominique Dubeau and contributors to xmlchars

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.


## react 19.2.3

MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## react-dom 19.2.3

MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## scheduler 0.27.0

MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
