/* s8_final 分叉与结局图鉴运行时验证（jsdom 真机加载整份游戏）
 * 覆盖：三条线新结局的 flag 过滤、路线互斥、结局文本存在、图鉴记录。
 * 运行：node tests\s8_branch_test.js
 * 依赖：jsdom（优先本机 node_modules，其次 Temp 下的测试环境）。 */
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

const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const html = fs.readFileSync(HTML, 'utf8')
  .replace('<script src="data/balance.js" data-balance-src></script>', '<script>' + read('data/balance.js') + '</script>')
  .replace('<script src="data/explore_text.js"></script>', '<script>' + read('data/explore_text.js') + '</script>')
  .replace('<script src="data/events.js"></script>', '<script>' + read('data/events.js') + '</script>');
const vc = new VirtualConsole();
const errors = [];
vc.on('jsdomError', e => { if (!/Not implemented/i.test(String(e && e.message))) errors.push(e); });
vc.on('error', (...a) => errors.push(a.join(' ')));

const dom = new JSDOM(html, {
  url: 'http://127.0.0.1:8770/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc,
});
const win = dom.window;

let pass = 0, fail = 0;
function assert(cond, msg) {
  if (cond) { pass++; console.log('ok  ' + msg); }
  else { fail++; console.error('FAIL ' + msg); }
}
const ev = code => win.eval(code);

function waitLoad() {
  return new Promise(resolve => {
    if (win.document.readyState === 'complete') return resolve();
    win.addEventListener('load', () => resolve());
    setTimeout(resolve, 3000);
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

function labels(route) {
  return ev(`(function(){
    var d=window.STORY_EVENTS['s8_final_${route}'];
    if(!d||!d.choices)return [];
    return d.choices.filter(function(c){return !c.when||c.when();}).map(function(c){return c.label;});
  })()`);
}
function resetFlags() {
  ev(`(function(){
    S.flags.stage=8;
    S.flags.bodyLine='dark';
    ['s5_dark_camp','s6_dark_creed','s5_horror_camp','s6_horror_creed','s5_god_camp','s6_god_creed','s7_god_oracle_final'].forEach(function(k){S.flags[k]=null;});
  })()`);
}

(async function main() {
  await waitLoad();
  await sleep(150);
  assert(ev('typeof S') !== 'undefined', '主程序已启动');
  assert(ev('!!window.STORY_EVENTS'), 'STORY_EVENTS 已载入');

  /* ---------- 暗线：掀栏 ---------- */
  resetFlags();
  ev(`S.flags.bodyLine='dark'; S.flags.s6_dark_creed='own';`);
  assert(labels('dark').indexOf('掀翻牧场') < 0, '暗线未认牧场 → 不显示「掀翻牧场」');
  ev(`S.flags.s6_dark_creed='pen';`);
  assert(labels('dark').indexOf('掀翻牧场') >= 0, '暗线 s6_dark_creed=pen → 显示「掀翻牧场」');

  /* ---------- 恐怖线：沉默 ---------- */
  resetFlags();
  ev(`S.flags.bodyLine='horror'; S.flags.s5_horror_camp='none'; S.flags.s6_horror_creed='seal';`);
  assert(labels('horror').indexOf('沉默') < 0, '恐怖线未签收容单 → 不显示「沉默」');
  ev(`S.flags.s5_horror_camp='ward'; S.flags.s6_horror_creed='seal';`);
  assert(labels('horror').indexOf('沉默') >= 0, '恐怖线 收容单+封眼 → 显示「沉默」');
  ev(`S.flags.s6_horror_creed='watch';`);
  assert(labels('horror').indexOf('沉默') < 0, '恐怖线 只签收容单但选留 → 不显示「沉默」');

  /* ---------- 神线：换神 ---------- */
  resetFlags();
  ev(`S.flags.bodyLine='god'; S.flags.s5_god_camp='oracle'; S.flags.s6_god_creed='god'; S.flags.s7_god_oracle_final='retake';`);
  assert(labels('god').indexOf('换神') < 0, '神线 s7 选择夺回 → 不显示「换神」');
  ev(`S.flags.s7_god_oracle_final='yield';`);
  assert(labels('god').indexOf('换神') >= 0, '神线 让位+署神名 → 显示「换神」');
  ev(`S.flags.s6_god_creed='own';`);
  assert(labels('god').indexOf('换神') < 0, '神线 署自己的名 → 不显示「换神」');

  /* ---------- 结局文本与路线互斥 ---------- */
  assert(ev(`!!endingDef('beyond_devour_pen')`), '结局文本 beyond_devour_pen 存在');
  assert(ev(`!!endingDef('beyond_silence')`), '结局文本 beyond_silence 存在');
  assert(ev(`!!endingDef('beyond_oracle')`), '结局文本 beyond_oracle 存在');
  resetFlags();
  ev(`S.over=false; S.endingId=null; S.flags.bodyLine='dark'; Stage.end('beyond_silence');`);
  assert(ev(`S.endingId`) !== 'beyond_silence', '暗线调用恐怖线结局被路线校验拦下');

  /* ---------- 结局图鉴 ---------- */
  ev(`localStorage.removeItem('shijie_endings_seen_v1'); endingSeenUnlock('beyond_devour_pen');`);
  assert(ev(`(JSON.parse(localStorage.getItem('shijie_endings_seen_v1')||'[]')).indexOf('beyond_devour_pen')>=0`), '结局图鉴记录已解锁结局');
  const gallery = ev(`(function(){ endingSeenUnlock('beyond_oracle'); var h=endingSeenHtml(); return h.indexOf('已解锁结局')>=0 && h.indexOf('掀栏')>=0 && h.indexOf('换神')>=0; })()`);
  assert(gallery === true, '结局图鉴能列出已见结局标题');

  await sleep(50);
  assert(errors.length === 0, '运行期无未捕获错误');

  console.log('\nS8_BRANCH_RESULT pass=' + pass + ' fail=' + fail);
  process.exit(fail ? 1 : 0);
})();
