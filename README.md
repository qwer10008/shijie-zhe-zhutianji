# 噬界者·诸天纪

纯前端单页放置修仙游戏。根目录双击 `噬界者诸天纪10.html` 即可游玩。

> **注意：入口 HTML 不是自包含的。** 必须和 `data/` 三个文件放在同一目录下：
> `噬界者诸天纪10.html` + `data/balance.js` + `data/explore_text.js` + `data/events.js`。
> 只拷 HTML 会白屏（控制台报 `balance.js is required`）。`release/` 里的整包是可直接解压游玩的。

## 目录

```
噬界者诸天纪10.html     入口：界面、主逻辑、阶段与战斗（依赖 data/ 三件套）
data/
  balance.js            唯一数值来源（3403 项，逐项带作用说明与指向）
  events.js             剧情事件与过场/结局（由 docs/story-v13/build_events.js 生成，勿手改）
  explore_text.js       界面、探究、系统提示与静态页面文案
docs/
  优化总案.md           本次全量优化的方案、修复清单、解锁表与数值说明
  story-v13/            v13 剧情重写管线（契约、片段、构建、审计）
tests/
  system_unlock_test.js 解锁规则单元测试
  stage3_unlock_test.js 第三阶段运行时解锁集成测试
  act2_full_test.js     第二幕综合测试
  siege_test.js         战场引擎测试
  r5_act2_independent.js 第五轮独立探针
  s8_branch_test.js     第八阶段分支与结局测试
  godspace_test.js      主神空间/坐标/穿越者/托管/离线/旧档/上手引导/建筑事件
  generals_factions_test.js 魔将系统 + 势力博弈
  dao_concept_hunt_test.js 大道墙 + 合道概念 + 围猎链
  research_academy_test.js 探究 / 建筑蓝图 / 研究院 / 潜意识升级 / 升格
  e2e_walkthrough_test.js 端到端巡游：新档 → 第一幕 → 第二幕 → 第三幕
  balance_registry_test.js 数值与文案登记表体检（缺键 / 死键 / 注释契约）
archive/
  legacy-versions/      旧版 HTML（2–9）
  prototypes/           早期演示页
release/
  噬界者诸天纪_v1.zip   可直接解压游玩的发行包（入口 + data/）
```

## 修改数值

1. 编辑 `data/balance.js`。
2. 游戏内打开「设置 → 重新载入数值」。

不刷新页面、不重算历史、不重置资源/研究/建造/战场进度。每个数值后的注释格式为：

```
"cost": 240, /* 建筑「界膜魔须」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave.tendril.cost */
```

## 修改文案

- 界面与系统提示：`data/explore_text.js`
- 剧情、事件、过场、结局：`data/events.js`

改完刷新页面即可。`balance.js` 只放数值，不放中文文案。

## 剧情重写管线（v13）

```bash
node docs/story-v13/audit_story.js     # 结构、id、解锁调用、字数、文风检查
node docs/story-v13/build_events.js    # 合并三线片段并写入 data/events.js
```

施工标准见 `docs/story-v13/CONTRACT.md`。片段按路线分 `a_s3_s4 / b_s5_s6 / c_s7_s8` 三段，合并时自动接入 `STORY_EVENTS` 与 `STAGE_TEXT`。

## 系统解锁

v13 起，系统页面不再按阶段批量放行，而是由剧情事件调用 `Stage.open(id)` 解锁：

- 诸天/围猎：第三阶段开场
- 军团/魔将：第三阶段第一个里程碑（军团开启的同一节拍顺手开放「潜意识」托管，挂机从第三阶段就能用）
- 主神空间：第三阶段第二个里程碑（神明线可在第一阶段提前开启）
- 境界/大道：第四阶段
- 势力：第五阶段；合道：第六阶段；彼岸：第八阶段

旧存档首次读取时会按原阶段进度补登记解锁，不会丢失已开放页面。

阶段 3~8 还有最短停留与剧情收束门控（`stage.v13.pace`、`sN_m5_<route>`），避免跳段与剧情被跳过。完整节奏表见 `docs/优化总案.md`。

## 测试

```bash
node tests/system_unlock_test.js     # 28 项
node tests/stage3_unlock_test.js     # 34 项（需要 jsdom）
node tests/s8_branch_test.js         # 17 项
node tests/act2_full_test.js         # 128 项
node tests/siege_test.js
node tests/r5_act2_independent.js    # 54 项
node tests/godspace_test.js          # 90 项（需要 jsdom）
node tests/generals_factions_test.js # 234 项（需要 jsdom）
node tests/dao_concept_hunt_test.js  # 105 项（需要 jsdom）
node tests/research_academy_test.js  # 61 项（需要 jsdom）
node tests/e2e_walkthrough_test.js   # 43 项（需要 jsdom）：从新档自动玩到第三幕
node tests/save_codex_test.js        # 27 项：多档位存档 / 备份回滚 / 图鉴成就
node tests/a11y_test.js              # 24 项：对比度 / 键盘可达 / 弹窗焦点 / 音效降级
node tests/balance_registry_test.js  # 12 项：BAL/TXT/STX 缺键、死数值键、注释契约
```

`stage3_unlock_test.js` / `godspace_test.js` / `generals_factions_test.js` / `dao_concept_hunt_test.js` /
`research_academy_test.js` / `e2e_walkthrough_test.js` / `save_codex_test.js` 优先使用本机 `jsdom`，找不到时回退到 `JSDOM_DIR` 指定的目录。
`tests/bootstrap.js` 是被其他测试 require 的辅助模块，单独运行会报错，属正常。

## 近期新增玩法

- **图鉴 / 成就**（第二幕收尾后出现在导航）：建筑、建筑事件、魔将体系/特质、穿越者特质、势力收集度 + 12 个由存档状态推导的成就。
- **三格存档**：设置面板里可切换存档槽；每次覆盖前自动留一版备份，主档解析失败会自动从备份恢复并提示。
- **万界棋局改版**：势力会发「委托」（纳贡/吞位面/扩军）给态度与独特谢礼；可花资源「挑拨」让两家势力内斗；态度极低会被势力抢掠；吞并势力获得永久遗产加成。
- **势力会成长**：军团单价保持固定不变；各势力实力随玩家吞噬进度/阶段/游戏时长增长，吞并一个势力后其余势力还会抱团变强——第四阶段不能再靠一支大军平推棋局。
- **潜意识前移**：随军团在第三阶段 s3_m2 开放；未出场时不显示围猎页/坐标条上的托管入口。
- **三线专属建筑事件**：三条线各有一个专属建筑事件，另有 3 个通用事件的「压下去/放手」后果按线区分。
- **无障碍 / 键盘**：所有 `[data-act]` 可通过 Tab 聚焦、Enter/Space 触发；导航支持方向键；弹窗有焦点环与 Esc；`--dim2` 灰字对比度提到 5.5:1；toast 有 `aria-live` 播报。
- **移动端**：18 个页面在 500px 宽度无横向溢出，可点目标补到 ≥30px。
- **音效**：WebAudio 合成（点噬口 / 获得 / 成功 / 警告），设置里可开关与试听，无素材依赖。

## 数值模拟器

```bash
node tools/sim_balance.js   # 扫描阶段 × 吞噬进度：收入 / 军团单价 / 势力成长门槛 / 攒军团要多久
```

输出 `docs/数值节奏模拟-2026-11-30.md`，用于判断某个阶段是否需要先提收入再碰棋局。

## 打包发行

`release/噬界者诸天纪_v1.zip` = 入口 HTML + `data/` + README。改动 `data/` 或入口后必须重新打包，否则发行包是旧版。
部署流程见 `docs/交接文档-2026-11-30-接手必读.md` 第 7 节（site-id `37mo8swowz4hr6v4bcu`）。

## 文档

- **接手必读（当前有效）**：`docs/交接文档-2026-11-30-接手必读.md`
- 历史交接（已标「已过时」，仅查细节）：`docs/交接文档-2026-11-29-*.md`
- 设计与数值：`docs/优化总案.md`、`docs/数值节奏模拟-2026-11-30.md`、`docs/story-v13/CONTRACT.md`

## 本地运行

直接双击 HTML 即可。若浏览器限制本地脚本，可在项目根目录启动任意静态服务器后访问入口页。


