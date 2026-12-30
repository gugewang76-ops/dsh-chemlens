# ChemLens 0.2.0 验证记录

## 数据核对

- 基础身份索引共 10,795 条。按完整 InChIKey 核对主结构和备用 SMILES。未纳入 57 个身份或结构复验未通过的候选。42 个主 CAS 对应多个结构，保留候选。构建输入及校验记录见 [identity-meta.json](data/identity-meta.json)。
- 基础活性样本来自 ChEMBL 37。19 个受试分子的结构键与身份索引一致，1,928 条测量与 1,499 个实验相连。1,883 条测量可回溯至 PMID 或 DOI。命令 `node scripts/activity-audit.mjs` 检查快照记录和关联。
- 测试用例核对槲皮素、二水合物、盐酸二甲双胍、CAS 校验错误、多候选、冲突和未收录输入。实验编号、测量记录和靶点与模型各自独立计数。

- 本版补充红霉素的结构与首批 100 条常规测量。另核对结合实验、作用机制、PDB 接触链与题录。自动检查了 8IBU、O43193、PMID 36921049 和相应 DOI 之间的关联。
- 通过中文名「奥美拉唑」实测索引外的自动身份核对、活性首屏、文献补全和切换蛋白页。此项需要网络，数据库数量随时间变化。模拟故障与延迟的测试同时验证取消、重试、标识冲突、批量隐私和保留已显示结果。

## 可重复的检查

1. 在 Node.js 24 环境执行 `npm ci`、`npm test`、`npm run build`。测试覆盖身份、结构、活性、互作证据分级、题录、分页、取消、表格读取及报告。对数图的测试排除了上下界、异常和重复测量。
2. 通过 `CL_BROWSER` 指定 Chrome 或 Edge 的可执行路径，运行 `npm run test:ui`。默认使用 Linux Google Chrome。离线测试在阻断网络的环境中打开单文件，核对联动、身份卡、图谱、文件与报告，并检查 325 至 1280 像素的九种容器宽度。
3. 在 Linux 下设置 `DSH_MODULES` 指向 DSH 运行时的 node_modules 目录，执行 `bash scripts/check-host.sh /path/to/dsh-chemlens-0.2.0.tgz`，创建隔离配置，检查包内文件、技能注册、9 个工具和实际工作区报告。需要 Python 3 标准库。
4. 以独立测试目录设置 `CL_QA`，执行 `bash scripts/dsh-ui.sh /path/to/dsh-chemlens-0.2.0.tgz`。脚本启动只监听本机的临时 DSH，核对访问控制、面板和交互。仅在设置 `CL_LIVE=1` 时发起公开数据库联测。

5. 在 Windows 下将 `CHEMLENS_DSH_EXE` 指向本机 DeepSeek Harness 程序，执行 `node scripts/verify-win.mjs upgrade <0.2.0 安装包> - <0.1.0 安装包>`，在独立测试目录中验证升级前后的插件列表、注册工具和工作区报告。

宿主实测包括 Linux DSH 0.4.0-rc.1 和 Windows DSH 0.4.0-rc.2。隔离配置未调用付费模型。公共接口存在超时、限流或更新的可能，在线结果不保证始终与快照相同。
