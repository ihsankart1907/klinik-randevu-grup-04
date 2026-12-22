# 6. Hafta — Test Planı ve Kapsam Kaydı (`H6`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç / Metin Efe Uğur
- **Başlangıç tarihi:** `22.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Başlangıç sürümü:** `main` · `c100d1c` (`c100d1c4b21898bb62b0bca7365f6786f17568dd`, PR `#40` birleştirmesi — H5 kapanış sürümü)
- **Çalışma dalı:** `test/h6-karar-tablosu` (`main` `c100d1c` üzerinden açıldı)
- **İlgili iş kartı (GitHub Issue):** [#42](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/42) (`H6: Karar tablosu testleri, regresyon, tarayıcı doğrulaması ve GitHub Actions CI`)
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Amaç ve Kapsam

6. haftanın amacı, 5. haftada modüler yapıya (`src/demo-data.js`, `src/repository.js`, `src/rules.js`, `src/ui.js`, `index.html`) ayrılan Klinik Randevu uygulamasının karar tablosu (`DK-K01–DK-K07`), regresyon ve tarayıcı doğrulamalarını tamamlamak ve otomatik Node.js testlerini GitHub Actions (CI) ile sürekli çalışır hâle getirmektir.

- **Kapsam içinde:**
  - `test/h6-karar-tablosu` çalışma dalı, H6 iş kartı (GitHub Issue) ve bu plan belgesi (`hafta06/docs/01-plan.md`).
  - Karar tablosu test paketi (`tests/h6-decision.test.cjs`, `DK-K01–DK-K07`, her satır yalıtılmış başlangıç verisiyle; `DK-K05` `Tamamlandı` ve `DK-K06` `İptal edildi` ayrı).
  - Regresyon test paketi (`tests/h6-regression.test.cjs`, mevcut `FR-01–FR-06`, `BR-01`, `ALT-01`, `H3` ve `H5` davranışlarının korunması).
  - Tarayıcı doğrulaması (`index.html` doğrudan `file://` üzerinden gerçek tarayıcı kontrolleri ve kanıtları).
  - GitHub Actions CI iş akışı (`.github/workflows/ci.yml`) ve CI kayıt belgesi (`hafta06/docs/06-ci.md`).
  - Bağımsız PR incelemeleri (yazar kendi işini onaylamaz; onay gelmeden PR birleştirilmez).
- **Kapsam dışında:**
  - Yeni ürün özelliği, yeni rol yetkisi (`S-02`), ortak veritabanı (`S-04`) veya sunucu/gerçek kimlik doğrulama eklenmez.
  - `NFR-01`, `NFR-02` ve `NFR-03` kalite hedefleri gerçek katılımcı/ölçüm düzeneği olmadan ölçülmüş sayılmaz (**Ölçülmedi**).

---

## 2. Görev Paylaşımı (Grup 04 — 3 Kişi)

| Üye | GitHub Hesabı | H6 Sorumluluğu | Bağımsız İnceleme Sınırı |
|---|---|---|---|
| **İhsan Kart** | `ihsankart1907` | H6 plan belgesi (`hafta06/docs/01-plan.md`), H6 iş kartı (GitHub Issue), `test/h6-karar-tablosu` dalı, GitHub Actions (`.github/workflows/ci.yml`), CI kaydı (`hafta06/docs/06-ci.md`) ve Ramazan/Metin çıktılarının bağımsız incelemesi | Kendi yazdığı plan, CI dosyası ve `06-ci.md` belgelerini onaylamaz; test ve tarayıcı çıktılarını inceler. |
| **Ramazan Berat Koç** | `beratkoc33` | Karar tablosu testleri (`tests/h6-decision.test.cjs`), regresyon testleri (`tests/h6-regression.test.cjs`) ve ilgili test kayıtları | Kendi yazdığı test dosyalarını onaylamaz; plan / CI / tarayıcı kayıtlarını inceler. |
| **Metin Efe Uğur** | `metinefeugur7-wq` | Tarayıcı doğrulaması (`file://` üzerinden `index.html` kontrolleri) ve ilgili tarayıcı kanıt/kayıt belgeleri | Kendi yaptığı tarayıcı kaydını onaylamaz; plan / CI / test PR'larını inceler. |

---

## 3. Doğrulama ve Birleştirme Koşulları (DoD)

1. `node --test tests/*.test.cjs` komutu hem yerel ortamda hem GitHub Actions (`.github/workflows/ci.yml`) üzerinde 0 başarısızla geçmelidir.
2. `tests/h6-decision.test.cjs` içinde `DK-K01–DK-K07` satırlarının her biri taze ve yalıtılmış başlangıç verisiyle sınanmalıdır.
3. Tarayıcı doğrulaması `index.html` üzerinde doğrudan `file://` ile yapılmalı, yalnızca gerçekten yürütülen adımlar "Geçti" yazılmalıdır.
4. Hiçbir PR yazarından bağımsız bir ekip üyesinin inceleme onayı olmadan `main` dalına birleştirilmemelidir (H4 `B-02` kuralı).
5. Yürütülmemiş testler `"Yürütülmedi"`, ölçülmemiş kalite hedefleri (`NFR-01–03`) `"Ölçülmedi"` olarak bırakılmalıdır.

---

## 4. Başlangıç Durumu (22.12.2026)

| Öğe | Durum |
|---|---|
| Mevcut testler (`tests/h5-smoke.test.cjs`, `tests/h5-dk.test.cjs`) | `main` `c100d1c` üzerinde 15/15 geçiyor (`node --test tests/*.test.cjs`) |
| `tests/h6-decision.test.cjs` ve `tests/h6-regression.test.cjs` | Henüz eklenmedi (`Yürütülmedi`) |
| Tarayıcı doğrulaması (Metin) | Henüz yürütülmedi (`Yürütülmedi`) |
| GitHub Actions (`.github/workflows/ci.yml`) | İş akışı dosyası eklendi; ilk GitHub Actions çalıştırması bekleniyor (`Yürütülmedi`) |
| `NFR-01–NFR-03` | `Ölçülmedi` |
