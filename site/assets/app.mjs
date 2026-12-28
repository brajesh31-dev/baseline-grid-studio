import {DEFAULT,normalize,measure,edit} from './model.mjs';
const $=s=>document.querySelector(s);
const menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 const presets=Object.freeze({'two-field':{columns:2,width:480,gutter:16,span:2},'three-voice':{columns:3,width:640,gutter:24,span:2},'four-register':{columns:4,width:800,gutter:16,span:3},'six-line':{columns:6,width:960,gutter:24,span:4}});
 const params=new URLSearchParams(location.search),id=params.get('study');let state=normalize(Object.hasOwn(presets,id)?{...DEFAULT,...presets[id]}:DEFAULT);
 const grid=$('[data-grid]'),feature=$('[data-feature]'),guides=$('.guides[data-guides]'),status=$('[data-status]'),fields=['width','columns','gutter','span','guides'];
 const get=k=>document.getElementById(k);
 function render(){
  for(const key of fields){const el=get(key);if(key==='guides')el.checked=state.guides;else el.value=String(state[key])}
  for(const option of get('span').options)option.disabled=Number(option.value)>state.columns;
  for(const key of ['width','columns','gutter','span'])grid.dataset[key]=String(state[key]);
  feature.dataset.span=String(state.span);const m=measure(state);
  $('[data-column-width]').textContent=m.column.toFixed(2)+' px';$('[data-feature-width]').textContent=m.feature.toFixed(2)+' px';$('[data-gap-total]').textContent=m.allGaps+' px';$('[data-summary]').textContent=state.width+' px / '+state.columns+' columns / '+state.gutter+' px gutter / feature spans '+state.span;
  guides.hidden=!state.guides;
  for(const marker of guides.querySelectorAll('[data-guide]'))marker.hidden=Number(marker.dataset.guide)>state.columns;
 }
 for(const key of fields){const el=get(key);el.addEventListener('input',()=>{const previous=state.span;state=edit(state,key,key==='guides'?el.checked:Number(el.value));render();status.textContent=state.span<previous&&key==='columns'?'Feature span clamped to the new column count.':'Layout updated.'})}
 $('[data-reset]').addEventListener('click',()=>{state=normalize(DEFAULT);render();status.textContent='Original grid restored.'});render();bench.hidden=false;
}
