/* 第五轮独立探针：只读生产文件；新种子同拍结算 + 真实 Story/UI 的 R24 全组合。 */
const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
const html=fs.readFileSync(process.env.GAME_HTML||path.join(ROOT,'噬界者诸天纪10.html'),'utf8');
const events=fs.readFileSync(process.env.GAME_EVENTS||path.join(ROOT,'data','events.js'),'utf8');
const BALANCE=process.env.GAME_BALANCE||path.join(ROOT,'data','balance.js');
const BOOT=process.env.GAME_BOOT||path.join(__dirname,'bootstrap.js');
const TEXT=process.env.GAME_TEXT||path.join(ROOT,'data','explore_text.js');
function between(a,b,from=0){const i=html.indexOf(a,from),j=html.indexOf(b,i+a.length);if(i<0||j<0)throw Error('无法切片 '+a);return html.slice(i,j);}
const act2=html.match(/const ACT2=\{[\s\S]*?\n\};/)[0];
const siege=html.match(/const SIEGE=\(function\(\)\{[\s\S]*?\n\}\)\(\);/)[0];
const story=html.match(/const Story=\{[\s\S]*?\n\};/)[0];
const showEnd=between('UI.showAct2End=function(){','/* 战场 tick 心跳');
let retrySeed=550001;
const code=`
const S={started:true,flowV2:true,t:123,res:[0,0,0,0],flags:{},buildings:{},story:{},storyQ:[],storyCur:null,explore:{done:{},prog:{},cur:null,waiting:null,queue:[],pool:0},ui:{tab:'home'},darkFollowers:[],legion2:null,siege:null,proxy:null};
let retrySeed=550001;
let _offlineSim=false;
const Save={save(){}};const logs=[];function log(cat,msg){logs.push({cat,msg});}
function Fmt(){}Fmt.num=n=>String(n);Fmt.time=n=>String(n);function lifeWord(){return '寿元';}
function expDone(id){return (S.explore.done&&S.explore.done[id])||0;}
const ritual={innerHTML:'',visible:false,classList:{remove(x){if(x==='hidden')ritual.visible=true;},add(x){if(x==='hidden')ritual.visible=false;}}};
function $(id){return ritual;}
const Modal={cur:null,isStory:false,html:'',show(html){this.html=html;this.cur='story';this.isStory=true;},close(){this.cur=null;this.isStory=false;}};
const UI={dirty:{add(){}},toast(){},renderSiege(){S.siege=SIEGE.init(act2Line(),{seed:retrySeed++});S.siege.paused=true;}};
${story}
${act2}
function act2Line(){return S.flags.bodyLine||S.flags.act1Line||'dark';}
${siege}
${events}
const STORY_EVENTS=window.STORY_EVENTS;
${showEnd}
module.exports={S,Story,Modal,UI,SIEGE,ACT2,STORY_EVENTS,ritual,logs};`;
const context=vm.createContext({console,window:{},module:{exports:{}},exports:{},Math,JSON,Date,Object,Array,Number,String,Boolean,Error,isFinite,setTimeout(){return 0;},clearTimeout(){},document:{getElementById(){return null;}},BalanceRuntime:{bind(){},bindScalar(){},bindDerived(){}}});
if(BALANCE){vm.runInContext(fs.readFileSync(BALANCE,'utf8'),context);vm.runInContext(fs.readFileSync(BOOT,'utf8'),context);vm.runInContext(fs.readFileSync(TEXT,'utf8'),context);}
vm.runInContext(code,context,{filename:'r5_act2_independent.js'});
const M=context.module.exports,{S,Story,Modal,SIEGE,ACT2,STORY_EVENTS,ritual}=M;
let pass=0,fail=0;const failures=[];
function check(v,label,detail=''){if(v){pass++;}else{fail++;failures.push(label+(detail?' | '+detail:''));console.error('FAIL '+label+(detail?' | '+detail:''));}}
function clearStory(){S.story={};S.storyQ=[];S.storyCur=null;Story.paused=false;Modal.cur=null;Modal.html='';}
function noEnemies(st){st.units={};Object.values(st.cells).forEach(c=>c.unit=null);st.spawnCd.enemy=0;}
function outcomeKeys(){return Object.keys(S.story).filter(id=>/^siege_(win|lose)_/.test(id));}

/* R23：新种子、真实 cmdMove + tick，首都和落点同拍双易主。 */
const raceEvidence=[];
for(const line of ['god','horror']){
  let found=null,attempts=0;
  for(let si=0;si<40&&!found;si++){
    const seed=20261129+(line==='god'?700000:900000)+si*7919;
    for(let ai=0;ai<6&&!found;ai++)for(let di=0;di<6&&!found;di++){
      if(ai===di)continue;
      attempts++;S.flags={bodyLine:line,act2:true,horrorDescend:true};S.proxy=null;S.res[0]=1e6;clearStory();
      const st=SIEGE.init(line,{seed});st.paused=false;st.spawnCd.enemy=0;noEnemies(st);S.siege=st;
      const cap=st.cells[SIEGE.key(st.capital.q,st.capital.r)];cap.owner='enemy';
      const capNear=SIEGE.neighbors(cap.q,cap.r).map(([q,r])=>st.cells[SIEGE.key(q,r)]).find(c=>c&&c.terrain!=='mountain');
      if(!capNear)continue;
      const hero={id:'hero',side:'player',type:'_avatar',avatar:true,hp:220,maxhp:220,atk:16,mv:2,pos:{q:capNear.q,r:capNear.r},cool:0};
      st.units.hero=hero;capNear.unit='hero';
      const spawn=st.cells[SIEGE.key(st.spawn.q,st.spawn.r)];spawn.owner='player';
      const ec=SIEGE.neighbors(spawn.q,spawn.r)[ai],dc=SIEGE.neighbors(spawn.q,spawn.r)[di];
      const e=st.cells[SIEGE.key(ec[0],ec[1])],d=st.cells[SIEGE.key(dc[0],dc[1])];
      if(!e||!d||e===d||e===capNear||d===capNear||e.terrain==='mountain'||d.terrain==='mountain'||SIEGE.dist(e.q,e.r,d.q,d.r)!==2)continue;
      const decoy={id:'decoy',side:'player',type:line==='god'?'soul':'whisper',hp:25,maxhp:25,atk:5,mv:2,pos:{q:d.q,r:d.r},cool:99};
      const invader={id:'invader',side:'enemy',type:line==='god'?'soul':'whisper',hp:25,maxhp:25,atk:5,mv:2,pos:{q:e.q,r:e.r},cool:0};
      st.units.decoy=decoy;st.units.invader=invader;d.unit='decoy';e.unit='invader';
      const moved=SIEGE.cmdMove(st,'hero',cap.q,cap.r);
      const capMoved=moved&&cap.owner==='player';
      SIEGE.tick(st);
      if(capMoved&&spawn.owner==='enemy'&&cap.owner==='player')found={st,seed,moved,cap,spawn,outcomes:outcomeKeys()};
    }
  }
  check(!!found,line+' 新种子可合法复现同拍首都/落点双易主','attempts='+attempts);
  if(found){
    const want='siege_win_'+line;
    const one=found.outcomes.length===1&&found.outcomes[0]===want;
    check(one&&found.st.over&&found.st.won,line+' 同拍只胜利结算且 won 与事件一致',JSON.stringify(found.outcomes)+', won='+found.st.won);
    raceEvidence.push({line,seed:found.seed,attempts,outcomes:found.outcomes,over:found.st.over,won:found.st.won,spawn:found.spawn.owner,capital:found.cap.owner});
  }
}

/* 黑暗清场边界与其他路线不被误加清场条件。 */
function darkCase(mode){
  S.flags={bodyLine:'dark',act2:true};S.proxy=null;S.res[0]=0;clearStory();
  const st=SIEGE.init('dark',{seed:20261207});st.paused=false;noEnemies(st);S.siege=st;
  const cap=st.cells[SIEGE.key(st.capital.q,st.capital.r)];
  Object.values(st.cells).filter(c=>c.terrain==='city'||c.terrain==='capital').forEach(c=>c.owner='player');
  if(mode==='capital_enemy')cap.owner='enemy';
  if(mode==='city_enemy')Object.values(st.cells).find(c=>c.terrain==='city').owner='enemy';
  if(mode==='residual'){
    const p=Object.values(st.cells).find(c=>c.terrain==='plain'&&!c.unit&&SIEGE.key(c.q,c.r)!==SIEGE.key(st.spawn.q,st.spawn.r));
    st.units.rover={id:'rover',side:'enemy',type:'tentacle',hp:30,maxhp:30,atk:6,mv:2,pos:{q:p.q,r:p.r},cool:999};p.unit='rover';
  }
  SIEGE.tick(st);return {st,outcomes:outcomeKeys()};
}
let r=darkCase('capital_enemy');check(!r.st.over&&!r.st.won&&r.outcomes.length===0,'黑暗缺首都且无敌军也不胜利');
r=darkCase('city_enemy');check(!r.st.over&&!r.st.won&&r.outcomes.length===0,'黑暗有任一敌城时不胜利');
r=darkCase('residual');check(!r.st.over&&!r.st.won&&!!r.st.units.rover&&r.outcomes.length===0,'黑暗有活动残敌时不胜利');
r=darkCase('clear');check(r.st.over&&r.st.won&&r.outcomes.join(',')==='siege_win_dark','黑暗首都+全敌城+残敌都清后才胜利');
for(const line of ['horror','god']){
  S.flags={bodyLine:line,act2:true,horrorDescend:true};S.proxy=null;S.res[0]=0;clearStory();
  const st=SIEGE.init(line,{seed:20261219});st.paused=false;noEnemies(st);S.siege=st;
  st.cells[SIEGE.key(st.capital.q,st.capital.r)].owner='player';
  const city=Object.values(st.cells).find(c=>c.terrain==='city');city.owner='enemy';
  st.units.rover={id:'rover',side:'enemy',type:line==='god'?'soul':'whisper',hp:30,maxhp:30,atk:6,mv:2,pos:{q:city.q,r:city.r},cool:999};city.unit='rover';
  SIEGE.tick(st);
  check(st.over&&st.won&&outcomeKeys().join(',')==='siege_win_'+line,line+' 仍按占首都胜利，未误套黑暗清场规则');
}

/* R24：8 种收编/吃掉组合，正文、实际弹窗、visibleChoices/pick、隐藏分支与结算面板。 */
const followerIds=['siege_dark_follower1','siege_dark_follower2','siege_dark_follower3'];
const allNames=['怕死的贵族','投诚的佣兵团','想分赃的官吏'];
const ending=STORY_EVENTS.siege_win_dark;
function prepare(mask,hidden,never=false){
  S.flags={bodyLine:'dark',act2:true,darkLeftWonder:hidden};S.proxy=null;S.darkFollowers=[];S.legion2=null;S.res[0]=0;
  S.siege={over:true,won:true,cells:{},units:{}};clearStory();
  if(!never)for(let i=0;i<3;i++){
    S.story[followerIds[i]]=true;
    STORY_EVENTS[followerIds[i]].choices[(mask&(1<<i))?0:1].act();
  }
  S.res[0]=0;S.siege={over:true,won:true,cells:{},units:{}};
}
function survivors(mask){return allNames.filter((_,i)=>mask&(1<<i));}
function namesAbsent(text,names){return names.every(name=>!text.includes(name));}
const r24Evidence=[];
for(let mask=0;mask<8;mask++){
  const alive=survivors(mask),dead=allNames.filter(n=>!alive.includes(n)),n=alive.length;
  prepare(mask,false);
  const text=ending.text.join('\n'),labels=Story.visibleChoices(ending).map(c=>c.label);
  const expected=n?['带上。','不带。']:['独自离开。'];
  const textOk=alive.every(name=>text.includes(name))&&namesAbsent(text,dead)&&(n?text.includes('可带走的追随者：'+alive.join('、')):!text.includes('可带走的追随者：')&&!text.includes('他们跟在你的触手后面'));
  check(textOk&&JSON.stringify(labels)===JSON.stringify(expected),'R24 mask='+mask+' 正文/选项只反映幸存者',JSON.stringify({alive,labels}));
  Story.show('siege_win_dark');
  const rendered=Modal.html;
  const renderedOk=alive.every(name=>rendered.includes(name))&&namesAbsent(rendered,dead)&&((rendered.match(/class="choice"/g)||[]).length===expected.length);
  check(renderedOk,'R24 mask='+mask+' Story.show 实际 HTML 无死者/空军团选项');
  Story.pick('siege_win_dark',0);
  if(n){
    const members=S.legion2&&S.legion2.members||[];
    check(S.flags.act2Done&&S.flags.legion2===true&&S.flags.act2Ending==='dark_take'&&JSON.stringify(members)===JSON.stringify(alive)&&alive.every(name=>ritual.innerHTML.includes(name))&&namesAbsent(ritual.innerHTML,dead),'R24 mask='+mask+' 带上立即建立真实幸存者军团',JSON.stringify(members));
    prepare(mask,false);Story.show('siege_win_dark');Story.pick('siege_win_dark',1);
    check(S.flags.act2Done&&S.flags.legion2===false&&S.flags.act2Ending==='dark_leave'&&!S.legion2&&ritual.innerHTML.includes('你把他们留下了'),'R24 mask='+mask+' 不带会完成结局且推迟军团');
  }else{
    check(S.flags.act2Done&&S.flags.legion2===false&&S.flags.act2Ending==='dark_leave'&&S.legion2&&S.legion2.tier===0&&S.legion2.members.length===0&&ritual.innerHTML.includes('你独自离开')&&namesAbsent(ritual.innerHTML,allNames),'R24 mask='+mask+' 无人只能独自离开且不阻塞/不解锁军团');
  }
  prepare(mask,true);Story.show('siege_win_dark');
  const hiddenLabels=Story.visibleChoices(ending).map(c=>c.label),expectedHidden=n?['带上。','不带。','留下一座城。']:['独自离开。','留下一座城。'];
  const hiddenIndex=hiddenLabels.indexOf('留下一座城。');
  Story.pick('siege_win_dark',hiddenIndex);
  const hm=S.legion2&&S.legion2.members||[];
  const hiddenOk=S.flags.act2Done&&S.flags.act2Ending==='dark_spare'&&S.flags.legion2===(n>0)&&(n?JSON.stringify(hm)===JSON.stringify(alive):S.legion2&&S.legion2.tier===0&&hm.length===0)&&namesAbsent(ritual.innerHTML,dead)&&namesAbsent(Modal.html,dead);
  check(JSON.stringify(hiddenLabels)===JSON.stringify(expectedHidden)&&hiddenOk,'R24 mask='+mask+' 隐藏留城走过滤索引且不绕过幸存者约束',JSON.stringify({hiddenLabels,hiddenIndex,members:hm,legion2:S.flags.legion2}));
  r24Evidence.push({mask,alive,labels,hiddenLabels,ending:S.flags.act2Ending,legionMembers:hm});
}
/* “全部吃掉”和“从未触发投奔”分别走零幸存者 + 隐藏选项的过滤索引 0。 */
for(const mode of ['eaten','never']){
  prepare(0,true,mode==='never');
  const noFollowerStories=mode==='never'&&followerIds.every(id=>!S.story[id]);
  Story.show('siege_win_dark');
  const labels=Story.visibleChoices(ending).map(c=>c.label);
  Story.pick('siege_win_dark',0);
  check((mode==='eaten'||noFollowerStories)&&JSON.stringify(labels)===JSON.stringify(['独自离开。','留下一座城。'])&&S.flags.act2Done&&S.flags.act2Ending==='dark_leave'&&S.flags.legion2===false&&ritual.innerHTML.includes('你独自离开')&&namesAbsent(ritual.innerHTML,allNames),'R24 '+(mode==='eaten'?'全部吃掉':'从未触发投奔')+'：过滤后 index 0 是独自离开');
}

/* 连续失败改走真实 Story.trigger/show/pick，而非直接调用选项 act。 */
for(const line of ['dark','horror','god']){
  S.flags={bodyLine:line,act2:true,horrorDescend:false};S.darkFollowers=[];S.legion2=null;S.proxy=null;S.res[0]=20000;clearStory();
  let good=true,expectedRes=20000;const detail=[];
  for(let k=1;k<=3;k++){
    S.siege={line,over:true,won:false};
    Story.trigger('siege_lose_'+line);Story.pick('siege_lose_'+line,0);
    expectedRes=Math.floor(expectedRes*0.7);const expected=expectedRes;
    const fresh=S.siege&&!S.siege.over&&S.siege.paused&&S.siege.tick===0&&S.siege.line===line;
    const variant=line!=='horror'||!!(S.siege&&S.siege.remote===true);
    if(S.res[0]!==expected||!fresh||!variant||S.story['siege_lose_'+line])good=false;
    detail.push({k,res:S.res[0],expected,fresh,variant});
  }
  check(good,line+' 连续三次真实剧情重试均重建且复合扣费',JSON.stringify(detail));
}

console.log('R5_RACE_EVIDENCE '+JSON.stringify(raceEvidence));
console.log('R5_R24_COMBINATIONS '+JSON.stringify(r24Evidence.map(x=>({mask:x.mask,alive:x.alive,labels:x.labels,hiddenLabels:x.hiddenLabels}))));
console.log('R5_RESULT pass='+pass+' fail='+fail);
if(failures.length)console.log('FAILURES\n'+failures.join('\n'));
process.exitCode=fail?1:0;
