// Hotel Management QR System — core logic
function roomQrPayload(hotelId, room, token) {
  return `https://hotel.example/guest?h=${hotelId}&room=${room}&t=${token}`;
}
function invoiceTotal(ratePerNight, nights, services, taxRate) {
  const subtotal = ratePerNight * nights + services;
  return Math.round(subtotal * (1 + taxRate));
}
function nextHousekeeping(status) {
  const flow = { dirty: 'cleaning', cleaning: 'inspected', inspected: 'ready', ready: 'ready' };
  return flow[status] || 'dirty';
}
function hasConflict(bookings, start, end) {
  return bookings.some(b => start < b.end && end > b.start);
}
module.exports = { roomQrPayload, invoiceTotal, nextHousekeeping, hasConflict };
