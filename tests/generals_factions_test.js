/* 魔将系统 / 势力系统 · 运行时测试。
 * 覆盖：GEN_STYLES / GEN_TRAITS / S.generals 结构、招募池、晋升(genTick)、特质、
 *       装备、职务、忠诚/叛变、心结任务、关系、编队、内阁；
 *       FACTIONS / S.factions / factionAct / tickFactions / buildCabinet / S.cabinet；
 *       以及 sanitizeLoaded() 对两个系统的旧档清洗。
 * 用法：node tests\generals_factions_test.js
 * 依赖：jsdom（优先本机 node_modules，其次 Temp 下的测试环境）。
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const HTML = path.join(ROOT, '噬界者诸天纪10.html');

function loadJsdom() {
  try { return require('jsdom'); } catch (e) {}
  const fallback = process.env.JSDOM_DIR
    || 'C:/Users/Administrator/AppData/Local/Temp/trae-codemod/node_modules/jsdom';
  try { return require(fallback); } catch (e) {}
  console.error('找不到 jsdom，请先 npm i jsdom 或设置 JSDOM_DIR');
  process.exit(2);
}
const { JSDOM, VirtualConsole } = loadJsdom();

/* 外置脚本内联，避免 jsdom 版本差异 */
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const html = fs.readFileSync(HTML, 'utf8')
  .replace('<script src="data/balance.js" data-balance-src></script>', '<script>' + read('data/balance.js') + '</script>')
  .replace('<script src="data/explore_text.js"></script>', '<script>' + read('data/explore_text.js') + '</script>')
  .replace('<script src="data/events.js"></script>', '<script>' + read('data/events.js') + '</script>');

const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/i.test(String(e && e.message))) errors.push(e); });
vc.on('error', (...a) => errors.push(a.join(' ')));

const dom = new JSDOM(html, {
  url: 'http://127.0.0.1:8771/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc,
});
const win = dom.window;
const ev = code => win.eval(code);

let pass = 0, fail = 0;
const failures = [];
function assert(cond, msg) {
  if (cond) { pass++; console.log('ok  ' + msg); }
  else { fail++; failures.push(msg); console.error('FAIL ' + msg); }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const J = expr => {
  const v = ev(expr);
  if (typeof v === 'string') return JSON.parse(v);
  /* jsdom 的 eval 会直接把对象带回来：统一成 JSON 往返，保证和字符串路径行为一致 */
  return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
};
/* Node 侧直接读游戏数值（用于断言里现算期望值） */
const BAL = p => ev('BAL(' + JSON.stringify(String(p)) + ')');
const near = (a, b) => Math.abs(a - b) <= 1e-6;
const nearR = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
const eqs = (act, exp) => '(' + act + ' / 期望 ' + exp + ')';

function waitLoad() {
  return new Promise(resolve => {
    if (win.document.readyState === 'complete') return resolve();
    win.addEventListener('load', () => resolve());
    setTimeout(resolve, 4000);
  });
}

(async function main() {
  await waitLoad();
  await sleep(200);
  const t0 = Date.now();
  assert(ev('typeof S') === 'object', '主程序已启动（S 可访问）');
  assert(ev('typeof GEN_STYLES') === 'object' && ev('typeof FACTIONS') === 'object',
    '魔将/势力系统的全局定义已加载');

  /* ---------- 注入测试辅助（只改运行期状态，不改游戏源码） ---------- */
  ev(`
window.__genN = 0;
window.freshGF = function(){
  startNewRun();
  S.flags.storyV13 = true;                 /* 事件走"按默认选项静默结算"，不开卷宗卡片 */
  S.flags.act3Sys = {dao:1,events:1,fac:1,generals:1,god:1,hunts:1,legion:1,log:1,planes:1,realm:1,concept:1,sub:1,endgame:1,acad:1};
  S.flags.act1Done = true; S.flags.act1Line = 'dark';
  S.flags.act2 = true; S.flags.act2Line = 'dark'; S.flags.act2Done = true; S.flags.act2Ending = 'dark_take';
  S.flags.sysMigrated = true;
  S.flags.stage = 8; S.flags.stageClear = 8; S.flags.stageEnterAt = 0;
  S.t = 100000; S.layer = 2;
  S.res = [1e12,1e12,1e12,1e12]; S.totalEarned = [1e12,1e12,1e12,1e12];
  S.devoured = [10,10,10,10];
  S.legion = {count:0,tier:0,diet:'mid'};
  S.daohen = 0;
  S.freeTargets = [[],[],[],[]];
  S.pending = []; S.storyQ = []; S.evCd = 1e9; S.chains = {};
  S.gear = {}; S.generals = {}; S.pool = {list:[],refresh:0};
  S.teams = [{ids:[]},{ids:[]},{ids:[]}];
  S.factions = {}; S.cabinet = null;
  S.insights = {}; S.gearBag = [];
  try{ Modal.close(true); }catch(e){}
  recalcFX();
  return true;
};
/* 造一个可控魔将（不走随机：名称/系别/特质/忠诚/六维全部覆盖） */
window.genFix = function(over){
  var g = genGeneral(1);
  window.__genN++;
  g.id = 'gT' + window.__genN;
  g.name = '测试将' + window.__genN;
  g.style = 'sword'; g.rank = 0; g.exp = 0; g.loyal = 50; g.quality = 1;
  g.dims = {}; for(var i=0;i<SIX_DIM.length;i++) g.dims[SIX_DIM[i]] = 5;
  g.trait = GEN_TRAITS[1];                 /* 沉稳 */
  g.equip = {w:null,a:null,t:null}; g.relations = {}; g.storyLog = [];
  g.quest = {step:0,done:false,path:[]}; g.questReady = false; g.questActive = false;
  g.ult = false; g.bitter = false; g.betrayed = false; g.betrayPending = false;
  g.job = null; g.jobEvCd = 240; g.fromHost = false; g.persEv = null;
  if(over) for(var k in over) g[k] = over[k];
  S.generals[g.id] = g;
  return g;
};
/* 定点钉死 Math.random（只在同步回调内生效，finally 必还原） */
window.withRand = function(v, fn){
  var old = Math.random;
  Math.random = function(){ return v; };
  try { return fn(); } finally { Math.random = old; }
};
window.gainSum = function(){
  var s = 0; for(var k in S.insights) s += S.insights[k]; return s;
};
window.facSum = function(){
  var out = {}; for(var i=0;i<FACTIONS.length;i++) out[FACTIONS[i].id] = facState(FACTIONS[i].id).att; return out;
};
true;`);

  /* ================= A. 魔将 · 静态定义（结构 + 数值绑定） ================= */
  const A = J(`(function(){
    var out = {
      styleN: GEN_STYLE_KEYS.length, ranksBad: [], metaBad: [],
      traitN: GEN_TRAITS.length, traitBad: [], traitKeys: [],
      qualityBad: [], sixN: SIX_DIM.length, sixOk: true,
      gearN: GEAR.length, gearBad: [], slots: GEAR_SLOTS.map(function(s){return s.id;}),
      poolMax: POOL_MAX, poolMaxBal: BAL('legion.poolMax'), qualityDims: []
    };
    for(var i=0;i<GEN_STYLE_KEYS.length;i++){
      var k = GEN_STYLE_KEYS[i], st = GEN_STYLES[k];
      if(!Array.isArray(st.ranks) || st.ranks.length !== 9){ out.ranksBad.push(k); }
      else { for(var j=0;j<9;j++) if(typeof st.ranks[j] !== 'string' || !st.ranks[j]) out.ranksBad.push(k+'.'+j); }
      if(typeof st.name !== 'string' || !st.name) out.metaBad.push(k+'.name');
      if(typeof st.dao !== 'string' || !st.dao) out.metaBad.push(k+'.dao');
      if(typeof st.bonus !== 'string' || !st.bonus) out.metaBad.push(k+'.bonus');
      if(typeof st.color !== 'string' || !/^#/.test(st.color)) out.metaBad.push(k+'.color');
    }
    for(var t=0;t<GEN_TRAITS.length;t++){
      var tr = GEN_TRAITS[t]; out.traitKeys.push(tr.k);
      if(typeof tr.k !== 'string' || !tr.k) out.traitBad.push('k'+t);
      if(typeof tr.d !== 'string' || !tr.d) out.traitBad.push('d'+t);
      if(!(Math.abs(tr.loyalMod - BAL('legion.traits.'+t+'.loyalMod')) <= 1e-9)) out.traitBad.push('loyalMod'+t);
    }
    for(var q=1;q<=4;q++){
      out.qualityDims.push(GEN_QUALITY[q].dim);
      if(Math.abs(GEN_QUALITY[q].dim - BAL('legion.quality.'+q+'.dim')) > 1e-9) out.qualityBad.push(q+'.dim');
      if(typeof GEN_QUALITY[q].nm !== 'string' || !GEN_QUALITY[q].nm) out.qualityBad.push(q+'.nm');
    }
    for(var s=0;s<SIX_DIM.length;s++) if(typeof SIX_DIM[s] !== 'string' || !SIX_DIM[s]) out.sixOk = false;
    for(var gi=0;gi<GEAR.length;gi++){
      var it = GEAR[gi];
      if(['w','a','t'].indexOf(it.slot) < 0) out.gearBad.push(it.id+'.slot');
      if(it.id.charAt(0) !== it.slot) out.gearBad.push(it.id+'.prefix');
      if(!((it.atk||0)+(it.def||0)+(it.ins||0) > 0)) out.gearBad.push(it.id+'.stat');
      if(typeof it.q !== 'number' || it.q < 1) out.gearBad.push(it.id+'.q');
    }
    return out;
  })()`);
  assert(A.styleN === 8, 'GEN_STYLES 共 8 个体系，实际 ' + A.styleN);
  assert(A.ranksBad.length === 0, '8 个体系各有 9 个非空阶位名，异常 ' + JSON.stringify(A.ranksBad));
  assert(A.metaBad.length === 0, '体系名/道名/加成/配色齐全，异常 ' + JSON.stringify(A.metaBad));
  assert(A.traitN === 8, 'GEN_TRAITS 共 8 个特质，实际 ' + A.traitN);
  assert(A.traitBad.length === 0, '特质 k/d 非空且 loyalMod 与 balance 一致，异常 ' + JSON.stringify(A.traitBad));
  assert(new Set(A.traitKeys).size === 8, '8 个特质名称互不相同，实际唯一值 ' + new Set(A.traitKeys).size);
  assert(JSON.stringify(A.qualityDims) === JSON.stringify([4,6,9,12]),
    'GEN_QUALITY 四档基础六维上限为 [4,6,9,12]，实际 ' + JSON.stringify(A.qualityDims));
  assert(A.qualityBad.length === 0, '品质名非空且 dim 与 balance 一致，异常 ' + JSON.stringify(A.qualityBad));
  assert(A.sixN === 6 && A.sixOk, 'SIX_DIM 共 6 个非空维度名');
  assert(A.gearN === 12, '魔将装备池 GEAR 共 12 件，实际 ' + A.gearN);
  assert(A.gearBad.length === 0, '装备槽位/前缀/属性/q 自洽，异常 ' + JSON.stringify(A.gearBad));
  assert(JSON.stringify(A.slots) === JSON.stringify(['weapon','armor','token']),
    '穿越者装备槽为 weapon/armor/token（与魔将 w/a/t 不同池），实际 ' + JSON.stringify(A.slots));
  assert(A.poolMax === A.poolMaxBal && typeof A.poolMax === 'number',
    'POOL_MAX 与 BAL(legion.poolMax) 一致，' + eqs(A.poolMax, A.poolMaxBal));

  /* ================= B. 魔将 · genGeneral / genExpNeed / genCost 公式 ================= */
  ev('freshGF()');
  const B = J(`(function(){
    var m = Math.max(1, GEN_QUALITY[1].dim - BAL('legion.genGeneral.Q_dim_'));
    var a = genGeneral(1), a2 = genGeneral(1), b = genGeneral(4), c = genGeneral(2);
    var dimsOk = function(g, q){
      for(var d of SIX_DIM){
        var lo = Math.max(1, GEN_QUALITY[q].dim - BAL('legion.genGeneral.Q_dim_'));
        if(!(g.dims[d] >= lo && g.dims[d] <= GEN_QUALITY[q].dim)) return false;
      }
      return true;
    };
    return {
      id: a.id, rank: a.rank, exp: a.exp,
      step: a.quest.step, done: a.quest.done, pathArr: Array.isArray(a.quest.path),
      equip: a.equip,
      flags: [a.ult, a.bitter, a.betrayed, a.betrayPending, a.questReady, a.questActive],
      fromHost: a.fromHost, relN: Object.keys(a.relations).length, logN: a.storyLog.length,
      nameT1: GEN_NAMES_T1.indexOf(a.name) >= 0,
      nameT2: GEN_NAMES_T2.indexOf(c.name) >= 0,
      nameT3: GEN_NAMES_T3.indexOf(b.name) >= 0,
      dimsQ1: dimsOk(a,1) && dimsOk(a2,1), dimsQ4: dimsOk(b,4),
      loyalQ1: [a.loyal, a2.loyal],
      need: [genExpNeed({rank:0,quality:2}), genExpNeed({rank:0,quality:3}),
             genExpNeed({rank:0,quality:1}), genExpNeed({rank:0,quality:4}),
             genExpNeed({rank:5,quality:2})],
      cost: [genCost(1), genCost(2), genCost(3), genCost(4)]
    };
  })()`);
  assert(typeof B.id === 'string' && B.id.indexOf('g') === 0, 'genGeneral 的 id 以 g 开头，实际 ' + B.id);
  assert(B.rank === 0 && B.exp === 0, '新魔将 0 阶 0 经验，' + eqs(B.rank + '/' + B.exp, '0/0'));
  assert(B.step === 0 && B.done === false && B.pathArr === true, '心结任务初始 {step:0,done:false,path:[]}');
  assert(B.equip.w === null && B.equip.a === null && B.equip.t === null, '新魔将三个装备槽全为 null');
  assert(B.flags.every(x => x === false), '新魔将 ult/bitter/betrayed/betrayPending/questReady/questActive 全为 false');
  assert(B.fromHost === false && B.relN === 0 && B.logN === 0, '新魔将 fromHost=false、无关系、无履历');
  assert(B.nameT1 === true && B.nameT2 === true && B.nameT3 === true, '一/二/四品分别取 T1/T2/T3 名池');
  assert(B.dimsQ1 === true && B.dimsQ4 === true, '六维随机落在 [max(1,dim-3), dim] 区间（1 品与 4 品）');
  assert(B.loyalQ1.every(l => l >= 35 && l <= 60), '一阶新将忠诚落在 [35,60]，实际 ' + JSON.stringify(B.loyalQ1));
  const needExpect = [100, 70, 130, 130, 100 * Math.pow(2.2, 5)];
  assert(near(B.need[0], needExpect[0]) && near(B.need[1], needExpect[1]) &&
    near(B.need[2], needExpect[2]) && near(B.need[3], needExpect[3]),
    'genExpNeed 品级系数：2 品=' + needExpect[0] + ' 3 品=' + needExpect[1] +
    ' 1 品=' + needExpect[2] + ' 4 品=' + needExpect[3] + '，实际 ' + JSON.stringify(B.need.slice(0,4)));
  assert(nearR(B.need[4], needExpect[4]), 'genExpNeed 每阶 ×2.2（5 阶 = ' + needExpect[4].toFixed(4) + '），实际 ' + B.need[4]);
  /* 招募走的是「刷新池 + 招募候选」这条真实路径；
     summonGeneral()/genCost() 是没有 UI 入口的旧实现，这里不覆盖。 */

  /* ================= C. 招募池 / 招募 ================= */
  const R1 = J(`(function(){
    freshGF(); S.res[0]=1e12; refreshPool(true);
    return {n:S.pool.list.length, prices:S.pool.list.map(function(c){return c.price;}),
            qualities:S.pool.list.map(function(c){return c.quality;})};
  })()`);
  assert(R1.n === 3, '刷新招募池出 3 个候选，实际 ' + R1.n);
  assert(R1.qualities.every(function(q){return [1,2,3,4].indexOf(q)>=0;}) && R1.prices.every(function(p){return p>0;}),
    '每个候选都带合法品级与价格，实际 ' + JSON.stringify(R1.qualities));

  const R2 = J(`(function(){
    freshGF(); S.res[0]=1e12; refreshPool(true);
    var c=S.pool.list[0], n0=Object.keys(S.generals).length, r0=S.res[0];
    recruitPool(c.id);
    return {added:Object.keys(S.generals).length-n0, spent:r0-S.res[0], price:c.price, left:S.pool.list.length};
  })()`);
  assert(R2.added === 1 && R2.spent === R2.price && R2.left === 2,
    '招募 1 名：扣掉候选价、池里少一个，实际 ' + eqs(R2.spent, R2.price));

  const R3 = J(`(function(){
    freshGF(); S.res[0]=1e12; refreshPool(true);
    var c=S.pool.list[0]; S.res[0]=0;
    var n0=Object.keys(S.generals).length; recruitPool(c.id);
    return {added:Object.keys(S.generals).length-n0, left:S.pool.list.length};
  })()`);
  assert(R3.added === 0 && R3.left === 3, '资源不足时不招募、候选保留');

  const R4 = J(`(function(){
    freshGF(); S.res[0]=1e12; refreshPool(true);
    var c=S.pool.list[0]; S.generals={};
    for(var i=0;i<POOL_MAX;i++){var g=genGeneral(1);S.generals[g.id]=g;}
    var n0=Object.keys(S.generals).length; recruitPool(c.id);
    return {full:n0===POOL_MAX, added:Object.keys(S.generals).length-n0};
  })()`);
  assert(R4.full === true && R4.added === 0, '魔将数量达到 POOL_MAX 后无法再招募');

  const C3 = J(`(function(){
    freshGF(); S.res[0] = 0;
    summonGeneral(2);
    return {n: Object.keys(S.generals).length, res: S.res[0]};
  })()`);
  assert(C3.n === 0 && C3.res === 0, '资源不足时 summonGeneral 不产生魔将');

  const C4 = J(`(function(){
    freshGF(); S.res[0] = 1e9;
    refreshPool(true);
    var l1 = S.pool.list.slice(), afterFree = S.res[0];
    var valid = l1.length === 3 && l1.every(function(c){
      return c && c.id && GEN_STYLES[c.style] &&
        RARITY.some(function(R){ return R.q === c.quality && Math.abs(R.price - c.price) <= 1e-9; });
    });
    refreshPool(false); var diff1 = 1e9 - S.res[0], ref1 = S.pool.refresh;
    refreshPool(false); var diff2 = (1e9 - S.res[0]) - diff1, ref2 = S.pool.refresh;
    return {len: l1.length, valid: valid, freeSpent: afterFree - 1e9,
      diff1: diff1, ref1: ref1, diff2: diff2, ref2: ref2,
      expectSecond: Math.round(BAL('legion.refreshPool.operand_v2') *
        (BAL('legion.refreshPool.S_layer_') + S.layer) *
        (BAL('legion.refreshPool.S_pool_refresh_') + 1))};
  })()`);
  assert(C4.len === 3 && C4.valid === true, 'refreshPool 免费刷新出 3 名合法候选（品质/价格取自 RARITY）');
  assert(C4.freeSpent === 0, '免费刷新不扣资源，实际扣 ' + C4.freeSpent);
  assert(C4.diff1 === 0 && C4.ref1 === 1, '首次刷新 refresh 计数 +1（当前版本首刷代价 0），' + eqs(C4.diff1 + '/' + C4.ref1, '0/1'));
  assert(C4.diff2 === C4.expectSecond && C4.ref2 === 2,
    '第二次刷新按 600×(1+layer)×(1+refresh) 收费，' + eqs(C4.diff2, C4.expectSecond));

  const C5 = J(`(function(){
    freshGF(); S.res[0] = 1e9;
    var tr = GEN_TRAITS[2];
    var dims = {}; SIX_DIM.forEach(function(k){ dims[k] = 7; });
    var cand = {id:'c1', name:'候选甲', style:'blade', quality:3, dims:dims, trait:tr, price:5000};
    S.pool.list = [cand];
    var r0 = S.res[0], n0 = Object.keys(S.generals).length;
    recruitPool('c1');
    var g = Object.values(S.generals)[0];
    var overridden = !!g && g.name === '候选甲' && g.style === 'blade' && g.quality === 3 &&
      g.trait === tr && SIX_DIM.every(function(k){ return g.dims[k] === 7; });
    var out = {spent: r0 - S.res[0], expect: 5000, n: Object.keys(S.generals).length - n0,
      listLen: S.pool.list.length, override: overridden};
    freshGF(); S.res[0] = 10;
    S.pool.list = [Object.assign({}, cand, {id:'c2'})];
    recruitPool('c2');
    out.failCount = Object.keys(S.generals).length; out.failList = S.pool.list.length;
    freshGF(); S.res[0] = 1e9;
    for(var i=0;i<POOL_MAX;i++) genFix({});
    S.pool.list = [Object.assign({}, cand, {id:'c3'})];
    recruitPool('c3');
    out.fullCount = Object.keys(S.generals).length; out.fullList = S.pool.list.length;
    out.fullRes = S.res[0];
    freshGF(); S.res[0] = 1e9;
    S.pool.list = [Object.assign({}, cand, {id:'c4'})];
    recruitPool('nope');
    out.unknownList = S.pool.list.length; out.unknownRes = S.res[0];
    return out;
  })()`);
  assert(C5.spent === C5.expect && C5.n === 1, 'recruitPool 扣候选价并新增 1 将，' + eqs(C5.spent, C5.expect));
  assert(C5.listLen === 0 && C5.override === true, '招募后候选移除，且名称/系别/品质/特质/六维沿用候选');
  assert(C5.failCount === 0 && C5.failList === 1, '资源不足时招募失败且候选保留');
  assert(C5.fullCount === 12 && C5.fullList === 1 && C5.fullRes === 1e9,
    '魔将达到 POOL_MAX 后拒绝招募，实际 ' + C5.fullCount + ' 将');
  assert(C5.unknownList === 1 && C5.unknownRes === 1e9, '未知候选 id 时 recruitPool 无副作用');

  /* ================= D. 培养：教诲 / 赐宝 / 晋升 / 忠诚漂移 ================= */
  const D1 = J(`(function(){
    freshGF();
    var g = genFix({rank:2, exp:0, loyal:50, quality:1});
    var cost = Math.round(BAL('legion.teachGeneral.operand') *
      Math.pow(BAL('legion.teachGeneral.powArg1'), 2) *
      (S.layer + BAL('legion.teachGeneral.S_layer_')));
    var need = genExpNeed(g), r0 = S.res[0];
    teachGeneral(g.id);
    var out = {spent: r0 - S.res[0], expect: cost,
      exp: g.exp, expExpect: need * BAL('legion.teachGeneral.operand_v2'),
      loyal: g.loyal, loyalExpect: 50 + BAL('legion.teachGeneral.g_loyal_')};
    S.res[0] = 0;
    var e2 = g.exp, l2 = g.loyal;
    teachGeneral(g.id);
    out.noChange = (g.exp === e2 && g.loyal === l2 && S.res[0] === 0);
    return out;
  })()`);
  assert(D1.spent === D1.expect, 'teachGeneral 花费 = 800×2.5^rank×(layer+1)，' + eqs(D1.spent, D1.expect));
  assert(nearR(D1.exp, D1.expExpect), '教诲给 0.35×当前阶所需经验，' + eqs(D1.exp, D1.expExpect));
  assert(D1.loyal === D1.loyalExpect, '教诲忠诚 +4（50→54），实际 ' + D1.loyal);
  assert(D1.noChange === true, '资源不足时教诲不改变经验/忠诚');

  const D2 = J(`(function(){
    freshGF();
    var sum = function(g){ var s = 0; SIX_DIM.forEach(function(k){ s += g.dims[k]; }); return s; };
    var g = genFix({rank:1, loyal:50, trait:GEN_TRAITS[0]});   /* 骄傲 → 赐宝 +8 */
    var s0 = sum(g), cost = Math.round(BAL('legion.giftGeneral.operand') *
      Math.pow(BAL('legion.giftGeneral.powArg1'), 1) *
      (S.layer + BAL('legion.giftGeneral.S_layer_')));
    var r0 = S.res[0];
    giftGeneral(g.id);
    var out = {spent: r0 - S.res[0], expect: cost,
      loyalDelta: g.loyal - 50, loyalExpect: BAL('legion.giftGeneral.value'),
      dimsDelta: sum(g) - s0, dimsExpect: BAL('legion.giftGeneral.g_dims_dk_')};
    freshGF();
    var h = genFix({rank:1, loyal:50, trait:GEN_TRAITS[2]});   /* 非骄傲 → +5 */
    giftGeneral(h.id);
    out.plainDelta = h.loyal - 50; out.plainExpect = BAL('legion.giftGeneral.value_v2');
    freshGF();
    var k = genFix({rank:1, loyal:50}); S.res[0] = 1;
    var s1 = sum(k);
    giftGeneral(k.id);
    out.failLoyal = k.loyal; out.failDims = sum(k) - s1; out.failRes = S.res[0];
    return out;
  })()`);
  assert(D2.spent === D2.expect, 'giftGeneral 花费 = 5000×3^rank×(layer+1)，' + eqs(D2.spent, D2.expect));
  assert(D2.loyalDelta === D2.loyalExpect, '骄傲特质赐宝忠诚 +8，实际 +' + D2.loyalDelta);
  assert(near(D2.dimsDelta, D2.dimsExpect), '赐宝随机六维 +1，实际 +' + D2.dimsDelta);
  assert(D2.plainDelta === D2.plainExpect, '非骄傲特质赐宝忠诚 +5，实际 +' + D2.plainDelta);
  assert(D2.failLoyal === 50 && D2.failDims === 0 && D2.failRes === 1, '资源不足时赐宝不改变忠诚/六维/资源');

  const D3 = J(`(function(){
    freshGF();
    var g = genFix({rank:0, exp:0, loyal:50, job:null, jobEvCd:240});
    var total = 0, probe = {rank:0, quality:1};
    for(var r=0;r<8;r++){ total += genExpNeed(probe); probe.rank = r + 1; }
    g.exp = total + 123;
    genTick(0);
    var out = {rank:g.rank, exp:g.exp, left:123, ready:g.questReady,
      loyal:g.loyal, loyalExpect:50 + 8 * BAL('legion.genTick.g_loyal_')};
    g.exp = 1e15; genTick(0);
    out.capRank = g.rank; out.capExp = g.exp;
    return out;
  })()`);
  assert(D3.rank === 8 && D3.exp === D3.left, '经验足够时 genTick 连升到 8 阶并保留余量，' + eqs(D3.rank + '/' + D3.exp, '8/' + D3.left));
  assert(D3.loyal === D3.loyalExpect, '每次晋升忠诚 +3（50→74），实际 ' + D3.loyal);
  assert(D3.ready === true, '8 阶且心结 step=0 时 genTick 置 questReady=true');
  assert(D3.capRank === 8 && D3.capExp === 1e15, '阶位封顶 8，溢出经验不再扣除');

  const D4 = J(`(function(){
    freshGF();
    var out = {};
    var mk = function(job){
      var g = genFix({rank:0, exp:0, loyal:50, job:job, jobEvCd:9999});
      genTick(10);
      return g.exp;
    };
    out.commander = mk('commander'); out.academy = mk('academy');
    out.messenger = mk('messenger'); out.cabinet = mk('cabinet');
    out.rates = {commander: BAL('legion.genTick.operand') * 10,
                 academy: BAL('legion.genTick.operand_v2') * 10,
                 messenger: BAL('legion.genTick.operand_v3') * 10,
                 cabinet: BAL('legion.genTick.operand_v4') * 10};
    return out;
  })()`);
  assert(near(D4.commander, D4.rates.commander) && near(D4.academy, D4.rates.academy) &&
    near(D4.messenger, D4.rates.messenger) && near(D4.cabinet, D4.rates.cabinet),
    '四个职务的 genTick 经验速率 0.8/0.5/0.6/0.3 每秒，实际 ' + JSON.stringify(D4));

  const D5 = J(`(function(){
    freshGF();
    var out = {};
    var g = genFix({rank:0, exp:0, loyal:100, trait:GEN_TRAITS[4], job:null});  /* 狡诈 -2 */
    genTick(1000); out.down = g.loyal;
    freshGF();
    var h = genFix({rank:0, exp:0, loyal:0, trait:GEN_TRAITS[0], job:null});    /* 骄傲 -1 */
    genTick(10000); out.up = h.loyal;
    freshGF();
    var k = genFix({rank:0, exp:0, loyal:100, trait:GEN_TRAITS[4], job:null});
    var oldLock = FX.loyalLock; FX.loyalLock = true;
    genTick(1000); FX.loyalLock = oldLock;
    out.lock = k.loyal;
    freshGF();
    var m = genFix({rank:0, exp:0, loyal:40, trait:GEN_TRAITS[1], job:null});    /* 沉稳 +1 */
    genTick(100);
    out.formula = m.loyal;
    out.formulaExpect = 40 + ((50-40) * BAL('legion.genTick.operand_v5') * 100 +
      100 * BAL('legion.genTick.operand_v6') * BAL('legion.traits.1.loyalMod'));
    return out;
  })()`);
  assert(D5.down === 0, '低忠诚 + 负特质漂移会夹到 0，实际 ' + D5.down);
  assert(D5.up === 100, '高忠诚 + 正特质漂移会夹到 100，实际 ' + D5.up);
  assert(D5.lock === 100, 'FX.loyalLock 时负向漂移被抹平（忠诚不降）');
  assert(nearR(D5.formula, D5.formulaExpect), '忠诚漂移 = (50-loyal)×0.003×dt + dt×0.05×trait.loyalMod，' + eqs(D5.formula, D5.formulaExpect));

  /* ================= E. 装备 / 技能 / 职务加成 ================= */
  const E1 = J(`(function(){
    freshGF(); var out = {};
    var g = genFix({});
    equipGear(g.id, 'w1'); out.empty = g.equip.w;
    S.gear = {w1:2, a1:1};
    equipGear(g.id, 'w1');
    out.w1 = g.equip.w; out.bagW1 = S.gear.w1;
    out.atk = gearBonus().atk;
    out.atkExpect = BAL('legion.gearBonus.atk') + BAL('legion.gear.w1.atk');
    S.gear.w2 = 1;
    equipGear(g.id, 'w2');
    out.w2 = g.equip.w; out.bagW1Back = S.gear.w1; out.bagW2After = S.gear.w2;
    out.atk2 = gearBonus().atk;
    out.atk2Expect = BAL('legion.gearBonus.atk') + BAL('legion.gear.w2.atk');
    unequipGear(g.id, 'w');
    out.unslot = g.equip.w; out.bagW2Back = S.gear.w2;
    unequipGear(g.id, 'zz'); out.badSlotW = g.equip.w;
    equipGear(g.id, 'nope'); out.badGear = (g.equip.w === null);
    var gb = gearBonus();
    out.def = gb.def; out.ins = gb.ins;
    return out;
  })()`);
  assert(E1.empty === null, '背包无该装备时 equipGear 不生效');
  assert(E1.w1 === 'w1' && E1.bagW1 === 1, '装备成功：槽位写入且背包 -1');
  assert(near(E1.atk, E1.atkExpect), 'gearBonus().atk 计入武器攻击，' + eqs(E1.atk, E1.atkExpect));
  assert(E1.w2 === 'w2' && E1.bagW1Back === 2 && E1.bagW2After === undefined,
    '换装：旧武器回背包(+1)、新武器消耗光后从背包移除');
  assert(near(E1.atk2, E1.atk2Expect), '换装后 atk 按新武器重算，' + eqs(E1.atk2, E1.atk2Expect));
  assert(E1.unslot === null && E1.bagW2Back === 1, 'unequipGear 清空槽位并返还背包');
  assert(E1.badSlotW === null && E1.badGear === true, '非法槽位/不存在装备 id 均无副作用');
  const E1b = J(`(function(){
    return {def: gearBonus().def, ins: gearBonus().ins,
            baseDef: BAL('legion.gearBonus.def'), baseIns: BAL('legion.gearBonus.ins')};
  })()`);
  assert(E1b.def === E1b.baseDef && E1b.ins === E1b.baseIns,
    '未装备护具/信物时 gearBonus 的 def/ins 等于基础值，' + eqs(E1b.def + '/' + E1b.ins, E1b.baseDef + '/' + E1b.baseIns));

  const E2 = J(`(function(){
    freshGF(); var out = {};
    var g = genFix({rank:3, style:'sword', loyal:50});
    out.r3 = skillBonus().huntRate;
    out.r3Expect = BAL('legion.skillBonus.huntRate') + BAL('legion.styleSkills.sword.3.fx.huntRate');
    g.rank = 9; g.loyal = 50; g.ult = false;
    var s9a = skillBonus();
    out.noUltReward = s9a.huntReward;
    out.noUltExpect = BAL('legion.skillBonus.huntReward');
    out.noUltLegion = s9a.legionPow;
    out.noUltLegionExpect = BAL('legion.skillBonus.legionPow') + BAL('legion.styleSkills.sword.6.fx.legionPow');
    g.loyal = 90;
    var s9b = skillBonus();
    out.ultReward = s9b.huntReward;
    out.ultRewardExpect = out.noUltExpect + BAL('legion.styleSkills.sword.9.fx.huntReward');
    g.betrayed = true;
    out.betrayReward = skillBonus().huntReward;
    return out;
  })()`);
  assert(near(E2.r3, E2.r3Expect), '3 阶解锁本系第一技能(huntRate+5%)，' + eqs(E2.r3, E2.r3Expect));
  assert(near(E2.noUltLegion, E2.noUltLegionExpect), '6 阶解锁第二技能(legionPow+10%)，' + eqs(E2.noUltLegion, E2.noUltLegionExpect));
  assert(near(E2.noUltReward, E2.noUltExpect), '9 阶大招需 ult 或忠诚≥90：50 忠诚时不给第三技能');
  assert(near(E2.ultReward, E2.ultRewardExpect), '忠诚 90 时解锁九阶大招(huntReward+25%)，' + eqs(E2.ultReward, E2.ultRewardExpect));
  assert(near(E2.betrayReward, E2.noUltExpect), 'betrayed 的魔将不再提供任何技能加成');

  const E3 = J(`(function(){
    freshGF(); var out = {};
    var g = genFix({});
    out.base = generalLegionBonus();
    out.baseExpect = BAL('legion.generalLegionBonus.operand_v2') + BAL('legion.generalLegionBonus.b');
    assignJob(g.id, 'commander');
    out.job = g.job;
    out.cdOk = (g.jobEvCd >= BAL('legion.assignJob.min') && g.jobEvCd <= BAL('legion.assignJob.max'));
    g.jobEvCd = 7;
    assignJob(g.id, 'commander');
    out.sameCd = g.jobEvCd;
    g.rank = 3; g.dims[TXT('generallegionbonus.generalLegionBonus')] = 5;
    out.commander = generalLegionBonus();
    out.commanderExpect = BAL('legion.generalLegionBonus.operand_v2') + BAL('legion.generalLegionBonus.b') +
      3 * BAL('legion.generalLegionBonus.g_rank_') *
      (BAL('legion.generalLegionBonus.operand') + 5 * BAL('legion.generalLegionBonus.g_dims_'));
    S.flags.academySlots = true;
    out.speedNoJob = researchSpeed();
    g.job = 'academy';
    out.speedAcademy = researchSpeed();
    out.academyExpect = BAL('legacy.researchSpeed.s') + BAL('legacy.researchSpeed.bonus') +
      3 * BAL('legacy.researchSpeed.g_rank_') *
      (BAL('legacy.researchSpeed.operand') + 5 * BAL('legacy.researchSpeed.g_dims_'));
    S.flags.academySlots = false;
    out.speedFlagsOff = researchSpeed();
    return out;
  })()`);
  assert(near(E3.base, E3.baseExpect), '无统领时 generalLegionBonus = 1，' + eqs(E3.base, E3.baseExpect));
  assert(E3.job === 'commander' && E3.cdOk === true, 'assignJob 设置职务并把岗位事件 CD 重置到 [120,300]');
  assert(E3.sameCd === 7, '重复指派同一职务时不重置岗位 CD，实际 CD=' + E3.sameCd);
  assert(near(E3.commander, E3.commanderExpect), '统领加成 = rank×0.12×(1+武力×0.04) 叠加到 1，' + eqs(E3.commander, E3.commanderExpect));
  assert(near(E3.speedNoJob, BAL('legacy.researchSpeed.s')), '研究院未启用时 researchSpeed 不额外加成');
  assert(near(E3.speedAcademy, E3.academyExpect), '研究院士加成 = rank×0.06×(1+悟性×0.05)，' + eqs(E3.speedAcademy, E3.academyExpect));
  assert(near(E3.speedFlagsOff, BAL('legacy.researchSpeed.s')), 'academySlots=false 时研究院士加成不生效');

  /* ================= F. 心结任务 / 叛变 状态机 ================= */
  const F1 = J(`(function(){
    freshGF(); var out = {};
    var g = genFix({rank:2, loyal:80, questReady:false, questActive:false});
    var pend = S.pending.length;
    startGeneralQuest(g.id);
    out.guard = (g.questActive === false && g.quest.step === 0 && S.pending.length === pend);
    g.questReady = true;
    startGeneralQuest(g.id);
    out.step = g.quest.step; out.path = g.quest.path.slice();
    out.active = g.questActive; out.ready = g.questReady;
    out.loyal = g.loyal;
    out.loyalExpect = 80 - BAL('legion.generalQuestResolve.g_loyal_');
    out.exp = g.exp;
    out.expExpect = genExpNeed(g) * BAL('legion.generalQuestResolve.operand');
    var g2 = genFix({rank:2, loyal:50});
    generalQuestResolve(g2.id, 'soft');
    out.softLoyal = g2.loyal;
    out.softExpect = 50 + BAL('legion.generalQuestResolve.g_loyal__v2');
    var g3 = genFix({rank:2, loyal:50});
    var dk = TXT('generalquestresolve.generalQuestResolve_v3'), d0 = g3.dims[dk];
    generalQuestResolve(g3.id, 'solve');
    out.solveLoyal = g3.loyal;
    out.solveExpect = 50 + BAL('legion.generalQuestResolve.g_loyal__v3');
    out.solveDim = g3.dims[dk] - d0;
    out.solveDimExpect = BAL('legion.generalQuestResolve.g_dims_');
    var g4 = genFix({rank:2, loyal:3});
    generalQuestResolve(g4.id, 'hard');
    out.hardFloor = g4.loyal;
    var g5 = genFix({rank:2, loyal:90});
    g5.quest = {step:2, done:false, path:[]};
    generalQuestResolve(g5.id, 'hard');
    out.doneUlt = g5.ult; out.doneLoyal = g5.loyal; out.doneDone = g5.quest.done;
    var g6 = genFix({rank:2, loyal:66});
    g6.quest = {step:2, done:false, path:[]};
    generalQuestResolve(g6.id, 'hard');
    out.bitter = g6.bitter; out.bitterUlt = g6.ult; out.bitterDone = g6.quest.done;
    return out;
  })()`);
  assert(F1.guard === true, 'questReady=false 时 startGeneralQuest 不启动任务');
  assert(F1.step === 1 && F1.path.length === 1 && F1.path[0] === 'hard',
    'questReady=true 时开任务并静默结算默认(硬扛)选项，path=' + JSON.stringify(F1.path));
  assert(F1.active === false && F1.ready === false, '心结结算后 questActive/questReady 复位为 false');
  assert(F1.loyal === F1.loyalExpect, '硬扛代价：忠诚 -8（80→72），实际 ' + F1.loyal);
  assert(nearR(F1.exp, F1.expExpect), '硬扛收益：经验 + 0.5×本阶所需，' + eqs(F1.exp, F1.expExpect));
  assert(F1.softLoyal === F1.softExpect, '软语相劝：忠诚 +12，' + eqs(F1.softLoyal, F1.softExpect));
  assert(F1.solveLoyal === F1.solveExpect && near(F1.solveDim, F1.solveDimExpect),
    '倾力化解：忠诚 +20 且心性 +1，实际 ' + F1.solveLoyal + '/' + F1.solveDim);
  assert(F1.hardFloor === 0, '忠诚 3 时硬扛夹到下限 0，实际 ' + F1.hardFloor);
  assert(F1.doneDone === true && F1.doneUlt === true && F1.doneLoyal === 100,
    '第三步且忠诚≥65：心结解开 → done/ult/忠诚100');
  assert(F1.bitterDone === true && F1.bitter === true && F1.bitterUlt === false,
    '第三步但忠诚<65：心结未解 → bitter=true 且不授予大招');

  const F2 = J(`(function(){
    freshGF(); var out = {};
    var g = genFix({rank:0, loyal:50, betrayPending:true});
    S.res[S.layer] = 1000; S.legion.count = 0; S.daohen = 0;
    triggerEvent('general_betray', {gid:g.id});
    out.kept = !!S.generals[g.id];
    out.loyal = g.loyal;
    out.loyalExpect = BAL('story.events.general_betray.choices.0.act.g_loyal');
    out.pendingFlag = g.betrayPending;
    out.res = S.res[S.layer];
    out.resExpect = 1000 - 1000 * BAL('story.events.general_betray.choices.0.act.S_res_S_layer_');
    freshGF();
    var h = genFix({rank:0, loyal:50, style:'sword'});
    S.legion.count = 0; S.daohen = 1e6;
    var i0 = gainSum();
    triggerEvent('general_betray', {gid:h.id});
    out.winGone = !S.generals[h.id];
    out.winInsight = gainSum() - i0;
    out.winInsightExpect = BAL('story.events.general_betray.choices.0.act.gainInsightArg2');
    freshGF();
    var k = genFix({rank:0, loyal:40, betrayPending:true, bitter:true});
    S.res[S.layer] = 1000;
    EV['general_betray'].choices[2].act({g:k});
    out.calmRes = S.res[S.layer];
    out.calmResExpect = 1000 * BAL('story.events.general_betray.choices.2.act.S_res_S_layer');
    out.calmLoyal = k.loyal;
    out.calmLoyalExpect = 40 + BAL('story.events.general_betray.choices.2.act.c_g_loyal_');
    out.calmFlag = k.betrayPending; out.calmBitter = k.bitter;
    freshGF();
    var m = genFix({rank:0, loyal:50});
    var o = genFix({rank:0, loyal:60});
    o.relations[m.id] = '挚友';
    EV['general_betray'].choices[1].act({g:m});
    out.exileGone = !S.generals[m.id];
    out.exileOther = o.loyal;
    out.exileExpect = 60 - BAL('story.events.general_betray.choices.1.act.o_loyal_');
    return out;
  })()`);
  assert(F2.kept === true, '镇压失败时魔将不会离队');
  assert(F2.loyal === F2.loyalExpect && F2.pendingFlag === false,
    '镇压失败：忠诚压到 35 且 betrayPending 复位，' + eqs(F2.loyal, F2.loyalExpect));
  assert(nearR(F2.res, F2.resExpect), '镇压失败损失 12% 本层资源，' + eqs(F2.res, F2.resExpect));
  assert(F2.winGone === true, '镇压成功时该魔将被处决(移出 S.generals)');
  assert(near(F2.winInsight, F2.winInsightExpect), '镇压成功获得道悟，实际 +' + F2.winInsight);
  assert(nearR(F2.calmRes, F2.calmResExpect) && F2.calmFlag === false && F2.calmBitter === false,
    '安抚选项：资源 ×0.85、背叛标记与 bitter 清零');
  assert(F2.calmLoyal === F2.calmLoyalExpect, '安抚选项：忠诚 +30，' + eqs(F2.calmLoyal, F2.calmLoyalExpect));
  assert(F2.exileGone === true && F2.exileOther === F2.exileExpect,
    '放逐选项：目标离队且关系者忠诚 -5，' + eqs(F2.exileOther, F2.exileExpect));

  /* ================= G. 关系统 / 放逐 / 吞噬 / 编队 / 内阁 ================= */
  const G1 = J(`(function(){
    freshGF(); var out = {};
    var a = genFix({rank:1, loyal:50}), b = genFix({rank:1, loyal:80});
    b.relations[a.id] = '挚友'; a.relations[b.id] = '挚友';
    a.equip.w = 'w1';
    fireGeneral(a.id);
    out.fired = !S.generals[a.id];
    out.otherLoyal = b.loyal;
    out.otherExpect = 80 - BAL('legion.fireGeneral.o_loyal_');
    out.gearBack = S.gear.w1;
    freshGF();
    var c = genFix({rank:3, loyal:50});
    S.res[S.layer] = 1000;
    devourGeneral(c.id);
    out.lowKept = !!S.generals[c.id]; out.lowRes = S.res[S.layer];
    freshGF();
    var d = genFix({rank:4, loyal:50, style:'blade'});
    var e = genFix({rank:1, loyal:80});
    var i0 = gainSum(), r0 = S.res[S.layer];
    var expectGain = Math.round(genExpNeed(d) * 4 * BAL('legion.devourGeneral.operand'));
    devourGeneral(d.id);
    out.devGone = !S.generals[d.id];
    out.devGain = S.res[S.layer] - r0; out.devGainExpect = expectGain;
    out.devInsight = gainSum() - i0;
    out.devInsightExpect = Math.ceil(4 / BAL('legion.devourGeneral.g_rank__v2'));
    out.devOther = e.loyal;
    out.devOtherExpect = 80 - BAL('legion.devourGeneral.o_loyal_');
    out.devCount = S.flags.devourGenerals;
    out.devCountExpect = BAL('legion.devourGeneral.operand_v2');
    freshGF();
    var f = genFix({rank:8, loyal:50, style:'magic'});
    var i1 = gainSum();
    devourGeneral(f.id);
    out.daoFlag = !!S.flags.daoHeld_magic;
    out.daoInsight = gainSum() - i1;
    out.daoInsightExpect = Math.ceil(8 / BAL('legion.devourGeneral.g_rank__v2'));
    freshGF();
    var h = genFix({rank:4, style:'sword'});
    var jj = genFix({rank:1, loyal:80});
    var oldLock = FX.loyalLock; FX.loyalLock = true;
    devourGeneral(h.id); FX.loyalLock = oldLock;
    out.lockLoyal = jj.loyal;
    return out;
  })()`);
  assert(G1.fired === true && G1.gearBack === 1, 'fireGeneral 移除魔将并归还其装备');
  assert(G1.otherLoyal === G1.otherExpect, '放逐会让关系者忠诚 -3，' + eqs(G1.otherLoyal, G1.otherExpect));
  assert(G1.lowKept === true && G1.lowRes === 1000, '吞噬 4 阶以下魔将无效（不扣资源也不移除）');
  assert(G1.devGone === true && near(G1.devGain, G1.devGainExpect),
    '吞噬 4 阶魔将获得 0.5×所需×阶数 资源，' + eqs(G1.devGain, G1.devGainExpect));
  assert(near(G1.devInsight, G1.devInsightExpect), '吞噬给 ceil(rank/2) 点道悟，实际 +' + G1.devInsight);
  assert(G1.devOther === G1.devOtherExpect, '吞噬让其余魔将忠诚 -15，' + eqs(G1.devOther, G1.devOtherExpect));
  assert(G1.devCount === G1.devCountExpect, '吞噬计数 flags.devourGenerals +1');
  assert(G1.daoFlag === true && near(G1.daoInsight, G1.daoInsightExpect),
    '吞噬 8 阶魔将掌握该道权柄 daoHeld_<style> 并给 4 点道悟');
  assert(G1.lockLoyal === 80, 'FX.loyalLock 时吞噬不扣其余魔将忠诚');

  const G2 = J(`(function(){
    freshGF(); var out = {};
    var base = teamBonus();
    out.base = [base.convert, base.hunt, base.legion];
    var g1 = genFix({style:'sword'}), g2 = genFix({style:'sword'}), g3 = genFix({style:'sword'}), g4 = genFix({style:'blade'});
    teamAdd(0, g1.id); teamAdd(0, g2.id); teamAdd(0, g3.id);
    var same = teamBonus();
    out.same = [same.convert, same.hunt];
    teamAdd(0, g4.id);
    out.rejectLen = S.teams[0].ids.length;
    out.rejected = S.teams[0].ids.indexOf(g4.id) < 0;
    teamAdd(1, g1.id);
    out.movedFrom = S.teams[0].ids.indexOf(g1.id) < 0;
    out.movedTo = S.teams[1].ids.indexOf(g1.id) >= 0;
    var h1 = genFix({style:'sword'}), h2 = genFix({style:'blade'}), h3 = genFix({style:'magic'});
    S.teams = [{ids:[]},{ids:[]},{ids:[]}];
    teamAdd(2, h1.id); teamAdd(2, h2.id); teamAdd(2, h3.id);
    var mix = teamBonus();
    out.mix = [mix.convert, mix.hunt];
    teamRemove(2, h1.id);
    out.removeLen = S.teams[2].ids.length;
    out.removeGone = S.teams[2].ids.indexOf(h1.id) < 0;
    out.convBase = BAL('legion.teamBonus.out_convert');
    out.convSame = BAL('legion.teamBonus.out_convert_v2');
    out.huntMix = BAL('legion.teamBonus.out_hunt');
    return out;
  })()`);
  assert(JSON.stringify(G2.base) === JSON.stringify([0,0,0]), '空编队 teamBonus 全为 0');
  assert(near(G2.same[0], G2.convBase + G2.convSame) && near(G2.same[1], 0),
    '三人同系编队：convert 额外 +0.1 且无 hunt，实际 ' + JSON.stringify(G2.same));
  assert(G2.rejectLen === 3 && G2.rejected === true, '编队上限 3 人，第 4 人被拒绝');
  assert(G2.movedFrom === true && G2.movedTo === true, 'teamAdd 会把魔将从旧队移到新队');
  assert(near(G2.mix[0], G2.convBase) && near(G2.mix[1], G2.huntMix),
    '三人三系编队：hunt +0.1 且无同系额外 convert，实际 ' + JSON.stringify(G2.mix));
  assert(G2.removeLen === 2 && G2.removeGone === true, 'teamRemove 把魔将从编队移出');

  const G3 = J(`(function(){
    freshGF(); var out = {};
    S.res[0] = 0; buildCabinet(); out.noRes = S.cabinet;
    S.res[0] = BAL('legacy.buildCabinet.cost');
    buildCabinet();
    out.built = S.cabinet && {chief:S.cabinet.chief, auto:S.cabinet.auto};
    out.spent = BAL('legacy.buildCabinet.cost') - S.res[0];
    var again = S.res[0]; buildCabinet(); out.noDouble = (S.res[0] === again);
    setChief('nope'); out.badChief = S.cabinet.chief;
    var g = genFix({job:null});
    setChief(g.id);
    out.chief = S.cabinet.chief; out.job = g.job;
    var it = {choices:[{},{},{},{}]};
    S.cabinet.chief = null; out.noChief = cabinetAutoChoice(it);
    var mk = function(tr){ S.cabinet.chief = g.id; g.trait = tr; return cabinetAutoChoice(it); };
    out.calm = mk(GEN_TRAITS[1]);      /* 沉稳 → 1 */
    out.crazy = mk(GEN_TRAITS[2]);     /* 疯狂 → n-1 */
    out.cunning = mk(GEN_TRAITS[4]);   /* 狡诈 → n-1 */
    out.loyalT = mk(GEN_TRAITS[3]);    /* 忠诚 → 0 */
    out.proud = mk(GEN_TRAITS[0]);     /* 骄傲 → 0 */
    out.cold = mk(GEN_TRAITS[5]);      /* 淡漠 → floor(n/2) */
    g.trait = GEN_TRAITS[1];
    out.n3 = cabinetAutoChoice({choices:[{},{},{}]});
    g.trait = GEN_TRAITS[2];
    out.crazyN3 = cabinetAutoChoice({choices:[{},{},{}]});
    return out;
  })()`);
  assert(G3.noRes === null, '资源不足时 buildCabinet 不建立内阁');
  assert(G3.built && G3.built.chief === null && G3.built.auto === false,
    '建立内阁后 S.cabinet = {chief:null, auto:false}');
  assert(G3.spent === 500000, '建内阁花费 500000（第 0 层资源），实际 ' + G3.spent);
  assert(G3.noDouble === true, '已建内阁时重复 buildCabinet 不再扣资源');
  assert(G3.badChief === null, 'setChief 对不存在的魔将无副作用');
  assert(G3.chief !== null && G3.job === 'cabinet', 'setChief 写入首辅并把该将职务设为 cabinet');
  assert(G3.noChief === 2, '无首辅时 cabinetAutoChoice = floor(n/2)（4 选 2），实际 ' + G3.noChief);
  assert(G3.calm === 1, '沉稳首辅选中间项(1)，实际 ' + G3.calm);
  assert(G3.crazy === 3 && G3.cunning === 3, '疯狂/狡诈首辅选最后一项(n-1=3)，实际 ' + G3.crazy + '/' + G3.cunning);
  assert(G3.loyalT === 0 && G3.proud === 0, '忠诚/骄傲首辅选保守项(0)');
  assert(G3.cold === 2, '默认性格首辅选 floor(n/2)=2，实际 ' + G3.cold);
  assert(G3.n3 === 1 && G3.crazyN3 === 2, '三选项事件同样遵守 沉稳→1 / 疯狂→2');

  const G4 = J(`(function(){
    freshGF(); var out = {};
    S.flags.storyV13 = false;
    triggerEvent('wanderer', {});
    var p0 = S.pending.length;
    cabinetTick(10); out.noCab = (S.pending.length === p0);
    freshGF(); S.res[0] = 1e9; buildCabinet();
    S.flags.storyV13 = false;
    triggerEvent('wanderer', {});
    cabinetTick(10); out.noAuto = (S.pending.length === 1);
    S.cabinet.auto = true;
    cabinetTick(10); out.noChief = (S.pending.length === 1);
    var g = genFix({trait:GEN_TRAITS[1]});
    S.cabinet.chief = g.id;
    cabinetTick(2); out.cdStay = (S.pending.length === 1);
    cabinetTick(2); out.resolved = (S.pending.length === 0);
    out.history = S.evHistory.length;
    out.cabChoice = S.evHistory[0] && S.evHistory[0].choice;
    out.chiefName = g.name;
    var evrec = S.evHistory.filter(function(e){ return e.title === EV['wanderer'].title; });
    out.picked = evrec[0] && evrec[0].choice;
    out.pickedExpect = EV['wanderer'].choices[1].label;
    out.best = bestHuntChoice({choices:[{rate:0.3},{rate:null},{rate:0.9}]});
    out.bestNull = bestHuntChoice({choices:[{rate:null},{rate:null}]});
    return out;
  })()`);
  assert(G4.noCab === true, '无内阁时 cabinetTick 不处理事件');
  assert(G4.noAuto === true, '内阁未开自动时 cabinetTick 不处理事件');
  assert(G4.noChief === true, '无首辅时 cabinetTick 不处理事件');
  assert(G4.cdStay === true && G4.resolved === true, '委托 CD 未到时保留事件，CD 到后自动结算');
  assert(G4.history === 2, '自动结算写入 2 条历史（事件本身 + 委托记录），实际 ' + G4.history);
  assert(typeof G4.cabChoice === 'string' && G4.cabChoice.indexOf(G4.chiefName) >= 0,
    '委托记录包含首辅姓名，实际 ' + G4.cabChoice);
  assert(G4.picked === G4.pickedExpect, '沉稳首辅选中第 2 个选项，' + eqs(G4.picked, G4.pickedExpect));
  assert(G4.best === 2, 'bestHuntChoice 选成功率最高的选项(2)，实际 ' + G4.best);
  assert(G4.bestNull === 0, '全部无成功率时 bestHuntChoice 回落到 0');

  /* ================= H. 势力 · 定义 / facState / 阵营 ================= */
  const H1 = J(`(function(){
    freshGF(); var out = {ids: FACTIONS.map(function(f){return f.id;}), n: FACTIONS.length, metaBad: [], atts: {}, bal: {}};
    FACTIONS.forEach(function(f){
      out.atts[f.id] = f.att;
      if(typeof f.nm !== 'string' || !f.nm) out.metaBad.push(f.id+'.nm');
      if(typeof f.leader !== 'string' || !f.leader) out.metaBad.push(f.id+'.leader');
      if(typeof f.fn !== 'string' || !f.fn) out.metaBad.push(f.id+'.fn');
      if(typeof f.trade !== 'string' || !f.trade) out.metaBad.push(f.id+'.trade');
      if(typeof f.desc !== 'string' || !f.desc) out.metaBad.push(f.id+'.desc');
      if(typeof f.att !== 'number' || !isFinite(f.att)) out.metaBad.push(f.id+'.att');
    });
    ['alliance','dao','gods','honghuang','guild'].forEach(function(id){
      out.bal[id] = BAL('legacy.factions.'+id+'.att');
    });
    return out;
  })()`);
  assert(H1.n === 11, 'FACTIONS 共 11 个势力，实际 ' + H1.n);
  assert(new Set(H1.ids).size === 11, '11 个势力 id 互不重复');
  assert(H1.metaBad.length === 0, '势力名/首领/职能/交易/描述/态度字段齐全，异常 ' + JSON.stringify(H1.metaBad));
  assert(H1.atts.alliance === H1.bal.alliance && H1.atts.dao === H1.bal.dao &&
    H1.atts.gods === H1.bal.gods && H1.atts.honghuang === H1.bal.honghuang &&
    H1.atts.guild === H1.bal.guild,
    '前 5 个势力初始态度取自 balance（' + JSON.stringify(H1.bal) + '），实际 ' +
    JSON.stringify([H1.atts.alliance, H1.atts.dao, H1.atts.gods, H1.atts.honghuang, H1.atts.guild]));
  assert(H1.atts.tianshu === 40 && H1.atts.gravity === 30 && H1.atts.hengtian === 35 &&
    H1.atts.ward === 25 && H1.atts.yaoting === 45 && H1.atts.bloodsea === 20,
    '后 6 个势力使用硬编码初始态度 [40,30,35,25,45,20]');

  const H2 = J(`(function(){
    freshGF();
    var a = facState('alliance'), b = facState('alliance');
    return {att: a.att, def: a.defeated, same: a === b, keys: Object.keys(S.factions)};
  })()`);
  assert(H2.att === 0 && H2.def === false && H2.same === true,
    'facState 首次调用按 FACTIONS 初始化态度并返回同一引用');
  assert(JSON.stringify(H2.keys) === JSON.stringify(['alliance']), 'S.factions 记录已访问势力');

  const H3 = J(`(function(){
    freshGF(); var out = {};
    out.none = FACTIONS.filter(function(f){ return facCampAlly(f.id); }).length;
    var pick = function(ids){ return ids.map(function(id){ return facCampAlly(id); }); };
    S.flags.s5_dark_camp = 'league';
    out.league = pick(['alliance','dao','guild','gods','yaoting']);
    S.flags.s5_dark_camp = null;
    S.flags.s5_dark_camp = 'court';
    out.court = pick(['yaoting','alliance']);
    S.flags.s5_dark_camp = null;
    S.flags.s5_horror_camp = 'tower';
    out.tower = pick(['guild','tianshu','ward']);
    S.flags.s5_horror_camp = null;
    S.flags.s5_horror_camp = 'ward';
    out.ward = pick(['ward','guild']);
    S.flags.s5_horror_camp = null;
    S.flags.s5_god_camp = 'throne';
    out.throne = pick(['gods','dao','hengtian']);
    S.flags.s5_god_camp = null;
    S.flags.s5_god_camp = 'west';
    out.west = pick(['gods','hengtian','dao']);
    S.flags.s5_god_camp = null;
    S.flags.s5_god_camp = 'oracle';
    out.oracle = pick(['dao','gods']);
    return out;
  })()`);
  assert(H3.none === 0, '无阵营标记时没有势力被视作盟友');
  assert(JSON.stringify(H3.league) === JSON.stringify([true,true,true,false,false]),
    's5_dark_camp=league → 同盟/天道/商会为友军，实际 ' + JSON.stringify(H3.league));
  assert(JSON.stringify(H3.court) === JSON.stringify([true,false]), 's5_dark_camp=court → 妖庭为友军');
  assert(JSON.stringify(H3.tower) === JSON.stringify([true,true,false]), 's5_horror_camp=tower → 商会/天枢为友军');
  assert(JSON.stringify(H3.ward) === JSON.stringify([true,false]), 's5_horror_camp=ward → 守夜为友军');
  assert(JSON.stringify(H3.throne) === JSON.stringify([true,true,false]), 's5_god_camp=throne → 神庭/天道为友军');
  assert(JSON.stringify(H3.west) === JSON.stringify([true,true,false]), 's5_god_camp=west → 神庭/恒天为友军');
  assert(JSON.stringify(H3.oracle) === JSON.stringify([true,false]), 's5_god_camp=oracle → 仅天道为友军');

  /* ================= I. 势力 · factionAct（纳贡/交易/示威/开战） ================= */
  const I1 = J(`(function(){
    freshGF(); var out = {};
    var costBase = Math.round(BAL('legacy.factionAct.operand') *
      Math.pow(BAL('legacy.factionAct.powArg1'), S.layer) *
      (S.layer + BAL('legacy.factionAct.S_layer_')));
    out.costBase = costBase;
    var st = facState('alliance'), r0 = S.res[0];
    factionAct('alliance', 'gift');
    out.spent = r0 - S.res[0];
    out.spentExpect = costBase * BAL('legacy.factionAct.operand_v2');
    out.att = st.att;
    out.attExpect = BAL('legacy.factions.alliance.att') + BAL('legacy.factionAct.operand_v3') * FX.facGain;
    freshGF(); S.flags.s5_dark_camp = 'league';
    var st2 = facState('alliance'), r1 = S.res[0];
    factionAct('alliance', 'gift');
    out.allySpent = r1 - S.res[0];
    out.allySpentExpect = Math.round(costBase * 0.7) * BAL('legacy.factionAct.operand_v2');
    out.allyAtt = st2.att;
    out.allyAttExpect = BAL('legacy.factionAct.operand_v3') * FX.facGain * 1.6;
    freshGF();
    var st3 = facState('dao'); S.res[0] = 0;
    factionAct('dao', 'gift');
    out.failAtt = st3.att; out.failRes = S.res[0];
    freshGF();
    var st4 = facState('guild'); st4.defeated = true; st4.att = 55;
    factionAct('guild', 'gift');
    out.deadAtt = st4.att; out.deadRes = S.res[0];
    return out;
  })()`);
  assert(I1.spent === I1.spentExpect, '纳贡花费 = round(20000×6^layer×(layer+1))×3，' + eqs(I1.spent, I1.spentExpect));
  assert(near(I1.att, I1.attExpect), '纳贡态度 +15×(FX.facGain)，' + eqs(I1.att, I1.attExpect));
  assert(I1.allySpent === I1.allySpentExpect, '友军纳贡成本 ×0.7，' + eqs(I1.allySpent, I1.allySpentExpect));
  assert(near(I1.allyAtt, I1.allyAttExpect), '友军纳贡态度收益 ×1.6（0→24），实际 ' + I1.allyAtt);
  assert(I1.failAtt === 0 && I1.failRes === 0, '资源不足时纳贡无效');
  assert(I1.deadAtt === 55 && I1.deadRes === 1e12, '已被吞噬的势力不再接受纳贡');

  const I2 = J(`(function(){
    freshGF(); var out = {};
    var costBase = Math.round(BAL('legacy.factionAct.operand') *
      Math.pow(BAL('legacy.factionAct.powArg1'), S.layer) *
      (S.layer + BAL('legacy.factionAct.S_layer_')));
    var st = facState('dao'); st.att = 19;
    var r0 = S.res[0];
    factionAct('dao', 'trade');
    out.gate = (S.res[0] === r0 && st.att === 19);
    freshGF(); S.res[0] = 1e12;
    var sd = facState('dao'); sd.att = 30;
    var r1 = S.res[0];
    factionAct('dao', 'trade');
    out.daoSpent = r1 - S.res[0];
    out.daoSpentExpect = costBase * BAL('legacy.factionAct.operand_v7');
    out.shield = S.flags.ruleShield;
    out.shieldExpect = BAL('legacy.factionAct.operand_v8');
    out.daoAtt = sd.att;
    out.daoAttExpect = 30 + BAL('legacy.factionAct.operand_v12');
    freshGF(); S.res[0] = 1e12;
    var sg = facState('guild'); sg.att = 30;
    var i0 = gainSum(), r2 = S.res[0];
    factionAct('guild', 'trade');
    out.guildSpent = r2 - S.res[0];
    out.guildSpentExpect = Math.round(costBase * BAL('legacy.factionAct.operand_v5') *
      (S.flags.daoDone_shinto ? BAL('legacy.factionAct.value') : BAL('legacy.factionAct.value_v2')));
    out.guildInsight = gainSum() - i0;
    out.guildInsightExpect = BAL('legacy.factionAct.gainInsightArg2');
    freshGF(); S.res[0] = 1e12;
    var sgod = facState('gods'); sgod.att = 30;
    S.freeTargets[S.layer] = [];
    factionAct('gods', 'trade');
    out.godsTargets = S.freeTargets[S.layer].length;
    out.godsLayer = S.freeTargets[S.layer][0] && S.freeTargets[S.layer][0].layer;
    freshGF(); S.res[0] = 1e12;
    var sa = facState('alliance'); sa.att = 30;
    S.freeTargets[S.layer] = [];
    factionAct('alliance', 'trade');
    out.allyTargets = S.freeTargets[S.layer].length;
    freshGF(); S.res[0] = 1e12;
    var sh = facState('honghuang'); sh.att = 30;
    factionAct('honghuang', 'trade');
    out.saint = S.flags.saintGaze;
    out.saintExpect = BAL('legacy.factionAct.operand_v11');
    freshGF(); S.res[0] = 1e12;
    var stt = facState('tianshu'); stt.att = 30;
    S.freeTargets[S.layer] = [];
    factionAct('tianshu', 'trade');
    out.defTargets = S.freeTargets[S.layer].length;
    out.defAtt = stt.att;
    out.defAttExpect = 30 + BAL('legacy.factionAct.operand_v12');
    freshGF(); S.res[0] = 1e12;
    var sc = facState('guild'); sc.att = 98;
    factionAct('guild', 'trade');
    out.clampAtt = sc.att;
    return out;
  })()`);
  assert(I2.gate === true, '态度 <20 时交易被拒绝（资源与态度都不变）');
  assert(I2.daoSpent === I2.daoSpentExpect, '天道交易价 = 成本×5，' + eqs(I2.daoSpent, I2.daoSpentExpect));
  assert(I2.shield === I2.shieldExpect, '天道交易获得法则豁免 flag（+1）');
  assert(I2.daoAtt === I2.daoAttExpect, '交易态度 +5（30→35），' + eqs(I2.daoAtt, I2.daoAttExpect));
  assert(I2.guildSpent === I2.guildSpentExpect, '商会交易价 = 成本×4×折扣，' + eqs(I2.guildSpent, I2.guildSpentExpect));
  assert(near(I2.guildInsight, I2.guildInsightExpect), '商会交易给 2 点大道感悟，实际 +' + I2.guildInsight);
  assert(I2.godsTargets === 1 && I2.godsLayer === 2, '神庭交易追加 1 个本层猎物坐标');
  assert(I2.allyTargets === 2, '同盟交易追加 2 个本层猎物坐标，实际 ' + I2.allyTargets);
  assert(I2.saint === I2.saintExpect, '洪荒交易获得圣人注视 flag（+1）');
  assert(I2.defTargets === 1 && I2.defAtt === I2.defAttExpect, '通用势力交易给 1 个坐标且态度 +5');
  assert(I2.clampAtt === 100, '态度夹取上限 100（98+5→100），实际 ' + I2.clampAtt);

  const I3 = J(`(function(){
    freshGF(); var out = {};
    var st = facState('alliance'); st.att = 30;
    FACTIONS.forEach(function(f){ facState(f.id); });
    var before = facSum();
    factionAct('alliance', 'threat');
    out.att = st.att;
    out.attExpect = 30 - BAL('legacy.factionAct.st_att__v2');
    out.gods = facState('gods').att;
    out.godsExpect = before.gods + BAL('legacy.factionAct.value_v3');
    out.hong = facState('honghuang').att;
    out.hongExpect = before.honghuang + BAL('legacy.factionAct.value_v3');
    out.dao = facState('dao').att;
    out.daoExpect = before.dao + BAL('legacy.factionAct.value_v4');
    out.guild = facState('guild').att;
    out.guildExpect = before.guild + BAL('legacy.factionAct.value_v4');
    return out;
  })()`);
  assert(I3.att === I3.attExpect, '示威让目标势力态度 -20，' + eqs(I3.att, I3.attExpect));
  assert(I3.gods === I3.godsExpect && I3.hong === I3.hongExpect,
    '示威后神庭/洪荒(+4) 态度上升，' + eqs(I3.gods + '/' + I3.hong, I3.godsExpect + '/' + I3.hongExpect));
  assert(I3.dao === I3.daoExpect && I3.guild === I3.guildExpect,
    '示威后其余势力(+2) 态度上升，' + eqs(I3.dao + '/' + I3.guild, I3.daoExpect + '/' + I3.guildExpect));

  const I4 = J(`(function(){
    freshGF(); var out = {};
    S.res[S.layer] = 1e6; S.legion.count = 1e9;
    var st = facState('alliance'); st.att = 30;
    FACTIONS.forEach(function(f){ facState(f.id); });
    var gods0 = facState('gods').att, dao0 = facState('dao').att, hong0 = facState('honghuang').att;
    factionAct('alliance', 'war');
    out.defeated = st.defeated;
    out.att = st.att;
    out.attExpect = BAL('legacy.factionAct.st_att');
    out.resGain = S.res[S.layer] - 1e6;
    out.resExpect = 1e6 * BAL('legacy.factionAct.S_res_S_layer_');
    out.godsDelta = facState('gods').att - gods0;
    out.godsExpect = BAL('legacy.factionAct.value_v9');
    out.daoDelta = facState('dao').att - dao0;
    out.hongDelta = facState('honghuang').att - hong0;
    out.othersExpect = BAL('legacy.factionAct.value_v10');
    freshGF(); S.res[S.layer] = 1e6; S.legion.count = 1e9;
    facState('guild').att = 30;
    factionAct('guild', 'war');
    out.keeper = !!S.flags.keeperHostile;
    freshGF(); S.res[S.layer] = 1e6; S.legion.count = 1e9;
    facState('dao').att = 30;
    factionAct('dao', 'war');
    out.daoChain = Object.keys(S.chains).map(function(k){ return S.chains[k].evId; });
    freshGF(); S.res[S.layer] = 1000; S.legion = {count:10,tier:0,diet:'mid'}; S.daohen = 0;
    var sl = facState('alliance'); sl.att = 40;
    factionAct('alliance', 'war');
    out.loseAtt = sl.att;
    out.loseAttExpect = 40 - BAL('legacy.factionAct.st_att__v3');
    out.loseRes = S.res[S.layer];
    out.loseResExpect = 1000 * (1 - BAL('legacy.factionAct.S_res_S_layer__v2'));
    out.loseCount = S.legion.count;
    out.loseCountExpect = Math.max(0, 10 - BAL('legacy.factionAct.S_legion_count_'));
    var a2 = sl.att, r2 = S.res[S.layer];
    sl.defeated = true;
    factionAct('alliance', 'war');
    out.deadNoop = (sl.att === a2 && S.res[S.layer] === r2);
    return out;
  })()`);
  assert(I4.defeated === true && I4.att === I4.attExpect,
    '战力足够时开战胜利：defeated=true 且态度落到 ' + I4.attExpect);
  assert(nearR(I4.resGain, I4.resExpect), '开战胜利获得本层 30% 资源，' + eqs(I4.resGain, I4.resExpect));
  assert(near(I4.godsDelta, I4.godsExpect), '吞并同盟时神庭态度 +15（敌人的敌人），实际 +' + I4.godsDelta);
  assert(near(I4.daoDelta, I4.othersExpect) && near(I4.hongDelta, I4.othersExpect),
    '吞并同盟时其他势力态度 -25，实际 ' + I4.daoDelta + '/' + I4.hongDelta);
  assert(I4.keeper === true, '吞并商会后置 keeperHostile=true');
  assert(JSON.stringify(I4.daoChain) === JSON.stringify(['dao_endgame']),
    '吞并天道后挂 dao_endgame 后续链，实际 ' + JSON.stringify(I4.daoChain));
  assert(I4.loseAtt === I4.loseAttExpect, '开战失败态度 -40，' + eqs(I4.loseAtt, I4.loseAttExpect));
  assert(nearR(I4.loseRes, I4.loseResExpect), '开战失败损失 20% 本层资源，' + eqs(I4.loseRes, I4.loseResExpect));
  assert(I4.loseCount === I4.loseCountExpect, '开战失败军团 -3，' + eqs(I4.loseCount, I4.loseCountExpect));
  assert(I4.deadNoop === true, '已被吞噬的势力开战无任何副作用');

  /* ================= J. 势力 · tickFactions 压力/盟友事件 ================= */
  const J1 = J(`(function(){
    freshGF(); var out = {};
    var all = function(defeated){ FACTIONS.forEach(function(f){ var s = facState(f.id); s.defeated = defeated; s.att = 0; }); };
    all(false); S.pending = []; S.flags.storyV13 = false;
    tickFactions();
    out.mid = S.pending.length;
    freshGF(); all(true); S.pending = []; S.flags.storyV13 = false;
    var s1 = facState('alliance'); s1.defeated = false; s1.att = -100;
    withRand(0.0001, function(){ tickFactions(); });
    out.pressLen = S.pending.length;
    out.pressEv = S.pending[0] && S.pending[0].evId;
    out.pressFid = S.pending[0] && S.pending[0].ctx && S.pending[0].ctx.F && S.pending[0].ctx.F.id;
    freshGF(); all(true); S.pending = []; S.flags.storyV13 = false;
    var s2 = facState('alliance'); s2.defeated = false; s2.att = 100;
    withRand(0.0001, function(){ tickFactions(); });
    out.allyLen = S.pending.length;
    out.allyEv = S.pending[0] && S.pending[0].evId;
    freshGF(); all(true); S.pending = [];
    withRand(0, function(){ tickFactions(); });
    out.deadLen = S.pending.length;
    freshGF(); all(true); S.pending = []; S.flags.s5_dark_camp = 'league';
    var s3 = facState('alliance'); s3.defeated = false; s3.att = -100;
    withRand(0, function(){ tickFactions(); });
    out.campLen = S.pending.length;
    freshGF(); all(true); S.pending = []; S.flags.storyV13 = false;
    var s4 = facState('alliance'); s4.defeated = false; s4.att = 0;
    withRand(0.025, function(){ tickFactions(); });
    out.zeroLen = S.pending.length;
    /* 压力阈值 -80 以下、态度为负 → hard 倍率 1.6，压力概率 0.02×1.6 = 0.032 */
    freshGF(); all(true); S.pending = []; S.flags.storyV13 = false;
    var s6 = facState('alliance'); s6.defeated = false; s6.att = -100;
    withRand(0.033, function(){ tickFactions(); });
    out.aboveHard = S.pending.length;
    freshGF(); all(true); S.pending = []; S.flags.storyV13 = false;
    var s7 = facState('alliance'); s7.defeated = false; s7.att = -100;
    withRand(0.025, function(){ tickFactions(); });
    out.negLen = S.pending.length;
    freshGF(); all(true); S.pending = [];
    var s5 = facState('alliance'); s5.defeated = false; s5.att = -100;
    var oldP = FX.pressureMult; FX.pressureMult = 0;
    withRand(0, function(){ tickFactions(); });
    FX.pressureMult = oldP;
    out.multLen = S.pending.length;
    return out;
  })()`);
  assert(J1.mid === 0, '态度处于 (-80,80) 时 tickFactions 不产生压力/盟友事件');
  assert(J1.pressLen === 1 && J1.pressEv === 'faction_pressure' && J1.pressFid === 'alliance',
    '态度 ≤-80 时触发 faction_pressure（ctx.F 指向该势力），实际 ' + J1.pressEv + '/' + J1.pressFid);
  assert(J1.allyLen === 1 && J1.allyEv === 'faction_ally', '态度 ≥80 时触发 faction_ally，实际 ' + J1.allyEv);
  assert(J1.deadLen === 0, '已击溃的势力不再产生事件');
  assert(J1.campLen === 0, '阵营盟友势力被 tickFactions 跳过');
  assert(J1.zeroLen === 0 && J1.aboveHard === 0 && J1.negLen === 1,
    'hard 倍率生效：压力只在态度 ≤-80 时按 0.02×1.6=3.2% 触发（随机 3.3% 不中、2.5% 命中），实际 ' +
    J1.zeroLen + '/' + J1.aboveHard + '/' + J1.negLen);
  assert(J1.multLen === 0, 'FX.pressureMult=0 时压力事件概率为 0');

  /* ================= K. sanitizeLoaded 旧档清洗 ================= */
  const K1 = J(`(function(){
    freshGF(); var out = {};
    S.generals = {
      ga: {id:'ga', name:'旧将', style:'sword', quality:2, rank:99, loyal:150,
           dims:{}, job:'随便', trait:'沉稳',
           equip:{w:'bogus', a:null, t:null}, relations:{ghost:'旧识'},
           storyLog:'x', quest:{step:2, done:true, path:'x'},
           questReady:true, questActive:true, persEv:'某事件',
           ult:1, betrayed:0, bitter:1, betrayPending:1, jobEvCd:'x'},
      gb: {id:'gb', name:'坏将', style:'nope', rank:1, loyal:50, dims:{}, trait:'沉稳',
           equip:{}, relations:{}, storyLog:[], quest:{}, job:null},
      gc: {id:'gc', style:'sword', rank:1, loyal:50, dims:{}, trait:'沉稳',
           equip:{}, relations:{}, storyLog:[], quest:{}, job:null},
      gd: {id:'gd', name:'好将', style:'blade', quality:1, rank:5, loyal:70, dims:{}, trait:'骄傲',
           equip:{}, relations:{ga:'挚友'}, storyLog:[], quest:{}, job:'academy'}
    };
    S.teams = [{ids:['ga','gd','ghost']}, {ids:[]}, {ids:['gd']}, {ids:[]}];
    S.pool = {list:[
      {id:'p1', name:'甲', style:'sword', quality:1, dims:{}, trait:GEN_TRAITS[0], price:1},
      {id:'p2', name:'乙', style:'bogus', quality:1, dims:{}, trait:GEN_TRAITS[0], price:1}
    ], refresh:0};
    S.gear = {w1:2, bogus:5, w2:0, a1:1};
    S.factions = 'junk'; S.cabinet = 'junk';
    sanitizeLoaded();
    var ga = S.generals.ga;
    out.gaKept = !!ga;
    out.rank = ga && ga.rank; out.rankExpect = 8;
    out.loyal = ga && ga.loyal; out.loyalExpect = 100;
    out.dimsFilled = !!(ga && SIX_DIM.every(function(d){ return ga.dims[d] >= 1 && ga.dims[d] <= 12; }));
    out.job = ga && ga.job;
    out.trait = ga && ga.trait && ga.trait.k;
    out.traitExpect = TXT('gen_traits.1.k');
    out.equipW = ga && ga.equip && ga.equip.w;
    out.relN = ga && Object.keys(ga.relations).length;
    out.pathArr = ga && Array.isArray(ga.quest.path);
    out.questStep = ga && ga.quest.step;
    out.questDone = ga && ga.quest.done;
    out.ready = ga && ga.questReady; out.active = ga && ga.questActive;
    out.persEv = ga && ga.persEv;
    out.ult = ga && ga.ult; out.bitter = ga && ga.bitter;
    out.betrayed = ga && ga.betrayed; out.bPending = ga && ga.betrayPending;
    out.jobEvCd = ga && ga.jobEvCd;
    out.delBadStyle = !S.generals.gb;
    out.delNoName = !S.generals.gc;
    out.gdKept = !!S.generals.gd;
    out.teamsLen = S.teams.length;
    out.team0 = S.teams[0].ids.slice();
    out.team1 = S.teams[1].ids.slice();
    out.team2 = S.teams[2].ids.slice();
    out.poolIds = S.pool.list.map(function(c){ return c.id; });
    out.gearKeys = Object.keys(S.gear).sort();
    out.gearW1 = S.gear.w1;
    out.factionsObj = (S.factions && typeof S.factions === 'object') ? Object.keys(S.factions) : null;
    out.cabinet = S.cabinet;
    return out;
  })()`);
  assert(K1.gaKept === true, '合法魔将条目在清洗后保留');
  assert(K1.rank === K1.rankExpect && K1.loyal === K1.loyalExpect,
    '旧档 rank=99→8、loyal=150→100，实际 ' + K1.rank + '/' + K1.loyal);
  assert(K1.dimsFilled === true, '缺失的六维被补成 4 且夹在 [1,12]');
  assert(K1.job === null, '非法职务字符串被清洗为 null，实际 ' + JSON.stringify(K1.job));
  assert(K1.trait === K1.traitExpect && typeof K1.trait === 'string',
    '旧档特质名(字符串)被还原成 GEN_TRAITS 对象，实际 ' + K1.trait);
  assert(K1.equipW === null, '指向不存在装备的槽位被清空');
  assert(K1.relN === 0, '悬挂关系引用(ghost)被删除');
  assert(K1.pathArr === true && K1.questStep === 2 && K1.questDone === true,
    'quest.path 修复为数组、step/done 保留');
  assert(K1.ready === false && K1.active === false && K1.persEv === null,
    '读档后 questReady/questActive/persEv 全部复位');
  assert(K1.ult === true && K1.betrayed === false && K1.bitter === true && K1.bPending === true,
    '布尔字段按真值强制转换');
  assert(K1.jobEvCd === 240, '非法 jobEvCd 回落到默认 240，实际 ' + K1.jobEvCd);
  assert(K1.delBadStyle === true && K1.delNoName === true,
    '非法系别/无名条目在清洗中被删除');
  assert(K1.gdKept === true, '合法条目 gd 保留');
  assert(K1.teamsLen === 3 && JSON.stringify(K1.team0) === JSON.stringify(['ga','gd']),
    '编队裁到 3 队并剔除不存在的魔将，实际 ' + JSON.stringify(K1.team0));
  assert(JSON.stringify(K1.team1) === JSON.stringify([]) && JSON.stringify(K1.team2) === JSON.stringify(['gd']),
    '保留剩余编队内容（第 2 队空、第 3 队 gd）');
  assert(JSON.stringify(K1.poolIds) === JSON.stringify(['p1']),
    '招募池按 GEN_STYLES 过滤非法系别，实际 ' + JSON.stringify(K1.poolIds));
  assert(JSON.stringify(K1.gearKeys) === JSON.stringify(['a1','w1']) && K1.gearW1 === 2,
    '装备背包清理：非法 id 与 0 数量删除，实际 ' + JSON.stringify(K1.gearKeys));
  assert(K1.factionsObj !== null && K1.factionsObj.length === 0,
    'S.factions 非对象时被重置为空对象');
  assert(K1.cabinet === null, 'S.cabinet 非对象时被重置为 null');

  const K2 = J(`(function(){
    freshGF(); var out = {};
    var g = genFix({});
    S.cabinet = {chief:g.id, auto:true};
    sanitizeLoaded();
    out.keepChief = S.cabinet && S.cabinet.chief === g.id;
    out.keepAuto = S.cabinet && S.cabinet.auto === true;
    S.cabinet = {chief:'ghost', auto:true};
    sanitizeLoaded();
    out.resetChief = S.cabinet && S.cabinet.chief === null;
    out.resetAuto = S.cabinet && S.cabinet.auto === false;
    S.cabinet = null;
    sanitizeLoaded();
    out.nullCab = S.cabinet === null;
    S.factions = {alliance:{att:50, defeated:true}};
    sanitizeLoaded();
    out.facKept = S.factions && S.factions.alliance && S.factions.alliance.att === 50 && S.factions.alliance.defeated === true;
    return out;
  })()`);
  assert(K2.keepChief === true && K2.keepAuto === true, '首辅存在时内阁(含 auto)在清洗后保留');
  assert(K2.resetChief === true && K2.resetAuto === true, '首辅指向不存在魔将时内阁重置为 {chief:null,auto:false}');
  assert(K2.nullCab === true, 'S.cabinet=null 时清洗后仍为 null');
  assert(K2.facKept === true, 'S.factions 合法对象在清洗后原样保留（态度/击溃标记不清空）');

  /* ================= L. 万界棋局新玩法：委托 / 挑拨 / 抢掠 / 遗产 ================= */

  /* L1 军团单价固定（不随数量涨），难度改由势力成长承担 */
  const L1 = J(`(function(){
    freshGF();
    S.legion={count:0,tier:0,diet:'mid'};recalcFX();
    var c0=legionCost();
    S.legion.count=500;
    var c1=legionCost();
    return {c0:c0,c1:c1};
  })()`);
  assert(L1.c1 === L1.c0, '军团单价固定：同一境界内买多少都是同一个价（' + L1.c0 + '）');

  const L2 = J(`(function(){
    freshGF();
    S.legion={count:500,tier:0,diet:'mid'};recalcFX();
    var c=legionCost(),r0=S.res[0],n0=S.legion.count;
    buyLegion(1);
    return {spent:r0-S.res[0],cost:c,added:S.legion.count-n0};
  })()`);
  assert(L2.added === 1 && near(L2.spent, L2.cost, 0.5), '军团数量再多也按固定单价买 1 支');

  /* L1b 势力成长：随玩家进度变强，其余势力还会抱团 */
  const L1b = J(`(function(){
    freshGF();
    S.flags.stage=3;S.flags.stageEnterAt=0;
    S.devoured=[0,0,0,0];
    var p0=factionPower('guild');
    S.devoured=[20,20,20,20];
    var p1=factionPower('guild');
    S.flags.stage=6;
    var p2=factionPower('guild');
    facState('dao').defeated=true;
    var p3=factionPower('guild');
    return {p0:p0,p1:p1,p2:p2,p3:p3,rage:BAL('fac.power.deathRage')};
  })()`);
  assert(L1b.p1 > L1b.p0, '势力实力随已吞位面数增长（' + L1b.p0.toFixed(2) + '→' + L1b.p1.toFixed(2) + '）');
  assert(L1b.p2 > L1b.p1, '势力实力随阶段提升继续增长（stage 6 → ' + L1b.p2.toFixed(2) + '）');
  assert(near(L1b.p3, L1b.p2 * L1b.rage, 1e-6), '每吞并一个势力，其余势力实力 ×' + L1b.rage + '（余党抱团）');

  const L1c = J(`(function(){
    var fid='guild',operand=BAL('legacy.factionAct.operand_v13');
    /* 早期：吞 0 个位面时，找到一支刚好够用的军团 */
    freshGF();S.flags.stage=4;S.devoured=[0,0,0,0];recalcFX();
    var st=facState(fid);st.att=50;st.defeated=false;
    var need1=factionWarNeed(fid);
    S.legion={count:1,tier:3,diet:'mid'};recalcFX();
    var guard=0;
    while(legionTotalPower()*operand<need1*1.05&&guard++<60)S.legion.count*=2;
    recalcFX();
    var count=S.legion.count, pw=legionTotalPower()*operand;
    factionAct(fid,'war');
    var early=st.defeated;
    /* 后期：同一个军团规模，玩家吞了 400 个位面，对面已经成长 */
    freshGF();S.flags.stage=4;S.devoured=[100,100,100,100];recalcFX();
    var st2=facState(fid);st2.att=50;st2.defeated=false;
    var need2=factionWarNeed(fid);
    S.legion={count:count,tier:3,diet:'mid'};recalcFX();
    factionAct(fid,'war');
    return {early:early,late:st2.defeated,need1:need1,need2:need2,pw:pw,count:count};
  })()`);
  assert(L1c.need2 > L1c.need1, '成长后的势力开战门槛更高（' + Math.round(L1c.need1) + '→' + Math.round(L1c.need2) + '）');
  assert(L1c.early === true && L1c.late === false,
    '同一支军团（' + L1c.count + '）早期能吞并势力，后期对面成长后打不动');

  /* L2 委托：生成 / 自动进度 / 完成发奖 */
  const L3 = J(`(function(){
    freshGF();
    var st=facState('guild');
    var c=facContractMake('guild');
    return {kind:c.kind, hasNeed:c.need>0, saved:!!st.contract};
  })()`);
  assert(['pay','devour','legion'].indexOf(L3.kind) >= 0 && L3.hasNeed === true && L3.saved === true,
    '势力委托能生成（三类之一）并挂在势力状态上');

  const L4 = J(`(function(){
    freshGF();
    S.factions={};S.legion={count:0,tier:0,diet:'mid'};recalcFX();
    S.devoured=[0,0,0,0];
    var st=facState('guild');
    st.contract={kind:'devour',need:1,got:0,base:facDevouredTotal()};
    var att0=st.att;
    S.devoured[0]=1;
    withRand(0.99, function(){tickFactions();});
    return {att0:att0, att:st.att, contract:st.contract, cd:st.contractCd};
  })()`);
  assert(L4.contract === null, '「吞位面」委托达成后自动结算');
  assert(L4.att === Math.min(100, L4.att0 + ev('BAL("fac.contract.att")')), '委托完成加态度');

  const L5 = J(`(function(){
    freshGF();
    var st=facState('tianshu');st.att=50;
    st.contract={kind:'legion',need:5,got:0};
    S.legion={count:5,tier:0,diet:'mid'};
    withRand(0.99, function(){tickFactions();});
    return {contract:st.contract};
  })()`);
  assert(L5.contract === null, '「扩军」委托按军团数量自动结算');

  const L6 = J(`(function(){
    freshGF();
    var st=facState('alliance');st.att=50;
    st.contract={kind:'pay',need:12345,got:0};
    var r0=S.res[S.layer];
    facContractDeliver('alliance');
    return {delta:r0-S.res[S.layer], contract:st.contract, coord:S.coord};
  })()`);
  assert(L6.contract === null, '「纳贡」委托交付后结算清空');
  assert(L6.delta > -100000, '交付按委托数额扣寿元（完成时另有谢礼回补）');
  assert(L6.coord >= ev('BAL("fac.contract.coord")'), '同盟委托的谢礼是位面坐标');

  /* L3 挑拨：需要态度门槛、花钱，并把两家拖进内斗 */
  const L7 = J(`(function(){
    freshGF();
    var fid=FACTIONS[0].id;
    var s=facState(fid);s.att=5;
    var r0=S.res[S.layer];
    factionAct(fid,'incite');
    return {lowBlocked:(r0===S.res[S.layer])&&!s.warWith, need:BAL('fac.incite.attNeed')};
  })()`);
  assert(L7.lowBlocked === true, '态度低于门槛时挑拨被拒绝（不扣钱、不结盟/结怨）');

  const L8 = J(`(function(){
    freshGF();
    var fid=FACTIONS[0].id, oid=FACTIONS[1].id;
    var s=facState(fid);s.att=50;
    var o=facState(oid);o.att=40;o.defeated=true;   /* 确保可被选中的其它目标只有未击溃的 */
    for(var i=2;i<FACTIONS.length;i++)facState(FACTIONS[i].id).defeated=true;
    o.defeated=false;o.att=40;
    var _L=BAL("legacy.factionAct.spendResArg1"),r0=S.res[_L],att0=s.att;
    factionAct(fid,'incite');
    var out={spent:r0-S.res[_L], warWith:s.warWith, warAt:s.warAt, attDrop:att0-s.att, cd:s.inciteCd};
    out.expectWar=(s.warWith===oid)&&(facState(oid).warWith===fid);
    withRand(0.99,function(){S.t+=(BAL('fac.incite.delay')+5);tickFactions();});
    out.decided=(facState(oid).defeated||facState(fid).defeated);
    out.warCleared=(!s.warWith&&!facState(oid).warWith);
    return out;
  })()`);
  assert(L8.spent > 0 && L8.expectWar === true, '挑拨：扣费并让两家互为敌手');
  assert(L8.attDrop === ev('BAL("fac.incite.selfAtt")'), '挑拨会让自己在对方那里掉态度');
  assert(L8.decided === true && L8.warCleared === true, '挑拨后的内斗到点结算：一方被打残，战争状态清空');

  /* L4 抢掠：态度极低时势力会真的抢东西 */
  const L9 = J(`(function(){
    freshGF();
    var st=facState('guild');st.att=-100;st.raidCd=0;
    S.res[S.layer]=1000000;S.legion={count:100,tier:0,diet:'mid'};
    withRand(0,function(){tickFactions();});
    return {res:S.res[S.layer],legion:S.legion.count,raidCd:st.raidCd,
            resPct:BAL('fac.raid.resPct'),legionPct:BAL('fac.raid.legionPct')};
  })()`);
  assert(L9.res <= 1000000 * (1 - ev('BAL("fac.raid.resPct")')) + 1, '态度极低时势力会抢走一层寿元');
  assert(L9.legion <= Math.round(100 * (1 - ev('BAL("fac.raid.legionPct")'))) + 1, '抢掠同时会打掉军团');
  assert(L9.raidCd > 0, '抢掠后有冷却，不会每拍都抢');

  /* L5 征服遗产：吞并后永久加成 */
  const L10 = J(`(function(){
    freshGF();
    var fid='guild';
    var st=facState(fid);st.att=50;st.defeated=false;
    S.legion={count:999999,tier:4,diet:'mid'};
    S.devoured=[99,99,99,99];recalcFX();
    var before=FX.legionCostMult;
    factionAct(fid,'war');
    var after=FX.legionCostMult;
    return {won:st.defeated, flag:!!S.flags['facLegacy_'+fid], before:before, after:after,
            expect:BAL('fac.legacy.costMult')};
  })()`);
  assert(L10.won === true && L10.flag === true, '开战吞并势力后写入永久遗产标记');
  assert(near(L10.after, L10.before * L10.expect, 1e-6),
    '商会遗产生效：军团造价 ×' + L10.expect + '（' + L10.before.toFixed(3) + '→' + L10.after.toFixed(3) + '）');

  /* L6 势力页把新入口渲染出来 */
  const L11 = J(`(function(){
    freshGF();
    var st=facState('guild');st.att=50;
    st.contract={kind:'pay',need:1000,got:0};
    S.flags.facLegacy_guild=true;
    S.ui.tab='fac';UI.dirty.add('all');UI.render();
    var html=document.getElementById('content')?document.getElementById('content').innerHTML:'';
    return {deliver:html.indexOf('facContract')>=0, incite:html.indexOf('|incite')>=0,
            legacy:html.indexOf(TXT('fac.legacy.tag'))>=0,
            contractText:html.indexOf(TXT('fac.contract.pay').split('{')[0])>=0};
  })()`);
  assert(L11.deliver === true, '势力页渲染「交付」按钮（有纳贡委托时）');
  assert(L11.incite === true, '势力页渲染「挑拨」按钮（态度够时）');
  assert(L11.legacy === true && L11.contractText === true, '势力页显示「已收编」遗产标记与委托文案');

  /* ================= 收尾 ================= */
  const cost = Date.now() - t0;
  console.log('');
  if (errors.length) {
    console.error('运行期 jsdom 错误 ' + errors.length + ' 条（前 3 条）：');
    errors.slice(0, 3).forEach(e => console.error('  ' + String(e).slice(0, 300)));
  }
  if (fail === 0) {
    console.log('ALL PASS pass=' + pass + ' fail=0 (' + cost + 'ms)');
  } else {
    console.error('FAILED pass=' + pass + ' fail=' + fail + ' (' + cost + 'ms)');
    failures.forEach(m => console.error('  - ' + m));
  }
  process.exit(fail ? 1 : 0);
})().catch(e => {
  console.error('测试运行异常：', e && e.stack || e);
  process.exit(1);
});
