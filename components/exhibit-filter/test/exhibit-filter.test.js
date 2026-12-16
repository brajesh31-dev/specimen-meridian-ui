import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeExhibitFacets as facets,normalizeExhibitRecords as records,normalizeExhibitSelection as selection,matchExhibitRecords as match} from '../index.js';
const f=[{id:'a',label:'A',options:[{id:'x',label:'X'},{id:'y',label:'Y'}]},{id:'b',label:'B',options:[{id:'u',label:'U'},{id:'v',label:'V'},{id:'z',label:'Z'}]}];
const r=[{id:'1',title:'One',tags:['x','u']},{id:'2',title:'Two',tags:['y','u']},{id:'3',title:'Three',tags:['x','v']}];
test('OR within the same group and AND between groups, no unknown selection effect',()=>{
 assert.deepEqual(match(r,f,['x','y','u']).map(v=>v.id),['1','2']);
 assert.deepEqual(match(r,f,['x','u']).map(v=>v.id),['1']);
 assert.deepEqual(match(r,f,['z']),[]);
 assert.equal(match(r,f,['bad']).length,3);
});
test('normalizes stable unique tags globally and sorts selection into schema order',()=>{
 assert.equal(facets([...f,{id:'c',label:'C',options:[{id:'x',label:'Duplicate'}]}]).length,2);
 assert.deepEqual(selection(f,['v','y','x','y','bad']),['x','y','v']);
});
test('preserves literal data, no duplicate IDs or repeated tags, bounded collection',()=>{
 assert.deepEqual(records([{id:'a',title:' <b>A</b> ',tags:['x',' x ',null]}, {id:'a',title:'duplicate'}]),[{id:'a',title:'<b>A</b>',tags:['x'],note:''}]);
 assert.equal(records(Array.from({length:90},(_,i)=>({id:String(i),title:'Item'}))).length,80);
});
