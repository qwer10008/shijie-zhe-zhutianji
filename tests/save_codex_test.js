/* 存档系统（多档位 / 备份回滚 / 损坏自愈 / 写入失败降级）与图鉴-成就 的运行时测试。
 * 用法：node tests\save_codex_test.js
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
const dom = new JSDOM(html, { url: 'http://127.0.0.1:8793/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
const win = dom.window;
const ev = code => win.eval(code);
const J = expr => { const v = ev(expr); return typeof v === 'string' ? JSON.parse(v) : (v === undefined ? undefined : JSON.parse(JSON.stringify(v))); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

let pass = 0, fail = 0;
const failures = [];
function assert(cond, msg) {
  if (cond) { pass++; console.log('ok  ' + msg); }
  else { fail++; failures.push(msg); console.error('FAIL ' + msg); }
}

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

  ev(`UI.toast=function(){};
  window.freshSC=function(){
    startNewRun();
    S.flags.act1Done=true;S.flags.act1Line='dark';S.flags.bodyLine='dark';
    S.flags.act2=true;S.flags.act2Done=true;S.flags.act2Line='dark';S.flags.act2Ending='dark_take';
    S.flags.storyV13=true;S.flags.sysMigrated=true;
    S.flags.act3Sys={dao:1,events:1,fac:1,generals:1,god:1,hunts:1,legion:1,log:1,planes:1,realm:1,concept:1,sub:1,endgame:1,acad:1};
    S.flags.stage=3;S.flags.stageEnterAt=0;S.t=50000;S.layer=0;
    S.res=[1e9,1e9,1e9,1e9];S.legion={count:0,tier:0,diet:'mid'};
    S.godS=null;godInit();S.godS.stage=3;S.godS.area=50;S.godS.bp={};S.godS.builtB={};
    S.gearBag=[];S.generals={};S.facets=null;S.codex={bld:{},bev:{},gen:{},genTrait:{},hostTraits:{},fac:{},craft:0,hostMaxQ:0};
    S.freeTargets=[[],[],[],[]];S.insights={};S.hunts={};S.pending=[];S.storyQ=[];S.evCd=1e9;
    Save.enabled=true;Save.broken=false;Save.recovered=false;Save._inited=true;
    try{Modal.close(true);}catch(e){}
    return true;
  };
  window.hostFixSC=function(over){
    var h={id:'h_s',name:'存档体',state:'idle',bp:'cultivate',world:0,rank:1,loyal:60,
      dims:{},soulLv:3,will:60,quality:5,dep:50,jumps:1,maxJumps:1,age:0,lifeBase:100,life:100,
      gear:{},equip:{},traits:[],log:[],plane:null};
    for(var i=0;i<SIX_DIM.length;i++)h.dims[SIX_DIM[i]]=5;
    if(over)for(var k in over)h[k]=over[k];
    S.godS.hosts=S.godS.hosts||{};S.godS.hosts[h.id]=h;return h;
  };
  true;`);

  /* ================= A. 存档：往返 / 备份 / 损坏自愈 ================= */
  ev('freshSC(); Save.slot=1; Save.writeSlot();');
  const A1 = J(`(function(){
    freshSC();
    S.t=123456;S.res[0]=987654321;
    var ok=Save.save();
    var beforeT=S.t,beforeRes=S.res[0];
    S.t=1;S.res[0]=1;
    var loaded=Save.load();
    return {ok:ok,loaded:loaded,t:S.t,res:S.res[0],beforeT:beforeT,beforeRes:beforeRes};
  })()`);
  assert(A1.ok === true && A1.loaded === true, '存档写入与读取都成功');
  assert(A1.t === A1.beforeT && A1.res === A1.beforeRes, '读档还原游戏时间与资源');

  const A2 = J(`(function(){
    freshSC();
    S.t=111; Save.save();
    S.t=222; Save.save();                        /* 第二写：第一版进备份 */
    var bak=!!localStorage.getItem(Save.bakFor(1));
    localStorage.setItem(Save.keyFor(1),'{broken json');  /* 主档损坏 */
    var loaded=Save.load();
    return {bak:bak,loaded:loaded,recovered:Save.recovered,t:S.t};
  })()`);
  assert(A2.bak === true, '每次覆盖前会把上一版写成备份');
  assert(A2.loaded === true && A2.recovered === true, '主档损坏时自动从备份恢复');
  assert(A2.t === 111, '备份恢复回的是上一版进度（t=111）');

  const A3 = J(`(function(){
    freshSC();
    Save.save();
    localStorage.setItem(Save.keyFor(1),'x');
    localStorage.setItem(Save.bakFor(1),'y');
    var loaded=Save.load();
    return {loaded:loaded,threw:false};
  })()`);
  assert(A3.loaded === false, '主档与备份都损坏时读档返回 false（不抛错、不炸启动）');

  const A4 = J(`(function(){
    freshSC();
    Save.slot=1; Save.writeSlot(); S.t=11; Save.save();
    Save.slot=2; Save.writeSlot(); S.t=22; Save.save();
    Save.slot=1; var l1=Save.load(); var t1=S.t;
    Save.slot=2; var l2=Save.load(); var t2=S.t;
    var meta=Save.slots().map(function(x){return {slot:x.slot,cur:x.current,has:!!x.meta};});
    Save.slot=1; Save.writeSlot();
    return {l1:l1,t1:t1,l2:l2,t2:t2,meta:meta};
  })()`);
  assert(A4.l1 === true && A4.t1 === 11, '第 1 格独立保存/读取');
  assert(A4.l2 === true && A4.t2 === 22, '第 2 格独立保存/读取（互不覆盖）');
  assert(A4.meta.length === 3 && A4.meta[0].has === true && A4.meta[1].has === true,
    '存档槽摘要能列出各格状态（' + JSON.stringify(A4.meta.map(m => m.slot)) + '）');

  const A5 = J(`(function(){
    freshSC();
    var proto=Object.getPrototypeOf(localStorage);
    var old=proto.setItem;
    try{
      proto.setItem=function(){throw new Error('quota');};
      var ok=Save.save();
      return {ok:ok,broken:Save.broken,threw:false};
    }catch(e){return {threw:true,msg:e.message};}
    finally{proto.setItem=old;}
  })()`);
  assert(A5.threw === false, '浏览器拒绝写入时 Save.save 不抛错（游戏不崩）');
  assert(A5.ok === false && A5.broken === true, '写入失败会被标记 Save.broken，供 UI 提示');

  const A6 = J(`(function(){
    freshSC();
    S.t=777;S.res[0]=1234567;
    var code=Save.exportText();
    S.t=1;S.res[0]=1;
    var ok=Save.importText(code);
    return {ok:ok,t:S.t,res:S.res[0],isB64:code.length>20};
  })()`);
  assert(A6.ok === true && A6.t === 777 && A6.res === 1234567, '导出文本 / 导入文本仍能完整往返');

  const A7 = J(`(function(){
    freshSC();
    var html=Save.slotHtml();
    return {hasSlots:html.indexOf('saveSlot')>=0,hasNow:html.indexOf('saveNow')>=0,
            hasRestore:html.indexOf('saveRestore')>=0,title:TXT('save.slotTitle').length>0};
  })()`);
  assert(A7.hasSlots && A7.hasNow && A7.hasRestore && A7.title,
    '设置面板能渲染三格存档、立即存档、备份恢复入口');

  /* ================= B. 图鉴 / 成就 ================= */
  const B1 = J(`(function(){
    freshSC();
    return {n:ACH_DEFS.length, ids:ACH_DEFS.map(function(a){return a.id;}),
            texts:ACH_DEFS.every(function(a){return TXT('ach.'+a.id+'.t').length>0&&TXT('ach.'+a.id+'.d').length>0;})};
  })()`);
  assert(B1.n === 12 && B1.texts === true, '12 个成就定义齐全且都有标题/说明');

  const B2 = J(`(function(){
    freshSC();
    var before=JSON.stringify(S.codex);
    S.codex={bld:'x',bev:null,fac:3,craft:'9',hostMaxQ:99};
    sanitizeLoaded();
    return {bld:typeof S.codex.bld,bev:typeof S.codex.bev,fac:typeof S.codex.fac,craft:S.codex.craft,hostMaxQ:S.codex.hostMaxQ};
  })()`);
  assert(B2.bld === 'object' && B2.bev === 'object' && B2.fac === 'object', '旧档清洗：图鉴各表类型修正');
  assert(B2.craft === 0 && B2.hostMaxQ === 5, '旧档清洗：非法计数归 0、品质上限夹到 5');

  const B3 = J(`(function(){
    freshSC();
    S.godS.bp={catch:true};S.godS.area=50;S.res[0]=1e9;
    godBuild('catch');
    return {built:S.godS.builtB.catch||0,codexBld:!!(S.codex.bld&&S.codex.bld.catch)};
  })()`);
  assert(B3.built === 1 && B3.codexBld === true, '建建筑会写进建筑图鉴');

  const B4 = J(`(function(){
    freshSC();
    S.godS.builtB={catch:1};S.pending=[];delete S.flags['ev:bev_catch'];
    triggerEvent('bev_catch');
    return {codexBev:!!(S.codex.bev&&S.codex.bev.bev_catch)};
  })()`);
  assert(B4.codexBev === true, '建筑事件触发后写进事件图鉴');

  const B5 = J(`(function(){
    freshSC();
    var g=genGeneral(2);
    return {style:!!(S.codex.gen&&S.codex.gen[g.style]),trait:!!(S.codex.genTrait&&S.codex.genTrait[g.trait.k])};
  })()`);
  assert(B5.style === true && B5.trait === true, '生成魔将会写进体系/特质图鉴');

  const B6 = J(`(function(){
    freshSC();
    S.godS.builtB={syshop:1};S.godS.qual=10;S.res[0]=1e9;
    UI._soul=null;godCraftHost(true);godPickSoul('__auto');
    var h=Object.values(S.godS.hosts)[0];
    return {craft:S.codex.craft,maxQ:S.codex.hostMaxQ,traits:Object.keys(S.codex.hostTraits||{}).length,quality:h&&h.quality};
  })()`);
  assert(B6.craft === 1, '造人计入图鉴的穿越者数量');
  assert(B6.maxQ >= (B6.quality || 1), '图鉴记录穿越者最高品质');

  const B7 = J(`(function(){
    freshSC();
    var st=facState('guild');st.att=50;
    S.res[0]=1e9;
    factionAct('guild','threat');
    return {met:!!(S.codex.fac&&S.codex.fac.guild)};
  })()`);
  assert(B7.met === true, '与势力发生动作会写进势力图鉴');

  const B8 = J(`(function(){
    freshSC();S.ui.tab='codex';S.ui.act2=undefined;
    UI.dirty.add('all');UI.render();
    var html=document.getElementById('content')?document.getElementById('content').innerHTML:'';
    return {len:html.length,hasAch:html.indexOf(TXT('codex.ach'))>=0,
            hasBld:html.indexOf(TXT('codex.bld'))>=0,
            hasFac:html.indexOf(TXT('codex.fac'))>=0,
            hasUnseen:html.indexOf(TXT('codex.unseen'))>=0};
  })()`);
  assert(B8.hasAch && B8.hasBld && B8.hasFac, '图鉴页能渲染成就/建筑/势力分区');
  assert(B8.hasUnseen === true, '未解锁条目显示「还没见过」而不是空');

  const B9 = J(`(function(){
    freshSC();
    var before=ACH_DEFS.filter(function(a){return a.chk();}).length;
    S.godS.bp={catch:true};S.godS.area=50;S.res[0]=1e9;godBuild('catch');
    S.codex.craft=1;
    var after=ACH_DEFS.filter(function(a){return a.chk();}).length;
    return {before:before,after:after};
  })()`);
  assert(B9.after > B9.before, '达成条件后成就数量增加（第一块格子/第一位穿越者）');

  /* ================= 收尾 ================= */
  const real = errors.filter(e => !/Missing text/.test(e));
  assert(real.length === 0, '整轮运行没有未捕获错误' + (real.length ? '：' + real[0] : ''));

  console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
  if (fail) console.error(failures.join('\n'));
  win.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
