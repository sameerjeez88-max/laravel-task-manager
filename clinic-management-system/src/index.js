// Clinic Management System — core logic (tested)
// Appointment conflict: same doctor, same date, overlapping time range.
function hasAppointmentConflict(appointments, candidate) {
  return appointments.some(a => a.doctorId === candidate.doctorId && a.date === candidate.date
    && candidate.start < a.end && a.start < candidate.end);
}
// First free slot from the doctor's slot list, or null when fully booked.
function nextAvailableSlot(slots, bookedStarts) {
  return slots.find(s => !bookedStarts.includes(s)) || null;
}
// Prescription line validation: medicine, dosage and duration are required.
function validatePrescription(lines = []) {
  const errors = [];
  if (!lines.length) errors.push('prescription needs at least one medicine');
  lines.forEach((l, i) => {
    if (!l.medicine) errors.push(`line ${i + 1}: medicine is required`);
    if (!l.dosage) errors.push(`line ${i + 1}: dosage is required`);
    if (!l.days || l.days < 1) errors.push(`line ${i + 1}: duration in days is required`);
  });
  return { valid: errors.length === 0, errors };
}
// Bill: consultation + procedures + tax.
function billTotal(consultation, procedures = 0, taxRate = 0) {
  const subtotal = consultation + procedures;
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  return { subtotal, tax, total: subtotal + tax };
}
module.exports = { hasAppointmentConflict, nextAvailableSlot, validatePrescription, billTotal };
