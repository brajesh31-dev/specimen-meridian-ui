import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeBookmarkRecords as normalize,resolveBookmarkSelection as resolve,toggleBookmark as toggle} from '../index.js';
const records=['a','b','c','d'].map(id=>({id,title:id}));
test('retains selection order, rejects unknown, removes duplicates and enforces capacity',()=>{
 assert.deepEqual(resolve(records,['d','d','unknown','b','a'],2),['d','b']);
 assert.deepEqual(resolve(records,['c','a'],0),['c']);
 assert.deepEqual(resolve([],['c'],4),[]);
});
test('appends new selection, removes existing when full and rejects additions when full',()=>{
 assert.deepEqual(toggle(records,['c'],'a',2),['c','a']);
 assert.deepEqual(toggle(records,['c','a'],'a',2),['c']);
 assert.deepEqual(toggle(records,['c','a'],'b',2),['c','a']);
 assert.deepEqual(toggle(records,[],'unknown',2),[]);
});
test('uses first valid stable IDs, bounds inputs and preserves literal text',()=>{
 assert.deepEqual(normalize([{id:'x',title:''},{id:'x',title:' <b>Record</b> ',code:' M-01 '},{id:'x',title:'Duplicate'}]),[{id:'x',title:'<b>Record</b>',code:'M-01'}]);
 assert.equal(normalize(Array.from({length:80},(_,i)=>({id:String(i),title:'Item'}))).length,72);
});
