const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/Administrator/WorkBuddy/2026-11-22-14-05-20/docs/story-v13';
const routes = ['dark', 'horror', 'god'];
const parts = ['a_s3_s4.js', 'b_s5_s6.js', 'c_s7_s8.js'];
function bodyOf(code, id) {
  const key = id + ':';
  let at = code.indexOf(key);
  if (at < 0) return '';
  const open = code.indexOf('{', at + key.length);
  let depth = 0, i = open, str = null, esc = false;
  for (; i < code.length; i++) {
    const c = code[i];
    if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === str) str = null; continue; }
    if (c === '"' || c === "'" || c === '`') { str = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return code.slice(open, i + 1); }
  }
  return '';
}
function whenOf(body) {
  const m = body.match(/when\s*:\s*function\s*\([^)]*\)\s*\{([\s\S]*?)\n\s*\}/);
  return m ? m[1].replace(/\s+/g, ' ').trim().slice(0, 220) : '(no when)';
}
for (const route of routes) {
  console.log('## ' + route);
  for (const part of parts) {
    const code = fs.readFileSync(path.join(dir, route, part), 'utf8');
    for (let n = 3; n <= 8; n++) {
      const id = 's' + n + '_m5_' + route;
      if (code.includes(id + ':')) console.log(id + ' :: ' + whenOf(bodyOf(code, id)));
    }
  }
}
