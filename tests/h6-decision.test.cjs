'use strict';
// H6 karar testleri D01–D07 ve iki bağlam testi. Kodlar src/rules.js adlarıdır.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {counted, context} = require('./h6-helpers.cjs');

function rejects(id, ctx, code) {
  const {repository: r, service: s, counts} = counted();
  const before = r.snapshot();
  const start = counts();
  assert.equal(s.cancel(id, ctx).code, code);
  assert.deepEqual(r.snapshot(), before);
  assert.deepEqual(counts(), start);
}

test('H6-D01 | Olmayan kayıt (R999) reddedilir', () => rejects('R999', context, 'NOT_FOUND'));
test('H6-D02 | Resepsiyon iptal edemez', () => rejects('R001', {...context, role: 'reception'}, 'ROLE'));
test('H6-D03 | Doktor iptal edemez', () => rejects('R001', {...context, role: 'doctor'}, 'ROLE'));
test('H6-D04 | Kaan, Ece kaydını iptal edemez', () => rejects('R001', {...context, patientId: 'kaan'}, 'OWNER'));
test('H6-D05 | Tamamlanan R003 iptal edilemez', () => rejects('R003', context, 'STATUS'));
test('H6-D06 | İptal edilmiş R004 yeniden iptal edilemez', () => rejects('R004', {...context, patientId: 'kaan'}, 'STATUS'));

test('H6-D07 | Ece onaylı iptalde yalnız R001 değişir', () => {
  const {repository: r, service: s, counts} = counted();
  const expected = r.snapshot();
  expected.appointments.find(a => a.id === 'R001').status = 'cancelled';
  const start = counts();
  const result = s.cancel('R001', context);
  assert.equal(result.ok, true);
  assert.equal(result.persistent, true);
  assert.equal(result.slotAvailable, true);
  assert.deepEqual(r.snapshot(), expected);
  assert.deepEqual(counts(), {saves: start.saves + 1, attempts: start.attempts + 1, writes: start.writes + 1});
});

test('H6-C01 | Seçili doktor Selin iken Deniz kaydı iptal edilmez', () => {
  const {repository: r, service: s, counts} = counted();
  const before = r.snapshot();
  const start = counts();
  assert.equal(s.cancel('R001', {...context, doctorId: 'selin'}).ok, false);
  assert.deepEqual(r.snapshot(), before);
  assert.deepEqual(counts(), start);
});

test('H6-C02 | Seçili tarih 13 Kasım iken 12 Kasım kaydı iptal edilmez', () => {
  const {repository: r, service: s, counts} = counted();
  const before = r.snapshot();
  const start = counts();
  assert.equal(s.cancel('R001', {...context, date: '2030-11-13'}).ok, false);
  assert.deepEqual(r.snapshot(), before);
  assert.deepEqual(counts(), start);
});
