/* SIEGE 引擎 Node VM 逻辑测试 — 先单独提取 SIEGE 段落做单元测试 */
const fs=require('fs');
const vm=require('vm');

const path=require('path');
const ROOT=path.resolve(__dirname,'..');
const HTML=process.env.GAME_HTML||path.join(ROOT,'噬界者诸天纪10.html');
const BALANCE=process.env.GAME_BALANCE||path.join(ROOT,'data','balance.js');
const BOOT=process.env.GAME_BOOT||path.join(__dirname,'bootstrap.js');
const TEXT=process.env.GAME_TEXT||path.join(ROOT,'data','explore_text.js');
const EVENTS=process.env.GAME_EVENTS||path.join(ROOT,'data','events.js');
const src=fs.readFileSync(HTML,'utf8');

/* 抽 ACT2 常量表 + SIEGE IIFE + 最小 stub 依赖 */
const act2Match=src.match(/const ACT2=\{[\s\S]*?\n\};/);
const siegeMatch=src.match(/const SIEGE=\(function\(\)\{[\s\S]*?\n\}\)\(\);/);
if(!act2Match||!siegeMatch){
  console.error('EXTRACT FAIL', {act2:!!act2Match, siege:!!siegeMatch});
  process.exit(1);
}

const snippet=`
const S={res:[1000,0,0,0],flags:{},buildings:{},story:{},explore:{done:{}},storyQ:[]};
function log(){}
const Story={trigger:()=>{},paused:false};
function expDone(){return 0;}
function Fmt(){}
Fmt.num=n=>String(n);
function lifeWord(){return '寿元';}
const UI={toast:()=>{}};
${act2Match[0]}
function act2Line(){return S.flags.bodyLine||'dark';}
${siegeMatch[0]}
if(typeof module!=='undefined')module.exports={SIEGE,ACT2,S};
`;

const ctx=vm.createContext({
  console, Math, JSON, Date, Object, Array, Number, String, Boolean, Error,
  module:{exports:{}}, exports:{},window:{},BalanceRuntime:{bind(){},bindScalar(){},bindDerived(){}},
});
if(BALANCE){vm.runInContext(fs.readFileSync(BALANCE,'utf8'),ctx);vm.runInContext(fs.readFileSync(BOOT,'utf8'),ctx);vm.runInContext(fs.readFileSync(TEXT,'utf8'),ctx);vm.runInContext(fs.readFileSync(EVENTS,'utf8'),ctx);}
vm.runInContext(snippet,ctx,{filename:'siege.js'});
const {SIEGE,S}=ctx.module.exports;

let ok=true;
function assert(cond,msg){if(!cond){ok=false;console.error('FAIL:',msg);}else console.log('ok:',msg);}

assert(SIEGE,'SIEGE 导出');

/* TR-5.1 三线初始化 + tick */
['dark','horror','god'].forEach(line=>{
  S.flags.bodyLine=line;S.flags.horrorDescend=true;
  const st=SIEGE.init(line,{seed:42});
  const expected=line==='god'?169:91;
  assert(Object.keys(st.cells).length===expected, line+' 格数='+expected+' (实际 '+Object.keys(st.cells).length+')');
  const avatar=Object.values(st.units).find(u=>u.avatar&&u.side==='player');
  assert(!!avatar, line+' 玩家本体已部署');
  const cap=st.cells[SIEGE.key(st.capital.q,st.capital.r)];
  assert(cap&&cap.terrain==='capital'&&cap.owner==='enemy', line+' 敌方首都就位');
  const spawnCell=st.cells[SIEGE.key(st.spawn.q,st.spawn.r)];
  assert(spawnCell.seen===true, line+' 落点已揭雾');
  const mountains=Object.values(st.cells).filter(c=>c.terrain==='mountain');
  assert(mountains.length>=3, line+' 山脉连绵>=3格 (实际 '+mountains.length+')');
  /* 跑 50 拍（游戏可能提前 over） */
  st.paused=false;
  for(let i=0;i<50 && !st.over;i++)SIEGE.tick(st);
  assert(st.tick>=1 && st.tick<=50, line+' 跑了 '+st.tick+' 拍（提前 over 也正常）');
  console.log('  '+line+' 战报尾部:',st.log.slice(-3).map(l=>l.msg).join(' / '));
});

/* TR-5.2 胜利：玩家占领首都 */
{
  S.flags.bodyLine='dark';
  const st=SIEGE.init('dark',{seed:7});
  const cap=st.capital;
  const avatar=Object.values(st.units).find(u=>u.avatar);
  const oldCell=st.cells[SIEGE.key(avatar.pos.q,avatar.pos.r)];
  if(oldCell&&oldCell.unit===avatar.id)oldCell.unit=null;
  const ns=SIEGE.neighbors(cap.q,cap.r);
  let placed=false;
  for(const [q,r] of ns){
    const c=st.cells[SIEGE.key(q,r)];
    if(c&&!c.unit&&c.terrain!=='mountain'){
      avatar.pos={q,r};c.unit=avatar.id;placed=true;break;
    }
  }
  assert(placed,'传送本体到首都相邻');
  st.paused=false;
  st.over=false;
  /* 先把首都守军血量打空（直接 hp 置 1），再让本体攻击 */
  const capCell0=st.cells[SIEGE.key(cap.q,cap.r)];
  if(capCell0.unit&&st.units[capCell0.unit])st.units[capCell0.unit].hp=1;
  /* 多次攻击直到占领 */
  for(let i=0;i<5 && capCell0.owner!=='player';i++){
    avatar.cool=0; /* 单测逐次结算动作，不等真实 tick */
    SIEGE.cmdMove(st,avatar.id,cap.q,cap.r);
  }
  console.log('  占领后首都 owner:',capCell0.owner);
  assert(capCell0.owner==='player','首都 owner 翻转为 player');
  /* 新规格：黑暗还要清空其余城市；隔离旧守军重新占城的干扰。 */
  Object.values(st.cells).forEach(c=>{
    if(c.terrain==='city'||c.terrain==='capital')c.owner='player';
    if(c.unit&&st.units[c.unit]&&st.units[c.unit].side==='enemy')c.unit=null;
  });
  Object.keys(st.units).forEach(id=>{if(st.units[id].side==='enemy')delete st.units[id];});
  SIEGE.tick(st);
  assert(st.over===true && st.won===true,'占领首都触发胜利 (over='+st.over+' won='+st.won+')');
}

/* TR-5.2b 失败：敌方占领落点 */
{
  S.flags.bodyLine='horror';S.flags.horrorDescend=true;
  const st=SIEGE.init('horror',{seed:9});
  const sp=st.spawn;
  const avatar=Object.values(st.units).find(u=>u.avatar);
  const spCell=st.cells[SIEGE.key(sp.q,sp.r)];
  if(spCell.unit===avatar.id){
    const ns=SIEGE.neighbors(sp.q,sp.r);
    for(const [q,r] of ns){
      const c=st.cells[SIEGE.key(q,r)];
      if(c&&!c.unit&&c.terrain!=='mountain'){
        spCell.unit=null;avatar.pos={q,r};c.unit=avatar.id;break;
      }
    }
  }
  const eid='u999';
  st.units[eid]={id:eid,side:'enemy',type:'whisper',hp:20,maxhp:20,atk:5,mv:1,pos:{q:sp.q,r:sp.r},cool:0};
  spCell.unit=eid;spCell.owner='enemy';
  st.paused=false;
  SIEGE.tick(st);
  assert(st.over===true && st.won===false,'落点失守触发失败');
}

/* TR-5.3 cmdSpawn 消耗资源 */
{
  S.flags.bodyLine='god';
  const st=SIEGE.init('god',{seed:11});
  S.res[0]=500;
  st.paused=false; /* cmdSpawn 内部未检 paused，但保险起见 */
  const before=Object.keys(st.units).length;
  const beforeRes=S.res[0];
  /* 强制把落点周围全变 player 空格 */
  Object.values(st.cells).forEach(c=>{
    const d=SIEGE.dist(c.q,c.r,st.spawn.q,st.spawn.r);
    if(d<=1 && !c.unit && c.terrain!=='mountain' && c.terrain!=='river'){c.owner='player';}
  });
  const okSpawn=SIEGE.cmdSpawn(st,'soul');
  assert(okSpawn,'cmdSpawn 成功');
  assert(S.res[0]===beforeRes-20,'消耗 20 寿元（实际 '+S.res[0]+'）');
  assert(Object.keys(st.units).length===before+1,'单位数 +1');
  S.res[0]=0;
  const ok2=SIEGE.cmdSpawn(st,'soul');
  assert(!ok2,'资源不足时无法造兵');
}

/* 迷雾：未揭雾的格子 seen=false */
{
  S.flags.bodyLine='dark';
  const st=SIEGE.init('dark',{seed:5});
  const farCells=Object.values(st.cells).filter(c=>{
    return SIEGE.dist(c.q,c.r,st.spawn.q,st.spawn.r)>3;
  });
  const allFog=farCells.every(c=>!c.seen);
  assert(allFog,'远离落点的格子都未揭雾');
}

/* 地形连片：相邻同类地形 */
{
  S.flags.bodyLine='dark';
  const st=SIEGE.init('dark',{seed:5});
  const forests=Object.values(st.cells).filter(c=>c.terrain==='forest');
  let adjCount=0;
  forests.forEach(f=>{
    const adj=SIEGE.neighbors(f.q,f.r).map(([q,r])=>st.cells[SIEGE.key(q,r)]).filter(Boolean);
    if(adj.some(c=>c.terrain==='forest'))adjCount++;
  });
  assert(forests.length===0||adjCount/Math.max(1,forests.length)>0.4,'森林相邻率>40%（成片）');
}

console.log(ok?'\n=== ALL PASS ===':'\n=== SOME FAILED ===');
process.exit(ok?0:1);
