const test=require('node:test');const assert=require('node:assert');
const {hasAppointmentConflict,nextAvailableSlot,validatePrescription,billTotal}=require('./index.js');
test('appointment conflict detection',()=>{
  const appts=[{doctorId:'D1',date:'2027-01-15',start:'10:00',end:'10:30'}];
  assert.equal(hasAppointmentConflict(appts,{doctorId:'D1',date:'2027-01-15',start:'10:15',end:'10:45'}),true);
  assert.equal(hasAppointmentConflict(appts,{doctorId:'D1',date:'2027-01-15',start:'10:30',end:'11:00'}),false);
  assert.equal(hasAppointmentConflict(appts,{doctorId:'D2',date:'2027-01-15',start:'10:15',end:'10:45'}),false);
});
test('next available slot',()=>{
  assert.equal(nextAvailableSlot(['09:00','09:30','10:00'],['09:00','10:00']),'09:30');
  assert.equal(nextAvailableSlot(['09:00'],['09:00']),null);
});
test('prescription validation',()=>{
  assert.equal(validatePrescription([{medicine:'Paracetamol 500mg',dosage:'1-0-1',days:3}]).valid,true);
  assert.equal(validatePrescription([{medicine:'',dosage:'',days:0}]).valid,false);
  assert.equal(validatePrescription([]).valid,false);
});
test('bill total with tax',()=>{
  assert.deepEqual(billTotal(2000,1500,0.16),{subtotal:3500,tax:560,total:4060});
});
