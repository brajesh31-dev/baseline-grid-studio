import assert from 'node:assert/strict';import {DEFAULT,WIDTHS,COLUMNS,GUTTERS,normalize,measure,edit} from '../src/model.mjs';
assert.deepEqual(normalize(null),DEFAULT);assert.equal(measure(DEFAULT).column,608/3);assert.equal(measure(DEFAULT).feature,608/3*2+16);
assert.deepEqual(measure({width:960,columns:6,gutter:24,span:4}),{column:140,feature:632,allGaps:120,remaining:328});
assert.equal(edit({width:960,columns:6,gutter:24,span:4},'columns',2).span,2);assert.equal(edit(DEFAULT,'span',6).span,3);assert.equal(normalize({span:-5}).span,1);
let tested=0;for(const width of WIDTHS)for(const columns of COLUMNS)for(const gutter of GUTTERS)for(let span=1;span<=columns;span++){const m=measure({width,columns,gutter,span});assert.ok(Math.abs(m.column*columns+m.allGaps-width)<1e-9);assert.ok(m.feature<=width+1e-9&&m.column>0);if(span===columns)assert.ok(Math.abs(m.feature-width)<1e-9);tested++}
console.log('PASS exact column/module geometry, bounded span and '+tested+' valid layout combinations.');
