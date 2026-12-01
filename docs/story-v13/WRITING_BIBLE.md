# 噬界者·诸天纪 · 写作附加规则

> **权威方法不在本文件。**
> 本项目已安装开源网文写作技能包 `.trae/skills/`（来源：zenstory-ai/oh-story-claudecode，MIT）。
> 写作与改稿以技能包为准：
> - 场景写法：`.trae/skills/story-long-write/references/flow-drafting.md`、`flow-opening-plan.md`
> - 语感：`.trae/skills/story-long-write/references/genre-styles/`（悬疑灵异、传统玄幻仙侠、末世规则科幻、西幻游戏同人、通用长篇）
> - 去 AI 味：`.trae/skills/story-deslop/`，交付前必须跑脚本
>
> 本文件只写**本项目专属**、技能包不可能知道的约束。

---

## 1. 本作不是小说，是增量经营

- 玩家坐在神座 / 乐园 / 主神空间，不亲自进世界。
- 世界故事由行者、穿越者、魔将、教派、捞魂船经历，写成报告回来。
- 玩家只做：投放、加注、回收、放弃、换人、结算；极少“亲自出手”。
- 不写玩家与位面国王、孩子、商人面对面做任务。

## 2. 事件结构（引擎契约）

```js
s3_m1_dark: {
  title: '…',
  when: function(){ /* 只读 S */ },
  get text(){ return [ '…', '…' ]; },
  choices: [ { label:'…', desc:'…', act:function(){ /* Stage.* ; log ; UI.dirty.add('all') */ } } ]
}
```

- 可用接口仅限：`Stage.flag / grant / open / panel / toast / fire`、`log`、`UI.dirty.add`、`BAL`、`TXT`、`xt`、`S`。
- `when()` 纯判断，不写状态、不产生副作用。
- `act()` 末尾必须 `UI.dirty.add('all')`。
- 系统提示交给 `Stage.open` 的 toast，正文不写“界面解锁了”。
- 事件 id、`Stage.open` 节拍见 `CONTRACT.md`，不得改。

## 3. 每条线必须是不同的声音（但不必固定一种文体）

| 路线 | 主导声音 | 可用文体（轮换，不固定） | 禁止 |
|---|---|---|---|
| 暗 | 饥饿、交易、吃与被吃 | 捞魂船航海日志、食裔第一人称、契书/账本、被吃位面残响 | 抒情、怜悯、替玩家辩解 |
| 恐怖 | 看、被看、醒不来 | 观测者日志、被看者的梦、教派档案、静默记录 | 解释恐怖、给怪物全貌 |
| 神 | 重量、账目、救不过来 | 神明代行者报告、光之军团战报、信徒名册、祷词 | 热血、全能感、说教 |

同一路线内，**相邻两个事件不要用同一种文体**。每条线至少出现三种文体。

## 4. 本项目的报告体硬要求

一份报告 3—6 段，300—600 字，必须有：

1. 行者自己的声音（一句只有他会说的话，带口头禅、恐惧或私心）。
2. 一件带回来的东西（名字、账、骨头、录像、梦、坐标）。
3. 一个需要玩家批注的地方（继续 / 召回 / 放弃 / 换人 / 亲自出手）。

报告里的对话，是行者听到、记录、转述的对话，不是玩家说的。
玩家的话只出现在“批注”里，短，像在账本上写字。

## 5. 交付前的机器检查（必须）

从 `docs/story-v13/` 提取本次改动的正文，跑：

```bash
node .trae/skills/story-deslop/scripts/check-ai-patterns.js --check --fail-on=review_required --mode=auto <文本文件>
node .trae/skills/story-deslop/scripts/check-degeneration.js --check --fail-on=review_required <文本文件>
```

- `review_required` 必须清零，或写明保留理由。
- `advisory` 逐条看语境；本项目重点盯：
  - `not-is-comparison`（“不是A，是B”）
  - `negation-pair-tic`（“没A，也没B”）
  - `negation-parade`（“没有X，没有Y”）
  - `metaphor-density-tic`（比喻密度）
  - `quote-emphasis-tic`（短词加引号）
  - `em-dash`（破折号过密）
- 不追求零命中，但同一问题不得在同一阶段反复出现。

## 6. 事件形态配额

每阶段每条线至少：

- 1 份纯日志（0 选项，只读）。
- 1 份战报 / 账本（2 个决策）。
- 1 份残响 / 梦（信息不全）。
- 1 个内部事件（行者不听话、教派内斗、军团派系）。

禁止每个事件都是“开场—三段—三选项”。

## 7. 与旧文件的关系

- `CONTRACT.md` 第 7 节作废，以本文件与技能包为准。
- `STORY_BIBLE.md` 只管“写什么、谁去经历、伏笔怎么回收”，不管“怎么写”。
- 第一幕已定稿文本不动。
