# 🏥 Clinic Management System

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white) ![Healthcare](https://img.shields.io/badge/Healthcare-0ea5e9?style=for-the-badge) ![Experience](https://img.shields.io/badge/Experience-22%2B_Years-orange?style=for-the-badge) ![Projects](https://img.shields.io/badge/Projects-250%2B-blue?style=for-the-badge)

> Complete clinic operations system: patients, appointments, doctor schedules, prescriptions and billing — reception books a slot, the doctor writes a digital prescription, and billing prints a branded invoice.

Built by **Rana Yasir** — Senior Full-Stack Developer & UI/UX Lead, Founder of **FastekDot** (16-member team). Verified track record: FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs, 250+ projects overall.

## ✨ Features
- ✅ Patient registration with history, allergies and visit timeline
- ✅ Appointments with doctor schedule and double-booking prevention
- ✅ Doctor schedule: working hours, leave days, slot duration
- ✅ Digital prescriptions: medicines, dosage, duration, print/PDF
- ✅ Billing & invoices: consultation, procedures, tax and balance due
- ✅ Admin dashboard: today appointments, waiting queue, revenue KPIs
- ✅ **White-label client branding**: own logo, address, colors — no code change

## 🏷️ White-label / Client Branding

![White Label](https://img.shields.io/badge/White--Label-Yes-success?style=for-the-badge) ![No Code](https://img.shields.io/badge/No_Code_Needed-blue?style=for-the-badge) ![Etsy Ready](https://img.shields.io/badge/Etsy_Ready-orange?style=for-the-badge)

**Buyer makes it fully their own — bina code change kiye.** From **Admin → Settings → Branding** the client adds:

- 🏢 Business name, 📍 address, 📞 phone, 💬 WhatsApp, ✉️ email, 🌐 website
- 🖼️ **Logo upload** + favicon
- 🎨 Primary / secondary brand colors (whole UI re-themes automatically)
- 💱 Currency, 🕐 timezone, 🧾 invoice footer text, 🔗 social links

The client's logo and address then show **automatically** on prescription prints, patient invoices, admin panel and emails.

- Sample config: [`config/branding.example.json`](config/branding.example.json)
- Validation + rendering logic (tested): `src/branding.js`

## 🎨 Live Demo — design bina setup ke dekhein

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_in_Browser-success?style=for-the-badge)](https://raw.githack.com/sameerjeez88-max/laravel-task-manager/main/clinic-management-system/demo/index.html) ![Responsive](https://img.shields.io/badge/Responsive-Mobile_%2B_Desktop-blue?style=for-the-badge) ![Dark Mode](https://img.shields.io/badge/Dark_%2F_Light-Yes-black?style=for-the-badge)

**Koi setup nahi chahiye** — bas **[▶ Live Demo kholein](https://raw.githack.com/sameerjeez88-max/laravel-task-manager/main/clinic-management-system/demo/index.html)** aur pura dashboard design live dekhein (ya local [`demo/index.html`](demo/index.html) file kholein):

- 🖥️ Modern dashboard: sidebar, KPI cards, data table — mobile par bhi perfect (responsive)
- 🌙 Dark / light mode one-click toggle
- 🎨 **Live branding try karein**: apna business name, address, logo upload aur brand color lagayein, design foran aapka ho jata hai
- 📸 Screenshot/mockup ke liye yehi demo page hai — Etsy listing images isi se banti hain

## 🏗️ Architecture
```text
clinic-management-system/
├── README.md
├── demo/index.html                # Ready-to-open demo UI (no setup)
├── config/branding.example.json   # White-label client settings sample
├── src/
│   ├── index.js                   # Core business logic (tested)
│   ├── index.test.js              # Node test suite
│   ├── branding.js                # White-label validation + rendering
│   └── branding.test.js
└── app/Http/Controllers/AppointmentController.php  # Laravel sample
```

## 🛠️ Tech Stack
| Area | Technology |
|---|---|
| Backend | Laravel (PHP) REST API |
| Frontend | React admin dashboard + reception desk app |
| Database | MySQL |
| Print | Branded prescription & invoice templates |
| Testing | Node built-in test runner |

## 🚀 Setup
```bash
git clone https://github.com/sameerjeez88-max/laravel-task-manager.git
cd laravel-task-manager/clinic-management-system
node --test src/index.test.js src/branding.test.js
```

## 💡 Usage
```js
const { hasAppointmentConflict, nextAvailableSlot, billTotal } = require('./src/index.js');
console.log(hasAppointmentConflict([{doctorId:'D1',date:'2027-01-15',start:'10:00',end:'10:30'}], {doctorId:'D1',date:'2027-01-15',start:'10:15',end:'10:45'}));
console.log(nextAvailableSlot(['09:00','09:30','10:00'], ['09:00','10:00']));
console.log(billTotal(2000, 1500, 0.16));
```

## 🧪 Testing
```bash
node --test src/index.test.js src/branding.test.js
```

## 🗺️ Roadmap
- [ ] Patient mobile app (Flutter) with appointment booking
- [ ] Lab reports module
- [ ] Multi-branch / multi-clinic support

## 👨‍💻 Author
**Rana Yasir Mahy Ud Din** — Senior Full-Stack Developer & UI/UX Lead, Founder of FastekDot.
🌐 Portfolio: https://ranayasir.unaux.com · 💼 LinkedIn: https://www.linkedin.com/in/rana-yasir-mahy-ud-din/

[![Upwork](https://img.shields.io/badge/Upwork-Hire_Me-14a800?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-ranayasir.unaux.com-blue?style=for-the-badge)](https://ranayasir.unaux.com)
