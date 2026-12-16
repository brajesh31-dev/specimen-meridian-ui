import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeShelfRecords as normalize,paginateShelfRecords as page} from '../index.js';
const records=Array.from({length:7},(_,i)=>({id:String(i+1),title:'Record '+(i+1)}));
test('empty page has exact zeros, no invented total or fake page',()=>{
 assert.deepEqual(page([],8,3),{page:0,pageSize:3,pageCount:0,total:0,start:0,end:0,records:[]});
});
test('one-based start and end, final partial page and boundary clamping',()=>{
 const small=page(records,-9,3),last=page(records,99,3);
 assert.deepEqual([small.page,small.start,small.end],[1,1,3]);assert.deepEqual([last.page,last.start,last.end,last.records[0].id],[3,7,7,'7']);
});
test('shrinking data and changing page size clamp, plus literal and deduplicated records',()=>{
 assert.deepEqual([page(records.slice(0,2),3,3).page,page(records,3,9).page,page(records,3,0).pageSize],[1,1,1]);
 assert.deepEqual(normalize([{id:'x',title:' <b>A</b> '},{id:'x',title:'Duplicate'}]),[{id:'x',title:'<b>A</b>',code:'',note:''}]);
 assert.equal(normalize(Array.from({length:200},(_,i)=>({id:String(i),title:'Item'}))).length,144);
});
