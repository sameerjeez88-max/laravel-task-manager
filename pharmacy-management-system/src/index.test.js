const test=require('node:test');const assert=require('node:assert');
const {expiryAlerts,posBillTotal,reorderQty}=require('./index.js');
test('expiry alerts flag expired and expiring batches only',()=>{
  const alerts=expiryAlerts([
    {name:'Paracetamol',batch:'B1',expiry:'2027-02-01'},
    {name:'Vitamin C',batch:'B2',expiry:'2026-12-20'},
    {name:'Ibuprofen',batch:'B3',expiry:'2028-06-01'},
  ],'2027-01-15',30);
  assert.equal(alerts.length,2);
  assert.equal(alerts[0].name,'Vitamin C');assert.equal(alerts[0].level,'expired');
  assert.equal(alerts[1].name,'Paracetamol');assert.equal(alerts[1].level,'expiring-soon');
});
test('POS bill with discount and tax',()=>{
  assert.deepEqual(posBillTotal([{price:250,qty:2},{price:180,qty:1}],0.05,0.16),
    {subtotal:680,discount:34,tax:103.36,total:749.36});
});
test('reorder quantity never negative',()=>{
  assert.equal(reorderQty(12,50),38);
  assert.equal(reorderQty(60,50),0);
});
