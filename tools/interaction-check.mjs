import assert from 'node:assert/strict';
class El{constructor(){this.value='';this.checked=false;this.textContent='';this.dataset={};this.hidden=false;this.handlers={};this.attrs={};this.options=[];this.markers=[]}addEventListener(k,v){this.handlers[k]=v}fire(k,e={}){this.handlers[k]?.(e)}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}querySelectorAll(){return this.markers}focus(){}}
const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,new El());return nodes.get(k)};
get('#span').options=[1,2,3,4,5,6].map(value=>({value:String(value),disabled:false}));get('.guides[data-guides]').markers=Array.from({length:6},(_,i)=>Object.assign(new El(),{dataset:{guide:String(i+1)}}));
globalThis.location={search:'?study=six-line'};globalThis.document={querySelector:get,getElementById:id=>get('#'+id),addEventListener(){}};
await import('../src/app.mjs');assert.equal(get('[data-column-width]').textContent,'140.00 px');assert.equal(get('[data-feature-width]').textContent,'632.00 px');assert.deepEqual(get('[data-grid]').dataset,{width:'960',columns:'6',gutter:'24',span:'4'});
function input(k,v){const el=get('#'+k);if(k==='guides')el.checked=v;else el.value=v;el.fire('input')}
input('columns','2');assert.equal(get('#span').value,'2');assert.equal(get('[data-feature-width]').textContent,'960.00 px');assert.match(get('[data-status]').textContent,/clamped/);assert.ok(get('#span').options.slice(2).every(o=>o.disabled));assert.equal(get('.guides[data-guides]').markers.filter(x=>!x.hidden).length,2);
input('guides',false);assert.equal(get('.guides[data-guides]').hidden,true);assert.equal(get('[data-grid]').hidden,false);
get('[data-reset]').fire('click');assert.equal(get('[data-column-width]').textContent,'202.67 px');assert.equal(get('[data-feature-width]').textContent,'421.33 px');assert.equal(get('.guides[data-guides]').hidden,false);
console.log('PASS actual app synthetic DOM: preset, exact geometry readouts, span clamp, independent guide overlay and reset.');
