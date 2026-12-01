/* 探究 / 建筑蓝图 / 研究院 / 潜意识升级 / 穿越者升格 的运行时测试。
 * 这些是"玩家每天都要点"的系统，此前只有端到端和主神空间测试间接覆盖。
 * 用法：node tests\research_academy_test.js
 * 依赖：jsdom（优先本机 node_modules，其次 JSDOM_DIR）
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
function loadJsdom() {
  try { return require('jsdom'); } catch (e) {}
  const fallback = process.env.JSDOM_DIR
    || 'C:/Users/Administrator/AppData/Local/Temp/trae-codemod/node_modules/jsdom';
  try { return require(fallback); } catch (e) {}
  console.error('找不到 jsdom，请先 npm i jsdom 或设置 JSDOM_DIR');
  process.exit(2);
}
const { JSDOM, VirtualConsole } = loadJsdom();
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const html = fs.readFileSync(path.join(ROOT, '噬界者诸天纪10.html'), 'utf8')
  .replace('<script src="data/balance.js" data-balance-src></script>', '<script>' + read('data/balance.js') + '</script>')
  .replace('<script src="data/explore_text.js"></script>', '<script>' + read('data/explore_text.js') + '</script>')
  .replace('<script src="data/events.js"></script>', '<script>' + read('data/events.js') + '</script>');

const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/i.test(String(e && e.message))) errors.push(String(e && e.message).slice(0, 200)); });
vc.on('error', (...a) => errors.push(a.join(' ').slice(0, 200)));
const dom = new JSDOM(html, {
  url: 'http://127.0.0.1:8791/',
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
const J = expr => { const v = ev(expr); return typeof v === 'string' ? JSON.parse(v) : (v === undefined ? undefined : JSON.parse(JSON.stringify(v))); };
const BAL = p => ev('BAL(' + JSON.stringify(String(p)) + ')');
const near = (a, b, tol) => Math.abs(a - b) <= (tol === undefined ? 1e-6 : tol);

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
  assert(ev('typeof S') === 'object', '主程序已启动');

  ev(`Save.enabled=false;UI.toast=function(){};
  window.freshRA=function(opts){
    opts=opts||{};
    startNewRun();
    S.flags.act1Done=true;S.flags.act1Line='dark';S.flags.bodyLine='dark';
    S.flags.act2Done=true;S.flags.act2Line='dark';S.flags.act2Ending='dark_take';
    S.flags.storyV13=true;S.flags.sysMigrated=true;
    S.flags.act3Sys={dao:1,events:1,fac:1,generals:1,god:1,hunts:1,legion:1,log:1,planes:1,realm:1,concept:1,sub:1,endgame:1,acad:1};
    S.flags.stage=opts.stage||8;S.flags.stageEnterAt=0;S.t=100000;S.layer=opts.layer===undefined?3:opts.layer;
    S.res=[1e15,1e15,1e15,1e15];S.daohen=1e6;S.stats.intel=0;
    S.academy={talents:0,slots:0,org:{ledger:0,bench:0,warden:0,inner:0}};
    S.explore={cur:null,queue:[],done:{},prog:{},pool:0,poolBurn:0,invest:0,burnAcc:0,burnShown:0,burnShownAt:0,accelN:0};
    S.sub={buy:0,eat:0,admin:0,space:0,legion:0,research:0,coord:0,policy:'balance',reserve:40,master:true};
    S.godS=null;godInit();S.godS.stage=3;S.godS.area=60;S.godS.bp={};S.godS.builtB={};
    S.gearBag=[];S.generals={};
    try{Modal.close(true);}catch(e){}
    return true;
  };
  window.hostFix=function(over){
    var h={id:'h_t',name:'试体',state:'idle',bp:'cultivate',world:0,rank:1,loyal:60,
      dims:{},soulLv:3,will:60,quality:5,dep:50,
      jumps:1,maxJumps:1,age:0,lifeBase:100,life:100,gear:{},equip:{},traits:[],log:[],plane:null};
    for(var i=0;i<SIX_DIM.length;i++)h.dims[SIX_DIM[i]]=4;
    if(over)for(var k in over)h[k]=over[k];
    S.godS.hosts=S.godS.hosts||{};S.godS.hosts[h.id]=h;return h;
  };
  true;`);

  /* ================= A. 探究 ================= */
  ev('freshRA()');
  assert(ev(`expUnlocked(expById('essence'))===true`), '第一项探究「未知的本质」开局即可开始');
  const A1 = J(`(function(){
    var r0=S.res[0];
    expStart('essence');
    return {cur:S.explore.cur, resSame:Math.abs(S.res[0]-r0)<1e-9, prog0:expProg('essence')};
  })()`);
  assert(A1.cur === 'essence', 'expStart 把项目挂到进行中（cur=essence）');
  assert(A1.resSame === true, '开始研究不再扣寿元（寿元只用于加速）');

  const A2 = J(`(function(){
    freshRA();
    expStart('essence');
    var before=expProg('essence');
    tickExplore(10);
    var after=expProg('essence');
    var days=10/SEC_PER_DAY;
    var sp=expSpeed()*(BAL('core.tickExplore.operand_v4')+expAccelPct()/BAL('core.tickExplore.operand_v5'));
    return {before:before,after:after,expect:before+sp*days,sp:sp,pts:expById('essence').pts};
  })()`);
  assert(A2.after > A2.before, 'tickExplore 推进研究进度（' + A2.before.toFixed(2) + '→' + A2.after.toFixed(3) + '）');
  assert(near(A2.after, A2.expect, Math.max(1e-3, A2.expect * 0.02)),
    '进度增量 = 研究速度 × 时长（期望 ' + A2.expect.toFixed(3) + '，上限 ' + A2.pts + '）');

  const A3 = J(`(function(){
    for(var i=0;i<200&&S.explore.cur;i++)tickExplore(3600);
    return {done:expDone('essence'),cur:S.explore.cur,prog:expProg('essence')};
  })()`);
  assert(A3.done >= 1, '研究能自然完成（done.essence=' + A3.done + '）');
  assert(A3.cur === null, '完成后进行中清空');

  const A4 = J(`(function(){
    freshRA();
    expStart('dark1');
    return {cur:S.explore.cur};
  })()`);
  assert(A4.cur === null || A4.cur !== 'dark1', '前置未完成的探究无法开始（dark1 需要 bodyplan）');

  const A5 = J(`(function(){
    freshRA();
    expStart('horror1');
    var h=S.explore.cur;
    S.explore.cur=null;
    expStart('dark1');
    return {horror:h,dark:S.explore.cur};
  })()`);
  assert(A5.horror === null || A5.horror !== 'horror1', '三线专属研究按身体线隔离：恐怖线项目在黑暗线不可开始');
  assert(A5.dark === null || A5.dark !== 'dark1', '黑暗线项目仍受 bodyplan 前置限制');

  const A6 = J(`(function(){
    freshRA();
    S.explore.done={essence:1,apply:1};
    expStart('order');
    var cur=S.explore.cur;
    expStart('bodyplan');
    return {cur:cur,queue:S.explore.queue.slice(),cap:BAL('exploration.expStart.ex_queue_length_')};
  })()`);
  assert(A6.cur === 'order', '前置齐备后可以开始「号令语言的严格性」');
  assert(A6.queue.length === 1 && A6.queue[0] === 'bodyplan',
    '进行中再点同级项目会进队列（队列上限 ' + A6.cap + '）');

  const A7 = J(`(function(){
    var before=S.explore.cur;
    for(var i=0;i<400&&expDone('order')<1;i++)tickExplore(3600);
    var done1=expDone('order');
    tickExplore(1);   /* 完成后的下一拍由 expNext 自动接上队列 */
    return {now:S.explore.cur,queue:S.explore.queue.slice(),done1:done1,before:before};
  })()`);
  assert(A7.done1 >= 1 && A7.now === 'bodyplan', '完成一项后自动接上队列里的下一项（' + A7.before + '→' + A7.now + '）');

  const A8 = J(`(function(){
    freshRA();
    var it=expById('order');
    S.explore.done.order=2;
    return {cost0:expCost(it),mul:it.costMul||1,n:expDone('order'),base:it.cost};
  })()`);
  assert(A8.cost0 === Math.round(A8.base * Math.pow(A8.mul, 2)), '重复研究的寿元成本按 costMul 逐次递增');

  /* ================= B. 建筑蓝图（第四阶段） ================= */
  ev('freshRA({stage:3})');
  const B1 = J(`(function(){
    var b=bDefs(S.layer)[0];
    return {bpDone:bpDone(b), total:BP_ITEMS.length, first:BP_ITEMS[0]&&BP_ITEMS[0].id, hasReq:BP_ITEMS.length>1?BP_ITEMS[1].req.slice():[]};
  })()`);
  assert(B1.bpDone === true, '第四阶段之前建筑蓝图不做限制（bpDone 恒 true）');
  assert(B1.total > 0 && /^bp_/.test(B1.first), 'BP_ITEMS 由建筑表生成（共 ' + B1.total + ' 张）');

  ev('freshRA({stage:8,layer:0})');
  const B2 = J(`(function(){
    var b=bDefs(0)[0];
    var it=expById('bp_'+b.id);
    return {bpDone:bpDone(b), unlocked:it?expUnlocked(it):null, id:it&&it.id,
            secondReq:BP_ITEMS[1]?BP_ITEMS[1].req.slice():[]};
  })()`);
  assert(B2.bpDone === false, '第四阶段起未研究的蓝图会锁住对应建筑');
  assert(B2.unlocked === true, '本境界第一张蓝图可以研究');
  assert(B2.secondReq.length === 1, '同境界后续蓝图要求先完成前一张');

  const B3 = J(`(function(){
    var b=bDefs(0)[0],it=expById('bp_'+b.id);
    for(var i=0;i<300&&expDone(it.id)<1;i++){if(S.explore.cur!==it.id){S.explore.cur=null;expStart(it.id);}tickExplore(3600);}
    return {done:expDone(it.id),bpDone:bpDone(b),unlocked2:expUnlocked(expById(BP_ITEMS[1].id))};
  })()`);
  assert(B3.done >= 1, '蓝图研究能完成');
  assert(B3.bpDone === true, '研究完成后对应建筑解锁（bpDone=true）');
  assert(B3.unlocked2 === true, '第一张完成后第二张蓝图变为可研究');

  const B4 = J(`(function(){
    freshRA({stage:8,layer:0});
    var b=bDefs(0)[0];
    S.explore.done['bp_'+b.id]=1;
    var ok=bpDone(b);
    return {ok:ok};
  })()`);
  assert(B4.ok === true, '已有研究记录的蓝图在旧档里不必重研（bpDone 看 explore.done）');

  /* ================= C. 研究院 ================= */
  ev('freshRA()');
  const C1 = J(`(function(){
    var dis=1-Math.min(BAL('academy.recruit.maxDiscount'),acadOrgLv('warden')*BAL('academy.org.warden.discount'));
    var want=Math.max(1,Math.round(BAL('academy.recruit.base')*Math.pow(BAL('academy.recruit.step'),S.academy.talents||0)*Math.pow(S.layer+1,BAL('academy.recruit.layerMul'))*dis));
    return {cost:acadRecruitCost(), want:want, cap:academyCap(), talents:S.academy.talents||0};
  })()`);
  assert(C1.cost === C1.want, '招募价 = base × step^人数 × (层+1)^layerMul × 折扣');
  assert(C1.talents === 0 && C1.cap > 0, '研究院容量 academyCap 为正数（' + C1.cap + '）');

  const C2 = J(`(function(){
    var c=acadRecruitCost(),r0=S.res[S.layer];
    recruitTalent();
    return {talents:S.academy.talents,spent:r0-S.res[S.layer],cost:c,next:acadRecruitCost()};
  })()`);
  assert(C2.talents === 1 && near(C2.spent, C2.cost, 0.5), '招募成功：扣招募价、人数 +1');
  assert(C2.next > C2.cost, '招募后下一人价格按 step 上涨（' + C2.cost + '→' + C2.next + '）');

  const C3 = J(`(function(){
    var cap=academyCap();
    S.academy.talents=cap;
    var r0=S.res[S.layer];
    recruitTalent();
    return {talents:S.academy.talents,cap:cap,resSame:Math.abs(S.res[S.layer]-r0)<1e-9};
  })()`);
  assert(C3.talents === C3.cap && C3.resSame === true, '达到容量上限后无法再招募（不扣资源）');

  const C4 = J(`(function(){
    freshRA();
    var c=acadOrgCost('bench'),r0=S.res[S.layer];
    upgradeAcadOrg('bench');
    return {lv:acadOrgLv('bench'),spent:r0-S.res[S.layer],cost:c,
            costNext:acadOrgCost('bench'),base:BAL('academy.org.bench.cost.0')};
  })()`);
  assert(C4.lv === 1 && near(C4.spent, C4.cost, 0.5), '组织升级：扣组织价、等级 +1');
  assert(C4.cost === Math.round(BAL('academy.org.bench.cost.0') * (ev('S.layer') + 1)),
    '组织价 = 该级底价 × (层+1)');
  assert(C4.costNext > C4.cost, '组织升级后下一级更贵');

  const C5 = J(`(function(){
    var max=BAL('academy.org.bench.max');
    S.academy.org.bench=max;
    var r0=S.res[S.layer];
    upgradeAcadOrg('bench');
    return {lv:acadOrgLv('bench'),max:max,resSame:Math.abs(S.res[S.layer]-r0)<1e-9};
  })()`);
  assert(C5.lv === C5.max && C5.resSame === true, '组织等级封顶后不再扣费升级');

  const C6 = J(`(function(){
    freshRA();
    S.flags.stage=8;
    var base=academySpeedMult();
    S.academy.talents=2;
    var withTalents=academySpeedMult();
    S.academy.org.bench=2;
    var withBench=academySpeedMult();
    return {base:base,t:withTalents,b:withBench,
            talentStep:BAL('academy.talentSpeed'),benchStep:BAL('academy.org.bench.speed')};
  })()`);
  assert(near(C6.t - C6.base, 2 * C6.talentStep, 1e-6), '院士每级带来 talentSpeed 研究加速');
  assert(near(C6.b - C6.t, 2 * C6.benchStep, 1e-6), '试验台每级带来 bench.speed 研究加速');

  const C7 = J(`(function(){
    freshRA();
    var cap0=academyCap();
    S.academy.org.ledger=2;
    return {cap0:cap0, cap:academyCap(), per:BAL('academy.org.ledger.slots')};
  })()`);
  assert(C7.cap === C7.cap0 + 2 * C7.per, '名册每级增加 2 个席位（容量 +2）');

  const C8 = J(`(function(){
    freshRA();
    S.academy.org.warden=1;
    var dis=1-Math.min(BAL('academy.recruit.maxDiscount'),1*BAL('academy.org.warden.discount'));
    var want=Math.max(1,Math.round(BAL('academy.recruit.base')*Math.pow(BAL('academy.recruit.step'),S.academy.talents||0)*Math.pow(S.layer+1,BAL('academy.recruit.layerMul'))*dis));
    return {cost:acadRecruitCost(),want:want};
  })()`);
  assert(C8.cost === C8.want, '监工提供招募折扣（且受 maxDiscount 封顶）');

  const C9 = J(`(function(){
    freshRA();
    var c=acadRecruitCost();S.res[S.layer]=0;
    recruitTalent();
    return {talents:S.academy.talents};
  })()`);
  assert(C9.talents === 0, '资源不足时招募失败（人数不变）');

  /* ================= D. 潜意识升级 / 穿越者升格 ================= */
  ev('freshRA()');
  const D1 = J(`(function(){
    var k='coord';
    var want=Math.round(BAL('legion.subordinates.'+k+'.base')*Math.pow(BAL('legacy.subCost.powArg1'),(S.sub[k]||0)));
    return {cost:subCost(k),want:want,base:BAL('legion.subordinates.'+k+'.base')};
  })()`);
  assert(D1.cost === D1.want, '潜意识升级价 = 底价 × 幂次^当前等级');
  const D2 = J(`(function(){
    var layer=BAL('legacy.upgradeSub.spendResArg1');
    var r0=S.res[layer],c=subCost('coord');
    upgradeSub('coord');
    return {lv:S.sub.coord,spent:r0-S.res[layer],cost:c,layer:layer};
  })()`);
  assert(D2.lv === 1 && near(D2.spent, D2.cost, 0.5), '潜意识升级：扣费且等级 +1');
  const D3 = J(`(function(){
    var layer=BAL('legacy.upgradeSub.spendResArg1');
    var max=BAL('legacy.upgradeSub.operand');
    S.sub.coord=max;var r0=S.res[layer];
    upgradeSub('coord');
    return {lv:S.sub.coord,max:max,resSame:Math.abs(S.res[layer]-r0)<1e-9};
  })()`);
  assert(D3.lv === D3.max && D3.resSame === true, '潜意识等级封顶后不再扣费');
  const D4 = J(`(function(){
    freshRA();S.sub.coord=0;S.res[BAL('legacy.upgradeSub.spendResArg1')]=0;
    upgradeSub('coord');
    return {lv:S.sub.coord};
  })()`);
  assert(D4.lv === 0, '资源不足时潜意识升级失败');

  ev('freshRA()');
  assert(ev(`hostAscendCost()===Math.round(BAL('ascend.cost')*(S.layer+1))`), '升格花费 = ascend.cost × (层+1)');
  const D5 = J(`(function(){
    freshRA();hostFix({quality:4});
    hostAscendDo('h_t');
    return {hosts:Object.keys(S.godS.hosts).length,gens:Object.keys(S.generals).length};
  })()`);
  assert(D5.hosts === 1 && D5.gens === 0, '未满 5 星的穿越者不能升格');
  const D6 = J(`(function(){
    freshRA();hostFix({quality:5,state:'planted',plane:'x'});
    var c=hostAscendCost(),r0=S.res[0];
    hostAscendDo('h_t');
    return {hosts:Object.keys(S.godS.hosts).length,gens:Object.keys(S.generals).length,resSame:Math.abs(S.res[0]-r0)<1e-9};
  })()`);
  assert(D6.hosts === 1 && D6.gens === 0 && D6.resSame === true, '已投放位面的穿越者不能升格');
  const D7 = J(`(function(){
    freshRA();hostFix({quality:5,state:'idle'});
    hostGearAdd(hostGearRoll(3));
    var gid=S.gearBag[0].id;
    hostEquip('h_t',gid);
    var equipped=!!Object.keys(S.godS.hosts.h_t.equip||{}).length;
    var bag0=S.gearBag.length;
    var c=hostAscendCost(),r0=S.res[0];
    hostAscendDo('h_t');
    var gens=Object.values(S.generals);
    return {equipped:equipped,hosts:Object.keys(S.godS.hosts).length,gens:gens.length,
            spent:r0-S.res[0],cost:c,bagAfter:S.gearBag.length,
            name:gens[0]&&gens[0].name,quality:gens[0]&&gens[0].quality,
            dims:gens[0]?gens[0].dims:null,dimMul:BAL('ascend.dimMul'),dim0:SIX_DIM[0]};
  })()`);
  assert(D7.equipped === true, '升格前先把装备装上（用于验证回收）');
  assert(D7.hosts === 0 && D7.gens === 1, '5 星空闲穿越者升格为魔将：穿越者移除、魔将 +1');
  assert(near(D7.spent, D7.cost, 0.5), '升格按 hostAscendCost 扣费');
  assert(D7.name === '试体', '升格后保留原名字');
  assert(D7.quality === 4, '升格后按四品魔将生成（GEN_QUALITY[4]）');
  assert(D7.dims && D7.dims[D7.dim0] === Math.min(12, Math.round(4 * D7.dimMul)),
    '六维按 ascend.dimMul 折算并夹取 12（' + (D7.dims ? D7.dims[D7.dim0] : 'null') + '）');
  assert(D7.bagAfter >= 1, '升格时身上的装备被回收进背包');

  const D8 = J(`(function(){
    freshRA();hostFix({quality:5,state:'idle'});S.res[0]=0;
    hostAscendDo('h_t');
    return {hosts:Object.keys(S.godS.hosts).length,gens:Object.keys(S.generals).length};
  })()`);
  assert(D8.hosts === 1 && D8.gens === 0, '资源不足时升格失败');

  /* ================= E. 旧档清洗 ================= */
  const E1 = J(`(function(){
    freshRA();
    S.academy.org={ledger:99,bench:-3,warden:'x',inner:null};
    S.flags.stage=8;
    sanitizeLoaded();
    return {ledger:S.academy.org.ledger,bench:S.academy.org.bench,warden:S.academy.org.warden,inner:S.academy.org.inner,
            max:BAL('academy.org.ledger.max')};
  })()`);
  assert(E1.ledger === E1.max, '旧档清洗：组织等级超上限被夹取');
  assert(E1.bench === 0 && E1.warden === 0 && E1.inner === 0, '旧档清洗：负数/非法组织等级归 0');

  const E2 = J(`(function(){
    S.explore.cur='not_a_project';
    sanitizeLoaded();
    return S.explore.cur;
  })()`);
  assert(E2 === null, '旧档清洗：探究 cur 指向不存在的项目时清空');

  const E3 = J(`(function(){
    S.sub={buy:'x',coord:99,eat:-2,policy:'nope',reserve:999,master:true};
    sanitizeLoaded();
    return {buy:S.sub.buy,coord:S.sub.coord,eat:S.sub.eat,policy:S.sub.policy,reserve:S.sub.reserve};
  })()`);
  assert(E3.coord <= 5 && E3.coord >= 0, '旧档清洗：潜意识等级夹到 0~5');
  assert(E3.buy === 0 && E3.eat === 0, '旧档清洗：非法等级归 0');
  assert(E3.policy === 'balance' && E3.reserve <= 90, '旧档清洗：策略回退 balance、预留比例受限');

  const E4 = J(`(function(){
    freshRA();
    S.research={techId:'tj_legion1',at:S.t+30,dur:60};
    S.explore.cur=null;S.explore.queue=[];S.explore.prog={};
    sanitizeLoaded();
    return {research:S.research,cur:S.explore.cur};
  })()`);
  assert(E4.research === null, '旧档清洗：旧 research 字段并入探究后清空');

  /* ================= 收尾 ================= */
  const real = errors.filter(e => !/Missing text/.test(e));
  assert(real.length === 0, '整轮运行没有未捕获错误' + (real.length ? '：' + real[0] : ''));

  console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
  if (fail) console.error(failures.join('\n'));
  win.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
