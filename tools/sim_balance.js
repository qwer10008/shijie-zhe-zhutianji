/* 数值节奏模拟器（K）：直接调用游戏内公式，扫描「阶段 × 吞噬进度」下的
 *   - 每秒收入 / 军团单价 / 军团战力
 *   - 各势力开战门槛（含成长后的实力倍率）
 *   - 攒出一支「刚好能吞并势力」的军团需要多少时间
 * 找出后期卡点，输出 Markdown 报告到 docs/。
 * 用法：node tools/sim_balance.js [阶段数=3..8]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
function loadJsdom() {
  try { return require('jsdom'); } catch (e) {}
  const fb = process.env.JSDOM_DIR || 'C:/Users/Administrator/AppData/Local/Temp/trae-codemod/node_modules/jsdom';
  try { return require(fb); } catch (e) {}
  console.error('找不到 jsdom'); process.exit(2);
}
const { JSDOM, VirtualConsole } = loadJsdom();
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const html = read('噬界者诸天纪10.html')
  .replace('<script src="data/balance.js" data-balance-src></script>', '<script>' + read('data/balance.js') + '</script>')
  .replace('<script src="data/explore_text.js"></script>', '<script>' + read('data/explore_text.js') + '</script>')
  .replace('<script src="data/events.js"></script>', '<script>' + read('data/events.js') + '</script>');
const vc = new VirtualConsole();
const dom = new JSDOM(html, { url: 'http://127.0.0.1:8795/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
const win = dom.window;
const ev = c => win.eval(c);

const fmt = n => n >= 1e8 ? (n / 1e8).toFixed(2) + '亿' : n >= 1e4 ? (n / 1e4).toFixed(1) + '万' : Math.round(n).toString();
const secText = s => s < 60 ? Math.round(s) + ' 秒' : s < 3600 ? (s / 60).toFixed(1) + ' 分' : (s / 3600).toFixed(2) + ' 小时';

function setup(stage, layer, devouredTotal) {
  ev(`(function(){
    startNewRun();
    S.flags.act1Done=true;S.flags.act1Line='dark';S.flags.bodyLine='dark';
    S.flags.act2=true;S.flags.act2Done=true;S.flags.act2Line='dark';S.flags.act2Ending='dark_take';
    S.flags.storyV13=true;S.flags.sysMigrated=true;S.flags.stage=${stage};S.flags.stageEnterAt=0;
    S.flags.act3Sys={dao:1,events:1,fac:1,generals:1,god:1,hunts:1,legion:1,log:1,planes:1,realm:1,concept:1,sub:1,endgame:1,acad:1};
    S.t=100000;S.layer=${layer};
    S.devoured=[Math.floor(${devouredTotal}/4),Math.floor(${devouredTotal}/4),Math.floor(${devouredTotal}/4),${devouredTotal}-3*Math.floor(${devouredTotal}/4)];
    var base=1e6*Math.pow(12,${layer});
    S.res=[base,base*3,base*9,base*27];
    S.legion={count:1,tier:${Math.max(0, layer * 2)},diet:'mid'};
    S.hunts={};S.pending=[];S.storyQ=[];S.evCd=1e9;
    S.godS=null;godInit();S.godS.stage=${stage};S.godS.bp={};S.godS.builtB={};
    S.freeTargets=[[],[],[],[]];S.coord=0;
    /* 按"正常推进到该阶段"的玩家近似：本阶段及更早的科技全部点完 */
    if(!S.techs)S.techs={};
    for(var i=0;i<TECHS.length;i++){var t=TECHS[i];if((t.stage||1)<=${stage})S.techs[t.id]=true;}
    recalcFX();
    try{Modal.close(true);}catch(e){}
    return true;
  })()`);
}

(async function main() {
  await new Promise(r => { if (win.document.readyState === 'complete') return r(); win.addEventListener('load', r); setTimeout(r, 5000); });
  const rows = [];
  const devouredCases = [0, 25, 50, 100, 200];
  for (let stage = 3; stage <= 8; stage++) {
    for (let layer = 0; layer <= Math.min(3, stage - 3); layer++) {
      const incomes = {};
      for (const dv of devouredCases) {
        setup(stage, layer, dv);
        const _raw = ev(`(function(){
          var ls=LAYERS[S.layer].id;
          var inc=mawYield()*3+incomePerSec(S.layer);   /* 假设每秒点 3 次噬口 + 被动收入 */
          var cost=legionCost();
          var perUnit=legionTotalPower()/Math.max(1,S.legion.count);
          var warMul=BAL('legacy.factionAct.operand_v13');
          var needs={};
          for(var i=0;i<FACTIONS.length;i++){needs[FACTIONS[i].id]=factionWarNeed(FACTIONS[i].id);}
          var power=factionPower('guild');
          var minNeed=Math.min.apply(null,Object.keys(needs).map(function(k){return needs[k];}));
          var armyNeeded=Math.ceil(minNeed/(perUnit*warMul));
          var secs=armyNeeded*cost/Math.max(1,inc);
          return {inc:inc,cost:cost,perUnit:perUnit,power:power,needs:needs,minNeed:minNeed,
                  armyNeeded:armyNeeded,secs:secs,cap:targetCap(S.layer)};
        })()`);
        const snap = typeof _raw === 'string' ? JSON.parse(_raw) : JSON.parse(JSON.stringify(_raw));
        snap.dev = dv; snap.stage = stage; snap.layer = layer;
        rows.push(snap);
      }
    }
  }
  win.close();

  const md = [];
  md.push('# 数值节奏模拟（自动生成）\n');
  md.push('> 由 `node tools/sim_balance.js` 生成；直接调用游戏内 `incomePerSec / legionCost / legionTotalPower / factionWarNeed / factionPower`。\n');
  md.push('> 假设：每秒点 3 次噬口 + 科技点到当前阶段（`recalcFX` 基础态），不算法则/装备/魔将/空间建筑加成；军团按固定单价购买。\n');
  md.push('');
  md.push('## 结论速览\n');
  const stalls = rows.filter(r => r.secs > 3600 && r.stage >= 4);
  const easy = rows.filter(r => r.secs < 300);
  if (stalls.length) {
    md.push('- 出现「攒一支能吞并势力的军团要 1 小时以上」的阶段：');
    const seen = new Set();
    for (const r of stalls) {
      const k = r.stage + '-' + r.layer;
      if (seen.has(k)) continue; seen.add(k);
      md.push('  - 阶段 ' + r.stage + ' · 第 ' + (r.layer + 1) + ' 层：至少 ' + secText(r.secs) + '（吞噬 ' + r.dev + ' 个位面时）');
    }
  } else {
    md.push('- 所有扫描点的开战准备时间都小于 1 小时，没有硬卡点。');
  }
  md.push('- 早期（阶段 3~4、吞噬 < 25）通常 5 分钟内能凑齐第一支开战军团：' + (easy.length ? '是（' + easy.length + ' 个取样点）' : '否'));
  md.push('');
  md.push('## 阶段 × 进度 明细\n');
  md.push('| 阶段 | 层 | 吞位面 | 每秒收入 | 军团单价 | 单位战力 | 势力实力 | 最低开战门槛 | 需要军团数 | 攒钱时间 |');
  md.push('|---|---|---|---|---|---|---|---|---|---|');
  for (const r of rows) {
    md.push('| ' + r.stage + ' | ' + (r.layer + 1) + ' | ' + r.dev + ' | ' + fmt(r.inc) +
      ' | ' + fmt(r.cost) + ' | ' + fmt(r.perUnit) + ' | ' + r.power.toFixed(2) +
      ' | ' + fmt(r.minNeed) + ' | ' + fmt(r.armyNeeded) + ' | ' + secText(r.secs) + ' |');
  }
  md.push('');
  md.push('## 读法\n');
  md.push('- 「单位战力」= 1 支军团贡献的 `legionTotalPower`；战争门槛 = `factionWarNeed`（已含势力成长倍率）。');
  md.push('- 「需要军团数」= 最低门槛 ÷ (单位战力 × 战争系数)，向上取整；「攒钱时间」按当前层每秒收入估算。');
  md.push('- 若时间 > 1 小时且你不想等，说明该阶段需要先提升收入（换层/研究/法则）再去碰棋局，而不是继续堆军团。');
  const out = path.join(ROOT, 'docs', '数值节奏模拟-2026-11-30.md');
  fs.writeFileSync(out, md.join('\n'), 'utf8');
  console.log('已写入 ' + out);
  console.log('扫描点: ' + rows.length + ' / 卡点(>1h): ' + stalls.length);
  for (const r of rows.filter(x => x.dev === 50 && x.layer === 0)) {
    console.log('  阶段 ' + r.stage + '：收入 ' + fmt(r.inc) + '/s，单位战力 ' + fmt(r.perUnit) +
      '，开战需 ' + fmt(r.armyNeeded) + ' 支，' + secText(r.secs));
  }
})().catch(e => { console.error(e); process.exit(1); });

