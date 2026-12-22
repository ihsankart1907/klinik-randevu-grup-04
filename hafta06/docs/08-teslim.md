# 6. Hafta — Teslim Kaydı ve Kişisel Açıklamalar (`H6`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Sürüm:** 1.0 (PR `#45` `main` dalına birleşti, Issue `#42` kapandı; teslim kaydı tamamlandı)
- **Tarih:** `22.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / Metin Efe Uğur (`metinefeugur7-wq`)
- **İlgili İş Kartı:** [#42](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/42) (kapandı)
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Teslim Sürümü Özeti

| Alan | Kayıt |
|---|---|
| Depo | `https://github.com/metinefeugur7-wq/klinik-randevu-grup-04` |
| H6 başlangıç sürümü | `main` `c100d1c` (`c100d1c4b21898bb62b0bca7365f6786f17568dd`, PR `#40` — H5 kapanış sürümü) |
| Çalışma dalı | `test/h6-karar-tablosu` |
| Ara birleşmeler | [PR #43](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/43) → `b583b64` (`22.12.2026 13:57`, Plan + CI + `H6-B01`) · [PR #44](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/44) → `9206447` (Node 24 + tarayıcı CI, `01-test-plani.md`, `06–09`) |
| Gerçekleşen GitHub Actions koşuları | [Run #1 (`b583b64`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51039933426) · [Run #2 (`1368fb2`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51040149704) · [Run #3 (`3f20fdc`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51040222503) · [Run #4 (`b9184e3`, Node 24 + Chromium)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51041160986) · [Run #7–#12 (`d0c4795`–`434908c`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51046141823) · `main` [Run #13 (`51046968132`, `d214313`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51046968132) — **Başarılı** |
| Ana H6 birleştirmesi (`test/h6-karar-tablosu` → `main`) | [PR #45](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/45) → `d214313` (`d214313b6ec3033bdb6a6dc7059f4042734b9d08`, `22.12.2026 14:33`, Issue `#42` kapandı); `main` CI [Run #13 (`51046968132`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51046968132) **Başarılı** |

---

## 2. Görev ve Çıktı Tablosu

| Bileşen | Dosyalar | Sorumlu | Commit / PR | Sonuç |
|---|---|---|---|---|
| H6 İş Kartı ve Dal | Issue `#42`, `test/h6-karar-tablosu` | İhsan Kart | Issue `#42`, PR `#45` | Açıldı; PR `#45` birleşmesiyle **kapandı** |
| Test Planı | `hafta06/docs/01-test-plani.md` *(ilk ad `01-plan.md`)* | İhsan Kart | `ab4e3cd`, `b1de0fc`, PR `#44` (`9206447`) | Tamamlandı (Ramazan onayladı ve birleştirdi) |
| Karar ve Bağlam Testleri | `tests/h6-helpers.cjs`, `tests/h6-decision.test.cjs`, `hafta06/docs/02-karar-tablosu.md`, `03-kural-testleri.md` | Ramazan Berat Koç | `edcd7c9`, `98073d7`, `38f4413`, `1368fb2`, `3f20fdc`, `d0c4795`, `cd40bb7` | `H6-B01` sonrası **9/9 geçti** (toplam `40/40`; Metin [Issue `#42`](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/42#issuecomment-7948188824)'de onayladı, Ramazan okudu ve güncelledi) |
| Bütünleşme ve Regresyon Testleri | `tests/h6-regression.test.cjs`, `hafta06/docs/04-butunlesme.md` | Ramazan Berat Koç | `edcd7c9`, `98073d7`, `d42f40e` | **16/16 geçti** (`R01–R15`, `I01`; Metin [Issue `#42`](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/42#issuecomment-7948188824)'de onayladı, Ramazan okudu ve güncelledi) |
| `H6-B01` Kusur Düzeltmesi | `src/rules.js` (`cancelEligibility` `SCOPE` kontrolü) | İhsan Kart | `83a9eae` → PR `#43` (`b583b64`) | **Kapandı** (`H6-C01`, `H6-C02` geçti) |
| Tarayıcı Doğrulaması (`file://`) | `tests/browser_smoke.py`, `hafta06/docs/05-tarayici.md` | Metin Efe Uğur | `5f2770b`, `c1cb0db`, `6b43447`, `98c13a9` | **11/11 geçti** (Metin Windows Edge + CI Chromium + İhsan incelemesi) |
| GitHub Actions CI ve Kayıt | `.github/workflows/ci.yml`, `hafta06/docs/06-ci.md` | İhsan Kart | `ab4e3cd` → `b583b64`, PR `#44` (`9206447`) | Koşu `#1–#3` (Node 22), `#4` ve `#7–#12` (dal) ile `main` `#13` (`51046968132`) **Başarılı** |
| İnceleme, Teslim ve İzlenebilirlik | `hafta06/docs/07-inceleme.md`, `08-teslim.md`, `09-izlenebilirlik.md` | İhsan Kart *(§5 Metin `89e449c`, Ramazan `104ab17`)* | PR `#44` (`9206447`), `434908c`, PR `#45` (`d214313`) | Üç üyenin kişisel açıklaması ve `main` teslim kaydı tamamlandı |

---

## 3. Gerçekleşen Doğrulamaların Özeti

- **Otomatik Node.js testleri (`node --test tests/*.test.cjs` — 40 test):**
  - `H6-B01` öncesi (`98073d7`): `38/40` geçti, `2` kaldı (`H6-C01`, `H6-C02` — gerçek kusur yakalandı; Ramazan macOS, Metin Windows ve Claude Linux ortamlarında doğrulandı).
  - `H6-B01` sonrası (`b583b64` / `3f20fdc` / `b9184e3`): **40/40 geçti, 0 başarısız** (Ramazan kendi Mac'inde macOS Terminal Node `v22.13.1`, Metin kendi Windows bilgisayarında Node `v24.19.0`, İhsan adına Linux Node `v22.23.5` ve GitHub Actions Run `#1–#4`, `#7–#12`).
- **Tarayıcı duman ve kabul testleri (`tests/browser_smoke.py` — 11 senaryo, `file://`):**
  - Metin Windows Edge `159.0.4402.72` (`98073d7`): **11/11 geçti, 0 konsol/sayfa hatası**.
  - Claude'un Linux çalışma alanında (PR `#43` incelemesi sırasında) ve İhsan adına Linux çalışma alanında Playwright Chromium (`b583b64` / `3f20fdc`): **11/11 geçti, 0 konsol/sayfa hatası** (Ramazan kendi Mac'inde yalnız Node testlerini çalıştırdı).
  - GitHub Actions [Run #4 (51041160986)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51041160986) ve sonraki koşular (`ubuntu-latest`, Playwright Chromium): **Başarılı**.
- **Birleştirme sonrası son doğrulama (`main` `d214313`, `22.12.2026` yaklaşık `14:35`):**
  - Claude'un çalışma alanında `main` (`d214313`) üzerinde son doğrulama yapıldı: **Node `40/40` geçti, tarayıcı `11/11` geçti**.
  - GitHub Actions `main` CI [Run #13 (`51046968132`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51046968132) (`d214313`, Node 24 + Chromium): **Başarılı**.

---

## 4. Açık Kalanlar ve Ölçülmemiş Maddeler

- **`NFR-01`, `NFR-02`, `NFR-03`:** Bu haftada da gerçek katılımcı/ölçüm düzeneği kurulmadığı için **Ölçülmedi** durumundadır.
- **`S-01–S-04`:** Açık paydaş soruları henüz karara bağlanmamıştır; yeni rol yetkisi veya ortak veritabanı kapsam dışındadır.

---

## 5. Kişisel Açıklamalar

### Kişisel açıklama — İhsan Kart (`ihsankart1907` · 24118001)

Bu hafta 6. hafta iş kartını (`#42`), `test/h6-karar-tablosu` dalını, test planını (`01-test-plani.md`), GitHub Actions CI iş akışını (`.github/workflows/ci.yml`) ve CI/kapanış belgelerini (`06-ci.md`, `07-inceleme.md`, `08-teslim.md`, `09-izlenebilirlik.md`) hazırladım. Ramazan'ın yazdığı `H6-C01` ve `H6-C02` bağlam testlerinin ortaya çıkardığı `H6-B01` kusurunu `src/rules.js` içindeki `cancelEligibility` işlevine doktor ve tarih kontrolü (`code: 'SCOPE'`) ekleyerek düzelttim (`83a9eae`, PR `#43`); düzeltmeden sonra 40/40 test yerelde ve GitHub Actions koşularında (`#1–#3`) geçti.

Ayrıca Metin'in `tests/browser_smoke.py` betiğini ve `05-tarayici.md` kaydını Linux Chromium ortamında bağımsız çalıştırarak (`11/11`) inceledim; Ramazan'ın PR `#43` incelemesindeki üç notu (Node 24 + tarayıcı CI adımı, `01-test-plani.md` dosya adı ve test kimlikleri) kapanış güncellemesinde uyguladım. Otomatik karar testlerinin ekrandan görünmeyen bir servis kusurunu (`H6-B01`) nasıl yakaladığını somut olarak gördüm. `NFR-01–03` bu hafta ölçülmedi ve belgelerde "Ölçülmedi" olarak bırakıldı.

Yardım beyanı: Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

### Kişisel açıklama — Metin Efe Uğur (`metinefeugur7-wq`)

Bu hafta modüler `index.html` uygulamasını doğrudan `file://` protokolü üzerinden gerçek tarayıcıda sınayan `tests/browser_smoke.py` betiğini ve `hafta06/docs/05-tarayici.md` doğrulama kaydını hazırladım (`5f2770b`, `c1cb0db`). Ramazan'ın geri bildirimi üzerine betiği rehbere uyumlu olacak biçimde `B07` (yenileme kalıcılığı, Doktor tamamlama ve sıfırlama), `B08` (açılışta saklama engeli), `B09` (`390×844` dar ekran yatay taşma kontrolü), `ALT02-B` (yalnız iptal yazımında hata) ve CI adımı için `--evidence-dir` bayrağını destekleyecek şekilde güncelledim (`6b43447`, `98c13a9`). Güncelleme sırasında test betiğindeki `localStorage` anahtarını (`ygs-klinik-randevu-demo-v1`) doğrulayıp düzelttim; kendi Windows bilgisayarımda Microsoft Edge `159.0.4402.72` (headless) ile çalıştırdığımda **11/11 geçti, 0 konsol/sayfa hatası** sonucunu aldım ve `--evidence-dir` ile 6 PNG ekran görüntüsü + `summary.json` kanıtının üretildiğini doğruladım. Aynı betik GitHub Actions CI (`Run #4`, Linux Chromium) ve İhsan'ın bağımsız incelemesinde de 11/11 geçti.

Bağımsız inceleyici olarak Ramazan'ın `tests/h6-helpers.cjs`, `tests/h6-decision.test.cjs`, `tests/h6-regression.test.cjs` dosyalarını (`edcd7c9`) ve `02–04` belgelerini (`98073d7`, `38f4413`, `1368fb2`, `3f20fdc`) inceledim; kendi Windows bilgisayarımda Node `v24.19.0` ile iki kez çalıştırdım. `H6-B01` düzeltmesi öncesi `38/40` (`H6-C01` ve `H6-C02` başarısız; `src/rules.js` içindeki eksik doktor/tarih denetimi doğrulandı), İhsan'ın `83a9eae` (`SCOPE`) düzeltmesi sonrası ise `40/40` geçtiğini gözlemleyip yazılı inceleme ve onaylarımı Issue `#42`'ye kaydettim. Tarayıcı duman testlerinin `file://`, dar ekran ve depolama hatası gibi kullanıcı senaryolarını doğrularken, karar/bağlam birim testlerinin ekrandan görünmeyen servis kusurlarını nasıl yakaladığını somut olarak gördüm. `NFR-01–03` bu haftada da ölçülmedi ve belgelerde "Ölçülmedi" olarak bırakıldı.

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

### Kişisel açıklama — Ramazan Berat Koç (`beratkoc33`)

Bu hafta karar tablosu ve regresyon testleri (`tests/h6-decision.test.cjs`, `tests/h6-regression.test.cjs`) ile `02–04` belgeleri, yapay zekâ asistanı (Claude) tarafından benim adıma hazırlanmıştır. Testleri kendi Mac bilgisayarımda çalıştırdım; düzeltmeden önce 40 testin 38'i, düzeltmeden sonra 40'ı geçmiştir. Testler, iptal kuralının seçili doktoru ve tarihi denetlemediğini (`H6-B01`) ortaya çıkarmış ve bu hata İhsan tarafından düzeltilmiştir. PR `#43` ve `#44` incelemeleri Claude'un yardımıyla yapılmış ve benim onayımla birleştirilmiştir. `02–04` belgelerini okudum. `NFR-01–03` bu hafta ölçülmemiştir.

Yardım beyanı: Yapay zekâ asistanı (Claude) yardımıyla hazırlandı; Ramazan okudu ve onayladı.
