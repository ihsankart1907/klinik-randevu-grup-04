// H5 — Arayüz (UI) katmanı (5.5)
// Klasik <script src> (UMD) ile file:// üzerinden doğrudan çalışır: KlinikDemo, KlinikRepository, KlinikRules.
// Oluşturma, iptal, tamamlama, okuma ve sıfırlama işlemlerinin tamamı createService üzerinden yürür.
// Bu dosya randevu dizisine veya localStorage'a doğrudan erişmez; iş kurallarını yinelemez.
// Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

(function (demo, repoModule, rulesModule) {
  'use strict';

  const repository = repoModule.createRepository();
  const service = rulesModule.createService(repository);
  const state = { ...demo.INITIAL_STATE };
  const $ = id => document.getElementById(id);

  function persistenceSuffix(persistent) {
    return persistent
      ? ''
      : ' (Uyarı: Kalıcı kayıt yapılamadı; değişiklik yalnız bu oturumun belleğinde tutuluyor ve sayfa yenilenince kaybolur.)';
  }

  function notify(message, tone = 'info') {
    const notice = $('notice');
    notice.dataset.tone = tone;
    notice.querySelector('.status-symbol').textContent =
      tone === 'success' ? '✓' : tone === 'error' ? '!' : 'i';
    $('notice-text').textContent = message;
  }

  function renderStorage() {
    const status = service.storageStatus();
    $('storage-label').textContent = status.persistent
      ? 'Kaydetme: Bu tarayıcıda yerel kayıt.'
      : 'Kaydetme: Yalnız bu oturumun belleği.';
    $('storage-description').textContent = status.persistent
      ? 'Sunucuya veri gönderilmez. Aynı dosya ve tarayıcıda kayıt korunabilir; tarayıcı verisi silinirse kaybolur. Sekmeler/cihazlar arasında eşzamanlama yoktur.'
      : 'Tarayıcı kalıcı kayda izin vermedi veya yazma başarısız oldu. Sayfa yenilenince değişiklikler kaybolur. İncelemeye devam edebilir ve bulgularınızı belgelere yazabilirsiniz.';
  }

  function renderControls() {
    document.querySelectorAll('[data-role]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.role === state.role));
    });
    $('patient-select').value = state.patientId;
    $('patient-select').disabled = state.role === 'doctor';
    $('doctor-select').value = state.doctorId;
    $('date-select').value = state.date;
    $('patient-help').textContent =
      state.role === 'patient'
        ? 'Bu hastanın rolünü canlandırıyorsunuz.'
        : state.role === 'reception'
          ? 'Bu hasta adına randevu oluşturabilirsiniz.'
          : 'Hasta seçimi doktor rolünde kullanılmaz.';
    $('doctor-label').textContent =
      state.role === 'doctor' ? 'Görevli doktor (simülasyon)' : 'Doktor';
    $('doctor-help').textContent =
      state.role === 'doctor'
        ? 'Bu doktorun günlük listesini inceliyorsunuz.'
        : 'Saatler seçili doktora aittir.';
  }

  const DOCTOR_SLOT_HELP_TEXT =
    '“Uygun” saat boştur. Doktor rolünde saat seçemez ve randevu açamazsınız.';

  function renderSlots(model) {
    $('slots-subtitle').textContent =
      demo.DOCTORS[state.doctorId] + ' · ' + demo.dateLabel(state.date) + ' · FR-01';
    const doctorHelp = $('doctor-slot-help');
    if (doctorHelp) {
      doctorHelp.hidden = model.canBook;
      doctorHelp.textContent = model.canBook ? '' : DOCTOR_SLOT_HELP_TEXT;
    }
    if (!model.canBook) {
      $('slots').setAttribute('aria-describedby', 'doctor-slot-help');
    } else {
      $('slots').removeAttribute('aria-describedby');
    }
    const fragment = document.createDocumentFragment();

    demo.TIMES.forEach(time => {
      const existing = service.occupiedAt(state, time);
      const selected = state.selectedTime === time && !existing;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'slot';
      button.dataset.time = time;
      button.dataset.testid = 'slot-' + time.replace(':', '');
      button.disabled = Boolean(existing) || !model.canBook;
      button.setAttribute('aria-pressed', String(selected));
      const label = existing
        ? (existing.status === 'completed' ? 'Kapalı' : 'Dolu')
        : selected
          ? 'Seçili'
          : 'Uygun';
      button.setAttribute(
        'aria-label',
        time + ', ' + label + (model.canBook ? '' : ', doktor rolünde kayıt oluşturulmaz')
      );
      const strong = document.createElement('strong');
      strong.textContent = time;
      const small = document.createElement('small');
      small.textContent = label;
      button.append(strong, small);
      fragment.append(button);
    });

    $('slots').replaceChildren(fragment);

    if (state.selectedTime && service.occupiedAt(state, state.selectedTime)) {
      state.selectedTime = null;
    }

    $('book-appointment').disabled = !model.canBook || !state.selectedTime;
    $('booking-summary').textContent = !model.canBook
      ? 'Doktor rolü saatleri inceler. Randevu oluşturmak için Hasta veya Resepsiyon rolünü seçin.'
      : state.selectedTime
        ? demo.PATIENTS[state.patientId] +
          ' · ' +
          demo.DOCTORS[state.doctorId] +
          ' · ' +
          demo.dateLabel(state.date) +
          ', ' +
          state.selectedTime
        : 'Randevu oluşturmak için uygun bir saate tıklayın.';
  }

  function renderAppointments(model) {
    const rows = model.appointments;
    $('appointments-title').textContent = model.canViewDaily
      ? 'Günlük randevu listesi'
      : 'Randevularım';
    $('appointments-subtitle').textContent = model.canViewDaily
      ? demo.DOCTORS[state.doctorId] + ' · ' + demo.dateLabel(state.date) + ' · FR-04 / FR-05'
      : demo.PATIENTS[state.patientId] + ' · ' + demo.dateLabel(state.date) + ' · FR-03';
    $('list-note').textContent =
      state.role === 'patient'
        ? 'Seçili doktor ve tarihteki kendi kayıtlarınız gösterilir. Yalnız Bekliyor durumundaki kendi randevunuzu iptal edebilirsiniz.'
        : state.role === 'doctor'
          ? 'Yalnız görevli doktorun Bekliyor durumundaki randevuları Tamamlandı yapılabilir. Tamamlanmış saat tekrar açılmaz.'
          : 'Seçili doktor ve tarihin bütün örnek kayıtları gösterilir. Resepsiyon bu prototipte iptal veya tamamlama yapamaz.';

    const fragment = document.createDocumentFragment();
    if (!rows.length) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent =
        'Bu seçimde henüz randevu yok. Diğer doktoru veya tarihi inceleyebilirsiniz.';
      fragment.append(empty);
    }

    rows.forEach(a => {
      const row = document.createElement('article');
      row.className = 'appointment';
      row.dataset.appointmentId = a.id;

      const time = document.createElement('div');
      time.className = 'time-block';
      time.textContent = a.time;

      const details = document.createElement('div');
      const name = document.createElement('p');
      name.className = 'appointment-name';
      name.textContent = demo.PATIENTS[a.patientId];
      const meta = document.createElement('p');
      meta.className = 'appointment-meta';
      meta.textContent = demo.DOCTORS[a.doctorId] + ' · ' + a.id;
      details.append(name, meta);

      const actions = document.createElement('div');
      actions.className = 'appointment-actions';
      const pill = document.createElement('span');
      pill.className = 'status-pill ' + a.status;
      pill.textContent = demo.STATUS_LABELS[a.status];
      actions.append(pill);

      if (service.cancelEligibility(a.id, state).ok) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'small-button cancel';
        button.dataset.action = 'cancel';
        button.dataset.id = a.id;
        button.textContent = 'İptal et';
        button.setAttribute('aria-label', a.time + ' saatindeki ' + a.id + ' randevusunu iptal et');
        actions.append(button);
      }

      if (service.canComplete(a, state)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'small-button';
        button.dataset.action = 'complete';
        button.dataset.id = a.id;
        button.textContent = 'Tamamlandı';
        button.setAttribute(
          'aria-label',
          a.time + ' saatindeki ' + a.id + ' randevusunu tamamlandı yap'
        );
        actions.append(button);
      }

      row.append(time, details, actions);
      fragment.append(row);
    });

    $('appointments').replaceChildren(fragment);
  }

  function renderSummary(model) {
    const allowed = model.canViewDaily;
    $('summary-lock').hidden = allowed;
    $('summary-metrics').hidden = !allowed;
    $('summary-note').hidden = !allowed;
    const totals = model.totals || { pending: 0, completed: 0, cancelled: 0, total: 0 };
    $('metric-pending').textContent = String(totals.pending);
    $('metric-completed').textContent = String(totals.completed);
    $('metric-cancelled').textContent = String(totals.cancelled);
    $('metric-total').textContent = String(totals.total);
  }

  function render() {
    const model = service.view(state);
    renderControls();
    renderSlots(model);
    renderAppointments(model);
    renderSummary(model);
    renderStorage();
  }

  function bookAppointment() {
    const result = service.book(state, state.selectedTime);
    if (!result.ok) {
      if (result.code === 'ROLE') {
        notify('Bu rol randevu oluşturamaz. Hasta veya Resepsiyon rolünü seçin.', 'error');
      } else if (result.code === 'TIME') {
        notify('Önce uygun bir saat seçin.', 'error');
      } else if (result.code === 'OCCUPIED') {
        state.selectedTime = null;
        render();
        notify(
          'BR-01: Bu doktor ve saatte iptal edilmemiş bir randevu zaten var. Farklı saat seçin.',
          'error'
        );
      } else if (result.code === 'LIMIT') {
        notify(
          'Bu küçük demo en fazla 1.000 kayıt saklar. Bulgularınızı kaydedip örnek veriyi sıfırlayabilirsiniz.',
          'error'
        );
      } else {
        render();
        notify('Randevu oluşturulamadı. Seçimleri kontrol edip yeniden deneyin.', 'error');
      }
      return false;
    }

    state.selectedTime = null;
    render();
    const a = result.appointment;
    notify(
      a.id +
        ' oluşturuldu: ' +
        demo.PATIENTS[a.patientId] +
        ', ' +
        demo.dateLabel(a.date) +
        ' saat ' +
        a.time +
        '. B2 alanında kaydı inceleyin.' +
        persistenceSuffix(result.persistent),
      result.persistent ? 'success' : 'info'
    );
    return true;
  }

  function cancelAppointment(id) {
    const eligibility = service.cancelEligibility(id, state);
    if (!eligibility.ok) {
      render();
      notify(
        'Yalnız Hasta rolünde, kendi Bekliyor durumundaki randevunuzu iptal edebilirsiniz.',
        'error'
      );
      return false;
    }

    const target = eligibility.appointment;
    const confirmed = window.confirm(
      target.id +
        ' — ' +
        demo.PATIENTS[target.patientId] +
        ', ' +
        demo.dateLabel(target.date) +
        ' saat ' +
        target.time +
        '\n\n' +
        'Tamam: Randevu iptal edilir. Kayıt silinmez, listede "İptal edildi" olarak kalır.\n' +
        'İptal: İşlemden vazgeçilir. Randevunuz Bekliyor olarak kalır.\n\n' +
        'Bu randevuyu iptal etmek istiyor musunuz?'
    );

    if (!confirmed) {
      notify(
        target.id + ' iptal edilmedi. Randevunuz Bekliyor durumunda kalmaya devam ediyor.',
        'info'
      );
      return false;
    }

    const result = service.cancel(id, state);
    render();

    if (!result.ok) {
      notify(
        'Yalnız Hasta rolünde, kendi Bekliyor durumundaki randevunuzu iptal edebilirsiniz.',
        'error'
      );
      return false;
    }

    const slotNote = result.slotAvailable
      ? ' Aynı doktor ve saatte başka etkin randevu yoksa saat yeniden uygun olur.'
      : ' Bu saatte başka etkin randevu bulunduğu için saat uygun duruma geçmedi.';
    notify(
      result.appointment.id +
        ' iptal edildi ve listede kalıyor.' +
        slotNote +
        persistenceSuffix(result.persistent),
      result.persistent ? 'success' : 'info'
    );
    return true;
  }

  function completeAppointment(id) {
    const result = service.complete(id, state);
    render();

    if (!result.ok) {
      notify(
        'Yalnız görevli Doktor rolü, kendi günlük listesindeki Bekliyor kaydını tamamlayabilir.',
        'error'
      );
      return false;
    }

    notify(
      result.appointment.id +
        ' Tamamlandı durumuna geçti. Günlük toplamlar güncellendi; bu saat yeniden açılmaz.' +
        persistenceSuffix(result.persistent),
      result.persistent ? 'success' : 'info'
    );
    return true;
  }

  document.querySelectorAll('[data-role]').forEach(button => {
    button.addEventListener('click', () => {
      state.role = button.dataset.role;
      state.selectedTime = null;
      render();
      notify(
        demo.ROLE_LABELS[state.role] +
          ' rolüne geçildi. Görünen liste ve izin verilen işlemleri karşılaştırın.'
      );
    });
  });

  ['patient', 'doctor', 'date'].forEach(field => {
    $(field + '-select').addEventListener('change', event => {
      if (field === 'patient') state.patientId = event.target.value;
      else if (field === 'doctor') state.doctorId = event.target.value;
      else state.date = event.target.value;
      state.selectedTime = null;
      render();
      notify('Seçim güncellendi. Saatler ve kayıtlar seçili doktor ve tarihe göre gösteriliyor.');
    });
  });

  $('slots').addEventListener('click', event => {
    const button = event.target.closest('button[data-time]');
    if (!button || button.disabled || !service.view(state).canBook) return;
    state.selectedTime = button.dataset.time;
    renderSlots(service.view(state));
    notify(
      state.selectedTime +
        ' seçildi. Randevuyu onaylamadan önce hasta, doktor ve tarihi kontrol edin.'
    );
  });

  $('book-appointment').addEventListener('click', bookAppointment);

  $('appointments').addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    if (button.dataset.action === 'cancel') cancelAppointment(button.dataset.id);
    if (button.dataset.action === 'complete') completeAppointment(button.dataset.id);
  });

  $('reset-data').addEventListener('click', () => {
    if (
      !window.confirm(
        'Bu prototipte yaptığınız yerel randevu değişiklikleri silinecek ve başlangıçtaki örnek kayıtlar yüklenecek. Devam edilsin mi?'
      )
    ) {
      return;
    }
    const result = service.reset();
    Object.assign(state, demo.INITIAL_STATE);
    render();
    notify(
      'Başlangıçtaki sentetik veriler yüklendi. Hasta rolü, Ece Yılmaz ve 12 Kasım 2030 seçili.' +
        persistenceSuffix(result.persistent),
      result.persistent ? 'success' : 'info'
    );
  });

  render();
  if (service.startupMessage) {
    notify(service.startupMessage, 'info');
  }
})(globalThis.KlinikDemo, globalThis.KlinikRepository, globalThis.KlinikRules);
