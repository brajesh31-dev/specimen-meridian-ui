import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeArchiveDrawers as normalize,resolveOpenDrawers as resolve,toggleArchiveDrawer as toggle} from '../index.js';
const entries=[{id:'field',label:'Field notes'},{id:'material',label:'Material ledger'},{id:'housing',label:'Housing notes'}];
test('single mode accepts first valid request, replaces open drawer and allows collapse',()=>{
 assert.deepEqual(resolve(entries,['bad','housing','field'],'single'),['housing']);
 assert.deepEqual(toggle(entries,['field'],'material','single'),['material']);
 assert.deepEqual(toggle(entries,['material'],'material','single'),[]);
});
test('multiple mode returns drawer order and removes unknown/duplicate input',()=>{
 assert.deepEqual(toggle(entries,['housing','bad','housing'],'field','multiple'),['field','housing']);
 assert.deepEqual(toggle(entries,['field','housing'],'housing','multiple'),['field']);
 assert.deepEqual(toggle(entries,['material'],'bad','multiple'),['material']);
});
test('literal optional data, input cap and first valid stable ID',()=>{
 assert.deepEqual(normalize([{id:'a',label:''},{id:'a',label:' <b>A</b> ',note:' <em>content</em> '},{id:'a',label:'Duplicate'}]),[{id:'a',label:'<b>A</b>',code:'',note:'<em>content</em>'}]);
 assert.equal(normalize(Array.from({length:28},(_,i)=>({id:String(i),label:'Event'}))).length,24);
});
