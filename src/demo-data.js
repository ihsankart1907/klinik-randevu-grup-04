// H5 — Sentetik başlangıç verileri, sabitler ve veri doğrulama
// Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.KlinikDemo = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STORAGE_KEY = 'ygs-klinik-randevu-demo-v1';
  const SCHEMA_VERSION = 1;
  const MAX_APPOINTMENTS = 1000;

  const PATIENTS = Object.freeze({
    ece: 'Ece Yılmaz',
    kaan: 'Kaan Demir'
  });

  const DOCTORS = Object.freeze({
    deniz: 'Doktor Deniz Arı',
    selin: 'Doktor Selin Kaya'
  });

  const DATES = Object.freeze(['2030-11-12', '2030-11-13']);

  const TIMES = Object.freeze([
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '13:00',
    '13:30',
    '14:00',
    '14:30'
  ]);

  const STATUS_LABELS = Object.freeze({
    pending: 'Bekliyor',
    completed: 'Tamamlandı',
    cancelled: 'İptal edildi'
  });

  const ROLE_LABELS = Object.freeze({
    patient: 'Hasta',
    reception: 'Resepsiyon',
    doctor: 'Doktor'
  });

  const INITIAL_STATE = Object.freeze({
    role: 'patient',
    patientId: 'ece',
    doctorId: 'deniz',
    date: DATES[0],
    selectedTime: null
  });

  function dateLabel(date) {
    if (date === DATES[0]) return '12 Kasım 2030';
    if (date === DATES[1]) return '13 Kasım 2030';
    return String(date);
  }

  function cloneAppointment(appointment) {
    if (!appointment || typeof appointment !== 'object') return null;
    return {
      id: appointment.id,
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      date: appointment.date,
      time: appointment.time,
      status: appointment.status
    };
  }

  function cloneDataset(dataset) {
    return {
      schema: dataset.schema,
      nextId: dataset.nextId,
      appointments: dataset.appointments.map(cloneAppointment)
    };
  }

  function createSeedData() {
    return {
      schema: SCHEMA_VERSION,
      nextId: 8,
      appointments: [
        { id: 'R001', patientId: 'ece', doctorId: 'deniz', date: DATES[0], time: '09:00', status: 'pending' },
        { id: 'R002', patientId: 'kaan', doctorId: 'deniz', date: DATES[0], time: '10:00', status: 'pending' },
        { id: 'R003', patientId: 'ece', doctorId: 'deniz', date: DATES[0], time: '11:00', status: 'completed' },
        { id: 'R004', patientId: 'kaan', doctorId: 'deniz', date: DATES[0], time: '13:00', status: 'cancelled' },
        { id: 'R005', patientId: 'ece', doctorId: 'selin', date: DATES[0], time: '09:30', status: 'pending' },
        { id: 'R006', patientId: 'kaan', doctorId: 'selin', date: DATES[0], time: '11:00', status: 'completed' },
        { id: 'R007', patientId: 'kaan', doctorId: 'deniz', date: DATES[1], time: '10:30', status: 'pending' }
      ]
    };
  }

  const seedData = createSeedData;

  function validateAppointment(appointment) {
    if (!appointment || typeof appointment !== 'object') return false;
    return (
      typeof appointment.id === 'string' &&
      /^R\d{3,12}$/.test(appointment.id) &&
      Object.hasOwn(PATIENTS, appointment.patientId) &&
      Object.hasOwn(DOCTORS, appointment.doctorId) &&
      DATES.includes(appointment.date) &&
      TIMES.includes(appointment.time) &&
      Object.hasOwn(STATUS_LABELS, appointment.status)
    );
  }

  function validateData(candidate) {
    if (
      !candidate ||
      typeof candidate !== 'object' ||
      candidate.schema !== SCHEMA_VERSION ||
      !Number.isSafeInteger(candidate.nextId) ||
      candidate.nextId < 8 ||
      !Array.isArray(candidate.appointments) ||
      candidate.appointments.length > MAX_APPOINTMENTS
    ) {
      return false;
    }

    const ids = new Set();
    const occupied = new Set();

    for (const appointment of candidate.appointments) {
      if (!validateAppointment(appointment) || ids.has(appointment.id)) return false;
      if (Number(appointment.id.slice(1)) >= candidate.nextId) return false;
      ids.add(appointment.id);

      if (appointment.status !== 'cancelled') {
        const slotKey = [appointment.doctorId, appointment.date, appointment.time].join('|');
        if (occupied.has(slotKey)) return false;
        occupied.add(slotKey);
      }
    }

    return true;
  }

  return {
    STORAGE_KEY,
    SCHEMA_VERSION,
    MAX_APPOINTMENTS,
    PATIENTS,
    DOCTORS,
    DATES,
    TIMES,
    STATUS_LABELS,
    ROLE_LABELS,
    INITIAL_STATE,
    dateLabel,
    cloneAppointment,
    cloneDataset,
    createSeedData,
    seedData,
    validateAppointment,
    validateData
  };
});
