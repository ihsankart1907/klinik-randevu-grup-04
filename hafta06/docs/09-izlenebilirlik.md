# 6. Hafta — İzlenebilirlik Matrisi (`H6`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Sürüm:** 0.1 · **Tarih:** `22.12.2026` (Türkiye saati, UTC+3)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / Metin Efe Uğur (`metinefeugur7-wq`)
- **İş kartı:** `#42` · **Dal:** `test/h6-karar-tablosu` · **Başlangıç sürümü:** `main` `c100d1c`
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Gereksinim → Kod → Test → Belge / CI İzlenebilirlik Tablosu

| Gereksinim / Kural | Uygulama Kodu | Otomatik Node Testleri (`tests/*.test.cjs`) | Tarayıcı Testleri (`tests/browser_smoke.py`) | Belge / Bulgu / CI | Durum |
|---|---|---|---|---|---|
| **FR-01** Uygun saatleri listeleme | `src/rules.js` (`occupiedAt`), `src/ui.js` (`renderSlots`) | `H5-S03`, `H5-S04`, `H6-R14` | `T03`, `T04`, `B07` | `04-butunlesme.md`, `05-tarayici.md`, CI `#1–#3` | Geçti (`40/40` + `11/11`) |
| **FR-02** Randevu oluşturma + **BR-01** çakışma engeli | `src/rules.js` (`book`, `hasConflicts`), `src/repository.js` (`add`, `validateData`), `src/ui.js` (`bookAppointment`) | `H5-S03`, `H5-S04`, `H6-R04`, `H6-R10`, `H6-R12`, `H6-R13`, `H6-R14`, `H6-I01` | `T06`, `B07` | `04-butunlesme.md`, `05-tarayici.md`, CI `#1–#3` | Geçti |
| **FR-03** Kendi Bekliyor kaydını iptal (`H4-DK-01` `DK-K01–K07`) | `src/rules.js` (`cancelEligibility`, `cancel`), `src/ui.js` (`cancelAppointment`) | `H5-S01`, `H5-S07`, `H5-S08`, `DK-K01–K07`, `H6-D01–D07`, `H6-C01–C02`, `H6-R09` | `T01`, `T03`, `T04`, `T05`, `B09` | `02-karar-tablosu.md`, `03-kural-testleri.md`, Bulgu **H6-B01** (`83a9eae`, kapandı), CI `#1–#3` | Geçti (`H6-B01` düzeltildi) |
| **ALT-01 / H3-01–03** İptal açıklaması, onay metni, vazgeçme mesajı | `index.html` (`#cancel-rules`), `src/ui.js` (`window.confirm`, `notify`) | `H5-S08` (onay sonrası yeniden denetim) | `T01`, `T02`, `T03`, `T06` | `05-tarayici.md`, `hafta05/docs/05-arayuz.md` | Geçti |
| **FR-04** Yetkili günlük liste & Hasta filtresi | `src/rules.js` (`view`), `src/ui.js` (`renderAppointments`) | `H5-S05`, `H6-R08` | `T05`, `B07` | `04-butunlesme.md`, `05-tarayici.md` | Geçti |
| **FR-05** Doktorun randevuyu tamamlaması | `src/rules.js` (`canComplete`, `complete`), `src/ui.js` (`completeAppointment`) | `H5-S04`, `H6-R11`, `H6-I01` | `B07` | `04-butunlesme.md`, `05-tarayici.md` | Geçti |
| **FR-06** Yetkili günlük toplamlar | `src/rules.js` (`view`), `src/ui.js` (`renderSummary`) | `H5-S05`, `H6-R08`, `H6-R09`, `H6-I01` | `T05`, `T06`, `B07` | `04-butunlesme.md`, `05-tarayici.md` | Geçti |
| **H4-MK-01 / Veri erişimi ve kalıcılık** (savunmacı kopyalama, yenileme, bozuk veri, yazma hatası, sıfırlama) | `src/demo-data.js`, `src/repository.js` (`createRepository`), `src/ui.js` (`renderStorage`, `persistenceSuffix`) | `H5-S02`, `H5-S06`, `H6-R01–R03`, `H6-R05–R07`, `H6-R15` | `B07`, `B08`, `ALT02-A`, `ALT02-B` | `04-butunlesme.md`, `05-tarayici.md`, `06-ci.md` | Geçti |
| **Dar ekran görünümü (390×844)** | `index.html` (`@media` kuralları) | — | `B09` | `05-tarayici.md` | Geçti |
| **Sürekli Entegrasyon (CI)** | `.github/workflows/ci.yml` | Tüm `tests/*.test.cjs` (`40`) | `tests/browser_smoke.py` (`11`, yeni eklenen CI işi) | `06-ci.md` (Run `#1–#3` Node 22 başarılı; Node 24 + tarayıcı koşusu bekleniyor) | Kısmen doğrulandı (yeni iş bekleniyor) |

---

## 2. Kalite Gereksinimleri ve Açık Sorular (Ölçülmemiş / Kapsam Dışı)

| Kimlik | Konu | Durum | Not |
|---|---|---|---|
| **NFR-01** | Kullanılabilirlik (4 gerçek katılımcı, ≤ 60 sn) | **Ölçülmedi** | Otomatik tarayıcı testi gerçek kullanıcı ölçümü yerine geçmez. |
| **NFR-02** | Yanıt süresi (≤ 1,0 sn, 10/10 ekran kaydı) | **Ölçülmedi** | Ekran kaydıyla ölçüm yapılmadı. |
| **NFR-03** | Klavyeyle kullanım (Tab/Enter/Boşluk, görünür odak) | **Ölçülmedi** | Ayrı klavye denetimi yapılmadı. |
| **S-01–S-04** | Açık paydaş soruları (özel düğme, resepsiyon iptali, tamamlama yetkisi, ortak DB) | **Açık** | H6 kapsamında yeni yetki veya ortak veritabanı eklenmedi. |
