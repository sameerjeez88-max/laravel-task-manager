const test=require('node:test'); const assert=require('node:assert/strict');
const { netSalary }=require('./index.js');
test('netSalary worked example',()=>{ assert.equal(netSalary(100000,15000,5000),110000); });
