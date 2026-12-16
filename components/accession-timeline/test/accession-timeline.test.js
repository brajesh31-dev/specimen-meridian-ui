import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeAccessionEvents as events,resolveAccessionEvent as resolve} from '../index.js';
const event=(id,order,dateLabel)=>({id,order,dateLabel,title:id});
test('uses explicit numeric host order and stable ties without parsing uncertain time labels',()=>{
 assert.deepEqual(events([event('x',8,'c. 1800'),event('y',1,'Date unknown'),event('z',1,'1908–1910')]).map(x=>[x.id,x.dateLabel]),[['y','Date unknown'],['z','1908–1910'],['x','c. 1800']]);
});
test('uses first valid IDs, finite order, bounded input and literal labels',()=>{
 const source=[event('x',Infinity,'bad'),{...event('x',.125,'<b>date</b>'),confidence:'guess'},event('x',2,'Date unknown')];
 assert.deepEqual(events(source),[{id:'x',order:.125,dateLabel:'<b>date</b>',title:'x',note:'',confidence:'unknown'}]);
 assert.equal(events(Array.from({length:60},(_,i)=>event(String(i),i,'Date unknown'))).length,48);
});
test('resolves exact ID or first explicitly ordered event, with empty fallback',()=>{
 const source=[event('x',8,'c. 1800'),event('y',1,'Date unknown')];
 assert.equal(resolve(source,'x').id,'x');assert.equal(resolve(source,'missing').id,'y');assert.equal(resolve([],'missing'),null);
});
