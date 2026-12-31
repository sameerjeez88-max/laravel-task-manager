# White-label / Client Branding Pattern

Common pattern for every saleable project (hotel, restaurant QR, salon, clinic,
inventory, AI tools): the buyer makes it fully their own from **Admin → Settings**,
with **no code change**.

## Settings the client controls
| Field | Where it appears |
|---|---|
| Business name | QR guest pages, admin, invoices, emails |
| Logo upload + favicon | Header, QR pages, invoice, browser tab |
| Address, phone, WhatsApp, email, website | QR pages, invoice footer, contact buttons |
| Currency + timezone | Prices, invoices, booking times |
| Primary / secondary brand colors | Whole UI via `--brand-primary` / `--brand-secondary` CSS variables |
| Invoice footer text | Printed / PDF invoices |
| Social links | QR page footer, emails |

## How it works
1. Admin saves settings (logo/favicon uploaded to storage).
2. Settings are stored once (DB `settings` table or `config/branding.json`).
3. Every template reads the same branding object: QR guest page header,
   invoice header/footer, admin sidebar, email templates.
4. Colors are injected as CSS variables, so one save re-themes everything.
5. Validation rejects bad hex colors, currency codes, emails and URLs before saving.

## Buyer promise (Etsy listing wording)
> Fully white-label: add your own logo, business name, address, phone, WhatsApp,
> colors and invoice details from the admin panel — no coding needed. Your brand
> appears automatically on guest QR pages and invoices.
