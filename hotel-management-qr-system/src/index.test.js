const test=require('node:test'); const assert=require('node:assert/strict');
const { roomQrPayload, invoiceTotal, nextHousekeeping, hasConflict }=require('./index.js');
test('room QR payload',()=>{ assert.equal(roomQrPayload('H1','204','abc'),'https://hotel.example/guest?h=H1&room=204&t=abc'); });
test('invoice total with tax',()=>{ assert.equal(invoiceTotal(12000,3,2500,0.16),44660); });
test('housekeeping flow',()=>{ assert.equal(nextHousekeeping('dirty'),'cleaning'); assert.equal(nextHousekeeping('inspected'),'ready'); });
test('booking conflict',()=>{ assert.equal(hasConflict([{start:10,end:12}],11,13),true); assert.equal(hasConflict([{start:10,end:12}],12,14),false); });
