// White-label client branding — buyer sets everything from Admin → Settings,
// no code change needed. Same pattern is reused across all saleable projects.
const DEFAULT_BRANDING = {
  businessName: 'Your Hotel Name',
  logoUrl: '/images/logo.png',
  faviconUrl: '/images/favicon.png',
  address: '123 Main Street, Your City, Country',
  phone: '+1 555 000 0000',
  whatsapp: '+1 555 000 0000',
  email: 'stay@yourhotel.example',
  website: 'https://yourhotel.example',
  currency: 'USD',
  timezone: 'UTC',
  primaryColor: '#0f766e',
  secondaryColor: '#f59e0b',
  invoiceFooter: 'Thank you for staying with us.',
  socialLinks: { facebook: '', instagram: '', x: '', linkedin: '' },
};

function validateBranding(input = {}) {
  const b = { ...DEFAULT_BRANDING, ...input, socialLinks: { ...DEFAULT_BRANDING.socialLinks, ...(input.socialLinks || {}) } };
  const errors = [];
  if (!b.businessName.trim()) errors.push('businessName is required');
  if (!/^#[0-9a-fA-F]{6}$/.test(b.primaryColor)) errors.push('primaryColor must be a hex color like #0f766e');
  if (!/^#[0-9a-fA-F]{6}$/.test(b.secondaryColor)) errors.push('secondaryColor must be a hex color like #f59e0b');
  if (!/^[A-Z]{3}$/.test(b.currency)) errors.push('currency must be a 3-letter code like USD, PKR, AED');
  if (b.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email)) errors.push('email is invalid');
  if (b.website && !/^https?:\/\//.test(b.website)) errors.push('website must start with http:// or https://');
  return { branding: b, errors, valid: errors.length === 0 };
}

// CSS variables injected into QR guest pages, admin and invoice templates.
function brandingCssVars(b) {
  return `:root{--brand-primary:${b.primaryColor};--brand-secondary:${b.secondaryColor};}`;
}

// Header shown automatically on QR guest pages and printed invoices.
function renderBrandHeader(b) {
  return `<header class="brand-header"><img src="${b.logoUrl}" alt="${b.businessName} logo"><div><h1>${b.businessName}</h1><p>${b.address}</p><p>${b.phone} · ${b.email}</p></div></header>`;
}

function renderInvoiceFooter(b) {
  return `<footer class="invoice-footer"><p>${b.invoiceFooter}</p><p>${b.businessName} · ${b.address} · WhatsApp ${b.whatsapp} · ${b.website}</p></footer>`;
}

function formatMoney(amount, b) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: b.currency }).format(amount);
}

module.exports = { DEFAULT_BRANDING, validateBranding, brandingCssVars, renderBrandHeader, renderInvoiceFooter, formatMoney };
