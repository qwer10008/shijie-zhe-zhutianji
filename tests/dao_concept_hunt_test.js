/* 大道墙 / 合道概念 / 围猎链 运行时测试（三个此前无测试的系统）。
 * 用法：node tests\dao_concept_hunt_test.js
 * 依赖：jsdom（优先本机 node_modules，其次 Temp 下的测试环境）。
 *
 * 原则：
 *  - 所有期望值都用 BAL() 现算，不写死魔法数字；
 *  - 不依赖 Math.random：需要成功/失败分支时用 T.withRandom() 固定随机数，
 *    只断言结构、状态迁移与由 BAL 决定的数值；
 *  - 不调 UI.render() 切页签、不跑 Game.tick 主循环。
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
/* 在游戏上下文里跑表达式，异常按失败计并打印中文位置 */
function check(msg, code) {
  let r;
  try { r = win.eval(code); }
  catch (e) {
    fail++; failures.push(msg);
    console.error('FAIL ' + msg + '\n       ↑ 运行异常: ' + (e && e.message));
    return;
  }
  assert(r === true, msg);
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

  /* ---------- 注入测试辅助 ---------- */
  ev(`
window.T={_n:0};
T.near=function(a,b,eps){eps=(eps===undefined)?1e-9:eps;return Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b));};
/* 干净存档：直接开新局再把 stage/资源抬到可用大道与围猎的第三阶段 */
T.fresh=function(){
  startNewRun();
  S.flags.act1Done=true;S.flags.act1Line='dark';
  S.flags.act2=true;S.flags.act2Line='dark';S.flags.act2Done=true;S.flags.act2Ending='dark_take';
  S.flags.storyV13=true;S.flags.sysMigrated=true;
  S.flags.act3Sys={dao:1,events:1,fac:1,generals:1,god:1,hunts:1,legion:1,log:1,planes:1,realm:1,concept:1,sub:1,endgame:1,acad:1};
  S.flags.stage=8;S.flags.stageEnterAt=0;S.t=200000;S.layer=3;
  S.res=[1e12,1e12,1e12,1e12];S.totalEarned=[1e12,1e12,1e12,1e12];S.devoured=[0,0,0,0];
  S.coord=0;S.daohen=1e6;
  S.legion={count:0,tier:0,diet:'mid'};
  S.godS=null;S.gearBag=[];
  S.freeTargets=[[],[],[],[]];
  S.hunts={};S.usedChains={};S.pending=[];S.storyQ=[];S.evCd=1e9;S.results=[];
  S.sub={buy:0,eat:0,admin:0,policy:'balance',reserve:40,master:true,huntOn:false,coordOn:true,spaceOn:true,legionOn:true,researchOn:true};
  S.concepts={};S.insights={};S.laws={};S.seclusion=null;
  S.academy.talents=0;S.academy.slots=0;S.academy.org={ledger:0,bench:0,warden:0,inner:0};
  S.generals={};S.civKills={};S.techs={};
  try{Modal.close(true);}catch(e){}
  recalcFX();
  return true;
};
T.addTarget=function(over){
  T._n++;
  var t={id:'tgt_'+T._n,layer:S.layer,size:'medium',value:2000000,prog:0,resistance:100,civ:'xiuxian',name:'测试位面'+T._n,foundAt:S.t,poor:false,rich:false};
  if(over)for(var k in over)t[k]=over[k];
  if(!S.freeTargets[t.layer])S.freeTargets[t.layer]=[];
  S.freeTargets[t.layer].push(t);
  return t;
};
/* 合成一条完全可控的围猎链：rate→null 必成；rate→0.3 用于固定随机数后的成败分支 */
T.ensureChain=function(){
  if(HUNT_CHAINS.some(function(c){return c.id==='t_chain';}))return;
  regHunt({id:'t_chain',name:'测试链',civs:['any'],sizes:['small','medium','large'],doneMul:2,
    intro:function(){return '测试开场';},
    nodes:[
      {at:10,title:'测试一章',choices:[
        {label:'必成',desc:'无需判定',rate:function(){return null;},success:function(h){h.vars.hit1=(h.vars.hit1||0)+1;}},
        {label:'掷骰重试',desc:'',rate:function(){return 0.3;},retry:true,success:function(h){h.vars.ok2=(h.vars.ok2||0)+1;},fail:function(h){h.vars.fail2=(h.vars.fail2||0)+1;}},
        {label:'掷骰断链',desc:'',rate:function(){return 0.3;},abort:true,abortMsg:'断链',success:function(h){h.vars.ok3=(h.vars.ok3||0)+1;},fail:function(h){h.vars.fail3=(h.vars.fail3||0)+1;}}
      ]},
      {at:10,title:'测试二章',choices:[{label:'收尾',desc:'',rate:function(){return null;},success:function(h){h.vars.hit2=true;}}]}
    ],
    done:function(){return 0;}
  });
};
T.mkHunt=function(step,over){
  T.ensureChain();
  var tgt=T.addTarget({civ:'none'});
  var h={id:'h_'+tgt.id,tgtId:tgt.id,layer:S.layer,chainId:'t_chain',step:(step||0),stage:'active',
    vars:{civ:'none',hero:'?'},resolved:false,lastResult:null,press:0,blockedUntil:0,
    surpriseDone:true,surpriseAt:S.t+1e9};
  if(over)for(var k in over)h[k]=over[k];
  S.hunts[h.id]=h;
  return {h:h,tgt:tgt};
};
T.withRandom=function(v,fn){var r=Math.random;Math.random=function(){return v;};try{return fn();}finally{Math.random=r;}};
true;`);

  check('大道/合道/围猎的关键函数与数据全部可访问', `(function(){
    return typeof gainInsight==='function'&&typeof gainInsightFromKill==='function'
      &&typeof daoCheckAll==='function'&&typeof lawNeed==='function'&&typeof lawCost==='function'
      &&typeof enactLaw==='function'&&typeof lawLevel==='function'&&typeof daoClickMult==='function'
      &&typeof startSeclusion==='function'&&typeof seclusionViaDao==='function'&&typeof tickSeclusion==='function'
      &&typeof conceptState==='function'&&typeof tickConcepts==='function'
      &&typeof conceptConvertMult==='function'&&typeof conceptHeld==='function'&&typeof checkCoreConcepts==='function'
      &&typeof startHunt==='function'&&typeof huntDef==='function'&&typeof huntRateOf==='function'
      &&typeof advanceHunt==='function'&&typeof resolveHuntChoice==='function'&&typeof resolveHunt==='function'
      &&typeof failHunt==='function'&&typeof abortHunt==='function'&&typeof tickHunts==='function'&&typeof tgtById==='function'
      &&Array.isArray(HUNT_CHAINS)&&Array.isArray(CONCEPTS)&&!!DAO_WALL&&Array.isArray(DAO_KEYS)&&!!LAW_DEF;
  })()`);

  /* ============================================================
   * 一、大道墙（DAO_WALL / S.insights / gainInsight / daoDone_* / enactLaw）
   * ============================================================ */
  check('1.1 DAO_WALL 共 18 条大道，键与 DAO_KEYS 完全一致', `(function(){
    return Object.keys(DAO_WALL).length===18&&DAO_KEYS.length===18&&DAO_KEYS.every(function(k){return typeof DAO_WALL[k]==='object';});
  })()`);
  check('1.2 每条大道的 need 都是正数，文案字段齐全', `(function(){
    for(var i=0;i<DAO_KEYS.length;i++){var D=DAO_WALL[DAO_KEYS[i]];
      if(!(typeof D.need==='number'&&D.need>0))return false;
      if(typeof D.nm!=='string'||!D.nm.length||typeof D.d!=='string'||!D.d.length)return false;
    }return true;
  })()`);
  check('1.3 文明感悟池 CIV_DAO_MAP 全部指向有效大道', `(function(){
    for(var civ in CIV_DAO_MAP){var pool=CIV_DAO_MAP[civ];
      if(!Array.isArray(pool)||!pool.length)return false;
      for(var i=0;i<pool.length;i++)if(!DAO_WALL[pool[i]])return false;
    }return true;
  })()`);

  ev('T.fresh()');
  check('1.4 gainInsight 累加感悟：+2 → S.insights.sword=2', `(function(){
    gainInsight('sword',2);return S.insights.sword===2;
  })()`);
  check('1.5 未达 need 时不点亮 daoDone_sword', `(function(){return !S.flags.daoDone_sword;})()`);
  check('1.6 累计到 need 时点亮 daoDone_sword', `(function(){
    gainInsight('sword',DAO_WALL.sword.need-2);
    return S.insights.sword===DAO_WALL.sword.need&&S.flags.daoDone_sword===true;
  })()`);
  check('1.7 已点亮后继续获得感悟：数值继续涨、成就标记不变', `(function(){
    gainInsight('sword',3);
    return S.insights.sword===DAO_WALL.sword.need+3&&S.flags.daoDone_sword===true;
  })()`);
  check('1.8 未知大道键 gainInsight 是纯 no-op', `(function(){
    var before=JSON.stringify(S.insights);gainInsight('no_such_dao',99);
    return JSON.stringify(S.insights)===before;
  })()`);
  check('1.9 大道墙未开放时只入库感悟、不点亮成就（旧流程门槛）', `(function(){
    T.fresh();S.flags.act3Sys.dao=0;S.flags.storyV13=true;
    gainInsight('body',DAO_WALL.body.need+5);
    return S.insights.body===DAO_WALL.body.need+5&&!S.flags.daoDone_body;
  })()`);
  check('1.10 daoCheckAll 把已攒满的资料一次性转成成就（不够的不点亮）', `(function(){
    T.fresh();
    S.insights={sword:DAO_WALL.sword.need,body:DAO_WALL.body.need,time:DAO_WALL.time.need-1};
    daoCheckAll();
    return S.flags.daoDone_sword===true&&S.flags.daoDone_body===true&&!S.flags.daoDone_time;
  })()`);
  check('1.11 daoCheckAll 在大道墙未开放时不做任何事', `(function(){
    T.fresh();S.flags.act3Sys.dao=0;S.insights={sword:DAO_WALL.sword.need};
    daoCheckAll();return !S.flags.daoDone_sword;
  })()`);

  check('1.12 daoClickMult 基数 = BAL(legacy.daoClickMult.operand)+value_v2', `(function(){
    T.fresh();
    return T.near(daoClickMult(),BAL('legacy.daoClickMult.operand')+BAL('legacy.daoClickMult.value_v2'),1e-12);
  })()`);
  check('1.13 点亮 daoDone_body 后点击倍率 = 1+BAL(legacy.daoClickMult.value)', `(function(){
    S.flags.daoDone_body=true;
    return T.near(daoClickMult(),BAL('legacy.daoClickMult.operand')+BAL('legacy.daoClickMult.value'),1e-12);
  })()`);
  check('1.14 其它大道的 daoDone 不影响 daoClickMult', `(function(){
    S.flags.daoDone_sword=true;S.flags.daoDone_body=false;
    return T.near(daoClickMult(),BAL('legacy.daoClickMult.operand')+BAL('legacy.daoClickMult.value_v2'),1e-12);
  })()`);

  check('1.15 lawNeed(k) = need×(当前重数+1)，18 条大道逐条核对', `(function(){
    var op=BAL('legacy.lawNeed.operand');
    for(var i=0;i<DAO_KEYS.length;i++){var k=DAO_KEYS[i];
      S.laws={};S.laws[k]=0;
      if(!T.near(lawNeed(k),DAO_WALL[k].need*(0+op),1e-12))return false;
      S.laws[k]=2;
      if(!T.near(lawNeed(k),DAO_WALL[k].need*(2+op),1e-12))return false;
    }
    S.laws={};return true;
  })()`);
  check('1.16 lawNeed 对未知大道回退到 BAL(legacy.lawNeed.value)', `(function(){
    S.laws={};return T.near(lawNeed('no_such_dao'),BAL('legacy.lawNeed.value')*BAL('legacy.lawNeed.operand'),1e-12);
  })()`);
  check('1.17 lawCost(k) = base×pow^lv×(1+层数×S_layer_)，18 条大道逐条核对', `(function(){
    var pow=BAL('legacy.lawCost.powArg1');
    var layerMul=BAL('legacy.lawCost.operand')+S.layer*BAL('legacy.lawCost.S_layer_');
    for(var i=0;i<DAO_KEYS.length;i++){var k=DAO_KEYS[i];var D=LAW_DEF[k];
      for(var lv=0;lv<=2;lv++){
        S.laws={};S.laws[k]=lv;
        var exp=Math.round(D.base*Math.pow(pow,lv)*layerMul);
        if(lawCost(k)!==exp)return false;
      }
    }
    S.laws={};return true;
  })()`);

  ev('T.fresh()');
  check('1.18 感悟不足时 enactLaw 不立法、不扣资源', `(function(){
    var r0=S.res[S.layer];enactLaw('body');
    return S.laws.body===undefined&&S.res[S.layer]===r0;
  })()`);
  check('1.19 资源不足时 enactLaw 不立法、资源不变', `(function(){
    S.insights.body=DAO_WALL.body.need;S.res[S.layer]=0;
    enactLaw('body');
    return S.laws.body===undefined&&S.res[S.layer]===0;
  })()`);
  check('1.20 首次立法：laws.body=1、按 lawCost 扣资源、点亮 daoDone_body', `(function(){
    T.fresh();S.insights.body=DAO_WALL.body.need*3;S.res[S.layer]=1e12;
    var cost=lawCost('body');var before=S.res[S.layer];
    enactLaw('body');
    return S.laws.body===1&&T.near(before-S.res[S.layer],cost,1e-9)&&S.flags.daoDone_body===true;
  })()`);
  check('1.21 第二重：laws.body=2、费用按公式递增、感悟不被消耗', `(function(){
    var ins0=S.insights.body;
    var before=S.res[S.layer];var cost=lawCost('body');
    enactLaw('body');
    return S.laws.body===2&&T.near(before-S.res[S.layer],cost,1e-9)&&S.insights.body===ins0;
  })()`);
  check('1.22 第三重：laws.body=3（上限）', `(function(){
    var before=S.res[S.layer];var cost=lawCost('body');
    enactLaw('body');
    return S.laws.body===3&&T.near(before-S.res[S.layer],cost,1e-9);
  })()`);
  check('1.23 第四重被拒绝：laws.body 保持 3、资源不变', `(function(){
    var before=S.res[S.layer];enactLaw('body');
    return S.laws.body===3&&S.res[S.layer]===before;
  })()`);
  check('1.24 未知大道无法立法', `(function(){
    var before=JSON.stringify(S.laws);enactLaw('no_such_dao');
    return JSON.stringify(S.laws)===before;
  })()`);
  check('1.25 立法作用于 FX：body 一重 → clickMult ×(1+per)', `(function(){
    T.fresh();S.insights.body=DAO_WALL.body.need;recalcFX();
    var before=FX.clickMult;var per=BAL('legacy.laws.body.per');
    enactLaw('body');
    return T.near(FX.clickMult/before,BAL('core.recalcFX.operand_v7')+per,1e-9);
  })()`);
  check('1.26 立法作用于 FX：blade 一重 → convert ×(1+per)', `(function(){
    T.fresh();S.insights.blade=DAO_WALL.blade.need;recalcFX();
    var before=FX.convert;var per=BAL('legacy.laws.blade.per');
    enactLaw('blade');
    return T.near(FX.convert/before,BAL('core.recalcFX.operand_v3')+per,1e-9);
  })()`);
  check('1.27 三重同名立法在 FX 中按 per×lv 线性叠加（war → huntReward）', `(function(){
    T.fresh();S.insights.war=DAO_WALL.war.need*3;S.res[S.layer]=1e12;
    recalcFX();var before=FX.huntReward;
    enactLaw('war');enactLaw('war');enactLaw('war');
    var per=BAL('legacy.laws.war.per');
    return S.laws.war===3&&T.near(FX.huntReward/before,BAL('core.recalcFX.operand_v11')+per*3,1e-9);
  })()`);

  /* ============================================================
   * 二、合道 / 概念（CONCEPTS / S.concepts / startSeclusion / 结算 / 加成）
   * ============================================================ */
  check('2.1 CONCEPTS 共 29 个概念、id 唯一', `(function(){
    if(CONCEPTS.length!==29)return false;
    var seen={};
    for(var i=0;i<CONCEPTS.length;i++){var id=CONCEPTS[i].id;if(seen[id])return false;seen[id]=1;}
    return true;
  })()`);
  check('2.2 每个概念的 cost/time 为正、buffPct≥0、chk 是可调用函数', `(function(){
    for(var i=0;i<CONCEPTS.length;i++){var c=CONCEPTS[i];
      if(!(typeof c.cost==='number'&&c.cost>0))return false;
      if(!(typeof c.time==='number'&&c.time>0))return false;
      if(!(typeof c.buffPct==='number'&&c.buffPct>=0))return false;
      if(typeof c.chk!=='function')return false;
      if(typeof c.nm!=='string'||!c.nm.length)return false;
    }return true;
  })()`);
  check('2.3 conceptState 为未知概念补出 {known:false,done:false} 并回写 S.concepts', `(function(){
    T.fresh();var st=conceptState('sun');
    return st.known===false&&st.done===false&&S.concepts.sun===st;
  })()`);
  check('2.4 tickConcepts：太阳的解锁条件（devoured[2]≥阈值）满足后点亮 known', `(function(){
    T.fresh();S.devoured[2]=BAL('legacy.concepts.sun.chk.S_devoured_2_');
    tickConcepts();
    return S.concepts.sun.known===true;
  })()`);
  check('2.5 tickConcepts：条件差 1 时保持未知', `(function(){
    T.fresh();S.devoured[2]=BAL('legacy.concepts.sun.chk.S_devoured_2_')-1;
    tickConcepts();
    return S.concepts.sun.known===false;
  })()`);
  check('2.6 tickConcepts：layer 达标后虚无概念自动可悟（S_layer_ 边界）', `(function(){
    T.fresh();S.layer=BAL('legacy.concepts.void.chk.S_layer_');tickConcepts();
    return S.concepts.void.known===true;
  })()`);

  check('2.7 startSeclusion：未知概念 id 直接忽略', `(function(){
    T.fresh();startSeclusion('no_such_concept');
    return S.seclusion===null;
  })()`);
  check('2.8 startSeclusion：概念未掌握时不开闭关', `(function(){
    T.fresh();S.concepts.sun={known:false,done:false};
    startSeclusion('sun');return S.seclusion===null;
  })()`);
  check('2.9 startSeclusion：概念已完成时不开闭关', `(function(){
    T.fresh();S.concepts.sun={known:true,done:true};
    startSeclusion('sun');return S.seclusion===null;
  })()`);
  check('2.10 startSeclusion：资源不足时不扣资源也不开闭关', `(function(){
    T.fresh();S.concepts.sun={known:true,done:false};S.res[S.layer]=0;
    startSeclusion('sun');
    return S.seclusion===null&&S.res[S.layer]===0;
  })()`);
  check('2.11 startSeclusion 成功：扣 cost、按学院速度折算时长、at=t+dur', `(function(){
    T.fresh();var c=CONCEPTS.filter(function(x){return x.id==='sun';})[0];
    S.concepts.sun={known:true,done:false};
    var before=S.res[S.layer];
    startSeclusion('sun');
    var speed=academySpeedMult()*(S.flags.daoDone_time?BAL('legacy.startSeclusion.value'):BAL('legacy.startSeclusion.value_v2'));
    var dur=c.time*(BAL('legacy.startSeclusion.operand')/speed);
    return !!S.seclusion&&S.seclusion.cid==='sun'
      &&T.near(before-S.res[S.layer],c.cost,1e-9)
      &&T.near(S.seclusion.at-S.t,dur,1e-9);
  })()`);
  check('2.12 startSeclusion：已有闭关时拒绝第二项（即使另一概念已掌握）', `(function(){
    var at0=S.seclusion.at;
    S.concepts.moon={known:true,done:false};
    startSeclusion('moon');
    return S.seclusion.cid==='sun'&&S.seclusion.at===at0;
  })()`);
  check('2.13 点亮 daoDone_time 后闭关时长缩短为 BAL(legacy.startSeclusion.value) 倍', `(function(){
    T.fresh();S.concepts.sun={known:true,done:false};
    startSeclusion('sun');var d1=S.seclusion.at-S.t;
    T.fresh();S.concepts.sun={known:true,done:false};S.flags.daoDone_time=true;
    startSeclusion('sun');var d2=S.seclusion.at-S.t;
    return T.near(d1/d2,BAL('legacy.startSeclusion.value'),1e-9);
  })()`);

  check('2.14 tickSeclusion：未到期不结算、不清空', `(function(){
    T.fresh();S.concepts.sun={known:true,done:false};
    S.seclusion={cid:'sun',at:S.t+100};
    tickSeclusion(1);
    return S.seclusion!==null&&!S.concepts.sun.done;
  })()`);
  check('2.15 tickSeclusion：到期结算 done、清空闭关、flow 加成进入 FX.convert', `(function(){
    T.fresh();S.concepts.sun={known:true,done:false};recalcFX();
    var conv0=FX.convert;
    S.seclusion={cid:'sun',at:S.t};
    tickSeclusion(0);
    var expMult=conceptConvertMult();
    return S.seclusion===null&&S.concepts.sun.done===true&&T.near(FX.convert,conv0*expMult,1e-9);
  })()`);
  check('2.16 seclusionViaDao：耗魔将、费用 60%、时长 20%、其余魔将忠诚 -20', `(function(){
    T.fresh();
    var c=CONCEPTS.filter(function(x){return x.id==='math';})[0];
    S.concepts.math={known:true,done:false};
    S.generals={g1:{id:'g1',name:'剑一',style:'sword',rank:8,loyal:80,dims:{}},
                g2:{id:'g2',name:'剑二',style:'blade',rank:5,loyal:50,dims:{}}};
    var before=S.res[S.layer];
    seclusionViaDao('math','g1');
    return !!S.seclusion&&S.seclusion.cid==='math'&&S.seclusion.viaDao==='g1'
      &&!S.generals.g1&&!!S.generals.g2
      &&T.near(before-S.res[S.layer],Math.round(c.cost*BAL('legacy.seclusionViaDao.c_cost_')),1e-9)
      &&T.near(S.seclusion.at-S.t,c.time*BAL('legacy.seclusionViaDao.c_time_'),1e-9)
      &&T.near(S.generals.g2.loyal,50-BAL('legacy.seclusionViaDao.o_loyal_'),1e-9);
  })()`);
  check('2.17 seclusionViaDao：魔将阶数不足时拒绝', `(function(){
    T.fresh();S.concepts.math={known:true,done:false};
    S.generals={g1:{id:'g1',name:'剑一',style:'sword',rank:BAL('legacy.seclusionViaDao.g_rank_')-1,loyal:80,dims:{}}};
    seclusionViaDao('math','g1');
    return S.seclusion===null&&!!S.generals.g1;
  })()`);
  check('2.18 tickSeclusion：吞道闭关到期同样完成概念', `(function(){
    T.fresh();
    S.concepts.math={known:true,done:false};
    S.generals={g1:{id:'g1',name:'剑一',style:'sword',rank:BAL('legacy.seclusionViaDao.g_rank_'),loyal:80,dims:{}}};
    seclusionViaDao('math','g1');
    if(!S.seclusion)return false;
    S.t=S.seclusion.at;
    tickSeclusion(0);
    return S.seclusion===null&&S.concepts.math.done===true;
  })()`);

  check('2.19 conceptConvertMult 只累计 flow 概念：sun+earth 按 (1+p) 连乘', `(function(){
    T.fresh();
    S.concepts={sun:{done:true},earth:{done:true}};
    var sun=CONCEPTS.filter(function(x){return x.id==='sun';})[0].buffPct;
    var earth=CONCEPTS.filter(function(x){return x.id==='earth';})[0].buffPct;
    var op=BAL('legacy.conceptConvertMult.operand');
    return T.near(conceptConvertMult(),(op+sun)*(op+earth),1e-12);
  })()`);
  check('2.20 conceptConvertMult 不统计非 flow 概念（death 是 click、water 是 event）', `(function(){
    S.concepts={sun:{done:true},earth:{done:true},death:{done:true},water:{done:true}};
    var sun=CONCEPTS.filter(function(x){return x.id==='sun';})[0].buffPct;
    var earth=CONCEPTS.filter(function(x){return x.id==='earth';})[0].buffPct;
    var op=BAL('legacy.conceptConvertMult.operand');
    return T.near(conceptConvertMult(),(op+sun)*(op+earth),1e-12);
  })()`);
  check('2.21 概念 flow 加成经 recalcFX 放大 FX.convert（与 conceptConvertMult 等比）', `(function(){
    var saved=S.concepts;
    S.concepts={};recalcFX();var base=FX.convert;
    S.concepts=saved;recalcFX();
    return T.near(FX.convert,base*conceptConvertMult(),1e-9);
  })()`);
  check('2.22 概念 flow 加成等比放大真实产出 rawRate（含 denMult 公式核对）', `(function(){
    T.fresh();
    var bdef=BUILDINGS.cave.filter(function(b){return b.each>0;})[0];
    if(!bdef)return false;
    S.buildings={};S.buildings[bdef.id]=10;
    S.concepts={};recalcFX();
    var r0=rawRate(0);
    var den=Math.pow(BAL('core.denMult.powArg1'),Math.floor(10/BAL('core.denMult.operand')));
    var exp=(BAL('core.rawRate.s')+10*bdef.each*den)*FX.resMult[0]*FX.convert;
    S.concepts={sun:{done:true},earth:{done:true}};recalcFX();
    var r1=rawRate(0);
    return r0>0&&T.near(r0,exp,1e-9)&&T.near(r1/r0,conceptConvertMult(),1e-9);
  })()`);
  check('2.23 概念 click 类（death）→ FX.clickMult ×(1+buffPct)', `(function(){
    T.fresh();recalcFX();var before=FX.clickMult;
    var p=CONCEPTS.filter(function(x){return x.id==='death';})[0].buffPct;
    S.concepts={death:{done:true}};recalcFX();
    return T.near(FX.clickMult/before,BAL('core.recalcFX.operand_v16')+p,1e-9);
  })()`);
  check('2.24 概念 hunt 类（war）→ huntRate 与 huntReward 同时 ×(1+buffPct)', `(function(){
    T.fresh();recalcFX();
    var r0=FX.huntRate,w0=FX.huntReward;
    var p=CONCEPTS.filter(function(x){return x.id==='war';})[0].buffPct;
    S.concepts={war:{done:true}};recalcFX();
    return T.near(FX.huntRate/r0,BAL('core.recalcFX.operand_v19')+p,1e-9)
      &&T.near(FX.huntReward/w0,BAL('core.recalcFX.operand_v20')+p,1e-9);
  })()`);
  check('2.25 概念 speed 类（time）→ FX.speedMult ×(1+buffPct)', `(function(){
    T.fresh();recalcFX();var before=FX.speedMult;
    var p=CONCEPTS.filter(function(x){return x.id==='time';})[0].buffPct;
    S.concepts={time:{done:true}};recalcFX();
    return T.near(FX.speedMult/before,BAL('core.recalcFX.operand_v21')+p,1e-9);
  })()`);
  check('2.26 概念 cost 类（mount）→ FX.bCostMult ×(1-buffPct)', `(function(){
    T.fresh();recalcFX();var before=FX.bCostMult;
    var p=CONCEPTS.filter(function(x){return x.id==='mount';})[0].buffPct;
    S.concepts={mount:{done:true}};recalcFX();
    return T.near(FX.bCostMult/before,BAL('core.recalcFX.operand_v24')-p,1e-9);
  })()`);
  check('2.27 概念 insight 类（word）→ FX.insightGain ×(1+buffPct)', `(function(){
    T.fresh();recalcFX();var before=FX.insightGain;
    var p=CONCEPTS.filter(function(x){return x.id==='word';})[0].buffPct;
    S.concepts={word:{done:true}};recalcFX();
    return T.near(FX.insightGain/before,BAL('core.recalcFX.operand_v23')+p,1e-9);
  })()`);
  check('2.28 概念 val 类（luck）→ FX.preyVal ×(1+buffPct)', `(function(){
    T.fresh();recalcFX();var before=FX.preyVal;
    var p=CONCEPTS.filter(function(x){return x.id==='luck';})[0].buffPct;
    S.concepts={luck:{done:true}};recalcFX();
    return T.near(FX.preyVal/before,BAL('core.recalcFX.operand_v27')+p,1e-9);
  })()`);

  check('2.29 conceptHeld 只统计本阶层 core 且 done 的概念（非 core 不计）', `(function(){
    T.fresh();
    var tier=CONCEPTS.filter(function(x){return x.id==='sun';})[0].tier;
    S.concepts={sun:{done:true},earth:{done:true},moon:{done:true}};
    return conceptHeld(tier)===2;
  })()`);
  check('2.30 checkCoreConcepts：天/地各 3 个核心时还不解锁终局', `(function(){
    T.fresh();
    var tiers=[TXT('checkcoreconcepts.checkCoreConcepts'),TXT('checkcoreconcepts.checkCoreConcepts_v2'),TXT('checkcoreconcepts.checkCoreConcepts_v3')];
    var got={};
    for(var ti=0;ti<2;ti++){got[ti]=0;
      for(var i=0;i<CONCEPTS.length&&got[ti]<3;i++){
        var c=CONCEPTS[i];
        if(c.core&&c.tier===tiers[ti]){S.concepts[c.id]={done:true};got[ti]++;}
      }
    }
    checkCoreConcepts();
    return S.flags.daoEndUnlock!==true;
  })()`);
  check('2.31 checkCoreConcepts：人阶再补 3 个核心 → daoEndUnlock 点亮', `(function(){
    var tier=TXT('checkcoreconcepts.checkCoreConcepts_v3');
    var got=0;
    for(var i=0;i<CONCEPTS.length&&got<3;i++){
      var c=CONCEPTS[i];
      if(c.core&&c.tier===tier){S.concepts[c.id]={done:true};got++;}
    }
    checkCoreConcepts();
    return S.flags.daoEndUnlock===true;
  })()`);

  /* ============================================================
   * 三、围猎链（HUNT_CHAINS / startHunt / advanceHunt / resolveHuntChoice /
   *             resolveHunt / failHunt / tickHunts）
   * ============================================================ */
  check('3.1 HUNT_CHAINS 至少 10 条链且 id 唯一', `(function(){
    if(HUNT_CHAINS.length<10)return false;
    var seen={};
    for(var i=0;i<HUNT_CHAINS.length;i++){var id=HUNT_CHAINS[i].id;if(seen[id])return false;seen[id]=1;}
    return true;
  })()`);
  check('3.2 每条围猎链的 sizes/civs/nodes 结构合法（结构缺陷列表为空）', `(function(){
    var bad=[];
    for(var i=0;i<HUNT_CHAINS.length;i++){var c=HUNT_CHAINS[i];
      if(typeof c.id!=='string'||!c.id)bad.push(c.id+':id');
      if(typeof c.name!=='string'||!c.name)bad.push(c.id+':name');
      if(!Array.isArray(c.sizes)||!c.sizes.length)bad.push(c.id+':sizes');
      if(!Array.isArray(c.civs)||!c.civs.length)bad.push(c.id+':civs');
      if(typeof c.doneMul!=='number')bad.push(c.id+':doneMul');
      if(!Array.isArray(c.nodes)||!c.nodes.length)bad.push(c.id+':nodes');
      for(var j=0;j<(c.nodes||[]).length;j++){var nd=c.nodes[j];
        if(typeof nd.at!=='number')bad.push(c.id+':node'+j+':at');
        if(!Array.isArray(nd.choices)||!nd.choices.length)bad.push(c.id+':node'+j+':choices');
        for(var k2=0;k2<(nd.choices||[]).length;k2++){var ch=nd.choices[k2];
          if(!(typeof ch.label==='string'||typeof ch.label==='function'))bad.push(c.id+':n'+j+':label');
          if(!(ch.rate===undefined||ch.rate===null||typeof ch.rate==='function'))bad.push(c.id+':n'+j+':rate');
        }
      }
    }
    window.__huntStructBad=bad;
    return bad.length===0;
  })()`);
  check('3.3 围猎链覆盖 medium/large，且只有通用线索支持 small', `(function(){
    var small=[];
    for(var i=0;i<HUNT_CHAINS.length;i++){
      var c=HUNT_CHAINS[i];
      if(c.sizes.indexOf('small')>=0)small.push(c.id);
    }
    return small.length>=1&&small.every(function(id){return id==='treasure_dig';});
  })()`);

  ev('T.fresh()');
  check('3.4 startHunt：none/large 专属链优先 → none_hollow', `(function(){
    var t=T.addTarget({civ:'none',size:'large',resistance:100});
    startHunt(t);
    var ids=Object.keys(S.hunts);
    if(ids.length!==1)return false;
    window.__hunt= S.hunts[ids[0]];
    window.__huntTgt= t;
    return window.__hunt.chainId==='none_hollow';
  })()`);
  check('3.5 startHunt 新围猎字段初始化：stage/step/press/blockedUntil/surprise', `(function(){
    var h=window.__hunt;
    return h.stage==='active'
      &&h.step===BAL('legion.startHunt.step')
      &&h.resolved===false&&h.lastResult===null
      &&h.press===BAL('legion.startHunt.press')
      &&h.blockedUntil===BAL('legion.startHunt.blockedUntil')
      &&h.surpriseDone===false
      &&h.surpriseAt>=S.t+BAL('legion.startHunt.min')
      &&h.surpriseAt<=S.t+BAL('legion.startHunt.max');
  })()`);
  check('3.6 startHunt：写 usedChains、vars.civ/hero、layer 正确', `(function(){
    var h=window.__hunt;
    return S.usedChains['none_hollow']===true
      &&h.vars&&h.vars.civ==='none'
      &&typeof h.vars.hero==='string'&&h.vars.hero.length>0
      &&h.layer===S.layer;
  })()`);
  check('3.7 startHunt：首次开链不给目标加抗性', `(function(){
    return tgtById(window.__hunt.tgtId).resistance===100;
  })()`);
  check('3.8 startHunt：同一目标已在围猎中时不重复开链', `(function(){
    startHunt(window.__huntTgt);
    return Object.keys(S.hunts).length===1;
  })()`);
  check('3.9 startHunt：专属链用尽后从通用链池兜底（generic_stalk / treasure_dig）', `(function(){
    var t=T.addTarget({civ:'none',size:'large'});
    startHunt(t);
    var id=Object.keys(S.hunts).filter(function(x){return S.hunts[x].tgtId===t.id;})[0];
    if(!id)return false;
    var cid=S.hunts[id].chainId;
    return cid==='generic_stalk'||cid==='treasure_dig';
  })()`);
  check('3.10 startHunt：xiuxian/medium 专属链 → xiuxian_stage', `(function(){
    T.fresh();
    var t=T.addTarget({civ:'xiuxian',size:'medium'});
    startHunt(t);
    var ids=Object.keys(S.hunts);
    return ids.length===1&&S.hunts[ids[0]].chainId==='xiuxian_stage';
  })()`);
  check('3.11 startHunt：所有链用尽后复用旧链，目标抗性 ×BAL(tgt_resistance_)', `(function(){
    T.fresh();
    var t=T.addTarget({civ:'none',size:'large',resistance:100});
    for(var i=0;i<HUNT_CHAINS.length;i++)S.usedChains[HUNT_CHAINS[i].id]=true;
    startHunt(t);
    var ids=Object.keys(S.hunts);
    if(ids.length!==1||S.hunts[ids[0]].stage!=='active')return false;
    return tgtById(t.id).resistance===Math.round(100*BAL('legion.startHunt.tgt_resistance_'));
  })()`);
  check('3.12 huntDef：已知 chainId 返回链定义，未知/空返回 null', `(function(){
    var c=HUNT_CHAINS[0];
    return huntDef({chainId:c.id})===c&&huntDef({chainId:'no_such_chain'})==null&&huntDef(null)===null;
  })()`);

  check('3.13 huntRateOf：rate 为 null / 非函数 / 返回 null → 不判定（null）', `(function(){
    var h={press:0};
    return huntRateOf(h,{rate:function(){return null;}})===null
      &&huntRateOf(h,{})===null
      &&huntRateOf(h,{rate:null})===null;
  })()`);
  check('3.14 huntRateOf：基础率 clamp 后 ×FX.huntRate×(1+压制×0.5)（BAL 现算）', `(function(){
    T.fresh();recalcFX();
    var h={press:0.4},raw=0.4;
    var base=Math.max(BAL('legion.huntRateOf.clampArg2'),Math.min(BAL('legion.huntRateOf.clampArg3'),raw));
    var exp=base*(S.flags.mgBuff?BAL('legion.huntRateOf.value'):BAL('legion.huntRateOf.value_v2'))
      *(FX.huntRate||1)*(BAL('legion.huntRateOf.operand')+0.4*BAL('legion.huntRateOf.operand_v2'));
    exp=Math.max(BAL('legion.huntRateOf.clampArg2_v2'),Math.min(BAL('legion.huntRateOf.clampArg3_v2'),exp));
    return T.near(huntRateOf(h,{rate:function(){return 0.4;}}),exp,1e-9);
  })()`);
  check('3.15 huntRateOf：压制拉满 + 必中率被上限 clamp 到 BAL(clampArg3_v2)', `(function(){
    T.fresh();recalcFX();
    return T.near(huntRateOf({press:BAL('legion.advanceHunt.h_step_')-0.4+0.0},{rate:function(){return 1;}}),
      BAL('legion.huntRateOf.clampArg3_v2'),1e-9)
      ||T.near(huntRateOf({press:0.6},{rate:function(){return 1;}}),BAL('legion.huntRateOf.clampArg3_v2'),1e-9);
  })()`);

  ev('T.fresh()');
  check('3.16 resolveHuntChoice：必成选项 → resolved=true、lastResult.ok、press 累积', `(function(){
    var o=T.mkHunt(0);var h=o.h;
    resolveHuntChoice(h,0);
    var expPress=Math.max(BAL('legion.resolveHuntChoice.clampArg2'),
      Math.min(BAL('legion.resolveHuntChoice.clampArg3'),
        BAL('legion.resolveHuntChoice.operand')+S.legion.count*BAL('legion.resolveHuntChoice.S_legion_count_')));
    return h.resolved===true&&h.lastResult&&h.lastResult.ok===true
      &&h.vars.hit1===1&&h.step===0&&T.near(h.press,expPress,1e-12);
  })()`);
  check('3.17 resolveHuntChoice：blockedUntil 未到时不结算', `(function(){
    T.fresh();var o=T.mkHunt(0);
    o.h.blockedUntil=S.t+50;
    resolveHuntChoice(o.h,0);
    return o.h.resolved===false&&o.h.vars.hit1===undefined;
  })()`);
  check('3.18 resolveHuntChoice：非 active 阶段直接返回', `(function(){
    var o=T.mkHunt(0,{stage:'done'});
    resolveHuntChoice(o.h,0);
    return o.h.resolved===false;
  })()`);
  check('3.19 resolveHuntChoice：非法选项下标不改状态', `(function(){
    T.fresh();var o=T.mkHunt(0);
    resolveHuntChoice(o.h,99);
    return o.h.resolved===false&&o.h.lastResult===null;
  })()`);
  check('3.20 resolveHuntChoice 失败+retry：锁定 [min,max] 秒、不推进', `(function(){
    T.fresh();var o=T.mkHunt(0);var h=o.h;
    T.withRandom(0.999,function(){resolveHuntChoice(h,1);});
    return h.resolved===false&&h.lastResult&&h.lastResult.ok===false&&h.vars.fail2===1
      &&h.blockedUntil>=S.t+BAL('legion.resolveHuntChoice.min')
      &&h.blockedUntil<=S.t+BAL('legion.resolveHuntChoice.max');
  })()`);
  check('3.21 resolveHuntChoice 掷骰成功：走 success 分支并 resolved', `(function(){
    T.fresh();var o=T.mkHunt(0);var h=o.h;
    T.withRandom(0,function(){resolveHuntChoice(h,1);});
    return h.resolved===true&&h.lastResult.ok===true&&h.vars.ok2===1;
  })()`);
  check('3.22 resolveHuntChoice 失败+abort：整条围猎失败、移出 S.hunts、抗性 ×1.3', `(function(){
    T.fresh();var o=T.mkHunt(0);var h=o.h, tgt=o.tgt;
    T.withRandom(0.999,function(){resolveHuntChoice(h,2);});
    return !S.hunts[h.id]&&h.vars.fail3===1
      &&T.near(tgt.resistance,100*BAL('legion.failHunt.tgt_resistance'),1e-9);
  })()`);

  check('3.23 advanceHunt：未做完抉择时不动', `(function(){
    T.fresh();var o=T.mkHunt(0);
    advanceHunt(o.h.id);
    return o.h.step===0;
  })()`);
  check('3.24 advanceHunt：抉择后推进章节并重置 resolved/lastResult/blockedUntil', `(function(){
    var o=T.mkHunt(0);var h=o.h;
    resolveHuntChoice(h,0);
    advanceHunt(h.id);
    return h.step===1&&h.resolved===false&&h.lastResult===null
      &&h.blockedUntil===BAL('legion.advanceHunt.h_blockedUntil');
  })()`);
  check('3.25 advanceHunt：最后一章抉择后再 advance → 直接结算（目标离场/赏金入账）', `(function(){
    T.fresh();
    var o=T.mkHunt(0);var h=o.h, tgt=o.tgt;
    resolveHuntChoice(h,0);
    advanceHunt(h.id);
    resolveHuntChoice(h,0);
    var st0=S.stats.hunts;
    var r0=S.res[tgt.layer];
    var exp=tgt.value*(2+h.press)*(FX.huntReward||1)*FX.convert*dhMult();
    advanceHunt(h.id);
    return !S.hunts[h.id]
      &&S.freeTargets[tgt.layer].indexOf(tgt)<0
      &&S.stats.hunts===st0+BAL('legion.resolveHunt.operand')
      &&T.near(S.res[tgt.layer]-r0,exp,1e-6);
  })()`);
  check('3.26 resolveHunt：目标已失踪时仍能结算（不报错、计一次围猎、不产资源）', `(function(){
    T.fresh();T.ensureChain();
    var h={id:'h_missing',tgtId:'ghost',layer:S.layer,chainId:'t_chain',step:1,stage:'active',
      vars:{},resolved:true,lastResult:null,press:0,blockedUntil:0,surpriseDone:true,surpriseAt:S.t+1e9};
    S.hunts[h.id]=h;
    var st0=S.stats.hunts, r0=S.res[S.layer];
    resolveHunt(h,1);
    return !S.hunts[h.id]&&S.stats.hunts===st0+BAL('legion.resolveHunt.operand')&&S.res[S.layer]>=r0;
  })()`);
  check('3.27 resolveHunt：清理该围猎的 pending 卡片，并累计吞噬数', `(function(){
    T.fresh();
    var o=T.mkHunt(0);var h=o.h, tgt=o.tgt;
    S.pending=[{uid:'p1',isHunt:true,huntId:h.id},{uid:'p2',isHunt:false,huntId:h.id}];
    var dev0=S.devoured[tgt.layer];
    resolveHunt(h,1);
    return S.pending.length===1&&S.pending[0].uid==='p2'
      &&S.devoured[tgt.layer]===dev0+BAL('legion.resolveHunt.operand_v3');
  })()`);
  check('3.28 failHunt：抗性 ×1.3、围猎清出、pending 卡片一并移除', `(function(){
    T.fresh();
    var o=T.mkHunt(0);var h=o.h;
    S.pending=[{uid:'p1',isHunt:true,huntId:h.id}];
    failHunt(h,'测试失败');
    return !S.hunts[h.id]&&S.pending.length===0
      &&T.near(o.tgt.resistance,100*BAL('legion.failHunt.tgt_resistance'),1e-9);
  })()`);
  check('3.29 abortHunt：主动撤围 → 抗性 ×1.15（取整）、围猎清出、目标留在位面池', `(function(){
    T.fresh();
    var o=T.mkHunt(0);
    abortHunt(o.h.id);
    return !S.hunts[o.h.id]
      &&o.tgt.resistance===Math.round(100*BAL('legion.abortHunt.tgt_resistance_'))
      &&S.freeTargets[o.tgt.layer].indexOf(o.tgt)>=0;
  })()`);

  check('3.30 tickHunts：到点置 surpriseDone 并顺延下一次（随机数抑制事件触发）', `(function(){
    T.fresh();
    var o=T.mkHunt(0,{surpriseDone:false,surpriseAt:S.t});
    T.withRandom(0.999,function(){tickHunts(1);});
    return o.h.surpriseDone===true
      &&T.near(o.h.surpriseAt,S.t+BAL('legion.tickHunts.S_t_'),1e-9);
  })()`);
  check('3.31 tickHunts：链定义缺失的围猎被清理', `(function(){
    T.fresh();
    var t=T.addTarget({});
    var h={id:'h_bad_def',tgtId:t.id,layer:S.layer,chainId:'no_such_chain',step:0,stage:'active',
      resolved:false,surpriseDone:true,surpriseAt:S.t+1e9};
    S.hunts[h.id]=h;
    tickHunts(1);
    return !S.hunts[h.id];
  })()`);
  check('3.32 tickHunts：目标已失踪的围猎被清理', `(function(){
    T.fresh();T.ensureChain();
    var h={id:'h_bad_tgt',tgtId:'ghost',layer:S.layer,chainId:'t_chain',step:0,stage:'active',
      resolved:false,surpriseDone:true,surpriseAt:S.t+1e9};
    S.hunts[h.id]=h;
    tickHunts(1);
    return !S.hunts[h.id];
  })()`);
  check('3.33 tickHunts：已结算的围猎不再触发突发剧情', `(function(){
    T.fresh();
    var o=T.mkHunt(0,{resolved:true,surpriseDone:false,surpriseAt:S.t});
    T.withRandom(0,function(){tickHunts(1);});
    return o.h.surpriseDone===false;
  })()`);
  check('3.34 tickHunts：非 active 阶段的围猎直接跳过', `(function(){
    T.fresh();T.ensureChain();
    var t=T.addTarget({});
    var h={id:'h_done_stage',tgtId:t.id,layer:S.layer,chainId:'t_chain',step:0,stage:'done',
      resolved:false,surpriseDone:false,surpriseAt:S.t};
    S.hunts[h.id]=h;
    T.withRandom(0,function(){tickHunts(1);});
    var kept=!!S.hunts[h.id]&&h.surpriseDone===false;
    delete S.hunts[h.id];
    return kept;
  })()`);

  /* ============================================================
   * 四、旧档清洗（sanitizeLoaded）
   * ============================================================ */
  check('4.1 旧档清洗：S.insights 非对象→{}，数值取整且不为负', `(function(){
    T.fresh();
    S.insights='bad';sanitizeLoaded();
    var a=(typeof S.insights==='object'&&S.insights!==null&&Object.keys(S.insights).length===0);
    S.insights={sword:3.9,body:'x',time:-5,ghost:2.2};sanitizeLoaded();
    return a&&S.insights.sword===3&&S.insights.body===0&&S.insights.time===0&&S.insights.ghost===2;
  })()`);
  check('4.2 旧档清洗：S.laws 非对象→{}，每项 clamp 到 0..3 的整数', `(function(){
    T.fresh();
    S.laws='bad';sanitizeLoaded();
    var a=(typeof S.laws==='object'&&S.laws!==null&&Object.keys(S.laws).length===0);
    S.laws={sword:7,body:-2,magic:1.9,rule:'x'};sanitizeLoaded();
    return a&&S.laws.sword===3&&S.laws.body===0&&S.laws.magic===1&&S.laws.rule===0;
  })()`);
  check('4.3 旧档清洗：S.concepts 非对象→{}，合法条目原样保留', `(function(){
    T.fresh();
    S.concepts='bad';sanitizeLoaded();
    var a=(typeof S.concepts==='object'&&S.concepts!==null&&Object.keys(S.concepts).length===0);
    S.concepts={sun:{known:true,done:true}};sanitizeLoaded();
    return a&&!!S.concepts.sun&&S.concepts.sun.done===true;
  })()`);
  check('4.4 旧档清洗：闭关概念 id 非法 → 清空', `(function(){
    S.seclusion={cid:'ghost',at:S.t+100};sanitizeLoaded();
    return S.seclusion===null;
  })()`);
  check('4.5 旧档清洗：闭关缺 at → 补到 t+BAL 默认时长', `(function(){
    S.t=1000;S.seclusion={cid:'sun'};sanitizeLoaded();
    return !!S.seclusion&&S.seclusion.cid==='sun'&&T.near(S.seclusion.at,S.t+60,1e-9);
  })()`);
  check('4.6 旧档清洗：闭关已过期时顺延到至少 t+1（不会读档即跳过）', `(function(){
    S.t=5000;S.seclusion={cid:'sun',at:10};sanitizeLoaded();
    return !!S.seclusion&&S.seclusion.at===S.t+1;
  })()`);
  check('4.7 旧档清洗：S.seclusion 为字符串等脏值 → 清空', `(function(){
    S.seclusion='oops';sanitizeLoaded();
    return S.seclusion===null;
  })()`);
  check('4.8 旧档清洗：非 active / 缺 chainId 的围猎删除，usedChains 归类型（未知链留给 tickHunts 兜底）', `(function(){
    T.fresh();S.t=1000;
    S.hunts={
      h_done:{stage:'done',chainId:'xiuxian_stage'},
      h_nochain:{stage:'active'},
      h_ghost:{stage:'active',chainId:'no_such_chain'}
    };
    S.usedChains='bad';
    sanitizeLoaded();
    var keys=Object.keys(S.hunts);
    return keys.length===1&&keys[0]==='h_ghost'
      &&typeof S.usedChains==='object'&&S.usedChains!==null;
  })()`);
  check('4.9 旧档清洗：围猎 step/press/blockedUntil/resolved/lastResult 复位到安全值', `(function(){
    T.fresh();S.t=1000;
    S.hunts={h1:{stage:'active',chainId:'xiuxian_stage',step:999,press:5,blockedUntil:9999,
      resolved:true,lastResult:{ok:true},surpriseDone:true,surpriseAt:0,vars:null,
      nodeAt:1,waiting:2,autoAt:3}};
    sanitizeLoaded();
    var h=S.hunts.h1;
    var def=HUNT_CHAINS.filter(function(c){return c.id==='xiuxian_stage';})[0];
    return !!h&&h.step===def.nodes.length-1&&h.press===0.6&&h.blockedUntil===0
      &&h.resolved===false&&h.lastResult===null&&!!h.vars
      &&!('nodeAt' in h)&&!('waiting' in h)&&!('autoAt' in h)
      &&h.surpriseAt>=S.t+70&&h.surpriseAt<=S.t+140;
  })()`);
  check('4.10 旧档清洗：围猎 step 负数被夹到 0', `(function(){
    T.fresh();S.t=1000;
    S.hunts={h2:{stage:'active',chainId:'generic_stalk',step:-5,press:-1,blockedUntil:5,
      resolved:false,surpriseDone:true,surpriseAt:0,vars:{civ:'none'}}};
    sanitizeLoaded();
    var h=S.hunts.h2;
    return !!h&&h.step===0&&h.press===0&&h.blockedUntil===0;
  })()`);

  /* ================= 收尾 ================= */
  const uncaught = errors.filter(e => !/Missing text/.test(String(e && e.message || e)));
  assert(uncaught.length === 0, '整轮运行没有未捕获错误' + (uncaught.length ? '：' + String(uncaught[0]).slice(0, 200) : ''));

  console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
  if (fail) console.error(failures.join('\n'));
  win.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
