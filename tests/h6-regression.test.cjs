'use strict';
// H6 regresyon R01–R15 ve üç işlemli ortak veri dizisi (I01).
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {counted, memoryStorage, context, demo} = require('./h6-helpers.cjs');
const {createService, hasConflicts} = require('../src/rules.js');

const reception = {...context, role: 'reception'};
const doctor = {...context, role: 'doctor'};
const stored = value => memoryStorage({[demo.STORAGE_KEY]: value});
const seed = () => demo.createSeedData();

test('H6-R01 | Aynı saklamada yenileme sonrası veri eşittir', () => {
  const first = counted();
  first.service.cancel('R001', context);
  const second = counted({storage: first.storage});
  assert.deepEqual(second.repository.snapshot(), first.repository.snapshot());
});

test('H6-R02 | Bozuk JSON örnek verilere döner', () => {
  const {repository: r, service: s} = counted({storage: stored('{bozuk')});
  assert.deepEqual(r.snapshot(), seed());
  assert.match(s.startupMessage, /okunamadı/);
});

test('H6-R03 | Geçersiz şema reddedilir', () => {
  const {repository: r, service: s} = counted({storage: stored(JSON.stringify({...seed(), schema: 99}))});
  assert.deepEqual(r.snapshot(), seed());
  assert.match(s.startupMessage, /okunamadı/);
});

test('H6-R04 | Açılışta BR-01 çakışmalı kayıt kullanılmaz', () => {
  const bad = seed();
  bad.appointments[1].time = '09:00';
  assert.equal(hasConflicts(bad.appointments), true);
  const {repository: r, service: s} = counted({storage: stored(JSON.stringify(bad))});
  assert.equal(hasConflicts(r.list()), false);
  assert.notEqual(s.startupMessage, '');
});

test('H6-R05 | Olmayan kaydı güncellemek satır açmaz', () => {
  const {repository: r} = counted();
  const before = r.snapshot();
  assert.equal(r.update({...before.appointments[0], id: 'R999'}).applied, false);
  assert.deepEqual(r.snapshot(), before);
});

test('H6-R06 | Yazma hatasında son kalıcı kopya korunur', () => {
  const first = counted();
  const saved = first.storage.getItem(demo.STORAGE_KEY);
  first.storage.fail = true;
  const result = first.service.cancel('R001', context);
  assert.equal(result.persistent, false);
  assert.equal(first.repository.findById('R001').status, 'cancelled');
  assert.equal(first.storage.getItem(demo.STORAGE_KEY), saved);
  first.storage.fail = false;
  const second = counted({storage: first.storage});
  assert.equal(second.repository.findById('R001').status, 'pending');
});

test('H6-R07 | Yerel saklama yokken oturum çalışır', () => {
  const {createRepository} = require('../src/repository.js');
  const service = createService(createRepository({storage: null}));
  const result = service.cancel('R001', context);
  assert.equal(result.ok, true);
  assert.equal(result.persistent, false);
});

test('H6-R08 | Hasta görünümünde günlük toplam gizlidir', () => {
  const view = counted().service.view(context);
  assert.equal(view.totals, null);
  assert.ok(view.appointments.every(a => a.patientId === 'ece'));
});

test('H6-R09 | İptal sonrası durum sayıları değişir, toplam sabit kalır', () => {
  const {service: s} = counted();
  assert.deepEqual(s.view(reception).totals, {pending: 2, completed: 1, cancelled: 1, total: 4});
  s.cancel('R001', context);
  assert.deepEqual(s.view(reception).totals, {pending: 1, completed: 1, cancelled: 2, total: 4});
});

test('H6-R10 | Doktor kayıt açamaz, resepsiyon açar', () => {
  const {service: s} = counted();
  assert.equal(s.book(doctor, '09:30').code, 'ROLE');
  assert.equal(s.book(reception, '09:30').ok, true);
});

test('H6-R11 | Yanlış doktor, gün veya rolle tamamlama reddedilir', () => {
  const {repository: r, service: s} = counted();
  const before = r.snapshot();
  for (const c of [{...doctor, doctorId: 'selin'}, {...doctor, date: '2030-11-13'}, reception, context]) {
    assert.equal(s.complete('R001', c).ok, false);
  }
  assert.deepEqual(r.snapshot(), before);
});

test('H6-R12 | Geçersiz saat veya hasta reddedilir', () => {
  const {repository: r, service: s} = counted();
  const before = r.snapshot();
  assert.equal(s.book(context, '12:00').code, 'TIME');
  assert.equal(s.book({...context, patientId: 'yok'}, '09:30').code, 'CONTEXT');
  assert.deepEqual(r.snapshot(), before);
});

test('H6-R13 | 1000 kayıtta yeni kayıt açılmaz, nextId korunur', () => {
  const rows = Array.from({length: 1000}, (_, i) => ({id: 'R' + String(i + 1).padStart(3, '0'),
    patientId: 'ece', doctorId: 'deniz', date: demo.DATES[0], time: '09:00', status: 'cancelled'}));
  const {repository: r, service: s} = counted({initialData: {schema: 1, nextId: 1001, appointments: rows}});
  assert.equal(r.list().length, 1000);
  assert.equal(s.book(context, '09:30').code, 'LIMIT');
  assert.equal(r.snapshot().nextId, 1001);
});

test('H6-R14 | Saatte başka etkin kayıt varsa saat açılmaz', () => {
  // Normal depo BR-01 çakışmasına izin vermediği için yalnız bu testte sahte depo kullanılır.
  const rows = seed().appointments;
  const repo = {
    storageStatus: () => ({loadMessage: ''}), flush() {}, reset() {},
    list: () => rows.map(a => ({...a})),
    findById: id => { const a = rows.find(x => x.id === id); return a ? {...a} : null; },
    update: a => { Object.assign(rows.find(x => x.id === a.id), a); return {applied: true, persistent: true}; }
  };
  const service = createService(repo);
  rows[1].time = '09:00';
  const result = service.cancel('R001', context);
  assert.equal(result.slotAvailable, false);
  assert.equal(repo.findById('R002').status, 'pending');
});

test('H6-R15 | Ortak depo sıfırlanınca servis başlangıç verisini görür', () => {
  const {repository: r, service: s} = counted();
  s.cancel('R001', context);
  s.reset();
  assert.deepEqual(r.snapshot(), seed());
  assert.equal(s.view(context).appointments.find(a => a.id === 'R001').status, 'pending');
});

test('H6-I01 | İptal, oluşturma ve tamamlama aynı depoyu görür', () => {
  const {repository: r, service: s} = counted();
  const check = (totals, count, nextId) => {
    assert.deepEqual(s.view(reception).totals, totals);
    assert.equal(r.list().length, count);
    assert.equal(r.snapshot().nextId, nextId);
  };
  check({pending: 2, completed: 1, cancelled: 1, total: 4}, 7, 8);
  assert.equal(s.cancel('R001', context).ok, true);
  check({pending: 1, completed: 1, cancelled: 2, total: 4}, 7, 8);
  assert.equal(s.book(context, '09:00').appointment.id, 'R008');
  check({pending: 2, completed: 1, cancelled: 2, total: 5}, 8, 9);
  assert.equal(s.complete('R002', doctor).ok, true);
  check({pending: 1, completed: 2, cancelled: 2, total: 5}, 8, 9);
  assert.equal(s.occupiedAt(context, '09:00').id, 'R008');
  assert.equal(s.occupiedAt(context, '10:00').id, 'R002');
});
