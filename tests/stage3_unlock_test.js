/* 第三~八阶段系统解锁运行时验证（jsdom 真机加载整份游戏）
 * 覆盖：进入第三阶段不批量开放、逐条剧情事件解锁、旧档迁移、节拍门控。
 * 运行：node tests\stage3_unlock_test.js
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

/* 外置脚本直接内联，避免 jsdom 版本差异带来的资源加载问题 */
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
  url: 'http://127.0.0.1:8769/',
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
const S = () => ev('S');
const pages = () => ev('legacyPages()');

function waitLoad() {
  return new Promise(resolve => {
    if (win.document.readyState === 'complete') return resolve();
    win.addEventListener('load', () => resolve());
    setTimeout(resolve, 3000);
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async function main() {
  await waitLoad();
  await sleep(120);
  assert(typeof ev('typeof S') === 'string' && ev('typeof S') !== 'undefined', '主程序已启动（S 可访问）');
  assert(ev('(window.STORY_VERSION||0)') >= 13, 'STORY_VERSION = 13');
  assert(ev('!!window.STORY_EVENTS'), 'STORY_EVENTS 已载入');

  /* ---------- 1. 第二阶段结束 → 自动进入第三阶段，但不批量开放系统 ---------- */
  ev(`startNewRun();
      S.flags.act1Done=true; S.flags.act1Line='dark';
      S.flags.act2=true; S.flags.act2Line='dark';
      S.flags.act2Done=true; S.flags.act2Ending='dark_take';
      S.flags.storyV13=true; S.flags.sysMigrated=true; S.flags.act3Sys={};
      S.flags.stage=2; S.flags.stagePending=3; S.flags.stageEnterAt=S.t;
      Stage.reconcile(true);`);
  assert(ev('S.flags.stage') === 3, 'act2Done 后自动进入第三阶段');
  assert(Object.keys(ev('S.flags.act3Sys')).length === 0, '进入第三阶段瞬间：没有任何系统被批量解锁');
  assert(pages().length === 0, '进入第三阶段瞬间：导航可用页为 0');

  /* ---------- 2. s3_enter 剧情选择 → 只开 位面/事件/日志 ---------- */
  ev(`STORY_EVENTS['s3_enter_dark'].choices[0].act();`);
  assert(JSON.stringify(pages()) === JSON.stringify(['planes', 'events', 'log']),
    's3_enter 后仅开放 位面/events/log：' + JSON.stringify(pages()));

  /* ---------- 3. s3_m1 门槛：吞噬 1 个位面才触发，开位面/围猎 ---------- */
  assert(ev(`STORY_EVENTS['s3_m1_dark'].when()`) === false, '未吞噬位面时 s3_m1.when() = false');
  ev(`S.stats.w3Planes=1;`);
  assert(ev(`STORY_EVENTS['s3_m1_dark'].when()`) === true, '吞噬 1 个位面后 s3_m1.when() = true');
  ev(`STORY_EVENTS['s3_m1_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.planes && !!S.flags.act3Sys.hunts`), 's3_m1 开放位面与围猎');

  /* ---------- 4. s3_m2 → 军团；s3_m3 → 魔将；s3_m4 → 主神空间 ---------- */
  assert(ev(`STORY_EVENTS['s3_m2_dark'].when()`) === false, '吞噬 1 个位面时 s3_m2.when() = false');
  ev(`S.stats.w3Planes=2;`);
  assert(ev(`STORY_EVENTS['s3_m2_dark'].when()`) === true, '吞噬 2 个位面后 s3_m2.when() = true');
  ev(`STORY_EVENTS['s3_m2_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.legion`), 's3_m2 开放军团');
  assert(ev(`!S.flags.act3Sys.sub`), 's3_m2 只开放军团，潜意识仍锁到第七阶段');
  assert(ev(`!S.flags.act3Sys.generals && !S.flags.act3Sys.god`), 's3_m2 时不提前开放魔将与主神空间');
  ev(`S.stats.w3Planes=3;STORY_EVENTS['s3_m3_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.generals`), 's3_m3 开放魔将');
  assert(ev(`!S.flags.act3Sys.god`), 's3_m3 时主神空间仍未开放');
  ev(`S.stats.w3Planes=4;STORY_EVENTS['s3_m4_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.god`), 's3_m4 开放主神空间');
  assert(ev(`!S.flags.act3Sys.realm && !S.flags.act3Sys.fac && !S.flags.act3Sys.concept && !S.flags.act3Sys.endgame`),
    '第三阶段内不会提前出现境界/势力/合道/彼岸');

  /* ---------- 5. 第四~八阶段的门槛事件逐个开放 ---------- */
  ev(`STORY_EVENTS['s4_enter_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.realm && !S.flags.act3Sys.dao`), 's4_enter 只开放境界');
  ev(`STORY_EVENTS['s4_m1_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.dao`), 's4_m1 开放大道墙');
  assert(!ev(`!!S.flags.act3Sys.fac`), 's4 阶段势力仍未开放');

  ev(`STORY_EVENTS['s5_enter_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.fac`), 's5_enter 开放势力');
  assert(!ev(`!!S.flags.act3Sys.concept`), 's5 阶段合道仍未开放');

  ev(`STORY_EVENTS['s6_enter_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.concept`), 's6_enter 开放合道');
  assert(ev(`!S.flags.act3Sys.sub`), 's6 阶段潜意识仍未开放（第七阶段才给）');

  ev(`STORY_EVENTS['s7_enter_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.sub`), 's7_enter 开放潜意识');

  ev(`STORY_EVENTS['s8_enter_dark'].choices[0].act();`);
  assert(ev(`!!S.flags.act3Sys.endgame`), 's8_enter 开放彼岸试炼');

  /* ---------- 6. 阶段最短停留（节拍门控） ---------- */
  ev(`S.flags.stage=3; S.flags.stageEnterAt=S.t;`);
  assert(ev('stagePaceOk(3)') === false, '刚进入第三阶段时 stagePaceOk(3) = false');
  ev(`S.t += BAL('stage.v13.pace.3') + 1;`);
  assert(ev('stagePaceOk(3)') === true, '满足最短停留后 stagePaceOk(3) = true');

  /* ---------- 7. 剧情收束门控（m5 未演完不推进） ---------- */
  delete ev('S').story['s3_m5_dark'];
  assert(ev('stageStoryReady(3)') === false, 's3_m5 未触发时 stageStoryReady(3) = false');
  ev(`S.story['s3_m5_dark']=true;`);
  assert(ev('stageStoryReady(3)') === true, 's3_m5 触发后 stageStoryReady(3) = true');

  /* ---------- 8. 旧档迁移：未标记 storyV13 的老档不丢已开放页面 ---------- */
  ev(`startNewRun();
      S.flags.storyV13=false; S.flags.sysMigrated=false; S.flags.act3Sys={};
      S.flags.act1Done=true; S.flags.act2Done=true; S.flags.act2Line='dark';
      S.flags.stage=5; S.flags.stageEnterAt=S.t;
      Stage.reconcile(true);`);
  const migrated = ev('Object.keys(S.flags.act3Sys).sort().join(",")');
  assert(migrated === 'dao,events,fac,generals,god,hunts,legion,log,planes,realm'.split(',').sort().join(','),
    '旧档 stage=5 迁移后应登记 10 页（含 fac，不含 concept 之后的页）：' + migrated);
  assert(ev('S.flags.sysMigrated') === true, '迁移后 sysMigrated = true');

  assert(errors.length === 0, '运行期无未捕获错误' + (errors.length ? '：' + errors[0] : ''));

  console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
  win.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
