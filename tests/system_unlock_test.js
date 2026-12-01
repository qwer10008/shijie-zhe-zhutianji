/* v13 系统解锁与阶段节拍单元测试（从主程序抽取实现，不启动浏览器）。 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', '噬界者诸天纪10.html'), 'utf8');
const start = html.indexOf('const SYS_ORDER=');
const endMarker = 'function legacyNavOpen(id){';
const navEnd = html.indexOf('\n}', html.indexOf(endMarker)) + 2;
const paceStart = html.indexOf('function stagePaceOk(n){');
const paceEnd = html.indexOf('\n}', html.indexOf('function stageStoryReady')) + 2;
if (start < 0 || paceStart < 0) { console.error('未找到解锁实现'); process.exit(1); }
const sysCode = html.slice(start, html.indexOf('function legacyNavOpen(id){'));
const paceCode = html.slice(paceStart, paceEnd);

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('ok: ' + name); }
  else { fail++; console.log('FAIL: ' + name + (extra ? ' -> ' + JSON.stringify(extra) : '')); }
}
function makeCtx(stage, flags, story, events) {
  const S = { flags: Object.assign({ act2Done: true, stage }, flags), story: story || {}, t: 1000, layer: Math.max(0, stage - 3) };
  const ctx = vm.createContext({
    S,
    BAL: k => ({ 'stage.v13.pace.3': 480, 'stage.v13.pace.4': 720 }[k] || 0),
    TXT: k => k.split('.').slice(-2, -1)[0] || k,
    stageOf: () => S.flags.stage,
    stageLine: () => 'dark',
    Stage: { hasEvent: id => !events || events.indexOf(id) >= 0 },
    window: {}
  });
  vm.runInContext(sysCode + '\n' + paceCode, ctx);
  return ctx;
}

/* 新剧情：未触发事件时全部锁定 */
{
  const c = makeCtx(3, { storyV13: true, act3Sys: {} }, {}, ['s3_m5_dark']);
  const ids = vm.runInContext('SYS_ORDER', c);
  ids.forEach(id => ok('v13 初始锁定 ' + id, c.sysUnlocked(id) === false));
}
/* 新剧情：单个事件只开对应页 */
{
  const c = makeCtx(3, { storyV13: true, act3Sys: { planes: true, hunts: true, events: true, log: true } }, {}, ['s3_m5_dark']);
  ok('v13 诸天已开', c.sysUnlocked('planes') === true);
  ok('v13 围猎已开', c.sysUnlocked('hunts') === true);
  ok('v13 军团仍锁', c.sysUnlocked('legion') === false);
  ok('v13 主神空间仍锁', c.sysUnlocked('god') === false);
  ok('legacyPages 只含已开页', c.legacyPages().join(',') === 'planes,hunts,events,log');
}
/* 旧存档迁移：storyV13=false 时按阶段回退 */
{
  const c = makeCtx(3, { storyV13: false, act3Sys: {} }, {}, []);
  ok('旧档第三阶段保留 7 页', c.legacyPages().length === 7, c.legacyPages());
  const c4 = makeCtx(4, { storyV13: false, act3Sys: {} }, {}, []);
  ok('旧档第四阶段追加境界/大道', c4.legacyPages().indexOf('realm') >= 0 && c4.legacyPages().indexOf('dao') >= 0);
}
/* 阶段节拍 */
{
  const c = makeCtx(3, { storyV13: true, stageEnterAt: 900 }, {}, ['s3_m5_dark']);
  ok('阶段最短时长未到 → 不能推进', c.stagePaceOk(3) === false);
  c.S.t = 900 + 480;
  ok('阶段最短时长到达 → 可以推进', c.stagePaceOk(3) === true);
  ok('m5 未演完 → 不能推进', c.stageStoryReady(3) === false);
  c.S.story.s3_m5_dark = true;
  ok('m5 演完 → 可以推进', c.stageStoryReady(3) === true);
  const old = makeCtx(3, { storyV13: false, stageEnterAt: 900 }, {}, ['s3_m5_dark']);
  ok('旧剧情不受最短时长限制', old.stagePaceOk(3) === true);
  ok('旧剧情不受 m5 限制', old.stageStoryReady(3) === true);
}
/* 主神空间可由神明线提前开启 */
{
  const c = makeCtx(2, { storyV13: true, act3Sys: { god: true } }, {}, []);
  ok('神明线可提前开主神空间', c.sysUnlocked('god') === true && c.sysUnlocked('planes') === false);
}

console.log('SYSTEM_UNLOCK_RESULT pass=' + pass + ' fail=' + fail);
process.exitCode = fail ? 1 : 0;
