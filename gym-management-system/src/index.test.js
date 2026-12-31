const test=require('node:test');const assert=require('node:assert');
const {membershipStatus,memberQrPayload,hasScheduleConflict,invoiceTotal}=require('./index.js');
test('membership status: active, expiring-soon, expired',()=>{
  assert.equal(membershipStatus('2027-03-01','2027-01-15').status,'active');
  assert.equal(membershipStatus('2027-01-20','2027-01-15').status,'expiring-soon');
  assert.equal(membershipStatus('2027-01-10','2027-01-15').status,'expired');
});
test('member QR payload carries gym and member ids',()=>{
  assert.equal(memberQrPayload('GYM1','M-1024','tok'),'gym://GYM1/member/M-1024?t=tok');
});
test('trainer schedule conflict detection',()=>{
  const classes=[{trainerId:'T1',day:'Mon',start:'07:00',end:'08:00'}];
  assert.equal(hasScheduleConflict(classes,{trainerId:'T1',day:'Mon',start:'07:30',end:'08:30'}),true);
  assert.equal(hasScheduleConflict(classes,{trainerId:'T1',day:'Mon',start:'08:00',end:'09:00'}),false);
  assert.equal(hasScheduleConflict(classes,{trainerId:'T2',day:'Mon',start:'07:30',end:'08:30'}),false);
});
test('invoice total with tax',()=>{
  assert.deepEqual(invoiceTotal(5000,3000,0.16),{subtotal:8000,tax:1280,total:9280});
});
