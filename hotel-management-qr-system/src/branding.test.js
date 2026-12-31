const test = require('node:test'); const assert = require('node:assert/strict');
const { validateBranding, brandingCssVars, renderBrandHeader, renderInvoiceFooter, formatMoney } = require('./branding.js');

test('client branding validates and renders logo/address', () => {
  const { branding, valid } = validateBranding({
    businessName: 'Palm Court Hotel', logoUrl: '/uploads/palm-logo.png',
    address: '12 Beach Road, Dubai, UAE', phone: '+971 4 000 0000',
    email: 'stay@palmcourt.example', website: 'https://palmcourt.example',
    currency: 'AED', timezone: 'Asia/Dubai', primaryColor: '#123456', secondaryColor: '#abcdef',
  });
  assert.equal(valid, true);
  const header = renderBrandHeader(branding);
  assert.match(header, /palm-logo\.png/); assert.match(header, /Palm Court Hotel/); assert.match(header, /12 Beach Road/);
  assert.match(renderInvoiceFooter(branding), /Palm Court Hotel/);
  assert.match(brandingCssVars(branding), /--brand-primary:#123456/);
  assert.match(formatMoney(100, branding), /AED|100/);
});

test('invalid branding is rejected with clear errors', () => {
  const { valid, errors } = validateBranding({ businessName: ' ', primaryColor: 'teal', currency: 'dollars', email: 'not-an-email' });
  assert.equal(valid, false); assert.ok(errors.length >= 4);
});
