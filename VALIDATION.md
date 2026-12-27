# ChemLens 0.1.0 验证记录

## 数据核对

- 身份索引共 10,795 条。按完整 InChIKey 核对主结构和备用 SMILES。未纳入 57 个身份或结构复验未通过的候选。42 个主 CAS 对应多个结构，保留候选。构建输入及校验记录见 [identity-meta.json](data/identity-meta.json)。
- 活性样本来自 ChEMBL 37。19 个受试分子的结构键与身份索引一致，1,928 条测量与 1,499 个实验相连。1,883 条测量可回溯至 PMID 或 DOI。命令 `node scripts/activity-audit.mjs` 检查快照记录和关联。
- 测试用例核对槲皮素、二水合物、盐酸二甲双胍、CAS 校验错误、多候选、冲突和未收录输入。实验编号、测量记录和靶点与模型各自独立计数。

## 可重复的检查

1. 在 Node.js 24 环境执行 `npm ci`、`npm test`、`npm run build`。27 项测试覆盖身份、结构、活性、分页、取消、表格读取及报告。对数图的测试排除了上下界、异常和重复测量。
2. 通过 `CL_BROWSER` 指定 Chrome 或 Edge 的可执行路径，运行 `npm run test:ui`。默认使用 Linux Google Chrome。离线测试在阻断网络的环境中打开单文件，核对联动、身份卡、图谱、文件与报告，并检查 325 至 1280 像素的九种容器宽度。
3. 在 Linux 下设置 `DSH_MODULES` 指向 DSH 运行时的 node_modules 目录，执行 `bash scripts/check-host.sh /path/to/dsh-chemlens-0.1.0.tgz`，创建隔离配置，检查包内文件、技能注册、8 个工具和实际工作区报告。需要 Python 3 标准库。
4. 以独立测试目录设置 `CL_QA`，执行 `bash scripts/dsh-ui.sh /path/to/dsh-chemlens-0.1.0.tgz`。脚本启动只监听本机的临时 DSH，核对访问控制、面板和交互。仅在设置 `CL_LIVE=1` 时发起公开数据库联测。

宿主实测为 DeepSeek Harness 0.3.0-rc.5，隔离配置未调用付费模型。联网测试确认过槲皮素的身份、首批 100 条活性和总记录数。公共接口存在超时、限流或更新的可能，在线结果不保证始终与快照相同。
