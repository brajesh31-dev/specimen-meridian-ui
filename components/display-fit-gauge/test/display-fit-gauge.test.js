import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeDisplayFit as fit,assessDisplayFit as assess} from '../index.js';
test('demo original does not fit, turned swaps sides and adds twice the clearance',()=>{
 assert.deepEqual(assess(),{requiredWidth:180,requiredDepth:120,widthRemaining:-45,depthRemaining:80,fits:false});
 assert.deepEqual(assess({turned:true}),{requiredWidth:120,requiredDepth:180,widthRemaining:15,depthRemaining:20,fits:true});
});
test('exact edges pass and losing one millimeter on either axis fails',()=>{
 const s={specimenWidth:80,specimenDepth:60,mountWidth:100,mountDepth:80,clearance:10};
 assert.deepEqual(assess(s),{requiredWidth:100,requiredDepth:80,widthRemaining:0,depthRemaining:0,fits:true});
 assert.equal(assess({...s,mountDepth:79}).fits,false);
 assert.equal(assess({...s,mountWidth:99}).fits,false);
});
test('host inputs are integer-bounded and invalid values use defaults',()=>{
 assert.deepEqual(fit({specimenWidth:-1,specimenDepth:20.7,mountWidth:3000,mountDepth:NaN,clearance:999,turned:'yes'}),{specimenWidth:1,specimenDepth:21,mountWidth:2000,mountDepth:200,clearance:250,turned:false});
});
