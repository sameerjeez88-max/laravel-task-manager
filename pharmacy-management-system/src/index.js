// Pharmacy Management System — core logic (tested)
// Expiry alerts: batches expiring within warnDays (or already expired).
function expiryAlerts(batches, today, warnDays = 30) {
  return batches
    .map(b => ({ ...b, daysLeft: Math.floor((Date.parse(b.expiry) - Date.parse(today)) / 86400000) }))
    .filter(b => b.daysLeft <= warnDays)
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .map(b => ({ name: b.name, batch: b.batch || null, expiry: b.expiry, daysLeft: b.daysLeft,
      level: b.daysLeft < 0 ? 'expired' : 'expiring-soon' }));
}
// POS bill: line items, percentage discount, then tax on the discounted amount.
function posBillTotal(items, discountRate = 0, taxRate = 0) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = Math.round(subtotal * discountRate * 100) / 100;
  const taxable = subtotal - discount;
  const tax = Math.round(taxable * taxRate * 100) / 100;
  return { subtotal, discount, tax, total: taxable + tax };
}
// Suggested reorder quantity to reach the target stock level.
function reorderQty(currentStock, targetStock) {
  return Math.max(0, targetStock - currentStock);
}
module.exports = { expiryAlerts, posBillTotal, reorderQty };
