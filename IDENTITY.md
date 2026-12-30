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
