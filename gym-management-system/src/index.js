// Gym Management System — core logic (tested)
// Membership status from expiry date: active / expiring-soon / expired.
function membershipStatus(expiryDate, today, warnDays = 7) {
  const ms = Date.parse(expiryDate) - Date.parse(today);
  const daysLeft = Math.floor(ms / 86400000);
  if (daysLeft < 0) return { status: 'expired', daysLeft };
  if (daysLeft <= warnDays) return { status: 'expiring-soon', daysLeft };
  return { status: 'active', daysLeft };
}
// Signed QR payload printed on the member card / shown in the member app.
function memberQrPayload(gymId, memberId, token) {
  return `gym://${gymId}/member/${memberId}?t=${token}`;
}
// Trainer class conflict: same trainer, overlapping time range.
function hasScheduleConflict(classes, candidate) {
  return classes.some(c => c.trainerId === candidate.trainerId && c.day === candidate.day
    && candidate.start < c.end && c.start < candidate.end);
}
// Invoice: plan fee + personal training + tax.
function invoiceTotal(planFee, personalTraining = 0, taxRate = 0) {
  const subtotal = planFee + personalTraining;
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  return { subtotal, tax, total: subtotal + tax };
}
module.exports = { membershipStatus, memberQrPayload, hasScheduleConflict, invoiceTotal };
