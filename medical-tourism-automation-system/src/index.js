'use strict';
/**
 * Medical Tourism Automation System — core coordination logic.
 * Coordination only: this system never gives medical advice, diagnosis,
 * treatment recommendations or price quotes. Clinical decisions stay with
 * licensed doctors; the system only collects enquiry details, schedules
 * consultations, tracks documents/travel stages and sends reminders.
 */

const STAGES = ['enquiry', 'qualified', 'consultation_booked', 'documents', 'travel_ready', 'arrived', 'completed'];
const REQUIRED_FIELDS = ['name', 'country', 'treatment', 'preferredLocation', 'budgetBand', 'contact'];

function validateEnquiry(input = {}) {
  const errors = [];
  for (const field of REQUIRED_FIELDS) {
    if (!input[field] || String(input[field]).trim() === '') errors.push(`${field} is required`);
  }
  if (input.contact && !/(@|\+?\d[\d\s-]{6,})/.test(String(input.contact))) {
    errors.push('contact must be an email or phone number');
  }
  return { valid: errors.length === 0, errors };
}

/** Chatbot intake: next question to ask, or null when complete. */
function nextChatbotQuestion(answers = {}) {
  const questions = {
    name: 'May I have your full name?',
    country: 'Which country are you travelling from?',
    treatment: 'Which treatment are you enquiring about? (coordination only — a doctor will advise you)',
    preferredLocation: 'Which city or hospital location do you prefer?',
    budgetBand: 'What is your approximate budget band for coordination planning?',
    contact: 'What is the best email or WhatsApp number to reach you?',
  };
  for (const field of REQUIRED_FIELDS) {
    if (!answers[field] || String(answers[field]).trim() === '') {
      return { field, question: questions[field] };
    }
  }
  return null;
}

function createPatient(enquiry, now = new Date()) {
  const { valid, errors } = validateEnquiry(enquiry);
  if (!valid) throw new Error(`Invalid enquiry: ${errors.join('; ')}`);
  return {
    id: `MT-${now.getTime().toString(36).toUpperCase()}`,
    ...Object.fromEntries(REQUIRED_FIELDS.map((f) => [f, String(enquiry[f]).trim()])),
    stage: 'enquiry',
    documents: { reports: false, passport: false, visa: false, accommodation: false },
    consultation: null,
    createdAt: now.toISOString(),
  };
}

function advanceStage(patient, nextStage) {
  const current = STAGES.indexOf(patient.stage);
  const target = STAGES.indexOf(nextStage);
  if (target === -1) throw new Error(`Unknown stage: ${nextStage}`);
  if (target !== current + 1) throw new Error(`Cannot move from ${patient.stage} to ${nextStage}`);
  return { ...patient, stage: nextStage };
}

/** Coordination checklist based on what is still missing. */
function coordinationChecklist(patient) {
  const items = [];
  if (!patient.documents.reports) items.push('Collect medical reports for doctor review');
  if (!patient.consultation) items.push('Book doctor consultation');
  if (!patient.documents.passport) items.push('Verify passport validity');
  if (!patient.documents.visa) items.push('Visa application support');
  if (!patient.documents.accommodation) items.push('Arrange accommodation near hospital');
  return items;
}

/** Reminders due within the next `hours` for upcoming consultations. */
function dueReminders(patients, now = new Date(), hours = 24) {
  const horizon = now.getTime() + hours * 3600 * 1000;
  return patients
    .filter((p) => p.consultation && p.consultation.status === 'booked')
    .filter((p) => {
      const at = new Date(p.consultation.at).getTime();
      return at >= now.getTime() && at <= horizon;
    })
    .map((p) => ({
      patientId: p.id,
      name: p.name,
      type: 'consultation_reminder',
      message: `Reminder: your consultation is scheduled at ${p.consultation.at}. Please keep your reports ready.`,
    }));
}

/** Missed consultations that need a follow-up call/message. */
function missedConsultationFollowUps(patients, now = new Date()) {
  return patients
    .filter((p) => p.consultation && p.consultation.status === 'booked')
    .filter((p) => new Date(p.consultation.at).getTime() < now.getTime())
    .map((p) => ({
      patientId: p.id,
      name: p.name,
      type: 'missed_consultation_follow_up',
      message: 'We missed you at your consultation. Would you like to reschedule?',
    }));
}

/** Central dashboard summary. */
function dashboardSummary(patients) {
  const byStage = Object.fromEntries(STAGES.map((s) => [s, 0]));
  for (const p of patients) if (byStage[p.stage] !== undefined) byStage[p.stage] += 1;
  return {
    totalEnquiries: patients.length,
    qualified: patients.filter((p) => STAGES.indexOf(p.stage) >= STAGES.indexOf('qualified')).length,
    consultationsBooked: patients.filter((p) => p.consultation && p.consultation.status === 'booked').length,
    travelReady: byStage.travel_ready + byStage.arrived,
    byStage,
  };
}

module.exports = {
  STAGES, REQUIRED_FIELDS, validateEnquiry, nextChatbotQuestion, createPatient,
  advanceStage, coordinationChecklist, dueReminders, missedConsultationFollowUps, dashboardSummary,
};
