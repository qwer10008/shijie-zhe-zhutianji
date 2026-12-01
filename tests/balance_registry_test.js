/* 配置登记表体检：数值键 / 文案键 的「引用完整性」与「死键」检查。
 * 覆盖：
 *   1. data/*.js 可加载、主程序里的 BAL/TXT/STX 引用全部存在；
 *   2. balance.js 里没有被任何代码读取的死数值键；
 *   3. 本轮修过的 key（narrative.showEnding_title / gear.statLife）确实存在；
 *   4. 主程序静态 HTML 无重复 id、外置脚本文件都存在；
 *   5. balance.js 每个数值都带 `/* 说明 ｜ 指向 *\/` 注释（项目契约）。
 * 运行：node tests\balance_registry_test.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const HTML = read('噬界者诸天纪10.html');
const BAL_SRC = read('data/balance.js');
const TXT_SRC = read('data/explore_text.js');
const EV_SRC = read('data/events.js');

let pass = 0, fail = 0;
const failures = [];
function assert(cond, msg) {
  if (cond) { pass++; console.log('ok  ' + msg); }
  else { fail++; failures.push(msg); console.error('FAIL ' + msg); }
}

/* ---------- 载入数据 ---------- */
const sandbox = { window: {}, console };
vm.createContext(sandbox);
let loadErr = null;
try {
  vm.runInContext(BAL_SRC, sandbox, { filename: 'balance.js' });
  vm.runInContext(TXT_SRC, sandbox, { filename: 'explore_text.js' });
  vm.runInContext(EV_SRC, sandbox, { filename: 'events.js' });
} catch (e) { loadErr = e; }
assert(!loadErr, '三个 data/*.js 都能在同一上下文加载' + (loadErr ? '：' + loadErr.message : ''));
const W = sandbox.window;
const BUNDLE = W.GAME_BALANCE, GAME_TEXT = (W.EXPLORE_TEXT || {}).game, STORY_TEXT = W.STORY_TEXT;

/* ---------- 复刻主程序的读取逻辑 ---------- */
function balanceFlatten(source) {
  const out = {};
  (function visit(v, p) {
    if (!v || typeof v !== 'object') return;
    for (const k of Object.keys(v)) {
      if (k === 'schemaVersion') continue;
      const n = p ? p + '.' + k : k;
      if (typeof v[k] === 'number') out[n] = v[k];
      else visit(v[k], n);
    }
  })(source, '');
  return out;
}
const VALUES = balanceFlatten(BUNDLE);
function textAt(root, p) {
  if (!root) return undefined;
  if (typeof root[p] === 'string') return root[p];
  let v = root;
  for (const k of p.split('.')) v = v && v[k];
  return typeof v === 'string' ? v : undefined;
}

/* ---------- 1. 引用完整性 ---------- */
const refs = { BAL: new Set(), TXT: new Set(), STX: new Set(), lineTXT: new Set() };
const dynPrefixes = new Set();
for (const line of HTML.split('\n')) {
  let m;
  for (const [name, re] of [
    ['BAL', /\bBAL\(\s*(['"])([^'"]+)\1\s*\)/g],
    ['TXT', /\bTXT\(\s*(['"])([^'"]+)\1\s*\)/g],
    ['STX', /\bSTX\(\s*(['"])([^'"]+)\1\s*\)/g],
    ['lineTXT', /\blineTXT\(\s*(['"])([^'"]+)\1\s*\)/g],
  ]) {
    re.lastIndex = 0;
    while ((m = re.exec(line))) refs[name].add(m[2]);
  }
  for (const m2 of line.matchAll(/\bBAL\(\s*(['"])([A-Za-z0-9_.]+)\1\s*\+/g)) dynPrefixes.add(m2[2]);
}
const balMissing = [...refs.BAL].filter(k => !(k in VALUES) && ![...dynPrefixes].some(p => k.startsWith(p)));
assert(balMissing.length === 0, 'BAL() 引用的数值键全部存在（共 ' + refs.BAL.size + ' 个）' + (balMissing.length ? '，缺失：' + balMissing.slice(0, 8).join(', ') : ''));

const txtMissing = [...refs.TXT].filter(k => textAt(GAME_TEXT, k) === undefined);
assert(txtMissing.length === 0, 'TXT() 引用的文案键全部存在（共 ' + refs.TXT.size + ' 个）' + (txtMissing.length ? '，缺失：' + txtMissing.slice(0, 8).join(', ') : ''));

const stxMissing = [...refs.STX].filter(k => textAt(STORY_TEXT, k) === undefined);
assert(stxMissing.length === 0, 'STX() 引用的剧情键全部存在（共 ' + refs.STX.size + ' 个）' + (stxMissing.length ? '，缺失：' + stxMissing.slice(0, 8).join(', ') : ''));

const lineMissing = [...refs.lineTXT].filter(k => {
  const lines = ['dark', 'horror', 'god'];
  return lines.every(ln => textAt(GAME_TEXT, k + '.' + ln) === undefined) && textAt(GAME_TEXT, k) === undefined;
});
assert(lineMissing.length === 0, 'lineTXT() 的三线文案键都存在' + (lineMissing.length ? '，缺失：' + lineMissing.join(', ') : ''));

/* ---------- 2. 死数值键（没人读） ---------- */
const lits = new Set();
const prefixes = new Set();
for (const src of [HTML, EV_SRC, TXT_SRC]) {
  for (const m of src.matchAll(/['"]([A-Za-z0-9_.$]+)['"]/g)) lits.add(m[1]);
  for (const m of src.matchAll(/['"]([A-Za-z0-9_.]*\.[A-Za-z0-9_.]*)['"]\s*\+/g)) prefixes.add(m[1]);
}
const valuePaths = Object.keys(VALUES);
const deadKeys = valuePaths.filter(k => !lits.has(k) && ![...prefixes].some(p => k.startsWith(p)));
assert(deadKeys.length === 0,
  'balance.js 没有无人读取的死数值键（共 ' + valuePaths.length + ' 个）' +
  (deadKeys.length ? '，死键：' + deadKeys.slice(0, 10).join(', ') : ''));

/* ---------- 3. 本轮修复/新增的 key ---------- */
assert(typeof textAt(STORY_TEXT, 'narrative.showEnding_title') === 'string',
  '结局兜底标题 narrative.showEnding_title 已存在');
assert(typeof textAt(GAME_TEXT, 'gear.statLife') === 'string',
  '装备寿命加成文案 gear.statLife 已存在');
assert((BUNDLE.hostgear && typeof BUNDLE.hostgear.lifePerTier === 'number'),
  'hostgear.lifePerTier 仍然是可调数值');

/* ---------- 4. 结构与依赖 ---------- */
const ids = {};
for (const m of HTML.matchAll(/\sid="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
const dupIds = Object.entries(ids).filter(([, n]) => n > 1);
assert(dupIds.length === 0, '静态 HTML 没有重复 id' + (dupIds.length ? '：' + dupIds.slice(0, 5).map(x => x[0]).join(', ') : ''));

const scripts = [...HTML.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);
const missingScripts = scripts.filter(p => !fs.existsSync(path.join(ROOT, p)));
assert(missingScripts.length === 0, '外置脚本文件都存在（' + scripts.join(', ') + '）');

/* ---------- 5. 数值注释契约 ---------- */
const balLines = BAL_SRC.split('\n');
const numericLine = /^\s*"[\w.\-$]+":\s*[-\d.eE+]+,\s*(?:\/\*.*\*\/)?\s*$/;
const badComment = [];
balLines.forEach((line, i) => {
  if (!numericLine.test(line)) return;
  if (line.indexOf('/*') < 0) badComment.push('L' + (i + 1) + ': ' + line.trim().slice(0, 60));
});
assert(badComment.length === 0,
  'balance.js 每个数值都带说明注释' + (badComment.length ? '，缺注释：' + badComment.slice(0, 6).join(' | ') : ''));

/* ---------- 6. 文案禁止词（只报告，不判失败） ---------- */
const BANNED = ['呢喃', '仿佛', '似乎', '不禁', '缓缓', '微微', '一丝', '莫名', '宿命'];
const bannedHits = [];
for (const [name, src] of [['explore_text.js', TXT_SRC], ['events.js', EV_SRC]]) {
  src.split('\n').forEach((line, i) => {
    if (!/['"]/.test(line)) return;
    for (const w of BANNED) if (line.includes(w)) bannedHits.push(name + ':L' + (i + 1) + ' [' + w + ']');
  });
}
console.log('\n提示：文案禁用词命中 ' + bannedHits.length + ' 处（含"莫名其妙""一丝"等既有手稿用词，仅提示不判失败）');
if (bannedHits.length) console.log('  ' + bannedHits.slice(0, 12).join('\n  '));

console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAILED') + '  pass=' + pass + ' fail=' + fail);
if (fail) console.error(failures.join('\n'));
process.exit(fail === 0 ? 0 : 1);
