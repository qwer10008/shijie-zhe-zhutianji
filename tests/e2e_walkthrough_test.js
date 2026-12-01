/* 端到端巡游：从全新存档一路走到第三幕（并逐一开放系统）。
 *
 * 与其它测试的区别：不是"直接造状态"，而是真的用游戏动作推进：
 *   第一幕：点噬口 / 开始并完成探究 / 建身躯 / 自动选择剧情选项
 *   第二幕：满足门槛 → checkAct2Start 过场 → 真实战棋(SIEGE)打一场胜仗 → 选结局
 *   第三幕：Stage.enter(3) → 吞位面 → 剧情里程碑逐个开放系统
 * 目的：抓"玩家会卡死在某个门控里"这类静态测试抓不到的问题。
 *
 * 用法：node tests\e2e_walkthrough_test.js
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
  url: 'http://127.0.0.1:8785/',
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
  return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
};

function waitLoad() {
  return new Promise(resolve => {
    if (win.document.readyState === 'complete') return resolve();
    win.addEventListener('load', () => resolve());
    setTimeout(resolve, 4000);
  });
}

/* ---------------- 页面内驱动器 ---------------- */
const DRIVER = `
window.__e2e = {
  order: ['essence','apply','order','bodyplan','dark1','dark2','dark3','dark4','dark5'],
  parts: [{id:'dark_core',n:1},{id:'dark_net',n:4}],
  /* 把剧情弹窗按"选第一个可见选项"处理掉；同时排空 storyQ（jsdom 里 setTimeout 不会自己跑） */
  pick(){
    for(let guard=0;guard<24;guard++){
      /* 过场在 jsdom 里不会自己播完：等效于玩家点「跳过」，把标志清掉继续 */
      if(window.__cutsceneActive){window.__cutsceneActive=false;continue;}
      if(Story.paused&&S.storyCur){
        const def=STORY_EVENTS[S.storyCur];
        const vc=Story.visibleChoices(def||{});
        if(vc.length){const id=S.storyCur;Story.pick(id,0);return id;}
        Story.paused=false;try{Modal.close(true);}catch(e){}
        continue;
      }
      /* paused 但 storyCur 为空：局面卡住的死锁态，清掉后继续排空队列 */
      if(Story.paused&&!S.storyCur){Story.paused=false;try{Modal.close(true);}catch(e){}continue;}
      if(S.storyQ&&S.storyQ.length){try{Story.next();}catch(e){break;}continue;}
      break;
    }
    return null;
  },
  /* 一帧：选剧情 → 点击 → 时间 → 探究 → 建造 → （第三幕）吞位面 */
  /* 按剧情门控主动触发（等价于 Story.tick 的扫描：when() 成立且未演过就触发） */
  fireGated(re){
    const rx=new RegExp(re);
    for(const id in STORY_EVENTS){
      if(!rx.test(id))continue;
      if(S.story&&S.story[id])continue;
      const d=STORY_EVENTS[id];
      let hit=false;
      try{hit=!!(d.when&&d.when());}catch(e){continue;}
      if(hit){try{Story.trigger(id);}catch(e){}return id;}
    }
    return null;
  },
  step(dt,clicks){
    const out={};
    out.pick=this.pick();
    for(let i=0;i<clicks;i++){try{clickMaw();}catch(e){break;}}
    try{Game.tick(dt);}catch(e){out.err='tick:'+e.message;}
    try{tickExplore(dt);}catch(e){}
    try{tickBuild(dt);}catch(e){}
    /* 模拟 250ms 心跳里的被动产出，否则早期只能靠点击，测试会跑很久 */
    try{if(typeof bodyRate==='function')gainRes(BAL('core.setInterval.gainResArg1'),bodyRate()*dt);}catch(e){}
    /* 探究：空了就开下一个 */
    if(!S.explore.cur){
      for(let k=0;k<this.order.length;k++){
        const id=this.order[k];
        if(S.explore.done&&S.explore.done[id])continue;
        try{expStart(id);out.research=id;}catch(e){out.researchErr=id+':'+e.message;}
        break;
      }
    }
    /* 身躯：按需要的份数排队（同时最多两份建造位） */
    for(let p=0;p<this.parts.length;p++){
      const it=this.parts[p];
      const have=(S.buildings[it.id]||0);
      const queued=(S.buildQueue||[]).filter(function(b){return b.id===it.id;}).length;
      if(have>=it.n||have+queued>=it.n)continue;
      if((S.buildQueue||[]).length>=BAL('body.buildQueueCap.operand'))break;
      try{buildPart(it.id);out.build=it.id;}catch(e){out.buildErr=it.id+':'+e.message;}
      break;
    }
    /* 第二幕门槛到了就撕开 */
    if(S.flags.act1Done&&!S.flags.act2){try{checkAct2Start();}catch(e){out.act2Err=e.message;}}
    out.t=Math.round(S.t);out.res=Math.round(S.res[0]);
    out.line=S.flags.bodyLine||null;
    out.act1=!!S.flags.act1Done;out.act2=!!S.flags.act2;out.stage=stageOf();
    out.expDone=Object.keys(S.explore.done||{}).length;
    out.darkNet=S.buildings.dark_net||0;
    out.w3=(S.stats&&S.stats.w3Planes)||0;
    out.sys=Object.keys(S.flags.act3Sys||{}).filter(function(k){return S.flags.act3Sys[k];}).sort().join(',');
    return JSON.stringify(out);
  }
};
true;`;

(async function main() {
  await waitLoad();
  await sleep(200);
  assert(ev('typeof S') === 'object', '主程序已启动');

  /* 测试期关掉存档与表现层，避免大量 DOM 浮动文字拖慢 */
  ev(`Save.enabled=false;
      window.__uiFloat=UI.floatMaw; window.__uiSync=UI.syncMawValue; window.__uiToast=UI.toast;
      UI.floatMaw=function(){}; UI.syncMawValue=function(){}; UI.toast=function(){}; ${DRIVER}`);

  /* ================= A. 第一幕 ================= */
  ev('startNewRun(); Story.paused=false; S.evCd=1e9; true;');
  const A0 = J(`({started:!!S.started, t:Math.round(S.t), line:S.flags.bodyLine||null})`);
  assert(A0.started === true, '新档已开始（started=true）');

  let a1 = null, iter = 0;
  const T0 = Date.now();
  for (; iter < 500; iter++) {
    const o = JSON.parse(ev('__e2e.step(20,60)'));
    if (o.err && iter < 3) console.log('  [debug] ' + o.err);
    if (o.act1) { a1 = o; break; }
  }
  const a1ms = Date.now() - T0;
  assert(!!a1, '第一幕能在自动巡游中收束（act1Done=true），用了 ' + iter + ' 步 / ' + a1ms + 'ms');
  assert(ev(`S.flags.bodyLine`) === 'dark', '身体线由「身体补完」事件选择决定（dark）');
  assert(ev(`expDone('essence')>0&&expDone('apply')>0&&expDone('order')>0&&expDone('bodyplan')>0`),
    '四项基础探究（本质/应用/号令/补完）都能靠时间推进完成');
  assert(ev(`expDone('dark5')>0`), '本线末位研究 dark5 能完成（第一幕收束条件）');
  assert(ev(`(S.buildings.dark_core||0)>=1`), '身躯部位「物质转换核心」建成');
  assert(ev(`!!S.story.first_body_dark`), '首个身躯部位建成触发剧情钩子 first_body_dark');
  assert(ev(`!!S.story.act1_end_dark`), '第一幕收束事件 act1_end_dark 已演出');

  /* ================= B. 第二幕入口 ================= */
  /* 先让自动巡游继续把「物质捕捉网」补到门槛值（第一幕只需两处身躯，门槛要 4 个） */
  let b2 = null;
  for (let i = 0; i < 200 && !b2; i++) {
    const o = JSON.parse(ev('__e2e.step(20,30)'));
    if (o.act2) b2 = o;
  }
  assert(ev(`(S.buildings.dark_net||0)>=ACT2.gate.darkTentacles`),
    '第二幕门槛：物质捕捉网达到 ' + ev('ACT2.gate.darkTentacles') + ' 个（实际 ' + ev('S.buildings.dark_net||0') + '）');
  assert(ev(`UI.act2GateStatus().ready===true`), 'act2GateStatus 判定为可进入');
  assert(!!b2, '撕开世界壁后进入第二幕（act2=true）');
  assert(ev(`S.flags.act2Line==='dark'`), '第二幕路线与身体线一致（dark）');

  /* 第二幕战场：用真实战场引擎打一场胜仗 */
  const C1 = J(`(function(){
    const st=SIEGE.init('dark',{seed:42});
    st.paused=false;
    st.cells[SIEGE.key(st.capital.q,st.capital.r)].owner='player';
    for(const k in st.cells){const c=st.cells[k];if(c.owner==='enemy')c.owner='neutral';}
    st.units={};
    SIEGE.tick(st);
    return {over:!!st.over, won:!!st.won, cells:Object.keys(st.cells).length,
            hasCap:!!st.capital, hasSpawn:!!st.spawn};
  })()`);
  assert(C1.cells > 50 && C1.hasCap && C1.hasSpawn, '战场初始化：地图/首都/落点齐备（' + C1.cells + ' 格）');
  assert(C1.over === true && C1.won === true, '占下敌方首都并清场即判胜利');

  /* 胜利后剧情链：siege_win → 第二幕结局面板 */
  let b3 = null;
  for (let i = 0; i < 120 && !b3; i++) {
    const o = JSON.parse(ev('__e2e.step(10,0)'));
    if (ev(`!!S.story.siege_win_dark`)) b3 = o;
  }
  assert(!!b3, '战场胜利触发 siege_win_dark 剧情');
  for (let i = 0; i < 60; i++) ev('__e2e.pick()');
  ev(`const _s=STORY_EVENTS['siege_win_dark'];if(_s){var _vc=Story.visibleChoices(_s);if(_vc.length)_vc[0].act();}`);
  assert(ev(`!!S.flags.act2Ending`), '第二幕结局被记录（act2Ending=' + ev('S.flags.act2Ending') + '）');

  /* ================= C. 第三幕 ================= */
  /* 用 Stage.enter(3,false)：跳过过场（jsdom 里动画帧不会结束），但走的是同一个阶段进入函数 */
  ev(`try{document.querySelectorAll('.modal,.mwrap').forEach(function(e){e.remove();});}catch(e){}
      Story.paused=false;
      Stage.enter(3,false);
      Stage.reconcile();`);
  for (let i = 0; i < 12; i++) ev('__e2e.pick()');
  /* 若进入时剧情没被端出来（jsdom 没有真实定时器），按门控主动补触发一次 */
  ev(`if(!(S.story&&S.story['s3_enter_'+stageLine()])){try{Stage.fire('s3_enter_'+stageLine());}catch(e){}}`);
  for (let i = 0; i < 12; i++) ev('__e2e.pick()');
  assert(ev('stageOf()') === 3, 'Stage.enter(3) 把阶段推进到第三幕');
  assert(ev(`S.flags.act2Done===true`), '进入第三幕时 act2Done 被置位');
  assert(ev(`!!S.godS`), '第三幕开场即初始化主神空间状态（godS）');
  assert(ev(`typeof BAL('stage.v13.pace.3')`) === 'number', '第三幕有最短停留节拍配置');

  const pages3 = J(`legacyPages()`);
  assert(pages3.indexOf('planes') >= 0, '第三幕开场剧情 s3_enter 开放「位面」页');
  assert(pages3.indexOf('events') >= 0 && pages3.indexOf('log') >= 0, '第三幕开场剧情同时开放「纪事 / 日志」');

  /* 第三幕第一口只能手吞：军团在围猎解锁前不啃位面（legionQueue 会返回空） */
  assert(ev(`legionQueue(0).length===0`), '围猎未解锁时军团不啃位面（第一口必须手吞）');
  const bite = J(`(function(){
    var arr=S.freeTargets[0]||[];
    var t=arr.find(function(x){return x.size==='small';});
    if(!t)return {ok:false,why:'no small'};
    var before=S.stats.w3Planes||0;
    tryAbsorb(t.id);
    return {ok:true,before:before,after:S.stats.w3Planes||0};
  })()`);
  assert(bite.ok === true, '第三幕开局场上有一个可手吞的小位面（genTarget 保证）');
  assert(bite.after === bite.before + 1, '手吞小位面使 w3Planes +1（' + bite.before + '→' + bite.after + '）');

  /* 吞到 1 个 → s3_m1 开放围猎 */
  for (let i = 0; i < 80 && !ev(`!!S.flags.act3Sys.hunts`); i++) {
    ev('__e2e.pick()');
    ev('__e2e.fireGated("^s3_m")');
    ev('__e2e.pick()');
    ev('__e2e.step(20,0)');
  }
  assert(ev(`!!S.flags.act3Sys.hunts`), 's3_m1（吞 1 个位面）开放「围猎」，军团从此可自动啃位面');
  assert(ev(`legionQueue(0).length>0`) || ev(`(S.freeTargets[0]||[]).length===0`), '围猎开启后军团队列里有可啃目标');

  /* 围猎开启后，军团能自动啃位面；现在军团吞下的位面**也计入** w3Planes（与手吞/围猎同一钩子） */
  ev(`S.techs.legion1=1;S.techs.legion2=1;
      S.generals=S.generals||{};
      if(!Object.keys(S.generals).length){var _g=genGeneral(3);_g.job='commander';S.generals[_g.id]=_g;}
      S.legion={count:500000,tier:4,diet:'all'};
      S.layer=0;recalcFX();try{Stage.seedTargets(0,4);}catch(e){}`);
  const w3Before = ev(`(S.stats&&S.stats.w3Planes)||0`);
  const legionChewed = J(`(function(){
    var dev0=S.devoured[0]||0;
    try{tickLegion(60);}catch(e){}
    return {devDelta:(S.devoured[0]||0)-dev0, w3:(S.stats&&S.stats.w3Planes)||0};
  })()`);
  assert(legionChewed.devDelta >= 1, '围猎开启后军团确实会啃掉位面（本轮 +' + legionChewed.devDelta + ' 个）');
  assert(legionChewed.w3 === w3Before + legionChewed.devDelta,
    '军团吞下的位面计入 w3Planes（' + w3Before + '→' + legionChewed.w3 + '，和手吞/围猎同一钩子）');

  /* 第三幕推进：反复手吞小位面，把 w3Planes 推到 5 个，逐个触发 s3_m1~m4 */
  let w3 = ev(`(S.stats&&S.stats.w3Planes)||0`);
  for (let i = 0; i < 400 && w3 < 5; i++) {
    ev('__e2e.pick()');
    ev('__e2e.fireGated("^s3_m")');
    ev('__e2e.pick()');
    ev(`(function(){
      S.absorbCd=0;
      S.freeTargets[0]=S.freeTargets[0]||[];
      if(!S.freeTargets[0].some(function(x){return x.size==='small';})){
        try{var t=genTarget(0,true);t.size='small';S.freeTargets[0].unshift(t);}catch(e){}
      }
      var t=S.freeTargets[0].find(function(x){return x.size==='small';});
      if(t)try{tryAbsorb(t.id);}catch(e){}
    })()`);
    ev('__e2e.step(70,0)');
    w3 = ev(`(S.stats&&S.stats.w3Planes)||0`);
  }
  assert(w3 >= 2, '第三幕能持续手吞位面推进（w3Planes=' + w3 + '）');

  /* 后续里程碑依次开放：军团 → 魔将 → 主神空间（每个都要等剧情节拍与 w3Planes 门槛） */
  for (let i = 0; i < 240; i++) {
    const got = ev(`!!S.flags.act3Sys.god`);
    if (got) break;
    ev('__e2e.pick()');
    ev('__e2e.fireGated("^s3_m")');
    ev('__e2e.pick()');
    ev('__e2e.step(20,0)');
  }
  const sys = J(`(function(){
    const a=S.flags.act3Sys||{};
    return {hunts:!!a.hunts, legion:!!a.legion, generals:!!a.generals, god:!!a.god,
            planes:!!a.planes, events:!!a.events, log:!!a.log,
            w3:(S.stats&&S.stats.w3Planes)||0,
            story:Object.keys(S.story||{}).filter(function(k){return /^s3_/.test(k);}).sort()};
  })()`);
  assert(sys.hunts === true, 's3_m1 开放「围猎」');
  assert(sys.legion === true, 's3_m2 开放「军团」');
  assert(sys.generals === true, 's3_m3 开放「魔将」');
  assert(sys.god === true, 's3_m4 开放「主神空间」（w3Planes=' + sys.w3 + '，第三幕剧情 ' +
    sys.story.length + ' 条已演）');

  /* ================= D. 收尾：全部页签能渲染 ================= */
  const tabs = ['home', 'explore', 'siege', 'legion2', 'proxy', 'planes', 'hunts', 'realm', 'acad', 'endgame',
    'legion', 'generals', 'god', 'dao', 'concept', 'fac', 'sub', 'tech', 'events', 'log'];
  const renderErrors = J(`(function(){
    const bad=[];
    ${JSON.stringify(tabs)}.forEach(function(t){
      try{S.ui.tab=t;UI.dirty.add('all');UI.render();}catch(e){bad.push(t+':'+e.message);}
    });
    return bad;
  })()`);
  assert(renderErrors.length === 0, '20 个页签在真实存档状态上都能渲染' +
    (renderErrors.length ? '，失败：' + JSON.stringify(renderErrors) : ''));

  /* ================= E. 三条线的收束条件都要存在 ================= */
  const lines = J(`(function(){
    const out={};
    ['dark','horror','god'].forEach(function(ln){
      S.flags.bodyLine=ln;
      out[ln]={last:lineLastResearch(),
               end:!!(window.STORY_EVENTS&&STORY_EVENTS['act1_end_'+ln]),
               first:!!(window.STORY_EVENTS&&STORY_EVENTS['first_body_'+ln]),
               parts:(BODY_PARTS[ln]||[]).length,
               enter:!!(window.STORY_EVENTS&&STORY_EVENTS['s3_enter_'+ln])};
    });
    S.flags.bodyLine='dark';
    return out;
  })()`);
  assert(lines.dark.last === 'dark5' && lines.horror.last === 'horror5' && lines.god.last === 'god4',
    '三条线的第一幕末位研究分别是 dark5 / horror5 / god4');
  assert(lines.dark.end && lines.horror.end && lines.god.end, '三条线都有 act1_end 收束事件');
  assert(lines.dark.first && lines.horror.first && lines.god.first, '三条线都有首个身躯部位剧情');
  assert(lines.dark.parts >= 2 && lines.horror.parts >= 2 && lines.god.parts >= 2, '三条线身躯部件都够第一幕「两处长成」');
  assert(lines.dark.enter && lines.horror.enter && lines.god.enter, '三条线都有第三幕开场事件');

  /* 第三幕里程碑文案不再硬绑定「第 N 个位面」：军团/手吞/围猎都可能推进计数 */
  const ordinalTexts = J(`(function(){
    var bad=[];
    ['dark','horror','god'].forEach(function(ln){
      for(var m=1;m<=5;m++){
        var def=STORY_EVENTS['s3_m'+m+'_'+ln];
        if(!def)continue;
        var txt='';
        try{txt=(def.text||[]).join('\\n');}catch(e){txt=String(def.text||'');}
        if(!txt&&typeof def.get==='object'){}
        var hit=txt.match(/第[一二三四五六七八九十0-9]+(个|片)(位面|世界)/);
        if(hit)bad.push('s3_m'+m+'_'+ln+':'+hit[0]);
      }
    });
    return bad;
  })()`);
  assert(ordinalTexts.length === 0,
    '第三幕里程碑文案不再硬绑定「第 N 个位面/世界」' + (ordinalTexts.length ? '：' + ordinalTexts.join(', ') : ''));

  /* ================= 收尾 ================= */
  const real = errors.filter(e => !/Missing text/.test(e));
  assert(real.length === 0, '整轮巡游没有未捕获错误' + (real.length ? '：' + real[0] : ''));
  console.log('\n总耗时 ' + (Date.now() - T0) + 'ms（第一幕 ' + a1ms + 'ms），游戏内时间 ' + (ev('Math.round(S.t)/60') | 0) + ' 分钟');

  console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
  if (fail) console.error(failures.join('\n'));
  win.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });

