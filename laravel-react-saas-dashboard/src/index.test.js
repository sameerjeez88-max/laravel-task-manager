const test=require('node:test'); const assert=require('node:assert/strict');
const { monthlyRecurringRevenue }=require('./index.js');
test('monthlyRecurringRevenue worked example',()=>{ assert.equal(monthlyRecurringRevenue([{price:29,seats:3},{price:99,seats:2}]),285); });
