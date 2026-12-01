/* 第二阶段综合 VM 验证套件 */
const fs=require('fs');
const vm=require('vm');

const path=require('path');
const ROOT=path.resolve(__dirname,'..');
const HTML=process.env.GAME_HTML||path.join(ROOT,'噬界者诸天纪10.html');
const EVENTS=process.env.GAME_EVENTS||path.join(ROOT,'data','events.js');
const BALANCE=process.env.GAME_BALANCE||path.join(ROOT,'data','balance.js');
const BOOT=process.env.GAME_BOOT||path.join(__dirname,'bootstrap.js');
const TEXT=process.env.GAME_TEXT||path.join(ROOT,'data','explore_text.js');
const src=fs.readFileSync(HTML,'utf8');

/* 抽取 ACT2 常量 + SIEGE + 过场 SCRIPTS */
const act2=src.match(/const ACT2=\{[\s\S]*?\n\};/)[0];
const siege=src.match(/const SIEGE=\(function\(\)\{[\s\S]*?\n\}\)\(\);/)[0];
const events=fs.readFileSync(EVENTS,'utf8');

const snippet=`
const S={res:[1000,0,0,0],flags:{},buildings:{},story:{},storyQ:[],explore:{done:{},prog:{}},ui:{tab:'home'}};
const log=()=>{};
const Story={triggered:[],trigger(id){this.triggered.push(id);return true;},paused:false};
const EXP_ITEMS=[];
function expDone(id){return S.explore.done[id]||0;}
function Fmt(){}
Fmt.num=n=>String(n);Fmt.time=n=>String(n);
function lifeWord(){return '寿元';}
const UI={toast:()=>{},playAct2Cutscene:()=>{},renderSiege:()=>{},showAct2End:()=>{}};
const XT={items:{},stages:[],ui:{},mech:{}};
function act2Line(){return S.flags.bodyLine||'dark';}
function enterAct2(line){S.flags.act2=true;S.flags.act2Line=line;}
function siegeTabName(){return '✵';}
${act2}
${siege}
${events}
if(typeof module!=='undefined')module.exports={SIEGE,ACT2,S,Story,STORY_EVENTS:typeof STORY_EVENTS!=='undefined'?STORY_EVENTS:null};
`;

const ctx=vm.createContext({
  console,Math,JSON,Date,Object,Array,Number,String,Boolean,Error,
  module:{exports:{}},exports:{},
  window:{},setTimeout:()=>0,clearTimeout:()=>{},setInterval:()=>0,clearInterval:()=>{},
  document:{getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[]},
  BalanceRuntime:{bind(){},bindScalar(){},bindDerived(){}},
});
if(BALANCE){vm.runInContext(fs.readFileSync(BALANCE,'utf8'),ctx);vm.runInContext(fs.readFileSync(BOOT,'utf8'),ctx);vm.runInContext(fs.readFileSync(TEXT,'utf8'),ctx);}
vm.runInContext(snippet,ctx,{filename:'all.js'});
const {SIEGE,S}=ctx.module.exports;
const STORY_EVENTS=ctx.window.STORY_EVENTS;

let ok=true, pass=0, fail=0;
function assert(cond,msg){
  if(cond){pass++;console.log('ok:',msg);}
  else{fail++;ok=false;console.error('FAIL:',msg);}
}

/* === 1. 三线过渡互斥 === */
assert(STORY_EVENTS,'STORY_EVENTS 加载');
if(STORY_EVENTS){
  S.flags.bodyLine='dark';S.flags.act1Done=true;S.buildings={dark_net:4};
  assert(STORY_EVENTS.transition_dark.when(),'dark 4 捕捉网 → transition_dark.when=真');
  S.buildings={dark_core:4};
  assert(!STORY_EVENTS.transition_dark.when(),'dark 只有转换核心不算触手');
  assert(!STORY_EVENTS.transition_horror.when(),'dark 时 horror 互斥');
  assert(!STORY_EVENTS.transition_god.when(),'dark 时 god 互斥');

  S.flags.bodyLine='horror';S.flags.horrorDescend=true;S.buildings={horror_node:7};
  assert(STORY_EVENTS.transition_horror.when(),'horror 7 节点+descend → transition_horror.when=真');
  assert(!STORY_EVENTS.transition_dark.when(),'horror 时 dark 互斥');
  assert(!STORY_EVENTS.transition_god.when(),'horror 时 god 互斥');

  S.flags.bodyLine='god';S.buildings={god_base:10};
  assert(STORY_EVENTS.transition_god.when(),'god 10 基石 → transition_god.when=真');
  assert(!STORY_EVENTS.transition_dark.when(),'god 时 dark 互斥');
  assert(!STORY_EVENTS.transition_horror.when(),'god 时 horror 互斥');
}

/* === 2. 恐怖过场双分支 === */
S.flags.bodyLine='horror';S.flags.horrorDescend=false;S.buildings={horror_node:7};
assert(!STORY_EVENTS.transition_horror.when(),'horror 7 节点但 watch（未 descend）→ transition_horror.when=假');
S.flags.horrorDescend=true;
assert(STORY_EVENTS.transition_horror.when(),'horror 7 节点+descend → transition_horror.when=真');

/* === 3. 战场胜负（已由 siege_test.js 覆盖，这里抽查关键） === */
{
  S.flags.bodyLine='dark';
  const st=SIEGE.init('dark',{seed:42});
  assert(st.cells && Object.keys(st.cells).length===91,'dark 91 格');
  const avatar=Object.values(st.units).find(u=>u.avatar);
  assert(!!avatar,'玩家本体存在');
  const cap=st.capital;
  const capCell=st.cells[SIEGE.key(cap.q,cap.r)];
  assert(capCell.terrain==='capital','首都存在');
  assert(capCell.owner==='enemy','首都初始敌方');
}

/* === 4. 黑暗蛀虫投奔序列 === */
S.flags.bodyLine='dark';S.flags.act2=true;S.story={};
S.siege={cells:{},tick:0};
/* 0 城 */
assert(!STORY_EVENTS.siege_dark_follower1.when(),'0 城 → follower1.when=假');
/* 1 城 */
S.siege.cells={'0,0':{q:0,r:0,terrain:'city',owner:'player'}};
assert(STORY_EVENTS.siege_dark_follower1.when(),'1 城 → follower1.when=真');
assert(!STORY_EVENTS.siege_dark_follower2.when(),'未走 follower1 → follower2.when=假');
/* 走完 follower1 */
S.story.siege_dark_follower1=true;
assert(!STORY_EVENTS.siege_dark_follower1.when(),'走完后 follower1 不再触发');
assert(!STORY_EVENTS.siege_dark_follower2.when(),'1 城但 follower1 已走 → follower2.when=假（需 3 城）');
S.siege.cells={
  '0,0':{q:0,r:0,terrain:'city',owner:'player'},
  '1,0':{q:1,r:0,terrain:'city',owner:'player'},
  '2,0':{q:2,r:0,terrain:'city',owner:'player'},
};
assert(STORY_EVENTS.siege_dark_follower2.when(),'3 城 → follower2.when=真');
assert(!STORY_EVENTS.siege_dark_follower3.when(),'3 城 → follower3.when=假（需 5 城）');
S.story.siege_dark_follower2=true;
S.siege.cells={
  '0,0':{q:0,r:0,terrain:'city',owner:'player'},
  '1,0':{q:1,r:0,terrain:'city',owner:'player'},
  '2,0':{q:2,r:0,terrain:'city',owner:'player'},
  '3,0':{q:3,r:0,terrain:'city',owner:'player'},
  '4,0':{q:4,r:0,terrain:'city',owner:'player'},
};
assert(STORY_EVENTS.siege_dark_follower3.when(),'5 城 → follower3.when=真');

/* === 5. 触手分四批归队 === */
S.story={};S.flags.bodyLine='dark';S.flags.act2=true;
S.siege={tick:29,cells:{},units:{}};
assert(!STORY_EVENTS.siege_dark_tentacle_back.when(),'tick 29 → 第一批触手不触发');
[
  [30,'siege_dark_tentacle_back'],
  [60,'siege_dark_tentacle_back_2'],
  [90,'siege_dark_tentacle_back_3'],
  [120,'siege_dark_tentacle_back_4'],
].forEach(w=>{
  S.siege.tick=w[0];
  assert(STORY_EVENTS[w[1]].when(),'tick '+w[0]+' → 当前批触手归队可触发');
  S.story[w[1]]=true;
  assert(!STORY_EVENTS[w[1]].when(),'tick '+w[0]+' → '+w[1]+' 记录后不重复');
});
/* 从超时旧档恢复时，SIEGE 按 1→4 顺序补齐所有到期批次。 */
{
  const st=SIEGE.init('dark',{seed:42});st.paused=false;st.tick=119;st.capital=null;
  S.story={};S.siege=st;ctx.module.exports.Story.triggered=[];
  SIEGE.tick(st);
  const got=ctx.module.exports.Story.triggered;
  const expected=['siege_dark_tentacle_back','siege_dark_tentacle_back_2','siege_dark_tentacle_back_3','siege_dark_tentacle_back_4'];
  assert(expected.every((id,i)=>got[i]===id),'tick 120 → 四批触手按顺序触发');
}

/* === 5B. 黑暗胜利必须首都 + 清场 === */
{
  const st=SIEGE.init('dark',{seed:42});st.paused=false;
  /* 隔离胜负判定：移除会重新占城的旧守军，只保留玩家本体。 */
  const avatar=Object.values(st.units).find(u=>u.avatar);
  Object.values(st.cells).forEach(c=>c.unit=null);
  st.units={};st.units[avatar.id]=avatar;st.cells[SIEGE.key(avatar.pos.q,avatar.pos.r)].unit=avatar.id;
  const settlements=Object.values(st.cells).filter(c=>c.terrain==='city'||c.terrain==='capital');
  assert(settlements.length===5,'黑暗地图固定 4 城 + 1 首都，第三蛀虫可达');
  st.cells[SIEGE.key(st.capital.q,st.capital.r)].owner='player';
  S.siege=st;S.story={};
  SIEGE.tick(st);
  assert(!st.over,'占首都但仍有敌方城市 → 黑暗线不立即胜利');
  settlements.forEach(c=>c.owner='player');
  SIEGE.tick(st);
  assert(st.over&&st.won,'首都与敌方城市全部清空 → 黑暗线胜利');
}

/* === 6. 神明投放双分支 === */
S.flags={bodyLine:'god'};S.story={};
S.proxy={state:'active',day:80};
assert(STORY_EVENTS.proxy_silent.when(),'proxy day=80 active → proxy_silent.when=真');
/* 主动分支 */
S.proxy.state='silent';S.flags.proxyBranch='active';S.flags.proxyGazeOpen=true;
S.explore.done={proxy_gaze:1};
assert(!STORY_EVENTS.proxy_gaze_result.when(),'active + gaze 完成但未点 proxyGaze → proxy_gaze_result.when=假（需 proxyGazeUsed）');
S.flags.proxyGazeUsed=true;
assert(STORY_EVENTS.proxy_gaze_result.when(),'active + gaze 完成 + proxyGazeUsed → proxy_gaze_result.when=真');
assert(!STORY_EVENTS.proxy_passive_realize.when(),'active 分支 → passive_realize.when=假（互斥）');
/* 被动分支 */
S.flags.proxyBranch='passive';S.buildings={god_base:20};
assert(!STORY_EVENTS.proxy_gaze_result.when(),'passive 分支 → gaze_result.when=假（互斥）');
assert(STORY_EVENTS.proxy_passive_realize.when(),'passive + 20 基石 → passive_realize.when=真');

/* === 7. 纯积累路径 === */
S.flags={bodyLine:'god',act1Done:true};S.story={transition_god:true};
S.proxy=null;S.explore.done={};
S.buildings={god_base:29};
assert(!STORY_EVENTS.god_accumulate_ready.when(),'god 29 基石 → accumulate_ready.when=假');
S.buildings={god_base:30};
assert(STORY_EVENTS.god_accumulate_ready.when(),'god 30 基石 → accumulate_ready.when=真');
/* 走支线中不触发纯积累 */
S.flags.proxyResearchOpen=true;
S.proxy={state:'active',day:30};
assert(!STORY_EVENTS.god_accumulate_ready.when(),'支线 active 中 → accumulate_ready.when=假');
S.proxy={state:'silent',day:90};
assert(!STORY_EVENTS.god_accumulate_ready.when(),'支线 silent 中 → accumulate_ready.when=假');
/* 开启研究但始终零推进，仍可走 30 基石；完成首项研究后则不行。 */
S.flags={bodyLine:'god',act1Done:true,proxyResearchOpen:true};S.story={transition_god:true};
S.proxy=null;S.explore.done={};S.buildings={god_base:30};
assert(STORY_EVENTS.god_accumulate_ready.when(),'开启支线但零推进 → 30 基石纯积累可触发');
S.explore.cur='proxy_sea';S.explore.prog={proxy_sea:0.5};
assert(!STORY_EVENTS.god_accumulate_ready.when(),'代行者研究进行中 → 30 基石纯积累互斥');
S.explore.cur=null;S.explore.prog={};S.explore.done={proxy_sea:1};
assert(!STORY_EVENTS.god_accumulate_ready.when(),'已完成首项代行者研究 → 纯积累互斥');
S.explore.done={proxy_plan:1};S.flags.proxyUIOpen=true;
assert(!STORY_EVENTS.god_accumulate_ready.when(),'完成投放计划但未投放 → 纯积累互斥');

/* === 7B. 神明积累期备战阈值 === */
{
  const expStart=src.indexOf('const EXP_ITEMS=[');
  const expEnd=src.indexOf('const EXP_STAGES=',expStart);
  const unlockStart=src.indexOf('function expById(id)');
  const accelDecl=src.slice(unlockStart).match(/(?:const|let) ACCEL_BURN_PER_DAY/);
  const unlockEnd=unlockStart+(accelDecl?accelDecl.index:-1);
  const completeStart=src.indexOf('function expComplete(item)');
  const completeEnd=src.indexOf('function expAccel()',completeStart);
  const builtStart=src.indexOf('function onBodyPartBuilt(id)');
  const builtEnd=src.indexOf('function lineLastResearch()',builtStart);
  const researchCode=`
  const leaf=new Proxy({}, {get:()=>''});
  const XT=new Proxy({}, {get:()=>leaf});
  const S={t:0,res:[0,0,0,0],flags:{bodyLine:'god',act1Done:true},buildings:{god_base:0},story:{},storyQ:[],stats:{},explore:{done:{god3:1},prog:{},cur:'god4',queue:[],pool:0}};
  const UI={toast(){},dirty:{add(){}}};const Save={save(){}};const Story={trigger(){}};
  function log(){} function xt(){return ''} function Fmt(){} Fmt.num=String;
  function lifeWord(){return '寿元'} function bodyCostMult(){return 1} function checkAct1End(){} function expNext(){}
  ${src.slice(expStart,expEnd)}
  ${src.slice(unlockStart,unlockEnd)}
  ${src.slice(completeStart,completeEnd)}
  ${src.slice(builtStart,builtEnd)}
  module.exports={S,expById,expComplete,expUnlocked,onBodyPartBuilt,syncGodPreparation};`;
  const rc=vm.createContext({module:{exports:{}},console,setTimeout:()=>0,Proxy,BAL:ctx.BAL,TXT:ctx.TXT,STX:ctx.STX,BalanceRuntime:ctx.BalanceRuntime});
  vm.runInContext(researchCode,rc,{filename:'research_thresholds.js'});
  const m=rc.module.exports;m.expComplete(m.expById('god4'));
  for(let i=1;i<=30;i++){m.S.buildings.god_base=i;m.onBodyPartBuilt('god_base');
    if(i===11)assert(!m.S.flags.godUnitsOpen&&!m.S.flags.godWorksOpen,'11 基石 → 备战研究尚未开放');
    if(i===12)assert(m.S.flags.godUnitsOpen&&m.expUnlocked(m.expById('gd_u2')),'12 基石 → 圣战骑士研究开放');
    if(i===16)assert(m.S.flags.godWorksOpen&&m.expUnlocked(m.expById('gd_prepare1')),'16 基石 → 引魂灯研究开放');
    if(i===20)assert(m.S.flags.godTacticsOpen&&m.expUnlocked(m.expById('gd_prepare2')),'20 基石 → 基石加固研究开放');
    if(i===24){m.S.explore.done.gd_u2=1;assert(m.S.flags.godJudgeOpen&&m.expUnlocked(m.expById('gd_u3')),'24 基石 → 裁决者研究开放');}
  }
  assert(!m.S.flags.act2,'30 基石备战解锁本身不直接跳入第二阶段');
  m.S.buildings.god_base=0;m.syncGodPreparation(true,true);
  assert(m.S.flags.godUnitsOpen&&m.S.flags.godWorksOpen&&m.S.flags.godTacticsOpen&&m.S.flags.godJudgeOpen,'进入第二阶段的强制复查开放全部备战研究');
  assert(src.includes("id:'god_lantern'")&&/expDone\('gd_prepare2'\)[\s\S]{0,100}r\*=/.test(src),'引魂灯建筑与基石加固产出倍率已接入');
}

/* === 8. 终局分支 === */
S.flags={bodyLine:'dark',act2:true};S.story={};S.darkFollowers=[];
S.siege={over:true,won:true,cells:{},units:{}};
assert(STORY_EVENTS.siege_win_dark.when(),'dark 战场胜利 → siege_win_dark.when=真');
assert(!STORY_EVENTS.siege_win_horror.when(),'dark 线 → siege_win_horror.when=假（互斥）');
assert(!STORY_EVENTS.siege_win_god.when(),'dark 线 → siege_win_god.when=假（互斥）');
/* 失败 */
S.siege={over:true,won:false,cells:{},units:{}};
assert(STORY_EVENTS.siege_lose_dark.when(),'dark 战场失败 → siege_lose_dark.when=真');
/* 三线连续两次失败：重试清除本线 story 标记，每次扣除当前寿元 30%。 */
['dark','horror','god'].forEach(line=>{
  const id='siege_lose_'+line,ev=STORY_EVENTS[id];
  S.flags={bodyLine:line,act2:true};S.story={};S.res[0]=10000;S.siege={over:true,won:false};
  assert(ev.when(),line+' 首次失败事件可见');
  S.story[id]=true;ev.choices[0].act();
  assert(!S.story[id]&&S.res[0]===7000,line+' 首次重试清除标记并扣除 30%');
  S.siege={over:true,won:false};
  assert(ev.when(),line+' 第二次失败事件重新可见');
  S.story[id]=true;ev.choices[0].act();
  assert(!S.story[id]&&S.res[0]===4900,line+' 第二次重试仍扣除当前寿元 30%');
});

/* === 9. 存档兼容：检查 sanitizeLoaded 是否含新字段 === */
const sanitized=src.match(/S\.flags\.proxyResearchOpen=!!S\.flags\.proxyResearchOpen;/);
assert(!!sanitized,'sanitizeLoaded 含 proxyResearchOpen');
const sanitized2=src.match(/S\.flags\.proxyBranch=\(S\.flags\.proxyBranch/);
assert(!!sanitized2,'sanitizeLoaded 含 proxyBranch');
const sanitized3=src.match(/S\.flags\.darkLeftWonder=!!/);
assert(!!sanitized3,'sanitizeLoaded 含 darkLeftWonder');
const sanitized4=src.match(/S\.flags\.proxyKnight=!!/);
assert(!!sanitized4,'sanitizeLoaded 含 proxyKnight');

/* === 10. 关键函数存在性 === */
assert(typeof ctx.enterAct2==='function','enterAct2 函数存在');
assert(src.includes('UI.playAct2Cutscene=function'),'UI.playAct2Cutscene 存在');
assert(src.includes('UI.renderLegion2=function'),'UI.renderLegion2 存在');
assert(src.includes('UI.showAct2End=function'),'UI.showAct2End 存在');
assert(src.includes('UI.renderProxy=function'),'UI.renderProxy 存在');
assert(src.includes('act2GateStatus(){'),'UI.act2GateStatus 存在（对象方法）');
assert(src.includes('function checkAct2Start()'),'checkAct2Start 存在');
assert(src.includes('case \'act2Enter\''),'act2Enter 动作分发存在');
assert(src.includes('case \'siegePause\''),'siegePause 动作分发存在');
assert(src.includes('case \'siegeSpawn\''),'siegeSpawn 动作分发存在');
assert(src.includes('case \'proxyLaunch\''),'proxyLaunch 动作分发存在');
assert(src.includes('case \'act2EndClose\''),'act2EndClose 动作分发存在');
assert(!/\bel\.dataset\.(?:act|id)\b/.test(src),'第二阶段动作分发不再引用未定义 el.dataset');

/* === 11. 数值/结构 === */
assert(ctx.module.exports.ACT2.gate.darkTentacles===4,'ACT2 门槛：dark 4 触手');
assert(ctx.module.exports.ACT2.gate.horrorNodes===7,'ACT2 门槛：horror 7 节点');
assert(ctx.module.exports.ACT2.gate.godSympathy===10,'ACT2 门槛：god 10 基石');
assert(ctx.module.exports.ACT2.gate.godAccumulate===30,'ACT2 门槛：god 纯积累 30 基石');
assert(ctx.module.exports.ACT2.map.radius.dark===5 && ctx.module.exports.ACT2.map.radius.god===7,'ACT2 地图半径 dark=5 god=7');

/* === 11B. 山脉连通性：三线各 50 个种子 === */
{
  let connected=0,openConnected=0,total=0,minMountains=Infinity;
  ['dark','horror','god'].forEach(line=>{
    for(let seed=1;seed<=50;seed++){
      const st=SIEGE.init(line,{seed});
      const mountains=Object.values(st.cells).filter(c=>c.terrain==='mountain');
      total++;minMountains=Math.min(minMountains,mountains.length);
      if(!mountains.length)continue;
      const seen=new Set([SIEGE.key(mountains[0].q,mountains[0].r)]);
      const queue=[mountains[0]];
      while(queue.length){
        const c=queue.shift();
        SIEGE.neighbors(c.q,c.r).forEach(([q,r])=>{
          const k=SIEGE.key(q,r),n=st.cells[k];
          if(n&&n.terrain==='mountain'&&!seen.has(k)){seen.add(k);queue.push(n);}
        });
      }
      if(seen.size===mountains.length)connected++;
      const start=SIEGE.key(st.spawn.q,st.spawn.r),walkSeen=new Set([start]),walkQueue=[st.cells[start]];
      for(let h=0;h<walkQueue.length;h++){
        const c=walkQueue[h];
        SIEGE.neighbors(c.q,c.r).forEach(([q,r])=>{const k=SIEGE.key(q,r),n=st.cells[k];if(n&&n.terrain!=='mountain'&&!walkSeen.has(k)){walkSeen.add(k);walkQueue.push(n);}});
      }
      const openN=Object.values(st.cells).filter(c=>c.terrain!=='mountain').length;
      if(walkSeen.size===openN)openConnected++;
    }
  });
  assert(connected===total,'150 张地图山脉全部连通（'+connected+'/'+total+'）');
  assert(openConnected===total,'150 张地图所有非山地格与出生点连通（'+openConnected+'/'+total+'）');
  assert(minMountains>=9,'山脉主脊具有足够规模（最少 '+minMountains+' 格）');
}

/* === 11C. 地形、自动战斗、未降临与投放遗址 === */
{
  /* 玩家本体无手动命令也会攻击相邻守军；首都 def=3，20 ATK 实伤 17。 */
  S.flags={bodyLine:'dark',act2:true};S.story={};S.proxy=null;S.res[0]=1000;
  const st=SIEGE.init('dark',{seed:77});st.paused=false;
  const avatar=Object.values(st.units).find(u=>u.avatar);
  const foe=st.units[st.cells[SIEGE.key(st.capital.q,st.capital.r)].unit];
  Object.values(st.units).filter(u=>u.side==='enemy'&&u.id!==foe.id).forEach(u=>{
    const c=st.cells[SIEGE.key(u.pos.q,u.pos.r)];if(c&&c.unit===u.id)c.unit=null;delete st.units[u.id];
  });
  const old=st.cells[SIEGE.key(avatar.pos.q,avatar.pos.r)];if(old)old.unit=null;
  const near=SIEGE.neighbors(st.capital.q,st.capital.r).map(([q,r])=>st.cells[SIEGE.key(q,r)]).find(c=>c&&!c.unit&&c.terrain!=='mountain');
  avatar.pos={q:near.q,r:near.r};near.unit=avatar.id;avatar.cool=0;avatar.atk=20;
  foe.hp=100;foe.maxhp=100;foe.cool=0;
  SIEGE.tick(st);
  assert(foe.hp===83,'玩家单位自动攻击，且首都地形防御使 20 ATK 实伤 17');

  /* 森林 mv=2 对 1 移速单位产生 2 拍冷却；平原只产生 1 拍。 */
  S.flags={bodyLine:'horror',horrorDescend:true,act2:true};
  const sf=SIEGE.init('horror',{seed:23});sf.paused=false;
  const af=Object.values(sf.units).find(u=>u.avatar);
  const tf=SIEGE.neighbors(af.pos.q,af.pos.r).map(([q,r])=>sf.cells[SIEGE.key(q,r)]).find(c=>c&&!c.unit&&c.terrain!=='mountain');
  tf.terrain='forest';
  assert(SIEGE.cmdMove(sf,af.id,tf.q,tf.r)&&af.cool===2,'森林移动消耗实际转为 2 拍冷却');
  const tp=SIEGE.neighbors(af.pos.q,af.pos.r).map(([q,r])=>sf.cells[SIEGE.key(q,r)]).find(c=>c&&!c.unit&&c.terrain!=='mountain');
  assert(!SIEGE.cmdMove(sf,af.id,tp.q,tp.r),'移动冷却期间不能连续手动走格');
  const sp=SIEGE.init('horror',{seed:23});sp.paused=false;
  const ap=Object.values(sp.units).find(u=>u.avatar);
  const plain=sp.cells[SIEGE.key(tf.q,tf.r)];plain.terrain='plain';plain.unit=null;
  assert(SIEGE.cmdMove(sp,ap.id,plain.q,plain.r)&&ap.cool===1,'平原移动只产生 1 拍冷却');

  /* 未降临：无地面本体、禁止手操/产兵，教派自动推进；祈求只能回应一次。 */
  S.flags={bodyLine:'horror',horrorDescend:false,act2:true};S.story={};S.res[0]=1000;
  const remote=SIEGE.init('horror',{seed:42});
  assert(remote.remote&&!Object.values(remote.units).some(u=>u.avatar),'恐怖未降临：本体不在地面，教派先驱自动生成');
  const cult=Object.values(remote.units).find(u=>u.side==='player');
  const rq=SIEGE.neighbors(cult.pos.q,cult.pos.r)[0];
  remote.paused=false;
  assert(!SIEGE.cmdMove(remote,cult.id,rq[0],rq[1])&&!SIEGE.cmdSpawn(remote,'whisper'),'恐怖未降临：禁止直接移动与产兵');
  const beforePositions=Object.values(remote.units).filter(u=>u.side==='player').map(u=>u.id+':'+u.pos.q+','+u.pos.r).join('|');
  for(let i=0;i<3&&!remote.over;i++)SIEGE.tick(remote);
  const afterPositions=Object.values(remote.units).filter(u=>u.side==='player').map(u=>u.id+':'+u.pos.q+','+u.pos.r).join('|');
  assert(beforePositions!==afterPositions||remote.log.some(l=>l.msg.includes('攻击')),'恐怖未降临：不做任何命令，教派仍自动推进/交战');
  const requestState=SIEGE.init('horror',{seed:43});requestState.paused=false;
  for(let i=0;i<3;i++)SIEGE.tick(requestState);
  assert(requestState.tick===3&&!!requestState.cultRequest,'教派在第 3 拍发出首次祈求');
  if(requestState.cultRequest){
    const kind=requestState.cultRequest.kind,cost=kind==='ward'?100:150,before=S.res[0];
    assert(SIEGE.cultBuff(requestState,kind)&&S.res[0]===before-cost&&!requestState.cultRequest,'回应祈求正确扣费并结算 buff');
    assert(!SIEGE.cultBuff(requestState,kind)&&S.res[0]===before-cost,'同一次祈求不能重复领取 buff');
  }

  /* 60 种子自动回应：不曾在首次互动前败北，600 拍内全部终结；不回应仍可能失败。 */
  const autoOutcomes={win:0,loss:0,timeout:0};let earlyLoss=0;
  for(let seed=1;seed<=60;seed++){
    S.flags={bodyLine:'horror',horrorDescend:false,act2:true};S.story={};S.res[0]=1e9;
    const st=SIEGE.init('horror',{seed});st.paused=false;let sawRequest=false;
    for(let i=0;i<600&&!st.over;i++){
      SIEGE.tick(st);
      if(st.cultRequest){sawRequest=true;SIEGE.cultBuff(st,st.cultRequest.kind);}
    }
    if(st.over&&!st.won&&!sawRequest)earlyLoss++;
    autoOutcomes[st.over?(st.won?'win':'loss'):'timeout']++;
  }
  assert(earlyLoss===0,'60 局均未在首次祈求前败北');
  assert(autoOutcomes.timeout===0,'60 局均在 600 拍内终结');
  assert(autoOutcomes.win>=36,'自动回应祈求具有合理胜率（'+autoOutcomes.win+'/60）');
  let noBuffWins=0;
  for(let seed=1;seed<=60;seed++){
    S.flags={bodyLine:'horror',horrorDescend:false,act2:true};S.story={};S.res[0]=1e9;
    const st=SIEGE.init('horror',{seed});st.paused=false;
    for(let i=0;i<600&&!st.over;i++)SIEGE.tick(st);
    if(st.over&&st.won)noBuffWins++;
  }
  assert(noBuffWins<60,'完全不回应祈求仍存在失败风险（全胜 '+noBuffWins+'/60）');

  /* 总单位上限：连续尝试 65 次也只能造 60 个，超限尝试不扣费。 */
  S.flags={bodyLine:'god',act2:true};S.explore.done={};S.res[0]=1e9;
  const capState=SIEGE.init('god',{seed:4444});capState.units={};
  Object.values(capState.cells).forEach(c=>{c.unit=null;if(c.terrain!=='mountain'&&c.terrain!=='river')c.owner='player';});
  let produced=0;for(let i=0;i<65;i++)if(SIEGE.cmdSpawn(capState,'soul'))produced++;
  assert(produced===ctx.module.exports.ACT2.unitCap&&Object.keys(capState.units).length===60,'手动产兵严格受 60 总单位上限约束');
  assert(S.res[0]===1e9-60*20,'达到单位上限后的产兵尝试不扣寿元');

  /* 黑暗清场：城市全归己但仍有残敌时不胜，最后一名残敌清除后结算。 */
  S.flags={bodyLine:'dark',act2:true};S.story={};S.res[0]=0;
  const clearState=SIEGE.init('dark',{seed:5150});clearState.paused=false;
  Object.values(clearState.cells).filter(c=>c.terrain==='city'||c.terrain==='capital').forEach(c=>c.owner='player');
  const roaming=Object.values(clearState.units).find(u=>u.side==='enemy');
  Object.values(clearState.units).filter(u=>u.side==='enemy'&&u.id!==roaming.id).forEach(u=>{const c=clearState.cells[SIEGE.key(u.pos.q,u.pos.r)];if(c&&c.unit===u.id)c.unit=null;delete clearState.units[u.id];});
  const roamingOldCell=clearState.cells[SIEGE.key(roaming.pos.q,roaming.pos.r)];if(roamingOldCell&&roamingOldCell.unit===roaming.id)roamingOldCell.unit=null;
  const roamingPlain=Object.values(clearState.cells).filter(c=>c.terrain==='plain'&&!c.unit&&SIEGE.key(c.q,c.r)!==SIEGE.key(clearState.spawn.q,clearState.spawn.r)).sort((a,b)=>SIEGE.dist(b.q,b.r,clearState.spawn.q,clearState.spawn.r)-SIEGE.dist(a.q,a.r,clearState.spawn.q,clearState.spawn.r))[0];
  roaming.pos={q:roamingPlain.q,r:roamingPlain.r};roamingPlain.unit=roaming.id;roamingPlain.owner='neutral';
  SIEGE.tick(clearState);
  assert(!clearState.won&&clearState.units[roaming.id],'黑暗有活动残敌时不会提前清场胜利');
  const last=clearState.cells[SIEGE.key(roaming.pos.q,roaming.pos.r)];if(last&&last.unit===roaming.id)last.unit=null;delete clearState.units[roaming.id];
  SIEGE.tick(clearState);
  assert(clearState.over&&clearState.won,'黑暗最后一名残敌清除后正常胜利');

  /* 投放结果进入首张圣战图：救回有骑士，失去有余光；首都剧情互斥。 */
  S.flags={bodyLine:'god',act2:true,proxyEnded:true,proxyKnight:true};S.proxy={state:'redeemed'};S.story={};
  const redeemed=SIEGE.init('god',{seed:31});
  assert(redeemed.proxyOutcome==='redeemed'&&redeemed.cells[SIEGE.key(redeemed.capital.q,redeemed.capital.r)].proxyRuin==='redeemed','救回分支：圣战首都留下旧椅遗址');
  assert(Object.values(redeemed.units).some(u=>u.proxyKnight),'救回分支：裁决骑士实际加入战场');
  S.siege=redeemed;redeemed.cells[SIEGE.key(redeemed.capital.q,redeemed.capital.r)].owner='player';
  assert(STORY_EVENTS.siege_god_proxy_redeemed.when()&&!STORY_EVENTS.siege_god_proxy_lost.when(),'救回分支：首都只触发旧椅剧情');
  S.flags.proxyKnight=false;S.proxy={state:'lost'};S.story={};
  const lost=SIEGE.init('god',{seed:31});S.siege=lost;
  assert(lost.proxyOutcome==='lost'&&lost.cells[SIEGE.key(lost.capital.q,lost.capital.r)].proxyRuin==='lost','失去分支：圣战首都留下余光遗址');
  lost.cells[SIEGE.key(lost.capital.q,lost.capital.r)].owner='player';
  assert(STORY_EVENTS.siege_god_proxy_lost.when()&&!STORY_EVENTS.siege_god_proxy_redeemed.when(),'失去分支：首都只触发余光剧情');
}

/* === 12. 选项级 when：渲染与 pick 使用同一过滤列表 === */
{
  const storyCode=src.match(/const Story=\{[\s\S]*?\n\};/)[0];
  const storySnippet=`
  const S={res:[0],flags:{bodyLine:'dark',act2:true,darkLeftWonder:false},buildings:{},story:{},storyQ:[],explore:{done:{}}};
  const _offlineSim=false;
  const Modal={cur:null,html:'',show(html){this.html=html;this.cur='story';},close(){this.cur=null;}};
  const Save={save:()=>{}};
  const UI={dirty:{add:()=>{}},showAct2End:()=>{},toast:()=>{}};
  const log=()=>{};
  ${storyCode}
  ${events}
  const STORY_EVENTS=window.STORY_EVENTS;
  module.exports={Story,Modal,S,STORY_EVENTS};
  `;
  const sc=vm.createContext({console,module:{exports:{}},window:{},setTimeout:()=>0,clearTimeout:()=>{},xt:ctx.xt,TXT:ctx.TXT,STX:ctx.STX,BAL:ctx.BAL});
  vm.runInContext(storySnippet,sc,{filename:'story_choices.js'});
  const M=sc.module.exports;
  M.S.siege={over:true,won:true,cells:{},units:{}};M.S.darkFollowers=[{id:'noble',name:'怕死的贵族'}];
  M.Story.show('siege_win_dark');
  assert((M.Modal.html.match(/class="choice"/g)||[]).length===2,'darkLeftWonder=false → 黑暗终局只显示 2 个选项');
  assert(!M.Modal.html.includes('留下一座城'),'隐藏选项文案未泄露');
  M.S.flags.darkLeftWonder=true;M.Story.show('siege_win_dark');
  assert((M.Modal.html.match(/class="choice"/g)||[]).length===3,'darkLeftWonder=true → 隐藏结局选项出现');
  M.Story.pick('siege_win_dark',2);
  assert(M.S.flags.act2Ending==='dark_spare','过滤后的第 3 项仍正确执行隐藏结局 act');
}

console.log('\n=== 通过 '+pass+' / 失败 '+fail+' ===');
process.exit(fail>0?1:0);
