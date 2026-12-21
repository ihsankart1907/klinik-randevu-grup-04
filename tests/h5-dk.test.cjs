'use strict';
// H4 karar tablosu DK-K01–K07 satırlarının koda eşlenmesi (hafta04/kartlar/01-karar-tablosu-ve-kanit.md).
// Her satır kendi taze verisiyle çalışır. Bu dosya H5 smoke komutunun (h5-smoke.test.cjs) parçası değildir.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {fixture, context} = require('./helpers.cjs');

function rejected(id, ctx, expectedCode) {
  const {repository: r, service: s, updateCalls} = fixture();
  const before = r.snapshot();
  const result = s.cancel(id, ctx);
  assert.equal(result.ok, false);
  assert.equal(result.code, expectedCode);
  assert.equal(updateCalls(), 0);
  assert.deepEqual(r.snapshot(), before);
}

test('DK-K01 | Kayıt yok: iptal reddedilir', () => rejected('R999', context, 'NOT_FOUND'));
test('DK-K02 | Resepsiyon: rol koşulu sağlanmaz', () => rejected('R001', {...context, role: 'reception'}, 'ROLE'));
test('DK-K03 | Doktor: rol koşulu sağlanmaz', () => rejected('R001', {...context, role: 'doctor'}, 'ROLE'));
test('DK-K04 | Başka hastanın kaydı: sahiplik koşulu sağlanmaz', () => rejected('R002', context, 'OWNER'));
test('DK-K05 | Tamamlandı kaydı: durum koşulu sağlanmaz', () => rejected('R003', context, 'STATUS'));
test('DK-K06 | İptal edilmiş kayıt: ikinci iptal uygulanmaz', () => rejected('R004', {...context, patientId: 'kaan'}, 'STATUS'));
test('DK-K07 | Hasta kendi Bekliyor kaydını iptal eder: kayıt silinmez', () => {
  const {repository: r, service: s} = fixture();
  const before = r.snapshot();
  assert.equal(s.cancel('R001', context).ok, true);
  assert.equal(r.findById('R001').status, 'cancelled');
  assert.equal(r.list().length, before.appointments.length);
});
