# 5. Hafta — Başlangıç ve Kapsam Kaydı (`H5`)

- **Ekip:** Grup 04 — Ramazan Berat Koç (`beratkoc33`), Metin Efe Uğur (`metinefeugur7-wq`), İhsan Kart (`ihsankart1907`)
- **Hazırlayan:** Metin Efe Uğur (`metinefeugur7-wq`)
- **Başlangıç tarihi ve saati:** `21.12.2026`, `18:10` (Türkiye saati, UTC+3)
- **İlgili Issue:** `#33` (`H5: Modüler uygulama ayrımı (demo-data, repository, rules, arayüz ve testler)`)
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

---

## 1. Başlangıç Sürümü ve Dal Bilgisi

| Alan | Kayıt |
|---|---|
| **Depo** | `https://github.com/metinefeugur7-wq/klinik-randevu-grup-04` |
| **Başlangıç dalı ve kısa SHA** | `main` · `4b40375` (PR `#32` birleştirmesi — H4 kapanış sürümü) |
| **Başlangıç tam SHA** | `4b40375838b6a2c9a8bcfdbf5db4f8bbd0f6bead` |
| **H5 çalışma dalı** | `feat/h5-moduler-uygulama` (`main` `4b40375` üzerinden açıldı) |
| **Mevcut çalışan prototip** | Kök `index.html` (`9b28116`, 317 satır — bu başlangıç aşamasında henüz değiştirilmedi) |
| **Önceki hafta temel kararları** | `hafta04/docs/02-mimari-karar.md` (`H4-MK-01`), `hafta04/docs/03-is-plani-ve-riskler.md` (`H4-P1`), `hafta04/kartlar/01-karar-tablosu-ve-kanit.md` (`H4-DK-01`) |

---

## 2. Kapsam ve Modül Sınırları

5. haftanın amacı, 4. haftada kararlaştırılan **`H4-MK-01`** katmanlı mimari kararını (`01 Arayüz`, `02 İş Kuralları`, `03 Randevu Deposu`) mevcut `index.html` davranışlarını bozmadan modüler JavaScript dosyalarına ayırmaktır.

- **Korunacak veri ve davranışlar:**
  - Mevcut yerel saklama anahtarı (`STORAGE_KEY = 'ygs-klinik-randevu-demo-v1'`), `schema: 1`, `nextId: 8` ve `R001–R007` sentetik kayıtları.
  - `FR-01–FR-06`, `BR-01` (çakışmayan saat / iptalde saat açılması), `ALT-01` (onay penceresinden vazgeçme), `H3-01–H3-03` (iptal açıklaması, onay metni, vazgeçme bildirimi).
  - Sunucu veya gerçek kimlik doğrulama eklenmez; uygulama yine tek tarayıcıda çalışır.
- **Modül düzeni (Klasik UMD betik kalıbı — tarayıcıda `<script src>` ile doğrudan `file://` üzerinden, testlerde Node.js `require` ile çalışır; global'e yalnız tek ad ekler: `KlinikDemo`, `KlinikRepository`, `KlinikRules`):**
  - `src/demo-data.js`: Sabitler (`STORAGE_KEY`, `PATIENTS`, `DOCTORS`, `DATES`, `TIMES`, `STATUS_LABELS`, `ROLE_LABELS`, `INITIAL_STATE`), `createSeedData`, kopyalama ve şema doğrulama (`validateAppointment`, `validateData`).
  - `src/repository.js`: `createRepository({ storage, initialData })` — dışa aktarılan işlemler: `findById`, `list`, `snapshot`, `update`, `add`, `reset`, `flush`, `storageStatus`; yazma dönüşleri `{ applied, persistent }` biçimindedir. Yetki/rol kararı vermez ve DOM kullanmaz; bellek güncellemesi ile kalıcı yazma sonucunu ayırır (`H4-R04`).
  - `src/rules.js`: İptal, oluşturma, tamamlama iş kuralları (`canCancel` *(güncelleme: uygulamada gerçek işlev adı `cancelEligibility` / `cancel` olarak yazıldı — bkz. `02-sozlesme.md`, `04-is-kurallari.md`)*, `BR-01`, `DK-K01–DK-K07` kuralları) — DOM ve `localStorage` bağımlılığı yoktur.
  - Arayüz bağlantısı (`index.html` / UI): `window.confirm`, ekran yenileme (`render*`) ve bildirim (`notify`) akışını `rules.js` ve `repository.js` üzerinden çalıştırır.
- **Doğrulama kapsamı (henüz yürütülmedi):**
  - `H4-DK-01` karar tablosundaki 7 satırın (`DK-K01–DK-K07`, `DK-K05` `Tamamlandı` ve `DK-K06` `İptal edildi` ayrı) yalıtılmış başlangıç verileriyle gerçek yürütümü ve kanıt kaydı (`Yürütülmedi`).
  - 8 duman testi ve tarayıcı kontrolleri (`Yürütülmedi`).

---

## 3. Görev Paylaşımı (Grup 04 — 3 Kişi)

| Üye | GitHub Hesabı | H5 Sorumluluğu | Bağımsız İnceleme Sınırı |
|---|---|---|---|
| **Metin Efe Uğur** | `metinefeugur7-wq` | H5 Issue `#33` açma, `feat/h5-moduler-uygulama` dalını `main` `4b40375`'ten oluşturma, `hafta05/docs/01-baslangic.md`, `src/demo-data.js`, `src/repository.js` | Kendi yazdığı `demo-data.js` ve `repository.js` dosyalarını onaylamaz; `rules.js` / arayüz / test kanıtlarını inceler. |
| **Ramazan Berat Koç** | `beratkoc33` | `src/rules.js` (iş kuralları) ve yalıtılmış otomatik testler (`DK-K01–DK-K07` karar satırları + duman testleri), kanıt kayıtları | Kendi yazdığı `rules.js` ve testlerini onaylamaz; `repository.js` ve arayüz katmanını inceler. |
| **İhsan Kart** | `ihsankart1907` | Arayüz (`index.html` / UI) katmanının `rules.js` + `repository.js` ile bağlanması ve tarayıcı doğrulaması | Kendi yaptığı arayüz bağlantısını onaylamaz; `demo-data.js` / `repository.js` / `rules.js` incelemesine katılır. |

---

## 4. Gerçek Müsaitlik ve Oturum Planı (`21.12.2026`)

| Alan | Gerçek Durum |
|---|---|
| **Bugünkü ortak pencere** | `21.12.2026`, `16:45–20:00` (üç üye birlikte müsait) |
| **H4 kapanışında kullanılan süre** | `16:45–18:09` (PR `#28`–`#32` tamamlandı ve `main` `4b40375`'te birleşti) |
| **H5 başlangıcı ve bugünkü kalan süre** | `18:10–20:00` (**1 saat 50 dakika = 110 dk** net ortak pencere) |
| **H4-P1 planı ile ilişki** | `H4-P1` planında tüm `A–I` görevleri için net süre `195 dk` (`3 sa 15 dk`) tahmin edilmişti (`H4-R01`). Bugünkü kalan `110 dk` içinde öncelik çekirdek veri/depo/kural modülleri ve ilk yalıtılmış testlerdir; `20:00` sınırına sığmayan adımlar kalite ve bağımsız inceleme kısılmadan sonraki ortak oturuma aktarılır. |
| **Gerçekleşen süre / emek / test sonuçları** | `Ölçülmedi` / `Yürütülmedi` (uygulama tamamlandıkça gerçek ölçümler ayrıca kaydedilecektir) |
