import test from 'node:test';
import assert from 'node:assert/strict';
import {civilDay,normalizeLoanBounds as bounds,normalizeLoanBlackouts as blackouts,validateLoanWindow as validate} from '../index.js';
test('strict civil leap dates and ordinal differences across calendar boundaries',()=>{
 assert.equal(civilDay('0001-01-01'),0);assert.equal(civilDay('1900-02-29'),null);
 assert.equal(civilDay('2000-03-01')-civilDay('2000-02-28'),2);
 assert.equal(civilDay('2024-11-04')-civilDay('2024-11-02'),2);
 for(const bad of ['2026-8-01','2026-08-32','0000-01-01','2024-02-29T00:00Z',null])assert.equal(civilDay(bad),null);
});
test('inclusive bounds and singleton range, reversed and out-of-bounds rejected',()=>{
 const limits={min:'2026-08-01',max:'2026-08-31'};
 assert.equal(validate({start:limits.min,end:limits.max},limits).days,31);
 assert.equal(validate({start:limits.max,end:limits.max},limits).days,1);
 assert.equal(validate({start:limits.max,end:limits.min},limits).reason,'reversed');
 assert.equal(validate({start:'2026-07-31',end:limits.min},limits).reason,'out-of-bounds');
 assert.deepEqual(bounds({min:limits.max,max:limits.min}),limits);
});
test('any blackout including a boundary invalidates the draft, bad blackouts ignored',()=>{
 const r={start:'2026-08-04',end:'2026-08-07'};
 for(const blocked of [r.start,'2026-08-05',r.end])assert.equal(validate(r,null,[blocked]).reason,'blackout');
 assert.equal(validate(r,null,['2026-08-08','not-a-date']).days,4);
 assert.deepEqual(blackouts(['2026-08-13','2026-08-13',null,'2026-08-04']),['2026-08-04','2026-08-13']);
});
