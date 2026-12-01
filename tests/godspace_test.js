/* 主神空间 / 坐标 / 穿越者 / 潜意识托管 / 离线结算 / 旧档兼容 运行时测试。
 * 用法：node tests\godspace_test.js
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
const J = expr => { const v = ev(expr); return typeof v === 'string' ? JSON.parse(v) : (v === undefined ? undefined : JSON.parse(JSON.stringify(v))); };

let pass = 0, fail = 0;
const failures = [];
function assert(cond, msg) {
  if (cond) { pass++; console.log('ok  ' + msg); }
  else { fail++; failures.push(msg); console.error('FAIL ' + msg); }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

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
  assert(ev('typeof S') === 'object', '主程序已启动（S 可访问）');

  /* ---------- 注入测试辅助函数 ---------- */
  ev(`
window.freshGod=function(){
  startNewRun();
  S.flags.act1Done=true;S.flags.act1Line='dark';
  S.flags.act2=true;S.flags.act2Line='dark';S.flags.act2Done=true;S.flags.act2Ending='dark_take';
  S.flags.storyV13=true;S.flags.sysMigrated=true;
  S.flags.act3Sys={dao:1,events:1,fac:1,generals:1,god:1,hunts:1,legion:1,log:1,planes:1,realm:1,concept:1,sub:1,endgame:1,acad:1};
  S.flags.stage=8;S.flags.stageEnterAt=0;S.t=200000;S.layer=3;
  S.res=[1e12,1e12,1e12,1e12];S.coord=0;S.daohen=1e6;
  S.legion={count:0,tier:0,diet:'mid'};
  S.godS=null;S.gearBag=[];godInit();
  S.godS.stage=3;S.godS.area=40;S.godS.bp={};S.godS.builtB={};
  S.freeTargets=[[],[],[],[]];
  S.hunts={};S.pending=[];S.storyQ=[];S.evCd=1e9;
  S.sub={buy:0,eat:0,admin:0,policy:'balance',reserve:40,master:true,huntOn:false,coordOn:true,spaceOn:true,legionOn:true,researchOn:true};
  try{Modal.close(true);}catch(e){}
  return true;
};
/* 造一个可控的穿越者（不走随机） */
window.hostFixture=function(over){
  var h={id:'h_test',name:'测试体',state:'idle',bp:'cultivate',world:0,rank:1,
    dims:{str:4,agi:4,spi:4,wit:4,cha:4,luck:4},soulLv:3,will:60,quality:2,dep:50,
    jumps:1,maxJumps:1,age:0,lifeBase:100,life:100,gear:{},equip:{},traits:[],log:[],plane:null};
  if(over)for(var k in over)h[k]=over[k];
  S.godS.hosts[h.id]=h;
  return h;
};
window.addTargets=function(n,L){
  L=(L===undefined)?S.layer:L;
  S.freeTargets[L]=S.freeTargets[L]||[];
  for(var i=0;i<n;i++)S.freeTargets[L].push({id:'t'+L+'_'+i,name:'测试位面'+i,size:'medium',value:2000000,prog:0,resistance:100,civ:'xiuxian',layer:L});
  return S.freeTargets[L];
};
true;`);

  /* ================= A. 建筑 ================= */
  ev('freshGod()');
  const bDefs = ev(`(function(){
    var out=[],bad=[];
    for(var i=0;i<GOD_BIDS.length;i++){
      var b=godB(GOD_BIDS[i]);
      out.push(GOD_BIDS[i]);
      if(!(typeof b.stage==='number'&&typeof b.area==='number'&&typeof b.cost==='number'&&typeof b.upkeep==='number'&&typeof b.max==='number'))bad.push(GOD_BIDS[i]);
    }
    return JSON.stringify({n:out.length,bad:bad});
  })()`);
  assert(JSON.parse(bDefs).n === 13, 'GOD_BIDS 共 13 座建筑');
  assert(JSON.parse(bDefs).bad.length === 0, '13 座建筑的 stage/area/cost/upkeep/max 都是数值');

  assert(ev(`(function(){
    S.godS.bp={};S.godS.builtB={};S.godS.area=40;S.res[0]=1e12;
    godBuild('catch');
    return (S.godS.builtB.catch||0)===0;
  })()`), '没有蓝图时 godBuild 不生效');

  assert(ev(`(function(){
    S.godS.bp={catch:true};S.godS.builtB={};S.godS.area=40;S.res[0]=1e12;
    var before=S.res[0],cost=godBuildCost('catch');
    godBuild('catch');
    return (S.godS.builtB.catch||0)===1 && Math.abs((before-S.res[0])-cost)<0.5;
  })()`), '录入蓝图后 godBuild 成功并按 godBuildCost 扣资源');

  assert(ev(`(function(){
    S.godS.builtB={catch:0};var c0=godBuildCost('catch');
    S.godS.builtB={catch:2};var c2=godBuildCost('catch');
    return c2===Math.round(c0*Math.pow(BAL('godspace.buildCostStep'),2));
  })()`), '建筑造价按 buildCostStep 逐级递增');

  assert(ev(`(function(){
    S.godS.bp={catch:true};S.godS.builtB={};S.godS.area=0;S.res[0]=1e12;
    godBuild('catch');
    return (S.godS.builtB.catch||0)===0;
  })()`), '面积不足时无法建造');

  assert(ev(`(function(){
    var max=BAL('godspace.build.catch.max');
    S.godS.bp={catch:true};S.godS.builtB={catch:max};S.godS.area=99;S.res[0]=1e12;
    godBuild('catch');
    return S.godS.builtB.catch===max;
  })()`), '建筑到达 max 等级后不再增加');

  assert(ev(`(function(){
    S.godS.stage=1;S.godS.bp={net:true};S.godS.builtB={};S.godS.area=99;S.res[0]=1e12;
    godBuild('net');
    return (S.godS.builtB.net||0)===0;
  })()`), '阶段不够时二阶建筑不能建');

  assert(ev(`(function(){
    S.godS.stage=3;S.godS.builtB={catch:2,pool:1,chart:3};
    var want=2*BAL('godspace.build.catch.upkeep')+1*BAL('godspace.build.pool.upkeep')+3*BAL('godspace.build.chart.upkeep');
    return godUpkeep()===want;
  })()`), '维护费 = Σ 等级 × 单级维护');

  assert(ev(`(function(){
    S.godS.builtB={catch:2};
    var used=godAreaUsed();
    return used===2*BAL('godspace.build.catch.area');
  })()`), '已用面积按建筑等级累计');

  assert(ev(`(function(){
    S.godS.area=10;S.res[0]=1e12;
    var c=godAreaCost(),a0=S.godS.area,r0=S.res[0];
    godBuyArea();
    return S.godS.area===a0+1 && Math.abs((r0-S.res[0])-c)<0.5;
  })()`), '买面积：面积 +1 且扣 godAreaCost');

  /* 阶段晋升 */
  assert(ev(`(function(){
    S.flags.stage=8;S.godS.stage=1;S.res[0]=1e12;
    var c=godUpgradeCost(2);godUpgradeDo();
    return S.godS.stage===2;
  })()`), '满足门槛时 godUpgradeDo 升到第二阶段');
  assert(ev(`(function(){
    S.flags.stage=8;S.godS.stage=2;S.res[0]=1e12;
    godUpgradeDo();
    return S.godS.stage===3;
  })()`), '第二阶段可再升到主神空间');

  /* ================= B. 坐标 ================= */
  ev('freshGod()');
  assert(ev(`(function(){
    S.layer=3;S.godS.builtB={chart:5};
    var want=BAL('coords.rate.base')+3*BAL('coords.rate.layer')+5*BAL('coords.rate.chart');
    return Math.abs(coordRate()-want)<1e-12;
  })()`), 'coordRate = 基础 + 层数 + 星图台等级');

  assert(ev(`(function(){
    S.godS.builtB={};S.coord=0;
    var r=coordRate();tickCoord(100);
    return Math.abs(S.coord-r*100)<1e-6;
  })()`), 'tickCoord 按速率累加坐标');

  assert(ev(`(function(){
    S.coord=0;tickCoord(1e9);
    return S.coord===BAL('coords.cap');
  })()`), '坐标存量封顶于 coords.cap');

  assert(ev(`(function(){
    var a=coordReward({value:2000000});
    var b=coordReward({value:1});
    var want=Math.max(1,Math.round(Math.pow(2000000,BAL('coords.reward.pow'))/BAL('coords.reward.div')));
    return a===want && b===1;
  })()`), 'coordReward 按位面价值开方折算，最低 1');

  assert(ev(`(function(){
    S.coord=0;gainCoord({value:1e15},1);
    return S.coord===BAL('coords.cap');
  })()`), 'gainCoord 同样受 coords.cap 约束');

  assert(ev(`(function(){
    S.freeTargets[3]=[];S.coord=1000;
    var c0=S.coord,n0=S.freeTargets[3].length;
    coordReveal(false);
    return Math.abs((c0-S.coord)-BAL('coords.filter.cost'))<0.5 && S.freeTargets[3].length===n0+1;
  })()`), '解析普通坐标：扣 25、多一处位面');

  assert(ev(`(function(){
    S.freeTargets[3]=[];S.coord=1000;
    var c0=S.coord;
    coordReveal(true);
    var t=S.freeTargets[3][0];
    return Math.abs((c0-S.coord)-BAL('coords.filter.highCost'))<0.5 && !!t && !!t.rich && t.size!=='small';
  })()`), '筛高价值坐标：扣 80、产出非小型且标记 rich');

  assert(ev(`(function(){
    S.freeTargets[3]=[];S.coord=3;
    coordReveal(false);
    return S.coord===3 && S.freeTargets[3].length===0;
  })()`), '坐标不足时解析不扣不加');

  /* ================= C. 穿越者 ================= */
  ev('freshGod()');
  assert(ev(`(function(){
    S.godS.builtB={};S.godS.qual=10;S.res[0]=1e12;
    UI._soul=null;godCraftHost(true);
    return UI._soul===null;
  })()`), '没有系统工坊时造不出穿越者');

  assert(ev(`(function(){
    S.godS.builtB={syshop:1};S.godS.qual=10;S.res[0]=1e12;S.godS.hosts={};
    UI._soul=null;godCraftHost(true);
    return !!UI._soul;
  })()`), '有系统工坊 + 合格灵魂时可以开制造');

  assert(ev(`(function(){
    S.godS.builtB={syshop:1,sysfactory:1};S.godS.qual=10;S.res[0]=1e12;S.godS.hosts={};
    UI._soul=null;godCraftHost(true);
    var cost=UI._soul.cost,r0=S.res[0],q0=S.godS.qual;
    godPickSoul('__auto');
    return Object.keys(S.godS.hosts).length===1
      && Math.abs((r0-S.res[0])-cost)<0.5
      && Math.abs((q0-S.godS.qual)-BAL('godspace.craft.qual'))<1e-9;
  })()`), '选系统后：扣造价、扣合格灵魂、入库一名穿越者');

  assert(ev(`(function(){
    S.godS.builtB={syshop:1,reinc:2};S.godS.hosts={};S.godS.qual=10;S.res[0]=1e12;
    UI._soul=null;godCraftHost(true);godPickSoul('__auto');
    var h=Object.values(S.godS.hosts)[0];
    return h.jumps===h.maxJumps && h.maxJumps===1+godJumpBonus() && godJumpBonus()>0;
  })()`), '轮回殿提高穿越者穿越次数上限');

  assert(ev(`(function(){
    S.godS.hosts={};
    var g=hostGearRoll(5);
    return g.life === 5*BAL('hostgear.lifePerTier') && g.tier===5;
  })()`), '装备品级带来寿命加成字段 life = tier × lifePerTier');

  assert(ev(`(function(){
    S.godS.hosts={};S.gearBag=[];
    hostFixture({traits:[],lifeBase:100,life:100});
    hostGearAdd(hostGearRoll(5));
    var g=S.gearBag[0],h=S.godS.hosts.h_test;
    hostEquip('h_test',g.id);
    var withGear=h.life;
    return withGear===Math.round(100*(1+5*BAL('hostgear.lifePerTier')));
  })()`), '装备后按基础寿命重算（获得 +20% 寿命）');

  assert(ev(`(function(){
    var h=S.godS.hosts.h_test;
    var g=(h.equip||{}).weapon||(h.equip||{}).armor||(h.equip||{}).token;
    hostUnequip('h_test',(g&&g.slot)||'weapon');
    return h.life===100;
  })()`), '卸下装备后寿命回落（不叠加）');

  assert(ev(`(function(){
    hostFixture({traits:['long'],lifeBase:100,life:100,id:'h_long'});
    var h=S.godS.hosts.h_long;
    hostRecalcLife(h);
    return h.life===Math.round(100*(1+0.4));
  })()`), '特质「长生」参与寿命重算（+40%）');

  assert(ev(`(function(){
    S.godS.hosts={};S.gearBag=[];
    hostFixture({traits:['long'],lifeBase:100,life:100,id:'h_combo'});
    hostGearAdd(hostGearRoll(5));
    hostEquip('h_combo',S.gearBag[0].id);
    var h=S.godS.hosts.h_combo;
    var want=Math.round(100*(1+0.4+5*BAL('hostgear.lifePerTier')));
    return h.life===want;
  })()`), '寿命加成 = 特质 + 装备，两者叠加正确');

  assert(ev(`(function(){
    S.freeTargets[3]=[];addTargets(1,3);
    S.godS.hosts={};hostFixture({jumps:2,id:'h_plant'});
    var t=S.freeTargets[3][0];
    godPlantHost('h_plant',t.id);
    var h=S.godS.hosts.h_plant;
    return h.state==='planted' && h.jumps===1 && t.hostId==='h_plant';
  })()`), '投放穿越者：state=planted、次数 -1、位面记录宿主');

  assert(ev(`(function(){
    var h=S.godS.hosts.h_plant;
    h.prog=1;godExtract('h_plant');
    return !!S.godS.hosts.h_plant;
  })()`), '渗透进度不足时不能抽系统');

  assert(ev(`(function(){
    var h=S.godS.hosts.h_plant,t=tgtById(h.plane);
    h.prog=BAL('godspace.extractMin');h.dep=99;h.traits=[];
    godExtract('h_plant');
    return !!t.breached && (t.press||0)>=BAL('godspace.invade.pressMin');
  })()`), '渗透足够时抽系统成功：位面进入破防态');

  assert(ev(`(function(){
    S.freeTargets[3]=[];addTargets(1,3);
    var t=S.freeTargets[3][0];t.breached=true;t.press=100;
    S.legion={count:0,tier:0,diet:'mid'};
    var n0=S.freeTargets[3].length;
    godInvade(t.id);
    return S.freeTargets[3].length===n0;
  })()`), '军团战力不足时无法入侵');

  assert(ev(`(function(){
    S.freeTargets[3]=[];addTargets(1,3);
    var t=S.freeTargets[3][0];t.breached=true;t.press=100;
    var need=godInvadeNeed(t);
    S.legion={count:1,tier:0,diet:'mid'};
    var guard=0;
    while(legionTotalPower()<need&&guard++<40)S.legion.count*=10;
    var n0=S.freeTargets[3].length,c0=S.coord;
    godInvade(t.id);
    return S.freeTargets[3].length===n0-1 && S.coord>c0;
  })()`), '战力足够时入侵成功：目标移除并结算坐标');

  /* ================= D. 潜意识托管 ================= */
  ev('freshGod()');
  assert(ev(`(function(){
    S.freeTargets[3]=[];S.coord=100;
    S.sub=Object.assign({},S.sub,{master:true,coord:1,coordOn:true,coordT:0});
    var c0=S.coord;tickSub(1);
    return Math.abs((c0-S.coord)-BAL('coords.filter.cost'))<0.5 && S.freeTargets[3].length===1;
  })()`), '托管：到计时后自动解析坐标');

  assert(ev(`(function(){
    S.freeTargets[3]=[];S.coord=1000;S.sub.coordT=0;
    S.sub=Object.assign({},S.sub,{coordOn:false});
    var c0=S.coord;tickSub(1);
    return S.coord===c0 && S.freeTargets[3].length===0;
  })()`), '托管开关关闭时不消耗坐标');

  assert(ev(`(function(){
    S.freeTargets[3]=[];S.coord=1000;
    S.sub=Object.assign({},S.sub,{coord:0,coordOn:true,coordT:0});
    var c0=S.coord;tickSub(1);
    return S.coord===c0;
  })()`), '托管模块等级为 0 时不触发');

  assert(ev(`(function(){
    S.godS.hosts={};S.godS.qual=10;S.res[0]=1e12;S.godS.builtB={syshop:1};
    S.sub=Object.assign({},S.sub,{space:1,spaceT:0,spaceOn:true});
    var n0=Object.keys(S.godS.hosts).length;
    tickSub(1);
    return Object.keys(S.godS.hosts).length===n0+1;
  })()`), '托管：资源与灵魂充足时自动造人');

  assert(ev(`['space','legion','research','coord'].every(function(k){var s=subStatus(k);return typeof s==='string'&&s.length>0;})`),
    '托管各模块状态文案都能取到');

  /* ================= E. 离线结算 ================= */
  ev('freshGod()');
  assert(ev(`(function(){
    S.sub.coord=0;S.sub.space=0;
    var r=offlineSimV10(600);
    return !!r && typeof r.gain==='number' && typeof r.eff==='number' && typeof r.planes==='number' && typeof r.souls==='number';
  })()`), 'offlineSimV10 返回 gain/eff/planes/souls 汇总');

  assert(ev(`(function(){
    S.godS.builtB={};S.coord=0;S.sub.coord=0;S.sub.space=0;
    var rate=coordRate();
    var eff=(600<BAL('offline.offlineSimV10.operand_v2'))?BAL('offline.offlineSimV10.value'):BAL('offline.offlineSimV10.value_v2');
    offlineSimV10(600);
    var want=rate*600*eff;
    return S.coord>0 && Math.abs(S.coord-want)<=Math.max(1e-6,want*0.01);
  })()`), '离线坐标产出 = 坐标速率 × 时长 × 离线效率');

  ev('freshGod()');
  const onlineDrain = ev(`(function(){
    S.godS.builtB={catch:5};S.res[0]=1e9;
    var r0=S.res[0];godTick(600);
    return r0-S.res[0];
  })()`);
  assert(onlineDrain > 0, '在线：维护费照扣（' + Math.round(onlineDrain) + '）');

  assert(ev(`(function(){
    S.godS.builtB={catch:5};S.res[0]=1e9;S.sub.coord=0;S.sub.space=0;
    var r0=S.res[0];
    offlineSimV10(600);
    return S.res[0]>=r0;
  })()`), '离线：维护费不计（资源不会被吃空）');

  assert(ev(`(function(){
    S.sub.coord=0;S.sub.space=0;offlineSimV10(60);
    return _offlineSim===false && _offlineFreeUpkeep===false && Save.enabled===true;
  })()`), '离线结算结束后 _offlineSim / _offlineFreeUpkeep / Save.enabled 全部复位');

  /* ================= F. 旧档 / 脏档 ================= */
  ev('freshGod()');
  assert(ev(`(function(){
    S.gearBag='notarray';sanitizeLoaded();
    return Array.isArray(S.gearBag) && S.gearBag.length===0;
  })()`), '旧档清洗：gearBag 非数组被修正为空数组');

  assert(ev(`(function(){
    S.gearBag=[{id:'g_old',slot:'weapon',tier:3,nm:'旧装备',rate:0.03,press:3,willSave:0.03}];
    sanitizeLoaded();
    var g=S.gearBag[0];
    return typeof g.life==='number' && Math.abs(g.life-3*BAL('hostgear.lifePerTier'))<1e-9;
  })()`), '旧档清洗：老装备补上寿命加成字段');

  assert(ev(`(function(){
    S.godS.hosts={};S.gearBag=[];
    S.godS.hosts.h_old={id:'h_old',name:'老档体',state:'idle',traits:[],equip:{},dims:{},quality:1,soulLv:1,will:50,dep:50,jumps:1,maxJumps:1,age:0,life:150};
    sanitizeLoaded();
    var h=S.godS.hosts.h_old;
    return h.lifeBase===150 && h.life===150;
  })()`), '旧档清洗：宿主缺 lifeBase 时用 life 补齐，寿命不变');

  assert(ev(`(function(){
    S.godS.built=true;S.godS.batchN=3;S.godS.sysCd=7;
    sanitizeLoaded();
    return !('built' in S.godS) && !('batchN' in S.godS) && !('sysCd' in S.godS);
  })()`), '旧档清洗：删除 godS.built / batchN / sysCd 死字段');

  assert(ev(`(function(){
    S.godS=null;S.coord='12';S.gearBag='x';
    sanitizeLoaded();
    startNewRun();
    return true;
  })()`), '没有主神空间的旧档也能清洗 + 重开新档');

  /* ================= G. 主神空间上手引导（三线结合） ================= */
  ev('freshGod()');
  ev('S.godS.stage=1;S.flags.godGuide=0;');
  assert(ev(`(function(){S.godS.bp={};S.godS.builtB={};return UI.godGuideStep();})()`) === 1,
    '引导第 1 步：还没蓝图 → 先去研究院');
  assert(ev(`(function(){S.godS.bp={catch:true};return UI.godGuideStep();})()`) === 2,
    '引导第 2 步：蓝图到手 → 建灵魂捕捞船');
  assert(ev(`(function(){S.godS.builtB={catch:1};return UI.godGuideStep();})()`) === 3,
    '引导第 3 步：有船 → 建灵魂池与筛选工厂');
  assert(ev(`(function(){S.godS.builtB={catch:1,pool:1,filter:1};return UI.godGuideStep();})()`) === 4,
    '引导第 4 步：产线齐了 → 造第一个穿越者');
  assert(ev(`(function(){S.godS.builtB={catch:1,pool:1,filter:1,syshop:1};S.godS.hosts={};hostFixture({});return UI.godGuideStep();})()`) === 5,
    '引导第 5 步：有人了 → 投放到位面');
  assert(ev(`(function(){
    S.freeTargets[3]=[];addTargets(1,3);
    godPlantHost('h_test',S.freeTargets[3][0].id);
    return UI.godGuideStep();
  })()`) === 6, '引导第 6 步：已投放 → 抽系统/军团入侵');
  assert(ev(`(function(){S.freeTargets[3][0].breached=true;return UI.godGuideStep();})()`) === 0,
    '位面破防后引导自动结束');

  assert(ev(`(function(){
    var lines=['dark','horror','god'];
    for(var i=1;i<=6;i++){for(var j=0;j<3;j++){var k='godguide.s'+i+'.'+lines[j];var v=(window.EXPLORE_TEXT.game||{})[k];if(typeof v!=='string'||v.length<6)return 'missing '+k;}}
    return 'ok';
  })()`) === 'ok', '六步引导文案三线齐全（18 条）');
  assert(ev(`(function(){
    var g=window.EXPLORE_TEXT.game,d=g['godguide.s2.dark'],h=g['godguide.s2.horror'],o=g['godguide.s2.god'];
    return d!==h && h!==o && d!==o;
  })()`), '三线引导文案确实分写（不是同一句复用）');

  assert(ev(`(function(){S.flags.godGuide=-1;return UI.godGuideStep();})()`) === 0,
    '跳过引导后不再出现');
  assert(ev(`(function(){S.flags.godGuide=0;S.godS.stage=2;return UI.godGuideStep();})()`) === 0,
    '进入第二阶段后引导不再出现');

  assert(ev(`(function(){
    S.flags.godGuide=0;S.godS.stage=1;S.godS.bp={};S.godS.builtB={};
    S.ui.tab='god';UI.dirty.add('all');UI.render();
    var el=document.querySelector('.god-guide');
    return !!el && el.innerHTML.length>20 && /第一步|第 1 步|第一次开门/.test(el.textContent);
  })()`), '主神空间页会渲染引导卡片');

  assert(ev(`(function(){
    S.flags.godGuide=-1;UI.dirty.add('all');UI.render();
    return !document.querySelector('.god-guide');
  })()`), '跳过引导后主神空间页不再渲染卡片');

  assert(ev(`(function(){
    S.flags.godGuide=0;S.godS.stage=1;S.godS.bp={};S.godS.builtB={};
    var out={};
    ['dark','horror','god'].forEach(function(ln){
      S.flags.bodyLine=ln;S.flags.act1Line=ln;UI.dirty.add('all');UI.render();
      var el=document.querySelector('.god-guide .gg-b');
      out[ln]=el?el.textContent:'';
    });
    return out.dark.length>4 && out.dark!==out.horror && out.horror!==out.god && out.dark!==out.god;
  })()`), '切换剧情线时引导文案跟着变');

  assert(ev(`(function(){
    delete S.flags.godGuide;
    S.godS.stage=1;S.godS.hosts={};
    hostFixture({id:'h_old2'});
    sanitizeLoaded();
    return S.flags.godGuide===-1;
  })()`), '旧档清洗：已有穿越者的存档自动跳过引导');

  /* ================= H. 建筑触发式事件（三线结合） ================= */
  ev('freshGod()');
  const bevIds = 'catch,pool,filter,syshop,chart,net,pipe,bubble,robot,sysfactory,throne,reinc,karma'.split(',');
  assert(ev(`Object.keys(EV).filter(function(k){return k.indexOf('bev_')===0;}).length`) === 16,
    '13 座建筑各注册了一个通用触发事件 + 3 个三线专属事件（共 16 个）');
  assert(ev(`(function(){
    var bad=[];
    ['catch','pool','filter','syshop','chart','net','pipe','bubble','robot','sysfactory','throne','reinc','karma'].forEach(function(id){
      var d=EV['bev_'+id];
      if(!d||!d.title||typeof d.cond!=='function'||typeof d.text!=='function'||!d.choices||d.choices.length!==2||!(d.weight>0))bad.push(id);
    });
    return bad.join(',');
  })()`) === '', '13 个事件都有标题/条件/正文/两个选项/正权重');

  assert(ev(`(function(){
    S.godS.builtB={};S.godS.bp={};
    var gate=EV['bev_bubble'].cond();
    S.godS.builtB.bubble=1;
    return gate===false && EV['bev_bubble'].cond()===true;
  })()`), '建筑没建起来时事件不触发，建起来后才可能触发');

  assert(ev(`(function(){
    S.godS.builtB={bubble:1};S.pending=[];delete S.flags['ev:bev_bubble'];
    triggerEvent('bev_bubble');
    var p=S.pending.filter(function(x){return x.evId==='bev_bubble';})[0];
    return !!p && p.choices.length===2 && p.text.length>4;
  })()`), '事件触发后进入卷宗（storyCard，不会静默结算）');

  assert(ev(`(function(){
    S.pending=[];delete S.flags['ev:bev_bubble'];
    S.godS.builtB={bubble:1};S.godS.souls=1000;S.godS.qual=0;S.res[0]=1e9;
    triggerEvent('bev_bubble');
    var p=S.pending.filter(function(x){return x.evId==='bev_bubble';})[0];
    var r0=S.res[0],s0=S.godS.souls;
    chooseEvent(p.uid,0,false,true);
    return (r0-S.res[0])/r0>0.04 && S.godS.souls===s0;
  })()`), '事件选项 A（压下去）：扣寿元、不动灵魂');

  assert(ev(`(function(){
    S.pending=[];delete S.flags['ev:bev_bubble'];
    S.godS.builtB={bubble:1};S.godS.souls=1000;S.godS.qual=0;S.res[0]=1e9;
    triggerEvent('bev_bubble');
    var p=S.pending.filter(function(x){return x.evId==='bev_bubble';})[0];
    chooseEvent(p.uid,1,false,true);
    return S.godS.souls===0 && S.godS.qual>=5;
  })()`), '事件选项 B（由它去）：灵魂清空、换回合格灵魂');

  assert(ev(`(function(){
    var out={};
    ['dark','horror','god'].forEach(function(ln){
      S.flags.bodyLine=ln;S.flags.act1Line=ln;
      out[ln]=EV['bev_karma'].text();
    });
    return out.dark!==out.horror && out.horror!==out.god && out.dark!==out.god && out.dark.length>8;
  })()`), '同一事件的三线正文互不相同');

  assert(ev(`(function(){
    var miss=[];
    ['catch','pool','filter','syshop','chart','net','pipe','bubble','robot','sysfactory','throne','reinc','karma'].forEach(function(id){
      ['dark','horror','god'].forEach(function(ln){
        var v=(window.EXPLORE_TEXT.game||{})['bev.'+id+'.'+ln];
        if(typeof v!=='string'||v.length<8)miss.push('bev.'+id+'.'+ln);
      });
      if(typeof (window.EXPLORE_TEXT.game||{})['bev.'+id+'.t']!=='string')miss.push('bev.'+id+'.t');
    });
    return miss.join(',');
  })()`) === '', '13 个事件的三线正文与标题文案齐全（52 条）');

  assert(ev(`(function(){
    S.pending=[];delete S.flags['ev:bev_bubble'];
    S.godS.builtB={bubble:1};triggerEvent('bev_bubble');
    S.pending=[];triggerEvent('bev_bubble');
    return S.flags['ev:bev_bubble']===true && S.pending.length===0;
  })()`), '一次性事件只触发一次');

  assert(ev(`(function(){
    S.pending=[];delete S.flags['ev:bev_robot'];S.godS.builtB={robot:2};S.godS.qual=0;S.res[0]=1e9;
    triggerEvent('bev_robot');
    var p=S.pending.filter(function(x){return x.evId==='bev_robot';})[0];
    if(!p)return false;
    p.deadline=0;S.t+=10;EventSystem.tick(1);
    /* 超时走兜底选项（压下去）：扣寿元 + 机器人厂降一级，但不会挂机白丢东西 */
    return S.pending.filter(function(x){return x.evId==='bev_robot';}).length===0
      && S.godS.builtB.robot===1 && S.res[0]<1e9;
  })()`), '事件超时会按兜底选项（压下去）自动结算');

  assert(ev(`(function(){
    var bad=[];
    ['catch','pool','filter','syshop','chart','net','pipe','bubble','robot','sysfactory','throne','reinc','karma'].forEach(function(id){
      var w=BAL('godspace.events.'+id+'.weight');
      if(!(typeof w==='number'&&w>0&&w<=2))bad.push(id+'='+w);
    });
    return bad.join(',');
  })()`) === '', '13 个建筑事件的权重都在 balance.js 里可调');

  assert(ev(`(function(){
    S.pending=[];delete S.flags['ev:bev_reinc'];S.godS.builtB={reinc:1};
    S.godS.hosts={};hostFixture({id:'h_reinc',jumps:1,maxJumps:1});
    triggerEvent('bev_reinc');
    var p=S.pending.filter(function(x){return x.evId==='bev_reinc';})[0];
    chooseEvent(p.uid,0,false,true);
    var h=S.godS.hosts.h_reinc;
    return h.maxJumps===2 && h.jumps===2;
  })()`), '轮回殿事件选项 A：给穿越者多一次穿越机会');

  assert(ev(`(function(){
    S.pending=[];delete S.flags['ev:bev_throne'];S.godS.builtB={throne:1};
    S.godS.hosts={};hostFixture({id:'h_thr',will:60});
    triggerEvent('bev_throne');
    var p=S.pending.filter(function(x){return x.evId==='bev_throne';})[0];
    chooseEvent(p.uid,1,false,true);
    return S.godS.hosts.h_thr.will===50;
  })()`), '王座事件选项 B：全体穿越者意志被削');

  /* ================= I. 潜意识未出场时不显示托管入口 ================= */
  ev(`freshGod();
      S.flags.act3Sys={planes:1,hunts:1,legion:1,events:1,log:1};
      S.hunts={};S.sub=Object.assign({},S.sub,{eat:0,huntOn:true,master:true});`);
  assert(ev(`!!UI && typeof sysUnlocked==='function' && sysUnlocked('sub')===false`),
    '军团未开时 sysUnlocked(sub)=false');
  assert(ev(`(function(){
    S.ui.tab='hunts';UI.dirty.add('all');UI.render();
    return !document.querySelector('[data-act="subHunt"]');
  })()`), '潜意识未出场：围猎页不渲染托管开关');
  assert(ev(`(function(){
    S.ui.tab='planes';S.coord=500;UI.dirty.add('all');UI.render();
    return !document.querySelector('[data-act="subCoordToggle"]');
  })()`), '潜意识未出场：坐标条不渲染托管开关');
  const subLockedTick = J(`(function(){
    var before=S.coord;
    tickSub(60);
    return {same:S.coord===before};
  })()`);
  assert(subLockedTick.same === true, '潜意识未出场：tickSub 不跑任何托管逻辑');

  ev(`S.flags.act3Sys.sub=1`);
  assert(ev(`(function(){
    S.ui.tab='hunts';UI.dirty.add('all');UI.render();
    return !!document.querySelector('[data-act="subHunt"]');
  })()`), '潜意识解锁后：围猎页重新出现托管开关');
  assert(ev(`(function(){
    S.ui.tab='planes';S.coord=500;UI.dirty.add('all');UI.render();
    return !!document.querySelector('[data-act="subCoordToggle"]');
  })()`), '潜意识解锁后：坐标条重新出现托管开关');

  /* ================= J. 三线专属建筑事件（E2） ================= */
  const E2a = J(`(function(){
    freshGod();
    S.flags.bodyLine='dark';S.flags.act1Line='dark';
    S.godS.builtB={net:1,chart:1,syshop:1,catch:1};
    var out={};
    ['bev_net_dark','bev_chart_horror','bev_syshop_god'].forEach(function(id){
      out[id]=!!(EV[id]&&EV[id].weight>0);
    });
    return out;
  })()`);
  assert(E2a.bev_net_dark && E2a.bev_chart_horror && E2a.bev_syshop_god,
    '三条线各注册了一个专属建筑事件（暗/恐怖/神明）');

  const E2b = J(`(function(){
    freshGod();
    S.flags.bodyLine='dark';S.flags.act1Line='dark';
    S.godS.builtB={net:1};
    var darkOk=EV['bev_net_dark'].cond()===true;
    S.flags.bodyLine='horror';S.flags.act1Line='horror';
    var horrorNo=EV['bev_net_dark'].cond()===false;
    S.flags.bodyLine='dark';S.flags.act1Line='dark';
    return {darkOk:darkOk,horrorNo:horrorNo};
  })()`);
  assert(E2b.darkOk && E2b.horrorNo, '专属事件只在自己那条线触发，别的线看不到');

  const E2c = J(`(function(){
    freshGod();
    S.flags.bodyLine='dark';S.flags.act1Line='dark';
    S.godS.builtB={net:1};
    S.res[0]=1e9;S.godS.souls=100000;S.godS.qual=10;
    var r0=S.res[0],s0=S.godS.souls,q0=S.godS.qual;
    EV['bev_net_dark'].choices[0].act();
    var press={res:r0-S.res[0],soul:s0-S.godS.souls,qual:S.godS.qual-q0};
    var r1=S.res[0],s1=S.godS.souls,q1=S.godS.qual;
    EV['bev_net_dark'].choices[1].act();
    var letgo={res:r1-S.res[0],soul:s1-S.godS.souls,qual:S.godS.qual-q1};
    return {press:press,letgo:letgo};
  })()`);
  assert(E2c.press.res > 0 && E2c.letgo.qual > 0 && E2c.letgo.soul === 0,
    '专属事件的「压下去/放手」后果不同（压下去赔钱，放手得魂但吓到人）');

  const E2d = J(`(function(){
    freshGod();
    S.godS.builtB={catch:1};
    S.res[0]=1e9;S.godS.qual=10;S.godS.souls=100000;
    S.flags.bodyLine='dark';S.flags.act1Line='dark';
    var r0=S.res[0];EV['bev_catch'].choices[0].act();var dark=Math.round(r0-S.res[0]);
    S.res[0]=1e9;S.godS.qual=10;S.flags.bodyLine='god';S.flags.act1Line='god';
    var r1=S.res[0];EV['bev_catch'].choices[0].act();var god=Math.round(r1-S.res[0]);
    var godQual=S.godS.qual-10;
    return {dark:dark,god:god,godQual:godQual};
  })()`);
  assert(E2d.dark > E2d.god && E2d.godQual === 1,
    '同一条通用建筑事件，三线后果不同（暗线赔 2% 寿元，神明线只赔 1% 并涨魂品质）');

  /* ================= 收尾 ================= */
  const uncaught = errors.filter(e => !/Missing text/.test(String(e && e.message || e)));
  assert(uncaught.length === 0, '整轮运行没有未捕获错误' + (uncaught.length ? '：' + String(uncaught[0]).slice(0, 160) : ''));

  console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
  if (fail) console.error(failures.join('\n'));
  win.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
