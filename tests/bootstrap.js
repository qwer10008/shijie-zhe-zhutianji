'use strict';
/* 运行时读取层：默认数值只在 balance.js，文案只在两个文本文件。 */
const B={values:{}};
function balanceFlatten(source){
  const out={};
  function visit(value,path){
    if(!value||typeof value!=='object')return;
    for(const key of Object.keys(value)){
      if(key==='schemaVersion')continue;
      const next=path?path+'.'+key:key,item=value[key];
      if(typeof item==='number')out[next]=item;
      else if(item&&typeof item==='object')visit(item,next);
    }
  }
  visit(source,'');return out;
}
if(!window.GAME_BALANCE)throw new Error('balance.js is required');
B.values=balanceFlatten(window.GAME_BALANCE);
function BAL(path){return B.values[path];}
function xt(tpl,vals){
  return String(tpl==null?'':tpl).replace(/\{(\w+)\}/g,function(_,key){
    return vals&&vals[key]!=null?String(vals[key]):'';
  });
}
function textAt(root,path){
  if(!root)return '';
  if(typeof root[path]==='string')return root[path];
  let value=root;
  for(const key of path.split('.'))value=value&&value[key];
  if(typeof value!=='string'){
    if(typeof console!=='undefined')console.error('Missing text: '+path);
    return '';
  }
  return value;
}
function TXT(path){return textAt(window.EXPLORE_TEXT&&window.EXPLORE_TEXT.game,path);}
function STX(path){return textAt(window.STORY_TEXT,path);}
