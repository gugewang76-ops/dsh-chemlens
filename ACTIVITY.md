# ChEMBL 活性证据说明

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
