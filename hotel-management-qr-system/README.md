# 🏨 Hotel Management QR System

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white) ![QR Code](https://img.shields.io/badge/QR_Code-000000?style=for-the-badge&logo=qrcode&logoColor=white) ![Experience](https://img.shields.io/badge/Experience-22%2B_Years-orange?style=for-the-badge) ![Projects](https://img.shields.io/badge/Projects-250%2B-blue?style=for-the-badge)

> Complete hotel operations system: room booking, guest QR services, housekeeping workflow, billing/invoices and an admin dashboard — guests scan a room QR code to order services, request housekeeping and view their bill without installing an app.

Built by **Rana Yasir** — Senior Full-Stack Developer & UI/UX Lead, Founder of **FastekDot** (16-member team). Verified track record: FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs, 250+ projects overall.

## ✨ Features
- ✅ Room booking with availability and double-booking prevention
- ✅ Guest QR services: scan room QR → room service, laundry, extra towels, late checkout
- ✅ Housekeeping workflow: dirty → cleaning → inspected → ready
- ✅ Billing & invoice: room charges, services, tax and balance due
- ✅ Admin dashboard: occupancy, arrivals/departures, revenue KPIs
- ✅ QR code generation sample with signed room payloads
- ✅ **White-label client branding**: own logo, address, colors — no code change

## 🏷️ White-label / Client Branding

![White Label](https://img.shields.io/badge/White--Label-Yes-success?style=for-the-badge) ![No Code](https://img.shields.io/badge/No_Code_Needed-blue?style=for-the-badge) ![Etsy Ready](https://img.shields.io/badge/Etsy_Ready-orange?style=for-the-badge)

**Buyer makes it fully their own — bina code change kiye.** From **Admin → Settings → Branding** the client adds:

- 🏢 Business name, 📍 address, 📞 phone, 💬 WhatsApp, ✉️ email, 🌐 website
- 🖼️ **Logo upload** + favicon
- 🎨 Primary / secondary brand colors (whole UI re-themes automatically)
- 💱 Currency, 🕐 timezone, 🧾 invoice footer text, 🔗 social links

The client's logo and address then show **automatically** on guest QR pages, printed invoices, admin panel and emails.

- Sample config: [`config/branding.example.json`](config/branding.example.json)
- Settings form: `resources/views/admin/settings/branding.blade.php`
- Controller: `app/Http/Controllers/Admin/BrandingSettingsController.php`
- Validation + rendering logic (tested): `src/branding.js`
- Common pattern for all saleable projects: [`docs/WHITE-LABEL-BRANDING.md`](docs/WHITE-LABEL-BRANDING.md)

## 🏗️ Architecture
```text
hotel-management-qr-system/
├── README.md
├── src/
│   ├── index.js       # Booking, QR payload, billing logic (tested)
│   └── index.test.js  # Node test suite
└── app/Http/Controllers/BookingController.php  # Laravel sample
```

## 🛠️ Tech Stack
| Area | Technology |
|---|---|
| Backend | Laravel (PHP) REST API |
| Frontend | React admin dashboard + guest QR web app |
| Database | MySQL |
| QR | Signed room payload, printable QR cards |
| Testing | Node built-in test runner |

## 🚀 Setup
```bash
git clone https://github.com/sameerjeez88-max/laravel-task-manager.git
cd laravel-task-manager/hotel-management-qr-system
node --test src/index.test.js
```

## 💡 Usage
```js
const { roomQrPayload, invoiceTotal } = require('./src/index.js');
console.log(roomQrPayload('H1','204','guest-token'));
console.log(invoiceTotal(12000,3,2500,0.16));
```

## 🧪 Testing
```bash
node --test src/index.test.js src/branding.test.js
```

## 🗺️ Roadmap
- [ ] Channel manager integration (Booking.com / Airbnb)
- [ ] Guest mobile app (Flutter)
- [ ] Multi-property support

## 👨‍💻 Author
**Rana Yasir Mahy Ud Din** — Senior Full-Stack Developer & UI/UX Lead, Founder of FastekDot.
🌐 Portfolio: https://ranayasir.unaux.com · 💼 LinkedIn: https://www.linkedin.com/in/rana-yasir-mahy-ud-din/

[![Upwork](https://img.shields.io/badge/Upwork-Hire_Me-14a800?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-ranayasir.unaux.com-blue?style=for-the-badge)](https://ranayasir.unaux.com)
