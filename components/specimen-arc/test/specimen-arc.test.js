import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeSpecimens as normalize,settleSpecimenIndex as settle} from '../index.js';
test('filters invalid IDs, keeps first valid entry and screens unsafe image schemes',()=>{
 const a=normalize([{id:'x'},{id:'x',title:' <i>Jade</i> ',image:'javascript:bad'},{id:'x',title:'duplicate'},
 {id:'a',title:'A',image:'./images/a.webp'},{id:'b',title:'B',image:'//other.invalid/image'},{id:'c',title:'C',image:'https://name:pw@example.com/a'}]);
 assert.deepEqual(a.map(x=>[x.id,x.title,x.image]),[['x','<i>Jade</i>',''],['a','A','./images/a.webp'],['b','B',''],['c','C','']]);
});
test('clamps momentum to edges and at most two neighboring positions',()=>{
 assert.equal(settle(.72,.01,300,4,0),1);
 assert.equal(settle(20,99,220,10,3),5);assert.equal(settle(-20,-99,220,10,3),1);
 assert.equal(settle(3.8,2,220,4,3),3);assert.equal(settle(0,-2,220,4,0),0);
});
test('no input positions and invalid inertia defaults are predictable',()=>{
 assert.equal(settle(0,0,1,0,0),-1);assert.equal(settle(NaN,0,200,4,2),2);
 assert.equal(normalize(Array.from({length:27},(_,i)=>({id:String(i),title:'Sample'}))).length,24);
});
