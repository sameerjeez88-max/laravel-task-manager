const test=require('node:test'); const assert=require('node:assert/strict');
const { hasConflict }=require('./index.js');
test('hasConflict worked example',()=>{ assert.equal(hasConflict([{start:10,end:11}],10.5,11.5),true); });
