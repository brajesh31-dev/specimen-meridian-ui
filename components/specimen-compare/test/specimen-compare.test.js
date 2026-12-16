import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCompareSpecimens as normalize,compareSpecimenCharacteristics as compare} from '../index.js';
const a={id:'cup',title:'Mist cup',material:'Porcelain',finish:'Matte',origin:'Kiln A',heightMm:80,form:'cup'};
const b={id:'dish',title:'Reed dish',material:'Stoneware',finish:'Glazed',heightMm:36,form:'dish'};
test('compares literal fields, explicit unknown and height units',()=>{
 assert.deepEqual(compare(a,b).map(r=>[r.label,r.left,r.right,r.status]),[['Material','Porcelain','Stoneware','different'],['Finish','Matte','Glazed','different'],['Origin','Kiln A',null,'unknown'],['Height','80 mm','36 mm','different']]);
});
test('allows comparing the same record and never treats two missing values as same',()=>{
 assert.equal(compare(a,a).every(row=>row.status==='same'),true);
 assert.equal(compare(b,b).find(row=>row.key==='origin').status,'unknown');
 assert.equal(compare(null,null).every(row=>row.status==='unknown'),true);
});
test('normalizes bounded literal records and never invents absent materials or art',()=>{
 const item=normalize([{id:'i',title:' <b>artifact</b> ',heightMm:-1,form:'unknown'},{id:'i',title:'duplicate'}])[0];
 assert.deepEqual(item,{id:'i',title:'<b>artifact</b>',material:null,finish:null,origin:null,heightMm:null,form:null});
 assert.equal(normalize(Array.from({length:40},(_,i)=>({...a,id:String(i)}))).length,36);
});
