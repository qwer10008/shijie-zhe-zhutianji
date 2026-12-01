/* 构建 v13 events.js：干净基线 + 三线片段 + 绑定代码。 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..', '..');
const dir = __dirname;
const eventsPath = path.join(root, 'data/events.js');

const routes = ['dark', 'horror', 'god'];
const parts = ['a_s3_s4.js', 'b_s5_s6.js', 'c_s7_s8.js'];
const fragments = [];
for (const route of routes) {
  for (const part of parts) {
    const p = path.join(dir, route, part);
    if (!fs.existsSync(p)) { console.error('missing fragment:', p); process.exit(1); }
    const code = fs.readFileSync(p, 'utf8');
    try { new vm.Script(code, { filename: p }); }
    catch (e) { console.error('syntax error in', p, e.message); process.exit(1); }
    fragments.push({ route, part, p, code });
  }
}

const base = fs.readFileSync(path.join(dir, 'base_events.js'), 'utf8');
const header = `\n\n/* =================================================================
 * v13 · 第三~第八阶段 · 三线剧情全量重写
 * 由 docs/story-v13 片段合并；改剧情只改片段后重跑 build_events.js。
 * ================================================================= */\n`;
const binding = `
/* 把三线文本接入事件系统与终局文本表 */
(function(){
  window.STORY_VERSION = 13;
  window.STAGE_TEXT = window.STAGE_TEXT || {};
  window.STAGE_TEXT.frames = window.STAGE_TEXT.frames || {};
  window.STAGE_TEXT.endings = window.STAGE_TEXT.endings || {};
  var T = window.__STAGETEXT || {};
  var lines = ['dark','horror','god'];
  for (var i = 0; i < lines.length; i++) {
    var d = T[lines[i]];
    if (!d) continue;
    if (d.events) for (var id in d.events) {
      var def = d.events[id];
      var route = lines[i];
      /* 统一加路线闸：非本线身体/传承时不触发，避免三线事件串台 */
      if (def && typeof def.when === 'function' && !def.__routeGuarded) {
        def.__routeGuarded = true;
        def.when = (function(fn, rt){
          return function(){
            var st = (typeof S !== 'undefined' && S && S.flags) ? S.flags : null;
            var ln = st && (st.bodyLine || st.act1Line);
            if (ln && ln !== rt) return false;
            return fn.call(this);
          };
        })(def.when, route);
      }
      window.STORY_EVENTS[id] = def;
    }
    if (d.cutscenes) for (var k in d.cutscenes) {
      window.STAGE_TEXT.frames[k] = window.STAGE_TEXT.frames[k] || {};
      for (var ln in d.cutscenes[k]) window.STAGE_TEXT.frames[k][ln] = d.cutscenes[k][ln];
    }
    if (d.endings) for (var e in d.endings) window.STAGE_TEXT.endings[e] = d.endings[e];
  }
  window.STAGE_TEXT.ready = true;
})();
`;

const required = [];
for (const route of routes) {
  for (let n = 3; n <= 8; n++) {
    required.push('s' + n + '_enter_' + route);
    for (let m = 1; m <= 5; m++) required.push('s' + n + '_m' + m + '_' + route);
    if (n <= 7) required.push('s' + n + '_clear_' + route);
  }
  required.push('s8_final_' + route);
}
required.push('s1_god_space');

const joined = fragments.map(f => '\n/* ---------- ' + f.route + ' · ' + f.part + ' ---------- */\n' + f.code).join('\n');
const out = base.replace(/\s+$/, '') + header + joined + '\n' + binding;
try { new vm.Script(out, { filename: 'events.v13.js' }); }
catch (e) { console.error('merged parse failed:', e.message); process.exit(1); }

/* 校验 id：把片段放进沙箱执行，收集事件键 */
const ctx = vm.createContext({ window: {} });
for (const f of fragments) {
  try { vm.runInContext(f.code, ctx); }
  catch (e) { console.error('fragment runtime error in', f.p, e.message); process.exit(1); }
}
const got = new Set();
const T = ctx.window.__STAGETEXT || {};
for (const route of routes) {
  const d = T[route];
  if (!d || !d.events) continue;
  for (const id of Object.keys(d.events)) got.add(id);
}
const missing = required.filter(id => !got.has(id));
const extra = [...got].filter(id => required.indexOf(id) < 0);
if (missing.length) console.error('missing ids:', missing.join(', '));

/* 只在还没有备份时留档，避免每次构建都用当前 v13 覆盖掉真正的 v12 基线。 */
const v12Backup = path.join(dir, 'events_v12_backup.js');
if (!fs.existsSync(v12Backup)) fs.copyFileSync(eventsPath, v12Backup);
fs.writeFileSync(eventsPath, out, 'utf8');
console.log(JSON.stringify({ ok: missing.length === 0, bytes: Buffer.byteLength(out), events: got.size, missing, extra }, null, 2));
process.exitCode = missing.length ? 1 : 0;
