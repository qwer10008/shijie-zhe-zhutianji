# 噬界者·诸天纪 v13 剧情重写契约

本文件是三条路线剧情重写的唯一施工标准。只写 `docs/story-v13/` 下的文件，不改生产文件。

## 1. 目标

- 全量重写阶段 3–8 的三条路线剧情（暗 / 恐怖 / 神明），替换 v12 的模板化文本。
- 每条路线每阶段 5 个里程碑，剧情密度支撑 1.5–2 小时的一周目。
- 所有功能系统解锁必须由剧情事件调用 `Stage.open(id)` 完成，禁止按阶段批量放行。
- 保留现有事件 id 与状态字段，保证引擎、存档、结局判定兼容。

## 2. 产物与文件结构

每个路线写 3 个片段文件，便于分批生成与合并：

```
docs/story-v13/dark/a_s3_s4.js
docs/story-v13/dark/b_s5_s6.js
docs/story-v13/dark/c_s7_s8.js
docs/story-v13/horror/a_s3_s4.js   ...
docs/story-v13/god/a_s3_s4.js      ...
```

每个片段是一个立即执行函数，模板：

```js
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  Object.assign(d.events, {
    s3_enter_dark: { /* ... */ },
    s3_m1_dark: { /* ... */ }
  });
  Object.assign(d.cutscenes, {
    3: { /* 过场分镜 */ }
  });
  Object.assign(d.endings, {
    beyond_devour: { /* 结局文本 */ }
  });
})();
```

- `Object.assign` 的键不要重复；同一事件只在一个片段里定义。
- 片段文件必须能被 `node --check` 通过。
- 不要在此定义 `window.STORY_EVENTS`、不要写合并/绑定代码，构建脚本统一处理。

## 3. 事件结构（与引擎契约一致）

```js
s3_enter_dark: {
  title: '标题',
  when: function(){ return false; },      // 只能读 S，不能写状态、不能有副作用
  get text(){                             // 可根据 S.flags 分支；返回字符串或字符串数组
    return [ '段落1', '段落2' ];
  },
  choices: [
    { label: '选项', desc: '一句提示', act: function(){
        Stage.flag('s3_dark_choice', 'x');
        Stage.grant(1);
        Stage.open('planes');
        log('event', '纪事文本');
        UI.dirty.add('all');
    } }
  ]
}
```

可用接口仅限：`Stage.flag / Stage.grant / Stage.open / Stage.panel / Stage.toast / Stage.fire`、`log`、`UI.dirty.add`、`BAL`、`TXT`、`xt`、`S`。不要直接改 `S.res`、不要调用存档、不要操作 DOM。

- `when()` 必须是纯判断，使用 `S` 的计数器与 `BAL()` 阈值。
- `act()` 末尾必须 `UI.dirty.add('all')`。
- 进入/收束/终局事件由引擎主动触发，`when` 一律 `return false;`。
- 分支文本用 `get text()` 读取此前写入的 `S.flags`，不要用 `if` 生成不同事件 id。

## 4. 必须保留的事件 id

每条路线（route = dark / horror / god）必须提供：

- `s3_enter_<route>`、`s3_m1_<route>` … `s3_m5_<route>`
- `s4_enter_<route>` … `s8_enter_<route>`
- 每个阶段 `sN_m1_<route>` … `sN_m5_<route>`（N=3..8）
- 阶段收束：`s3_clear_<route>` … `s7_clear_<route>`（引擎在破境/收束时触发）
- 终局：`s8_final_<route>`
- 神明线额外：`s1_god_space`（第一阶段解锁特殊主神空间）

## 5. 系统解锁节拍（必须绑定剧情事件）

| 触发事件 | 必须调用 | 说明 |
|---|---|---|
| `s3_enter_<route>` | `Stage.open('planes'); Stage.open('events'); Stage.open('log');` | 诸天舞台开场后先给位面页，围猎还没开 |
| `s3_m1_<route>` | `Stage.open('hunts');` | 吞下第一个位面后，围猎才成体系 |
| `s3_m2_<route>` | `Stage.open('legion');` | 第二幕起军团接手啃食 |
| `s3_m3_<route>` | `Stage.open('generals');` | 第三幕起魔将登场 |
| `s3_m4_<route>` | `Stage.open('god');` | 暗/恐怖线在此开主神空间；神明线已提前开启，调用无副作用 |
| `s4_enter_<route>` | `Stage.open('realm');` | 洞天境起开放境界 |
| `s4_m1_<route>` | `Stage.open('dao');` | 第一茬收完，大道演化才亮 |
| `s5_enter_<route>` | `Stage.open('fac');` | 千界境起开放势力 |
| `s6_enter_<route>` | `Stage.open('concept');` | 法则境起开放合道 |
| `s7_enter_<route>` | `Stage.open('sub');` | 混沌境起开放潜意识 |
| `s8_enter_<route>` | `Stage.open('endgame');` | 彼岸试炼 |
| `s1_god_space` | `Stage.open('god');` | 仅神明线，第一阶段提前开特殊主神空间 |

硬性要求：
- 不得在 `s3_enter` 一次性打开 hunts/legion/generals/god/realm/dao/fac/concept/sub/endgame；同一事件最多只开一个新系统（events/log 属阅读页，可随开场一起给）。
- 任何调用 `Stage.open` 的选项，`desc` 小字必须写明解锁了哪个页面，格式如 `… · 解锁「围猎」`。

## 6. 阶段节拍与里程碑阈值

第三阶段通关：`BAL('stage.common.w3Planes')` 个位面。里程碑用 `BAL('stage.v13.s3.m1')` 等。

| 阶段 | 主题 | 里程碑阈值（吞噬数/当前境） | 通关条件 |
|---|---|---|---|
| 3 | 诸天舞台 | m1=1, m2=2, m3=4, m4=5, m5=6 个位面 | 吞噬 6 个位面 |
| 4 | 洞天境 | m1=8, m2=20, m3=32, m4=44, m5=48 | 破境条件由引擎判定 |
| 5 | 千界境 | m1=8, m2=18, m3=30, m4=40, m5=44 | 同上 |
| 6 | 法则境 | m1=8, m2=16, m3=26, m4=36, m5=40 | 同上 |
| 7 | 混沌境 | m1=6, m2=14, m3=24, m4=32, m5=36 | 同上 |
| 8 | 彼岸 | 四道试炼，见 `BAL('stage.v13.s8.*')` | 四试炼全完成 |

阈值写法示例：

```js
when: function(){
  return stageOf() === 4 && (S.devoured[4-4] || 0) >= BAL('stage.v13.s4.m1')
      && !S.story['s4_m1_dark'];
}
```

注意：`S.devoured` 下标 0..3 对应洞天/千界/法则/混沌，当前境用 `S.layer`。

## 7. 文风与去 AI 味

本节不再自拟规则，统一交给开源网文技能包与 `WRITING_BIBLE.md`：

- 写作方法：`.trae/skills/story-long-write/`（正文笔法、开篇、流派语感）
- 去 AI 味：`.trae/skills/story-deslop/`（交付前必须跑 `check-ai-patterns.js` 与 `check-degeneration.js`）
- 项目专属约束（三层叙事、报告体、每条线声音、事件形态配额）：`docs/story-v13/WRITING_BIBLE.md`

硬性保留：

- 系统提示交给 `Stage.open` 的 toast，正文不写“界面解锁了”。
- 每个事件必须有具体地点、人物、可触摸物件、转折、代价。
- 不允许所有事件同一结构；0 选项、2 选项、强制单选项都要出现。
- 每条路线至少 3 种文体轮换（日志、战报、契书、梦、祷文、名册、残响）。
- 交付前 `review_required` 清零，或在提交说明里写明保留理由。

## 8. 过场与结局

- `cutscenes` 键为阶段号 3..8，每阶段 3–5 帧，格式沿用现有：`{ title:'...', text:[...] }` 或现有渲染器支持的字段；先读 `data/events.js` 里 v12 的 `cutscenes` 样例再写。
- 每条路线至少 2 个专属结局（写在 `endings`），并保留通用结局 `beyond_ruin` 的兼容。
- 结局文本 10–18 段，必须回收本线至少 3 个前置抉择标记。

## 9. 连续性与兼容

- 第二幕结局标记：`S.flags.act2Ending` 可能为 `dark_take / dark_leave / dark_spare / horror_taken / horror_left / god_paradise`；`s3_enter_*` 必须据此分支。
- 现有字段：`S.legion2`、`S.darkFollowers`、`S.pasture`、`S.paradise`、`S.proxy`、`S.godS`、`S.generals`、`S.laws`、`S.concepts`、`S.stats.conquered`、`S.devoured`。
- 不要新增必填状态字段；如需标记，用 `S.flags.*`。
- 旧存档可能没有这些剧情 id，允许事件按 `when()` 补触发。

## 10. 验收

1. `node --check` 每个片段。
2. 事件 id 无重复、无缺失（构建脚本会检查）。
3. 所有 `Stage.open` 调用符合第 5 节。
4. 单条路线正文 ≥ 18,000 汉字（建议 22,000–30,000）。
5. 不出现第 7 节禁用词堆叠；抽查 5 个事件不得是同一结构。
