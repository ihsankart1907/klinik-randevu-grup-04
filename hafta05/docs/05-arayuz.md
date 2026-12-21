# 5. hafta — Arayüz bağlantısı (`src/ui.js`, `index.html`) (5.5)

Sürüm 0.1 · Hazırlayan: İhsan Kart · İnceleyen: Metin Efe Uğur

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

## 1. Kapsam ve betik yükleme düzeni

- `index.html` içindeki satır içi `<script>` bloğu kaldırılmış (`a819c31`, PR `#34`) ve klasik `<script src>` etiketleri şu sırayla eklenmiştir:
  1. `src/demo-data.js` (`KlinikDemo`)
  2. `src/repository.js` (`KlinikRepository`)
  3. `src/rules.js` (`KlinikRules`)
  4. `src/ui.js`
- Klasik UMD betik kalıbı sayesinde uygulama yerel HTTP sunucusu gerektirmeden doğrudan `file://` üzerinden açılıp çalışır.
- `src/ui.js` açılışta `KlinikRepository.createRepository()` ve `KlinikRules.createService(repository)` ile **tek ortak servis** örneği kurar. Oluşturma, iptal, tamamlama, okuma, saklama durumu ve sıfırlama işlemlerinin tamamı bu ortak servis üzerinden yürür.

## 2. Arayüzün çağırdığı servis işlevleri

`src/ui.js`, randevu dizisine ve `localStorage`'a doğrudan erişmez; yalnızca `service` arayüzündeki aşağıdaki işlevleri ve alanları kullanır:

| Arayüz işlevi / olayı | Çağırdığı servis işlevi | Amaç |
|---|---|---|
| `render()` | `service.view(state)` | Seçili rol, hasta, doktor ve tarihe göre filtrelenmiş randevu listesi (`appointments`), günlük toplamlar (`totals`) ve görünüm bayraklarını (`canBook`, `canViewDaily`) alır. |
| `renderSlots(model)` | `service.occupiedAt(state, time)` | Her saat diliminin `Uygun`, `Dolu` veya `Kapalı` etiketini ve seçilebilirlik durumunu belirler. |
| `renderAppointments(model)` | `service.cancelEligibility(a.id, state)` · `service.canComplete(a, state)` | Randevu kartlarında `İptal et` ve `Tamamlandı` düğmelerinin yalnızca izin verilen kayıtlar için üretilmesini sağlar. |
| `bookAppointment()` | `service.book(state, state.selectedTime)` | Yeni randevu oluşturur; `ROLE`, `TIME`, `OCCUPIED` (`BR-01`), `LIMIT` veya yazma hatalarında kullanıcıya uygun hata mesajı gösterir. |
| `cancelAppointment(id)` | `service.cancelEligibility(id, state)` → (onay sonrası) `service.cancel(id, state)` | Önce iptal uygunluğunu denetler; kullanıcı onaylarsa iptali servis üzerinden uygular ve `slotAvailable` / `persistent` sonucunu bildirir. |
| `completeAppointment(id)` | `service.complete(id, state)` | Görevli doktorun bekleyen kaydını `Tamamlandı` durumuna geçirir. |
| `#reset-data` tıklaması | `service.reset()` | Onay sonrası veriyi başlangıç sentetik kayıtlarına sıfırlar ve `state` nesnesini `demo.INITIAL_STATE` değerine döndürür. |
| `renderStorage()` | `service.storageStatus()` | Alt bilgideki (`#storage-label`, `#storage-description`) gerçek saklama durumunu günceller. |
| İlk açılış | `service.startupMessage` | Açılışta depolama erişim hatası, bozuk kayıt kurtarma veya çakışma sıfırlaması olduysa bildirim alanında (`info`) gösterir. |

## 3. Onay penceresi (`window.confirm`) hangi koşulda açılır?

1. **Randevu iptalinde (`cancelAppointment`):**
   - Onay penceresi **yalnızca** `service.cancelEligibility(id, state)` çağrısı `ok: true` döndürdüğünde açılır (yani kayıt mevcutsa, aktif rol `Hasta` ise, kayıt seçili hastaya aitse ve durumu `Bekliyor` ise).
   - Uygunluk sağlanmazsa (`NOT_FOUND`, `ROLE`, `OWNER`, `STATUS`) onay penceresi hiç açılmaz; ekran yenilenir ve hata bildirimi gösterilir.
   - Açılan pencerede kaydın kimliği, hasta adı, tarihi, saati ile birlikte `Tamam:` (randevu iptal edilir, kayıt silinmez, `"İptal edildi"` olarak kalır) ve `İptal:` (işlemden vazgeçilir, randevu `Bekliyor` olarak kalır) açıklamaları yer alır.
   - Kullanıcı **İptal** (vazgeç) seçerse `service.cancel` çağrılmaz, veri değişmez ve `"{id} iptal edilmedi. Randevunuz Bekliyor durumunda kalmaya devam ediyor."` bilgi mesajı gösterilir (`ALT-01`).
   - Kullanıcı **Tamam** seçerse `service.cancel(id, state)` çağrılır; servis işlem anında uygunluğu yeniden denetler (`H5-S08`).
2. **Örnek veriyi sıfırlamada (`#reset-data`):**
   - Yerel değişikliklerin silinip başlangıçtaki örnek kayıtların yükleneceğini bildiren `window.confirm` penceresi açılır; kullanıcı vazgeçerse `service.reset()` çağrılmaz.

## 4. `persistent: false` olduğunda kullanıcıya ne gösterilir?

Depolama kapalıysa (`localStorage` engelliyse) veya yazma sırasında hata oluşursa (ör. kota/izin hatası) değişiklik oturum belleğinde uygulanır, ancak kullanıcıya kalıcı kayıt yapılmış gibi gösterilmez (`H4-R04`, `H5-S06`):

1. **Alt bilgi alanı (`renderStorage()`):** `service.storageStatus().persistent` değeri `false` olduğunda:
   - `#storage-label`: `"Kaydetme: Yalnız bu oturumun belleği."`
   - `#storage-description`: `"Tarayıcı kalıcı kayda izin vermedi veya yazma başarısız oldu. Sayfa yenilenince değişiklikler kaybolur. İncelemeye devam edebilir ve bulgularınızı belgelere yazabilirsiniz."`
2. **İşlem bildirimi (`bookAppointment`, `cancelAppointment`, `completeAppointment`, `#reset-data`):**
   - Servisten dönen `result.persistent` değeri `false` ise bildirim kutusu `'success'` yerine `'info'` tonunda gösterilir ve işlem mesajının sonuna şu açık uyarı eklenir:
     > `(Uyarı: Kalıcı kayıt yapılamadı; değişiklik yalnız bu oturumun belleğinde tutuluyor ve sayfa yenilenince kaybolur.)`
3. **Açılış bildirimi:** Depolama baştan kullanılamıyorsa `service.startupMessage` açılışta `#notice` alanında `'info'` tonuyla gösterilir.

## 5. Sorumluluk sınırları

- `src/ui.js` içinde doğrudan `localStorage` çağrısı, randevu dizisi mutasyonu (`.push`, `appointment.status = ...`) veya iş kuralı yinelemesi bulunmaz.
- İş kuralları `src/rules.js` (`04-is-kurallari.md`), kayıt saklama ve şema doğrulama `src/repository.js` / `src/demo-data.js` (`03-veri-erisimi.md`) sorumluluğundadır.
- Test çalıştırma kayıtları bu belgede değil `hafta05/docs/06-kontrol.md` içindedir; NFR-01–03 ölçümleri hâlâ **Ölçülmedi** durumundadır.
