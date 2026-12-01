/* 无障碍与键盘可玩性测试：
 * - 对比度（--dim2 在各级底色上 ≥ 4.5:1）
 * - 动态 [data-act] 元素补齐 tabindex/role/aria-label
 * - Enter/Space 激活非原生按钮
 * - 导航方向键
 * - 弹窗：焦点进入 / Tab 焦点环 / Esc 关闭 / 关闭后焦点归还
 * - toast 的 aria-live 播报
 * 用法：node tests\a11y_test.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
function loadJsdom() {
  try { return require('jsdom'); } catch (e) {}
  const fallback = process.env.JSDOM_DIR || 'C:/Users/Administrator/AppData/Local/Temp/trae-codemod/node_modules/jsdom';
  try { return require(fallback); } catch (e) {}
  console.error('找不到 jsdom'); process.exit(2);
}
const { JSDOM, VirtualConsole } = loadJsdom();
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const RAW = fs.readFileSync(path.join(ROOT, '噬界者诸天纪10.html'), 'utf8');
const html = RAW
  .replace('<script src="data/balance.js" data-balance-src></script>', '<script>' + read('data/balance.js') + '</script>')
  .replace('<script src="data/explore_text.js"></script>', '<script>' + read('data/explore_text.js') + '</script>')
  .replace('<script src="data/events.js"></script>', '<script>' + read('data/events.js') + '</script>');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/i.test(String(e && e.message))) errors.push(String(e && e.message).slice(0, 200)); });
const dom = new JSDOM(html, { url: 'http://127.0.0.1:8794/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
const win = dom.window;
const doc = win.document;
const ev = c => win.eval(c);
const J = e => { const v = ev(e); return typeof v === 'string' ? JSON.parse(v) : JSON.parse(JSON.stringify(v)); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

let pass = 0, fail = 0; const failures = [];
function ok(c, m) { if (c) { pass++; console.log('ok  ' + m); } else { fail++; failures.push(m); console.error('FAIL ' + m); } }
function key(el, k, opts) {
  const e = new win.KeyboardEvent('keydown', Object.assign({ key: k, code: k === ' ' ? 'Space' : k, bubbles: true, cancelable: true }, opts || {}));
  (el || doc).dispatchEvent(e);
  return e;
}
function lum(hex) {
  const c = hex.replace('#', '').trim();
  if (c.length === 3) return lum('#' + c.split('').map(x => x + x).join(''));
  const v = [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(x => x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
function ratio(a, b) { const la = lum(a), lb = lum(b); const hi = Math.max(la, lb), lo = Math.min(la, lb); return (hi + 0.05) / (lo + 0.05); }

(async function main() {
  await new Promise(r => { if (doc.readyState === 'complete') return r(); win.addEventListener('load', r); setTimeout(r, 4000); });
  await sleep(250);
  ok(ev('typeof S') === 'object', '主程序已启动');

  /* ---------- A. 静态可访问性 ---------- */
  ok(String(doc.title || '').trim().length > 0, '文档有非空 <title>（' + doc.title + '）');
  const modalEl = doc.getElementById('modal');
  ok(modalEl && modalEl.getAttribute('role') === 'dialog' && modalEl.getAttribute('aria-modal') === 'true',
    '弹窗容器 role=dialog / aria-modal=true');

  const cssVar = name => win.getComputedStyle(doc.documentElement).getPropertyValue(name).trim();
  const dim2 = cssVar('--dim2') || '#87829c';
  const bgs = { bg: cssVar('--bg'), panel: cssVar('--panel'), panel2: cssVar('--panel2'), panel3: cssVar('--panel3') };
  let contrastOk = true; const cr = {};
  for (const k of Object.keys(bgs)) {
    if (!bgs[k]) continue;
    cr[k] = ratio(dim2, bgs[k]);
    if (cr[k] < 4.5) contrastOk = false;
  }
  ok(contrastOk, '灰字 --dim2 在各级底色上对比度 ≥ 4.5:1（' + Object.keys(cr).map(k => k + '=' + cr[k].toFixed(2)).join(' ') + '）');
  ok(RAW.indexOf(':focus-visible{') >= 0, '存在 :focus-visible 可见焦点样式（键盘用户能看到焦点）');

  /* ---------- B. 动态元素补齐可访问属性 ---------- */
  ev(`startNewRun();
      S.flags.act1Done=true;S.flags.act1Line='dark';S.flags.bodyLine='dark';
      S.flags.act2=true;S.flags.act2Done=true;S.flags.act2Line='dark';S.flags.act2Ending='dark_take';
      S.flags.storyV13=true;S.flags.sysMigrated=true;
      S.flags.act3Sys={dao:1,events:1,fac:1,generals:1,god:1,hunts:1,legion:1,log:1,planes:1,realm:1,concept:1,sub:1,endgame:1,acad:1};
      S.flags.stage=8;S.flags.stageEnterAt=0;S.t=50000;S.layer=0;
      S.res=[1e9,1e9,1e9,1e9];S.godS=null;godInit();S.godS.stage=8;S.godS.area=50;S.godS.bp={};
      S.freeTargets=[[],[],[],[]];S.hunts={};S.pending=[];S.storyQ=[];S.evCd=1e9;
      try{Modal.close(true);}catch(e){}
      S.ui.tab='legion';UI.dirty.add('all');UI.render();`);
  const B1 = J(`(function(){
    var els=document.querySelectorAll('#content [data-act]');
    var miss=0,noRole=0,noLabel=0;
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.tagName!=='BUTTON'&&el.tagName!=='A'){
        if(!el.hasAttribute('tabindex'))miss++;
        if(el.getAttribute('role')!=='button')noRole++;
      }
      if(!el.getAttribute('aria-label'))noLabel++;
    }
    return {n:els.length,miss:miss,noRole:noRole,noLabel:noLabel};
  })()`);
  ok(B1.n > 0, '当前页有可交互元素（' + B1.n + ' 个）');
  ok(B1.miss === 0 && B1.noRole === 0, '动态 [data-act] 元素全部可聚焦且 role=button');
  ok(B1.noLabel === 0, '动态 [data-act] 元素都有 aria-label（读屏能念出按钮名）');

  /* ---------- C. 键盘激活：Enter 切页 ---------- */
  const C1 = J(`(function(){
    var before=S.ui.tab;
    var btn=document.querySelector('#nav .tabbtn[data-id="fac"]')||document.querySelectorAll('#nav .tabbtn')[1];
    if(!btn)return {ok:false,reason:'no tabbtn'};
    btn.focus();
    return {ok:true,before:before,target:btn.dataset.id,focused:document.activeElement===btn};
  })()`);
  ok(C1.ok && C1.focused, '导航项可以用 Tab 聚焦');
  if (C1.ok) {
    const C2 = J(`(function(){
      var btn=document.querySelector('#nav .tabbtn[data-id="'+${JSON.stringify(C1.target)}+'"]');
      btn.focus();
      btn.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true,cancelable:true}));
      return {tab:S.ui.tab,expected:btn.dataset.id};
    })()`);
    ok(C2.tab === C2.expected, '聚焦后按 Enter 能切换页面（' + C2.expected + '）');
  }

  /* ---------- D. 导航方向键 ---------- */
  const D1 = J(`(function(){
    var list=document.querySelectorAll('#nav .tabbtn');
    var first=list[0],second=list[1];
    first.focus();
    return {n:list.length,first:first.dataset.id,second:second?second.dataset.id:null};
  })()`);
  if (D1.n > 1) {
    key(ev(`document.querySelectorAll('#nav .tabbtn')[0]`), 'ArrowDown');
    ok(ev('S.ui.tab') !== undefined && ev(`document.activeElement===document.querySelectorAll('#nav .tabbtn')[1]`) === true,
      '导航里按方向键能把焦点移到下一项（' + D1.first + ' → ' + D1.second + '）');
  }

  /* ---------- E. 弹窗焦点管理 ---------- */
  ev(`S.ui.tab='legion';UI.dirty.add('all');UI.render();`);
  const E1 = J(`(function(){
    var outside=document.querySelector('#nav .tabbtn');
    outside.focus();
    Modal.show('<button class="choice" id="mBtn1">甲</button><button class="choice" id="mBtn2">乙</button>',{closable:true});
    var inModal=document.getElementById('modal').contains(document.activeElement);
    return {inModal:inModal,prev:outside.dataset.id,cur:!!Modal.cur};
  })()`);
  ok(E1.inModal === true, '弹窗打开后焦点自动进入弹窗内容');
  const E2 = J(`(function(){
    var root=document.getElementById('modal');
    var list=A11y.focusables(root);
    var last=list[list.length-1];
    last.focus();
    var e1=new KeyboardEvent('keydown',{key:'Tab',bubbles:true,cancelable:true});
    last.dispatchEvent(e1);
    var wrappedForward=document.activeElement===list[0];
    var first=list[0];
    first.focus();
    var e2=new KeyboardEvent('keydown',{key:'Tab',shiftKey:true,bubbles:true,cancelable:true});
    first.dispatchEvent(e2);
    var wrappedBack=document.activeElement===list[list.length-1];
    return {n:list.length,wrappedForward:wrappedForward,wrappedBack:wrappedBack,
            prevented:e1.defaultPrevented&&e2.defaultPrevented};
  })()`);
  ok(E2.n >= 2 && E2.wrappedForward === true && E2.prevented === true, '弹窗内 Tab 焦点环：最后一个 → 第一个');
  ok(E2.wrappedBack === true, 'Shift+Tab 反向循环：第一个 → 最后一个');

  ev(`document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}))`);
  ok(ev('Modal.cur===null') === true, 'Esc 关闭可关闭的弹窗');
  ok(ev(`document.activeElement && document.activeElement.dataset && document.activeElement.dataset.id===${JSON.stringify(E1.prev)}`) === true,
    '关闭弹窗后焦点归还给打开前的元素');

  ev(`window.__a11yStoryModal=true;Modal.show('<button class="choice" id="sBtn">必须选择</button>',{closable:false,story:true})`);
  ev(`document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}))`);
  ok(ev('Modal.cur!==null') === true, '强制剧情弹窗不会被 Esc 误关');
  ev(`try{Modal.close(true);}catch(e){}`);

  /* ---------- F. toast 读屏播报 ---------- */
  const F1 = J(`(function(){
    UI.toast && UI.toast('测试播报','sys',200);
    var box=document.getElementById('toastbox');
    if(!box)return {ok:false};
    var last=box.lastChild;
    return {ok:box.getAttribute('aria-live')==='polite',
            status:last&&last.getAttribute&&last.getAttribute('role')==='status'};
  })()`);
  ok(F1.ok === true && F1.status === true, 'toast 容器 aria-live=polite 且每条消息 role=status');

  /* ---------- G. 音效与移动端细节 ---------- */
  const G1 = J(`(function(){
    freshA11y=function(){
      startNewRun();
      S.flags.act2Done=true;S.flags.act3Sys={legion:1,planes:1,hunts:1,events:1,log:1};
      S.flags.stage=3;S.t=5000;S.res=[1e9,1e9,1e9,1e9];
      try{Modal.close(true);}catch(e){}
      S.ui.tab='home';UI.dirty.add('all');UI.render();
    };
    freshA11y();
    var before=S.ui.sound;
    var threw=false;
    try{SFX.play('tap');SFX.play('gain');SFX.unlock();}catch(e){threw=true;}
    return {defaultOn:before===true,noThrow:!threw,noCtx:!SFX.ctx};
  })()`);
  ok(G1.defaultOn === true, '音效默认开启（S.ui.sound=true）');
  ok(G1.noThrow === true && G1.noCtx === true, '没有 AudioContext 的环境（jsdom）下音效静默跳过、不抛错');

  const G2 = J(`(function(){
    var before=S.ui.sound;
    S.ui.sound=false;
    var m=Save.pack();
    S.ui.sound=true;
    Save.apply(m);
    var restored=S.ui.sound;
    S.ui.sound=true;
    return {restored:restored};
  })()`);
  ok(G2.restored === false, '音效开关随存档持久化');

  ok(RAW.indexOf('toggleSound') >= 0 && ev(`TXT('sound.onLog').length>0`) === true,
    '设置面板有音效开关与试听入口');

  ok(RAW.indexOf('body.uiMobile .goal,body.uiMobile .btn,body.uiMobile .lp-chip,body.uiMobile .chip{min-height:30px}') >= 0,
    '移动端有 30px 最小点击目标规则（WCAG 2.5.8 参考）');

  const real = errors.filter(e => !/Missing text/.test(e));
  ok(real.length === 0, '整轮运行没有未捕获错误' + (real.length ? '：' + real[0] : ''));

  console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
  if (fail) console.error(failures.join('\n'));
  win.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });


