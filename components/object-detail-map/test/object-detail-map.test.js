import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeObjectDetails as details,normalizeObjectImage as image} from '../index.js';
test('normalizes inclusive numeric percentage endpoints, bounded records and first valid IDs',()=>{
 let a={id:'edge',label:' <b>Edge</b> ',x:0,y:100};
 assert.deepEqual(details([{...a,x:-1},{...a,y:'22'},a,{...a,label:'Duplicate'}, {...a,id:'other',x:100,y:0}]),[
 {id:'edge',label:'<b>Edge</b>',x:0,y:100,note:''},{id:'other',label:'<b>Edge</b>',x:100,y:0,note:''}]);
 assert.equal(details(Array.from({length:32},(_,i)=>({...a,id:String(i)}))).length,24);
});
test('allows overlapping marks with distinct stable IDs and literal text',()=>{
 const a={id:'x',label:'X',x:50,y:50,note:'<script>not HTML</script>'};
 assert.deepEqual(details([a,{...a,id:'y'}]).map(record=>record.note),[a.note,a.note]);
});
test('allows host relative/HTTP(S) images and rejects unsafe schemes or ambiguous path',()=>{
 assert.deepEqual(image({src:'./relief.svg',alt:'Carved relief'}),{src:'./relief.svg',alt:'Carved relief'});
 assert.equal(image({src:'https://example.com/relief.webp'}).src,'https://example.com/relief.webp');
 for(const src of ['javascript:bad','data:image/svg+xml,bad','//example.com/a','https://a:b@example.com/a','\\host\\image'])assert.equal(image({src}),null);
});
