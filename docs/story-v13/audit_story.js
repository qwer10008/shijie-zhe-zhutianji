/* 审计 v13 剧情片段：结构、id、解锁调用、字数、文风。零外部依赖。 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = __dirname;
const routes = ['dark', 'horror', 'god'];
const parts = ['a_s3_s4.js', 'b_s5_s6.js', 'c_s7_s8.js'];
const CN = /[\u3400-\u9fff]/g;

const required = [];
const requiredFor = route => {
  const list = [];
  for (let n = 3; n <= 8; n++) {
    list.push('s' + n + '_enter_' + route);
    for (let m = 1; m <= 5; m++) list.push('s' + n + '_m' + m + '_' + route);
    if (n <= 7) list.push('s' + n + '_clear_' + route);
  }
  list.push('s8_final_' + route);
  if (route === 'god') list.push('s1_god_space');
  return list;
};
for (const route of routes) required.push(...requiredFor(route));

const expectedOpen = {
  s3_enter: ['planes', 'events', 'log'],
  s3_m1: ['hunts'],
  s3_m2: ['legion'],
  s3_m3: ['generals'],
  s3_m4: ['god'],
  s4_enter: ['realm'],
  s4_m1: ['dao'],
  s5_enter: ['fac'],
  s6_enter: ['concept'],
  s7_enter: ['sub'],
  s8_enter: ['endgame']
};
const forbiddenInS3Enter = ['hunts', 'legion', 'generals', 'god', 'realm', 'dao', 'fac', 'concept', 'sub', 'endgame'];
const banned = ['命运', '宿命', '呢喃', '仿佛', '似乎', '不禁', '缓缓', '微微', '一丝', '莫名'];

/* 从源码中截取 `id: { ... }` 的对象体，跳过字符串与注释。 */
function eventBody(code, id) {
  const key = id + ':';
  let at = code.indexOf(key);
  while (at >= 0) {
    const before = code.slice(Math.max(0, at - 12), at);
    const open = code.indexOf('{', at + key.length);
    if (open < 0) break;
    if (/[\s,{]/.test(code[at - 1] || ' ') && /\{/.test(code.slice(at + key.length, open + 1))) {
      let depth = 0, i = open, str = null, esc = false, lineComment = false, blockComment = false;
      for (; i < code.length; i++) {
        const c = code[i], n = code[i + 1];
        if (lineComment) { if (c === '\n') lineComment = false; continue; }
        if (blockComment) { if (c === '*' && n === '/') { blockComment = false; i++; } continue; }
        if (str) {
          if (esc) { esc = false; continue; }
          if (c === '\\') { esc = true; continue; }
          if (c === str) str = null;
          continue;
        }
        if (c === '/' && n === '/') { lineComment = true; i++; continue; }
        if (c === '/' && n === '*') { blockComment = true; i++; continue; }
        if (c === '"' || c === "'" || c === '`') { str = c; continue; }
        if (c === '{') depth++;
        else if (c === '}') { depth--; if (depth === 0) return code.slice(open, i + 1); }
      }
    }
    at = code.indexOf(key, at + key.length);
  }
  return '';
}

const all = {};
const errors = [];
const warnings = [];
const bannedCount = {};
let totalChinese = 0;

for (const route of routes) {
  all[route] = { events: {}, cutscenes: {}, endings: {} };
  for (const part of parts) {
    const file = path.join(dir, route, part);
    if (!fs.existsSync(file)) { errors.push('缺少片段 ' + route + '/' + part); continue; }
    const code = fs.readFileSync(file, 'utf8');
    try { new vm.Script(code, { filename: file }); }
    catch (e) { errors.push(route + '/' + part + ' 语法错误: ' + e.message); continue; }
    const ctx = vm.createContext({ window: {} });
    try { vm.runInContext(code, ctx, { filename: file }); }
    catch (e) { errors.push(route + '/' + part + ' 运行错误: ' + e.message); continue; }
    const d = (ctx.window.__STAGETEXT || {})[route] || {};
    totalChinese += (code.match(CN) || []).length;
    for (const [bucket, src] of [['events', d.events], ['cutscenes', d.cutscenes], ['endings', d.endings]]) {
      for (const id in (src || {})) {
        if (all[route][bucket][id]) warnings.push(route + '/' + part + ' 重复定义 ' + bucket + '.' + id);
        all[route][bucket][id] = src[id];
      }
    }
    const opens = code.match(/Stage\.open\(\s*'([^']+)'\s*\)/g) || [];
  }
}

for (const route of routes) {
  const d = all[route];
  for (const id of requiredFor(route)) if (!d.events[id]) errors.push(route + ' 缺少事件 ' + id);
}

let scanned = 0;
for (const route of routes) {
  for (const part of parts) {
    const file = path.join(dir, route, part);
    if (!fs.existsSync(file)) continue;
    const code = fs.readFileSync(file, 'utf8');
    for (const id of required) {
      if (!id.endsWith('_' + route)) continue;
      if (code.indexOf(id + ':') < 0) continue;
      scanned++;
      const body = eventBody(code, id);
      if (!body) { errors.push(route + ' ' + id + ' 无法截取事件体'); continue; }
      for (const w of banned) if (body.includes(w)) bannedCount[w] = (bannedCount[w] || 0) + 1;
      const calls = new Set();
      for (const m of body.matchAll(/Stage\.open\(\s*'([^']+)'\s*\)/g)) calls.add(m[1]);
      let rule = null;
      if (/^s(\d+)_enter_/.test(id)) rule = expectedOpen['s' + id.match(/^s(\d+)_/)[1] + '_enter'];
      else if (/^s3_m([1-5])_/.test(id)) rule = expectedOpen['s3_m' + id.match(/^s3_m([1-5])_/)[1]];
      if (rule) for (const need of rule) if (!calls.has(need)) errors.push(route + ' ' + id + ' 缺少 Stage.open(\'' + need + '\')');
      if (/^s3_enter_/.test(id)) for (const bad of forbiddenInS3Enter) {
        if (bad === 'god' && route === 'god') continue;   /* 神明线允许第一阶段提前开主神空间 */
        if (calls.has(bad)) errors.push(route + ' ' + id + ' 违规提前解锁 ' + bad);
      }
    }
  }
}

const result = {
  ok: errors.length === 0 && totalChinese >= 54000,
  chineseChars: totalChinese,
  events: Object.fromEntries(routes.map(r => [r, Object.keys(all[r].events).length])),
  cutscenes: Object.fromEntries(routes.map(r => [r, Object.keys(all[r].cutscenes).length])),
  endings: Object.fromEntries(routes.map(r => [r, Object.keys(all[r].endings).length])),
  scannedEvents: scanned,
  bannedWords: bannedCount,
  errors,
  warnings: warnings.slice(0, 20)
};
console.log(JSON.stringify(result, null, 2));
process.exitCode = result.ok ? 0 : 1;
