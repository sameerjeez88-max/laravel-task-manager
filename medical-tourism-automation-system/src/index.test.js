'use strict';
const test = require('node:test');
const assert = require('node:assert');
const {
  validateEnquiry, nextChatbotQuestion, createPatient, advanceStage,
  coordinationChecklist, dueReminders, missedConsultationFollowUps, dashboardSummary,
} = require('./index');

const enquiry = {
  name: 'Demo Patient', country: 'UAE', treatment: 'Knee replacement enquiry',
  preferredLocation: 'Lahore', budgetBand: 'Mid', contact: 'patient@example.com',
};

test('validateEnquiry accepts complete enquiry, rejects missing fields', () => {
  assert.strictEqual(validateEnquiry(enquiry).valid, true);
  assert.strictEqual(validateEnquiry({ name: 'X' }).valid, false);
});

test('chatbot asks next missing question, null when complete', () => {
  assert.strictEqual(nextChatbotQuestion({}).field, 'name');
  assert.strictEqual(nextChatbotQuestion({ name: 'A', country: 'UAE' }).field, 'treatment');
  assert.strictEqual(nextChatbotQuestion(enquiry), null);
});

test('createPatient starts at enquiry stage with empty checklist documents', () => {
  const p = createPatient(enquiry, new Date('2027-01-01T00:00:00Z'));
  assert.strictEqual(p.stage, 'enquiry');
  assert.strictEqual(p.documents.reports, false);
  assert.ok(p.id.startsWith('MT-'));
});

test('advanceStage only allows one step forward', () => {
  const p = createPatient(enquiry);
  assert.strictEqual(advanceStage(p, 'qualified').stage, 'qualified');
  assert.throws(() => advanceStage(p, 'travel_ready'));
});

test('coordination checklist lists missing items only', () => {
  const p = createPatient(enquiry);
  p.documents.reports = true;
  const items = coordinationChecklist(p);
  assert.ok(!items.some((i) => i.includes('reports')));
  assert.ok(items.some((i) => i.includes('consultation')));
});

test('due reminders and missed follow-ups split by time', () => {
  const now = new Date('2027-01-01T10:00:00Z');
  const soon = { ...createPatient(enquiry), consultation: { at: '2027-01-01T18:00:00Z', status: 'booked' } };
  const missed = { ...createPatient(enquiry), consultation: { at: '2026-12-31T09:00:00Z', status: 'booked' } };
  assert.strictEqual(dueReminders([soon, missed], now).length, 1);
  assert.strictEqual(missedConsultationFollowUps([soon, missed], now).length, 1);
});

test('dashboard summary counts stages', () => {
  const a = createPatient(enquiry);
  const b = advanceStage(createPatient(enquiry), 'qualified');
  const s = dashboardSummary([a, b]);
  assert.strictEqual(s.totalEnquiries, 2);
  assert.strictEqual(s.qualified, 1);
  assert.strictEqual(s.byStage.enquiry, 1);
});
