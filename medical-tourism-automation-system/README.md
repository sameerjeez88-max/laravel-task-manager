# ✈️ Medical Tourism Automation System

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white) ![Chatbot](https://img.shields.io/badge/Chatbot-Intake-0d9488?style=for-the-badge) ![Automation](https://img.shields.io/badge/Automation-Reminders-f97316?style=for-the-badge) ![Experience](https://img.shields.io/badge/Experience-22%2B_Years-orange?style=for-the-badge) ![Projects](https://img.shields.io/badge/Projects-250%2B-blue?style=for-the-badge)

> Patient coordination automation for medical tourism: a website chatbot collects country, treatment, preferred location and budget band; an AI calling agent coordinates follow-ups; reminders cover reports/documents, consultations, visa and accommodation — all tracked in one central dashboard.

Built by **Rana Yasir** — Senior Full-Stack Developer & UI/UX Lead, Founder of **FastekDot** (16-member team). Verified track record: FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs, 250+ projects overall.

> ⚠️ **Coordination only.** This system never gives medical advice, diagnosis, treatment recommendations or price quotes. Clinical decisions stay with licensed doctors; automation only collects enquiry details, schedules consultations, tracks documents/travel stages and sends reminders.

## ✨ Features
- ✅ **Website chatbot intake** — asks country, treatment, preferred location, budget band and contact, one question at a time
- ✅ **AI calling agent coordination** — follow-up and confirmation calls for scheduling only, never medical advice
- ✅ **Patient coordination reminders** — reports/documents, consultation, visa and accommodation checklist per patient
- ✅ **Central dashboard** — enquiries, qualified patients, consultations booked, travel stage at a glance
- ✅ **Missed consultation follow-up** — automatic reschedule message when a consultation is missed
- ✅ **Stage pipeline** — enquiry → qualified → consultation booked → documents → travel ready → arrived → completed
- ✅ **White-label client branding** — own logo, name, address, colors — no code change

## 🎨 Live Demo — design bina setup ke dekhein

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_in_Browser-success?style=for-the-badge)](https://raw.githack.com/sameerjeez88-max/laravel-task-manager/main/medical-tourism-automation-system/demo/index.html) ![Responsive](https://img.shields.io/badge/Responsive-Mobile_%2B_Desktop-blue?style=for-the-badge) ![Animated](https://img.shields.io/badge/Animated-Premium_UI-f97316?style=for-the-badge)

**Koi setup nahi chahiye** — bas **[▶ Live Demo kholein](https://raw.githack.com/sameerjeez88-max/laravel-task-manager/main/medical-tourism-automation-system/demo/index.html)** (ya local [`demo/index.html`](demo/index.html) file kholein):

- 📱 4 screens: Home, Patients (chatbot intake), Insights dashboard, Settings & Branding
- ✨ Premium micro-interactions: skeleton loading, tab pill glide, number roll, detail sheet, hold-to-confirm, liquid heart
- 🎨 **Live branding try karein**: apna business name, address aur brand color lagayein
- 🌙 Dark / light mode, mobile-first, overflow-free

## 🏷️ White-label / Client Branding

![White Label](https://img.shields.io/badge/White--Label-Yes-success?style=for-the-badge) ![No Code](https://img.shields.io/badge/No_Code_Needed-blue?style=for-the-badge)

From **Admin → Settings → Branding** the client adds business name, address, phone, WhatsApp, email, website, logo upload, favicon, primary/secondary brand colors, currency and timezone. The client's branding then shows automatically on the chatbot, dashboard, emails and patient documents.

- Sample config: [`config/branding.example.json`](config/branding.example.json)
- Validation + rendering logic (tested): `src/branding.js`

## 🏗️ Architecture
```text
medical-tourism-automation-system/
├── README.md
├── demo/index.html                # Animated multi-page demo UI (no setup)
├── config/branding.example.json   # White-label client settings sample
├── src/
│   ├── index.js                   # Chatbot intake, stages, reminders (tested)
│   ├── index.test.js              # Node test suite
│   ├── branding.js                # White-label validation + rendering
│   └── branding.test.js
└── app/Http/Controllers/MedicalTourismController.php  # Laravel sample
```

## 🛠️ Tech Stack
| Area | Technology |
|---|---|
| Backend | Laravel (PHP), REST APIs |
| Automation | Node.js services, scheduled reminders |
| Chatbot | Website widget + WhatsApp-ready intake flow |
| Calling | AI voice agent integration (coordination calls) |
| Database | MySQL |
| Frontend | React / Blade, responsive dashboard |
| Notifications | Email + WhatsApp reminders |

## 🚀 Setup
```bash
git clone https://github.com/sameerjeez88-max/laravel-task-manager.git
cd laravel-task-manager/medical-tourism-automation-system
node --test src/index.test.js src/branding.test.js   # run tests
# open demo/index.html in a browser — no build step needed
```

## 💡 Usage
```js
const { nextChatbotQuestion, createPatient, coordinationChecklist } = require('./src/index');

nextChatbotQuestion({ country: 'UAE' });
// { field: 'name', question: 'May I have your full name?' }

const patient = createPatient({
  name: 'Demo Patient', country: 'UAE', treatment: 'Knee replacement enquiry',
  preferredLocation: 'Lahore', budgetBand: 'Mid', contact: 'patient@example.com',
});
coordinationChecklist(patient);
// ['Collect medical reports for doctor review', 'Book doctor consultation', ...]
```

## 🧪 Testing
```bash
node --test src/index.test.js src/branding.test.js
# 9 tests: enquiry validation, chatbot flow, stages, checklist,
# reminders, missed-consultation follow-up, dashboard, branding
```

## 🗺️ Roadmap
- [ ] WhatsApp Business API intake + reminders
- [ ] Hospital/doctor calendar sync
- [ ] Multi-language chatbot (Arabic, Urdu, English)
- [ ] Document upload portal for patients
- [ ] Interpreter booking coordination

---

## 👨‍💻 Author — Rana Yasir

Senior Full-Stack Developer & UI/UX Lead · Founder, **FastekDot** · 22+ years, 250+ projects

[![Upwork](https://img.shields.io/badge/Upwork-Hire_Me-14a800?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-ranayasir.unaux.com-blue?style=for-the-badge)](https://ranayasir.unaux.com)
