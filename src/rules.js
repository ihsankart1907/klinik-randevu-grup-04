/* İş kuralları (H5-5.4). DOM, onay penceresi ve localStorage bağımlılığı yoktur. UMD biçimindedir: Node'da require, tarayıcıda klasik <script> ile KlinikRules.
   Uyarlama: yapı ve adlar dersin sabit öğretmen örneğinden (src/rules.js) alındı;
   kurallar bizim index.html (main 4b40375) davranışıyla karşılaştırılarak yazıldı. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./demo-data.js'));
  else root.KlinikRules = factory(root.KlinikDemo);
})(globalThis, function (demo) {
  'use strict';

  // BR-01: aynı doktor, tarih ve saatte iptal edilmemiş birden fazla kayıt olamaz.
  function hasConflicts(rows) {
    const occupied = new Set();
    for (const a of rows) {
      if (a.status === 'cancelled') continue;
      const key = [a.doctorId, a.date, a.time].join('|');
      if (occupied.has(key)) return true;
      occupied.add(key);
    }
    return false;
  }

  const validContext = c => Boolean(c) && Object.hasOwn(demo.ROLE_LABELS, c.role) &&
    Object.hasOwn(demo.PATIENTS, c.patientId) && Object.hasOwn(demo.DOCTORS, c.doctorId) &&
    demo.DATES.includes(c.date);
  const canBook = c => validContext(c) && (c.role === 'patient' || c.role === 'reception');
  const canViewDaily = c => validContext(c) && (c.role === 'reception' || c.role === 'doctor');
  const canComplete = (a, c) => Boolean(a) && validContext(c) && c.role === 'doctor' &&
    a.doctorId === c.doctorId && a.date === c.date && a.status === 'pending';

  function createService(repository) {
    let startupMessage = repository.storageStatus().loadMessage;
    if (hasConflicts(repository.list())) {
      repository.reset();
      startupMessage = 'Önceki demo kaydında çakışma bulundu. Başlangıçtaki sentetik veriler yüklendi.';
    }
    repository.flush();

    function occupiedAt(c, time) {
      return repository.list().find(a => a.doctorId === c.doctorId && a.date === c.date &&
        a.time === time && a.status !== 'cancelled') || null;
    }

    // İptal koşulları: kayıt var, rol Hasta, kayıt seçili hastanın, seçili doktor/tarihte, durum Bekliyor (DK-K01–K06, H6-C01–C02).
    function cancelEligibility(id, c) {
      const appointment = repository.findById(id);
      if (!appointment) return {ok: false, code: 'NOT_FOUND'};
      if (!c || c.role !== 'patient') return {ok: false, code: 'ROLE'};
      if (appointment.patientId !== c.patientId) return {ok: false, code: 'OWNER'};
      if (appointment.doctorId !== c.doctorId || appointment.date !== c.date) return {ok: false, code: 'SCOPE'};
      if (appointment.status !== 'pending') return {ok: false, code: 'STATUS'};
      return {ok: true, appointment};
    }

    // Onay penceresinden sonra çağrılır; güncel kaydı yeniden denetler (DK-K07).
    function cancel(id, c) {
      const eligibility = cancelEligibility(id, c);
      if (!eligibility.ok) return eligibility;
      const appointment = {...eligibility.appointment, status: 'cancelled'};
      const saved = repository.update(appointment);
      if (!saved.applied) return {ok: false, code: 'WRITE'};
      return {ok: true, appointment, persistent: saved.persistent,
        slotAvailable: !occupiedAt(appointment, appointment.time)};
    }

    function book(c, time) {
      if (!validContext(c)) return {ok: false, code: 'CONTEXT'};
      if (!canBook(c)) return {ok: false, code: 'ROLE'};
      if (!demo.TIMES.includes(time)) return {ok: false, code: 'TIME'};
      if (occupiedAt(c, time)) return {ok: false, code: 'OCCUPIED'};
      if (repository.list().length >= 1000) return {ok: false, code: 'LIMIT'};
      const saved = repository.add({patientId: c.patientId, doctorId: c.doctorId,
        date: c.date, time, status: 'pending'});
      return saved.applied
        ? {ok: true, appointment: saved.appointment, persistent: saved.persistent}
        : {ok: false, code: 'WRITE'};
    }

    function complete(id, c) {
      const appointment = repository.findById(id);
      if (!canComplete(appointment, c)) return {ok: false, code: 'ROLE'};
      const updated = {...appointment, status: 'completed'};
      const saved = repository.update(updated);
      return saved.applied
        ? {ok: true, appointment: updated, persistent: saved.persistent}
        : {ok: false, code: 'WRITE'};
    }

    // Ekran için okuma modeli: hasta yalnız kendi kayıtlarını görür; toplamlar yalnız Resepsiyon/Doktor için.
    function view(c) {
      const rows = repository.list().filter(a => a.doctorId === c.doctorId && a.date === c.date);
      const daily = canViewDaily(c);
      const appointments = rows.filter(a => daily || a.patientId === c.patientId)
        .sort((a, b) => a.time.localeCompare(b.time) || a.id.localeCompare(b.id));
      const totals = daily ? {pending: 0, completed: 0, cancelled: 0, total: rows.length} : null;
      if (daily) rows.forEach(a => { totals[a.status]++; });
      return {appointments, totals, canBook: canBook(c), canViewDaily: daily};
    }

    return {startupMessage, cancelEligibility, cancel, book, complete, view, occupiedAt,
      canComplete, storageStatus: () => repository.storageStatus(), reset: () => repository.reset()};
  }

  return {createService, hasConflicts};
});
