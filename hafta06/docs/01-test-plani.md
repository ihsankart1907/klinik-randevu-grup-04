# 6. Hafta — Test Planı ve Kapsam Kaydı (`H6`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Sürüm:** 0.2 (PR `#43` inceleme notları doğrultusunda dosya adı `01-test-plani.md` ve test kimlikleri güncellendi)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / Metin Efe Uğur (`metinefeugur7-wq`)
- **Başlangıç tarihi:** `22.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Başlangıç sürümü:** `main` · `c100d1c` (`c100d1c4b21898bb62b0bca7365f6786f17568dd`, PR `#40` birleştirmesi — H5 kapanış sürümü)
- **Çalışma dalı:** `test/h6-karar-tablosu` (`main` `c100d1c` üzerinden açıldı)
- **İlgili iş kartı (GitHub Issue):** [#42](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/42) (`H6: Karar tablosu testleri, regresyon, tarayıcı doğrulaması ve GitHub Actions CI`)
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Amaç ve Kapsam

6. haftanın amacı, 5. haftada modüler yapıya (`src/demo-data.js`, `src/repository.js`, `src/rules.js`, `src/ui.js`, `index.html`) ayrılan Klinik Randevu uygulamasının karar tablosu, bütünleşme/regresyon ve tarayıcı doğrulamalarını tamamlamak ve otomatik testleri GitHub Actions (CI) ile sürekli çalışır hâle getirmektir.

- **Kapsam içinde:**
  - `test/h6-karar-tablosu` çalışma dalı, H6 iş kartı (`#42`) ve bu test planı (`hafta06/docs/01-test-plani.md`).
  - **Karar ve bağlam testleri (`tests/h6-decision.test.cjs`):** `H6-D01–H6-D07` (H4 karar kartındaki `DK-K01–DK-K07` satırlarına birebir eşli; `D05` `Tamamlandı` ve `D06` `İptal edildi` ayrı) ve iki bağlam testi (`H6-C01` yanlış doktor, `H6-C02` yanlış tarih); her satır yalıtılmış başlangıç verisiyle çalışır.
  - **Regresyon ve bütünleşme testleri (`tests/h6-regression.test.cjs`):** `H6-R01–H6-R15` ve `H6-I01` (mevcut `FR-01–FR-06`, `BR-01`, `ALT-01`, `H3` ve `H5` davranışlarının korunması; mevcut `tests/h5-smoke.test.cjs` ve `tests/h5-dk.test.cjs` ile birlikte toplam 40 Node testi).
  - **Tarayıcı doğrulaması (`tests/browser_smoke.py`, `hafta06/docs/05-tarayici.md`):** `T01–T06`, `B07–B09`, `ALT02-A` ve `ALT02-B` (11 senaryo, `index.html` doğrudan `file://` üzerinden).
  - **GitHub Actions CI (`.github/workflows/ci.yml`, `hafta06/docs/06-ci.md`):** Node 24 otomatik testleri (`node --test --test-reporter=tap tests/*.test.cjs`) ve Playwright Chromium tarayıcı duman testleri (`python tests/browser_smoke.py --evidence-dir artifacts/h6-browser`).
  - **Kapanış ve izlenebilirlik (`07-inceleme.md`, `08-teslim.md`, `09-izlenebilirlik.md`):** Bağımsız incelemeler, teslim kaydı ve gereksinim–test–kod–CI izlenebilirliği.
- **Kapsam dışında:**
  - Yeni ürün özelliği, yeni rol yetkisi (`S-02`), ortak veritabanı (`S-04`) veya sunucu/gerçek kimlik doğrulama eklenmez. (Yalnız testin ortaya çıkardığı gerçek kusur olan `H6-B01` bağlam denetimi düzeltilir.)
  - `NFR-01`, `NFR-02` ve `NFR-03` kalite hedefleri gerçek katılımcı/ölçüm düzeneği olmadan ölçülmüş sayılmaz (**Ölçülmedi**).

---

## 2. Görev Paylaşımı (Grup 04 — 3 Kişi)

| Üye | GitHub Hesabı | H6 Sorumluluğu | Bağımsız İnceleme Sınırı |
|---|---|---|---|
| **İhsan Kart** | `ihsankart1907` | Test planı (`01-test-plani.md`), iş kartı (`#42`), `test/h6-karar-tablosu` dalı, `H6-B01` düzeltmesi (`src/rules.js`), GitHub Actions (`.github/workflows/ci.yml`), `06-ci.md`, `07-inceleme.md`, `08-teslim.md`, `09-izlenebilirlik.md` ve `main`'e PR | Kendi yazdığı plan, `rules.js` düzeltmesi, CI ve kapanış belgelerini onaylamaz; Ramazan ve Metin çıktılarını inceler. |
| **Ramazan Berat Koç** | `beratkoc33` | `tests/h6-helpers.cjs`, `tests/h6-decision.test.cjs` (`H6-D01–D07`, `H6-C01–C02`), `tests/h6-regression.test.cjs` (`H6-R01–R15`, `H6-I01`) ve `02-karar-tablosu.md`, `03-kural-testleri.md`, `04-butunlesme.md` | Kendi yazdığı test ve belgeleri onaylamaz; PR `#43` (plan + CI + `H6-B01`) ve kapanış PR'ını inceler. |
| **Metin Efe Uğur** | `metinefeugur7-wq` | `tests/browser_smoke.py` (`T01–T06`, `B07–B09`, `ALT02-A/B`) ve `hafta06/docs/05-tarayici.md` | Kendi yazdığı tarayıcı betiğini ve `05-tarayici.md` belgesini onaylamaz; karar/kural testleri (`02–04`) ve ana H6 PR'ını inceler. |

---

## 3. Doğrulama ve Birleştirme Koşulları (DoD)

1. `node --test --test-reporter=tap tests/*.test.cjs` komutu hem yerel ortamda hem GitHub Actions üzerinde **40/40 geçti, 0 başarısız** sonucunu vermelidir.
2. `tests/h6-decision.test.cjs` içinde `H6-D01–H6-D07` ve `H6-C01–H6-C02` satırlarının her biri taze ve yalıtılmış başlangıç verisiyle sınanmalıdır.
3. `tests/browser_smoke.py` `index.html` üzerinde doğrudan `file://` ile **11/11 geçti, 0 başarısız** sonucunu vermelidir.
4. Hiçbir PR yazarından bağımsız bir ekip üyesinin inceleme onayı olmadan `main` dalına birleştirilmemelidir (H4 `B-02` kuralı).
5. Yürütülmemiş koşular `"Yürütülmedi"`, ölçülmemiş kalite hedefleri (`NFR-01–03`) `"Ölçülmedi"` olarak bırakılmalıdır.

---

## 4. Güncel Durum Özeti (22.12.2026)

| Öğe | Durum |
|---|---|
| `tests/h5-smoke.test.cjs` (8) + `tests/h5-dk.test.cjs` (7) + `tests/h6-decision.test.cjs` (9) + `tests/h6-regression.test.cjs` (16) | `H6-B01` düzeltmesi (`83a9eae`, PR `#43` birleşmesi `b583b64`) sonrası **40/40 geçti** (yerel + GitHub Actions `#1–#3`) |
| `tests/browser_smoke.py` (`T01–T06`, `B07–B09`, `ALT02-A/B`) | **11/11 geçti** (Metin Windows Edge; Claude ve İhsan adına Linux çalışma alanlarında Chromium; Ramazan kendi Mac'inde yalnız Node testlerini çalıştırdı) |
| GitHub Actions (`.github/workflows/ci.yml`) | Koşu `#1` (`b583b64`), `#2` (`1368fb2`), `#3` (`3f20fdc`) Node 22 ile **Başarılı**; Koşu `#4` (`b9184e3`) Node 24 + Playwright Chromium ile **Başarılı** |
| `NFR-01–NFR-03` | **Ölçülmedi** |
