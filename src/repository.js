// H5 — Randevu Deposu (Repository) katmanı
// Yetki / rol kararı vermez, DOM veya window.confirm kullanmaz; yalnız kayıt erişimi ve kalıcılık durumunu yönetir.
// Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./demo-data.js'));
  } else {
    root.KlinikRepository = factory(root.KlinikDemo);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (demoData) {
  'use strict';

  const {
    STORAGE_KEY,
    SCHEMA_VERSION,
    MAX_APPOINTMENTS,
    cloneAppointment,
    cloneDataset,
    createSeedData,
    validateAppointment,
    validateData
  } = demoData;

  function getDefaultStorage() {
    try {
      if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
        return globalThis.localStorage;
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function normalizeInitialData(initialData) {
    let rawAppointments = null;
    let requestedNextId = 8;
    let schema = SCHEMA_VERSION;

    if (Array.isArray(initialData)) {
      rawAppointments = initialData;
    } else if (initialData && typeof initialData === 'object' && Array.isArray(initialData.appointments)) {
      rawAppointments = initialData.appointments;
      if (initialData.schema !== undefined) schema = initialData.schema;
      if (Number.isSafeInteger(initialData.nextId)) requestedNextId = initialData.nextId;
    } else {
      return null;
    }

    const appointments = rawAppointments.map(cloneAppointment);
    let maxNum = 7;
    for (const a of appointments) {
      if (a && typeof a.id === 'string' && /^R\d{3,12}$/.test(a.id)) {
        const num = Number(a.id.slice(1));
        if (num > maxNum) maxNum = num;
      }
    }

    return {
      schema,
      nextId: Math.max(8, requestedNextId, maxNum + 1),
      appointments
    };
  }

  function createRepository(options = {}) {
    const hasExplicitStorage = Object.hasOwn(options, 'storage');
    const storage = hasExplicitStorage ? options.storage : getDefaultStorage();
    const storageKey = typeof options.storageKey === 'string' && options.storageKey ? options.storageKey : STORAGE_KEY;
    const hasInitialData = Object.hasOwn(options, 'initialData') && options.initialData !== undefined;

    let storageAvailable = false;
    let loadMessage = '';
    let lastError = null;
    let data = createSeedData();

    function probeStorage() {
      if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
        storageAvailable = false;
        if (hasExplicitStorage && storage === null) {
          loadMessage = 'Kalıcı kayıt kapalı (yalnız oturum belleği).';
        } else {
          loadMessage = 'Tarayıcı kalıcı kayda izin vermiyor. Demo bu oturumda çalışır; sayfa yenilenince örnek verilere döner.';
        }
        return null;
      }

      try {
        const probeKey = storageKey + '-probe';
        storage.setItem(probeKey, '1');
        if (typeof storage.removeItem === 'function') {
          storage.removeItem(probeKey);
        }
        storageAvailable = true;
        lastError = null;
        return storage.getItem(storageKey);
      } catch (err) {
        storageAvailable = false;
        lastError = err instanceof Error ? err.message : String(err);
        loadMessage = 'Tarayıcı kalıcı kayda izin vermiyor. Demo bu oturumda çalışır; sayfa yenilenince örnek verilere döner.';
        return null;
      }
    }

    function persist() {
      if (!storage || typeof storage.setItem !== 'function' || !storageAvailable) {
        return false;
      }
      try {
        storage.setItem(storageKey, JSON.stringify(data));
        lastError = null;
        return true;
      } catch (err) {
        storageAvailable = false;
        lastError = err instanceof Error ? err.message : String(err);
        return false;
      }
    }

    // Başlangıç yüklemesi
    const savedRaw = probeStorage();

    if (hasInitialData) {
      const normalized = normalizeInitialData(options.initialData);
      if (normalized && validateData(normalized)) {
        data = normalized;
      } else {
        loadMessage = 'Verilen başlangıç verisi geçersiz. Sentetik örnek veriler yüklendi.';
        data = createSeedData();
      }
    } else if (savedRaw) {
      try {
        const candidate = JSON.parse(savedRaw);
        if (validateData(candidate)) {
          data = cloneDataset(candidate);
        } else {
          loadMessage = 'Önceki demo kaydı okunamadı. Başlangıçtaki sentetik veriler yüklendi.';
          data = createSeedData();
        }
      } catch (_) {
        loadMessage = 'Önceki demo kaydı okunamadı. Başlangıçtaki sentetik veriler yüklendi.';
        data = createSeedData();
      }
    } else {
      data = createSeedData();
    }

    function findById(id) {
      if (typeof id !== 'string') return null;
      const found = data.appointments.find(a => a.id === id);
      return found ? cloneAppointment(found) : null;
    }

    function list(filter) {
      let rows = data.appointments;
      if (filter && typeof filter === 'object') {
        rows = rows.filter(a => {
          if (filter.doctorId !== undefined && a.doctorId !== filter.doctorId) return false;
          if (filter.patientId !== undefined && a.patientId !== filter.patientId) return false;
          if (filter.date !== undefined && a.date !== filter.date) return false;
          if (filter.time !== undefined && a.time !== filter.time) return false;
          if (filter.status !== undefined && a.status !== filter.status) return false;
          return true;
        });
      }
      return rows.map(cloneAppointment);
    }

    function snapshot() {
      return cloneDataset(data);
    }

    function update(appointmentOrId, maybePatch) {
      let id;
      let patch;

      if (typeof appointmentOrId === 'string') {
        id = appointmentOrId;
        patch = maybePatch;
      } else if (appointmentOrId && typeof appointmentOrId === 'object') {
        id = appointmentOrId.id;
        patch = appointmentOrId;
      } else {
        return { applied: false, persistent: false, reason: 'invalid-input', appointment: null };
      }

      if (!patch || typeof patch !== 'object') {
        return { applied: false, persistent: false, reason: 'invalid-input', appointment: null };
      }

      const index = data.appointments.findIndex(a => a.id === id);
      if (index === -1) {
        return { applied: false, persistent: false, reason: 'not-found', appointment: null };
      }

      const current = data.appointments[index];
      const updated = cloneAppointment({
        ...current,
        ...patch,
        id: current.id
      });

      if (!validateAppointment(updated)) {
        return { applied: false, persistent: false, reason: 'invalid-record', appointment: null };
      }

      const candidateAppointments = data.appointments.map((a, i) => (i === index ? updated : a));
      const candidateDataset = {
        schema: data.schema,
        nextId: data.nextId,
        appointments: candidateAppointments
      };

      if (!validateData(candidateDataset)) {
        return { applied: false, persistent: false, reason: 'slot-conflict', appointment: null };
      }

      data = candidateDataset;
      const persistent = persist();
      return {
        applied: true,
        persistent,
        appointment: cloneAppointment(updated)
      };
    }

    function add(input) {
      if (!input || typeof input !== 'object') {
        return { applied: false, persistent: false, reason: 'invalid-input', appointment: null };
      }

      if (data.appointments.length >= MAX_APPOINTMENTS) {
        return { applied: false, persistent: false, reason: 'capacity-limit', appointment: null };
      }

      const hasId = typeof input.id === 'string' && input.id.length > 0;
      const id = hasId ? input.id : 'R' + String(data.nextId).padStart(3, '0');
      const created = cloneAppointment({
        id,
        patientId: input.patientId,
        doctorId: input.doctorId,
        date: input.date,
        time: input.time,
        status: input.status !== undefined ? input.status : 'pending'
      });

      if (!validateAppointment(created)) {
        return { applied: false, persistent: false, reason: 'invalid-record', appointment: null };
      }

      const numericId = Number(created.id.slice(1));
      const nextId = Math.max(data.nextId, numericId + 1);
      const candidateDataset = {
        schema: data.schema,
        nextId,
        appointments: [...data.appointments, created]
      };

      if (!validateData(candidateDataset)) {
        return { applied: false, persistent: false, reason: 'conflict-or-duplicate', appointment: null };
      }

      data = candidateDataset;
      const persistent = persist();
      return {
        applied: true,
        persistent,
        appointment: cloneAppointment(created)
      };
    }

    function reset(customData) {
      let target;
      if (customData !== undefined) {
        const normalized = normalizeInitialData(customData);
        if (!normalized || !validateData(normalized)) {
          return { applied: false, persistent: false, reason: 'invalid-data', snapshot: cloneDataset(data) };
        }
        target = normalized;
      } else {
        target = createSeedData();
      }

      data = target;
      const persistent = persist();
      return {
        applied: true,
        persistent,
        snapshot: cloneDataset(data)
      };
    }

    function flush() {
      if (!storage || typeof storage.setItem !== 'function') {
        storageAvailable = false;
        return { applied: true, persistent: false, reason: 'storage-unavailable' };
      }
      try {
        storage.setItem(storageKey, JSON.stringify(data));
        storageAvailable = true;
        lastError = null;
        return { applied: true, persistent: true };
      } catch (err) {
        storageAvailable = false;
        lastError = err instanceof Error ? err.message : String(err);
        return { applied: true, persistent: false, reason: 'storage-write-failed' };
      }
    }

    function storageStatus() {
      return {
        available: storageAvailable,
        persistent: storageAvailable,
        mode: storageAvailable ? 'localStorage' : 'memory',
        storageKey,
        loadMessage,
        lastError
      };
    }

    return {
      findById,
      list,
      snapshot,
      update,
      add,
      reset,
      flush,
      storageStatus
    };
  }

  return {
    createRepository
  };
});
