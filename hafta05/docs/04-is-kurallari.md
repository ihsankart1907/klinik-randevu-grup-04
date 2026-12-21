# 5. hafta — İş kuralları (`src/rules.js`)

Sürüm 0.1 · Hazırlayan: Ramazan Berat Koç · İnceleyen: İhsan Kart

Yardım beyanı: Claude (yapay zekâ asistanı) yardımıyla hazırlandı; Ramazan okudu ve onayladı.

## 1. Kaynak ve uyarlama kaydı

- Kurallar, `main` `4b40375` sürümündeki `index.html` davranışından alındı (`canCancel`, `canComplete`, `canBook`, `occupiedAt`, `validateData`).
- `src/rules.js` yapısı ve işlev adları (`createService`, `hasConflicts`) dersin **sabit öğretmen örneğinden uyarlandı**. Bizim uygulamanın kuralları örnekle aynı çıktığı için kod büyük ölçüde örnekle benzerdir. Farklar: yorumlar ve açıklama metinleri bize aittir; kurallar kendi `index.html` davranışımızla satır satır karşılaştırıldı (aşağıdaki tablo).
- Sonuç ve çalıştırma bilgisi bu belgede yoktur; gerçek kayıt `hafta05/docs/06-kontrol.md` içindedir.

## 2. Kural tablosu

| Kural | `index.html` karşılığı | `rules.js` karşılığı | H4 karar tablosu |
|---|---|---|---|
| İptal: kayıt bulunmalı | `cancelAppointment` içinde `find` | `cancelEligibility` → `NOT_FOUND` | DK-K01 |
| İptal: yalnız Hasta rolü | `canCancel` (`role === 'patient'`) | `cancelEligibility` → `ROLE` | DK-K02, DK-K03 |
| İptal: kayıt seçili hastanın | `canCancel` (`patientId`) | `cancelEligibility` → `OWNER` | DK-K04 |
| İptal: durum Bekliyor | `canCancel` (`status === 'pending'`) | `cancelEligibility` → `STATUS` | DK-K05, DK-K06 |
| İptal: kayıt silinmez, durum değişir | `status = 'cancelled'` | `cancel` → `update` ile `status: 'cancelled'` | DK-K07 |
| Onaydan sonra yeniden denetim | yok (`index.html` yalnız onaydan önce denetler) | `cancel` her çağrıda `cancelEligibility`'yi yeniden çalıştırır | — |
| Tamamlama: Doktor, kendi günü, Bekliyor | `canComplete` | `canComplete`, `complete` → `ROLE` | — |
| Oluşturma: Hasta veya Resepsiyon | `canBook` | `book` → `ROLE` | — |
| BR-01: dolu saatte ikinci kayıt yok | `occupiedAt` | `book` → `OCCUPIED`; açılışta `hasConflicts` | — |
| Hasta yalnız kendi kaydını görür; toplamlar yalnız Resepsiyon/Doktor | `renderAppointments`, `renderSummary` | `view` | — |

## 3. Davranış değişikliği (kayıt altına alınır)

`index.html`'de onay penceresi (`window.confirm`) kapandıktan sonra durum yeniden denetlenmez. `rules.js`'de `cancel` her çağrıda uygunluğu yeniden denetler (rehber 5.4: "İptal onayından sonra güncel kaydı yeniden denetleyin"). Bu, H5 testi H5-S08'in konusudur.

## 4. Sınırlar

- `rules.js` DOM, `window.confirm` ve `localStorage` kullanmaz; veriye yalnız `repository` arayüzüyle (`findById`, `list`, `update`, `add`, `reset`, `flush`, `storageStatus`) erişir.
- Kurallar, Metin'in `repository.js` dosyasındaki adlara ve dönüş biçimine (`{applied, persistent}`) bağlıdır. `rules.js`, Metin'in dosyalarıyla aynı klasik UMD kalıbındadır (`KlinikRules`): Node'da `require`, tarayıcıda `<script src>` ile yüklenir ve `file://` ile açılan `index.html` ile uyumludur. İlk sürüm ES modülüydü; 21.12.2026 18:35'te (`280f4f9`) UMD'ye çevrildi.
- Metin'in `46e0c10` sürümündeki dosyalarla yapılan ön deneme bu belgede sonuç olarak sayılmaz; kayıtlı çalıştırma `06-kontrol.md` içindedir.
- Bu belge test sonucu içermez.
