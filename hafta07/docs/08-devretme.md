# 7. Hafta — Devretme, Kişi Başına Emek ve Açık İşler (`H7` / `H3-04`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `22.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Sürüm:** `1.0` (`main` `45b393e` ve yeşil CI Run `#18` sonrası devretme kaydı)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **Ortak gözden geçiren / İnceleyen:** Metin Efe Uğur (`metinefeugur7-wq`) · Ramazan Berat Koç (`beratkoc33`)
- **İlgili İş Kartı:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) (`H3-04` — bu kapanış PR'ı `main`'e birleşince `Closes #47` ile kapanacaktır)
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Teslim ve Devretme Sürümü Özeti

| Alan | Kayıt |
|---|---|
| Depo | `https://github.com/metinefeugur7-wq/klinik-randevu-grup-04` |
| H7 başlangıç sürümü (`main`) | `157093f` (`157093f8fd164474d40965cfe64070df8c605248`, PR `#46` — H6 kapanış sürümü) |
| Çalışma dalı | `feat/h7-doktor-saat-aciklamasi` |
| Ara birleşmeler (`feat/h7-doktor-saat-aciklamasi` içine) | [PR #48](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/48) → `cd83b02` (`22.12.2026 15:42`, `03-etki-ve-plan.md` + `ede2b2d` arayüz kodu) · [PR #49](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/49) → `4c224a9` (`22.12.2026 15:53`, `05-uygulama.md`) |
| Ana H7 birleştirmesi (`feat/h7-doktor-saat-aciklamasi` → `main`) | [PR #50](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/50) → **`45b393e`** (`45b393e5ddf8991e63b185259d2254ff70767661`, `22.12.2026 15:55`, Ramazan bağımsız inceleyip onayladı ve birleştirdi) |
| `main` CI koşusu (`H6 Testler (CI)`) | [Run #18 (`51062842648`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648) (`main` `45b393e`, `22.12.2026 15:55–15:56`) — `Node.js 24 Otomatik Testler` **Başarılı** (`40/40`), `Tarayıcı Duman Testleri (Chromium / file://)` **Başarılı** (`16/16`, artifact `h6-browser-evidence` id `17548728010`) |
| `main` (`45b393e`) sonrası yerel doğrulama | `22.12.2026 16:00`, İhsan adına Linux çalışma alanı: `node --test tests/*.test.cjs` **40/40 geçti** (`370.3 ms`), `python3 tests/browser_smoke.py` **16/16 geçti** (Playwright Chromium `159.0.8154.6`, `0` başarısız) |
| Ana izlenebilirlik yolu (özet) | `FR-02` → `AC-08b` → `H3-04` (`#47`) → kod `ede2b2d` (`index.html`, `src/ui.js`) → `H7-B02` → `06-test-kaniti.md` + CI [Run #18 (`51062842648`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648) *(ayrıntı: [`09-izlenebilirlik.md`](09-izlenebilirlik.md))* |

---

## 2. Sistemi Devralacak Kişi İçin Çalıştırma ve Yapı Özeti

### 2.1 Uygulamayı Çalıştırma
- Kurulum veya sunucu gerekmez; kök dizindeki `index.html` dosyası herhangi bir güncel tarayıcıda doğrudan `file://` üzerinden açılır.
- Betikler klasik `<script src>` (UMD) sırasıyla yüklenir: `src/demo-data.js` → `src/repository.js` → `src/rules.js` → `src/ui.js`.
- Mimari sınır korunmuştur: `src/ui.js` doğrudan `localStorage`'a veya randevu dizisine yazmaz; tüm işlemler `KlinikRules.createService(KlinikRepository.createRepository())` üzerinden yürür. H7 değişikliği yalnızca B1 paneline `#doctor-slot-help` açıklamasını eklemiş ve görünürlüğünü `model.canBook` üzerinden yönetmiştir (`ede2b2d`).

### 2.2 Test Komutları (Beklenen Sonuçlar)
- Otomatik Node.js birim, karar ve regresyon testleri:
  ```bash
  node --test tests/*.test.cjs
  ```
  Beklenen: **40/40 geçti** (`H5`: 15 test, `H6`: 25 test).
- Otomatik tarayıcı kabul ve duman testleri (`file://`, Playwright):
  ```bash
  python3 tests/browser_smoke.py
  ```
  Beklenen: **16/16 geçti** (`T01–T06`, `B07–B09`, `ALT02-A/B`, `H7-B01–B05`). İsteğe bağlı `--evidence-dir <klasör>` ile ekran görüntüleri ve `summary.json` alınabilir.

### 2.3 H7 Belge Haritası (`hafta07/docs/`)
- `01-baslangic.md` — `main` `157093f` başlangıç tespiti (Metin)
- `02-degisiklik-karti.md` — `H3-04` değişiklik kartı ve kapsam sınırı (Metin)
- `03-etki-ve-plan.md` — Bağımsız tespit kontrolü, etki analizi, süre tahmini ve iki risk (`RSK-H7-01` → `H7-B05`, `RSK-H7-02` → `H7-B03`) (İhsan)
- `04-kabul-kosullari.md` — Kodlamadan önce tanımlanan `H7-B01–B05` koşulları ve yürütme sonuçları (Ramazan)
- `05-uygulama.md` — `ede2b2d` değişen/değişmeyen dosyalar ve 5 adımlık rol geçişi kaydı (İhsan)
- `06-test-kaniti.md` — `40/40` Node + `16/16` tarayıcı çıktıları (Claude Linux + Metin Windows Edge tekrarı) (Ramazan & Metin)
- `07-pr-ve-inceleme.md` — Dal commit geçmişi, incelemeler ve DoD kontrol listesi (Metin)
- `08-devretme.md` — Bu devretme, emek ve açık işler belgesi (İhsan / Metin incelemesi)
- `09-izlenebilirlik.md` — Uçtan uca H7 izlenebilirlik zinciri ve matrisi (İhsan / Metin incelemesi)

---

## 3. Kişi Başına Emek Kaydı (`H7`)

> **Süre ölçüm notu:** H7 boyunca kişi başına harcanan gerçek çalışma süreleri kronometre veya zaman çizelgesi ile **ölçülmemiştir**; bu nedenle gerçekleşen süre sütunu her üye için dürüst biçimde **`Ölçülmedi`** olarak bırakılmıştır. `03-etki-ve-plan.md` içindeki değerler yalnızca planlama tahminidir (`125 dk` uygulama + `75 dk` inceleme = `200 dk` ekip toplamı).

| Ekip Üyesi | H7 Kapsamındaki Gerçekleşen Çıktılar ve İncelemeler | Başlıca Commit / PR | Planlanan Tahmini Rol Payı (`03-etki-ve-plan.md`) | Gerçekleşen Süre |
|---|---|---|---|---|
| **Metin Efe Uğur** (`metinefeugur7-wq`) | Issue `#47` açılışı ve `157093f` başlangıç tespiti; `01-baslangic.md`, `02-degisiklik-karti.md`; Windows Node `v24.19.0` (`40/40`) ve Edge `159.0.4402.72` (`16/16`, `H7-B03` & `T02` tekrarı) ile `06-test-kaniti.md` güncellemesi; `07-pr-ve-inceleme.md`; PR `#50` açılışı; `08–09` devretme incelemesi. | `56811ff`, `533280d`, PR `#50` | Başlangıç tespiti, bağımsız tarayıcı tekrarı, PR `#50` ve kapanış incelemesi *(ekip tahmini içi)* | **Ölçülmedi** |
| **İhsan Kart** (`ihsankart1907`) | `feat/h7-doktor-saat-aciklamasi` dalı; Issue `#47` başlangıç tespiti bağımsız kontrolü; `03-etki-ve-plan.md` ve PR `#48` düzeltmeleri; `index.html` + `src/ui.js` (`#doctor-slot-help`) uygulaması; `05-uygulama.md` (rol geçişi kaydı); `main` `45b393e` sonrası yerel `40/40` + `16/16` doğrulaması; `08-devretme.md` ve `09-izlenebilirlik.md`. | `2af99c9`, `5cfbf16`, `ede2b2d` (PR `#48`), `b9469b0` (PR `#49`), `08–09` PR'ı | Plan/risk, arayüz uygulaması (`H3-04`), uygulama ve kapanış belgeleri *(ekip tahmini içi)* | **Ölçülmedi** |
| **Ramazan Berat Koç** (`beratkoc33`) | Kodlama öncesi `04-kabul-kosullari.md` (`H7-B01–B05`); PR `#48` inceleme, düzeltme notları ve birleştirmesi; `tests/browser_smoke.py` içine `H7-B01–B05` eklenmesi; `06-test-kaniti.md` ve `04-kabul-kosullari.md` sonuçları; PR `#49` ve PR `#50` (`45b393e`) bağımsız inceleme ve birleştirmeleri. | `fea6f16`, `cd83b02`, `0b3d439`, `f6a320a`, `081ede8`, `4c224a9`, `45b393e` | Kabul koşulları, tarayıcı test otomasyonu ve bağımsız PR incelemeleri *(ekip tahmini içi)* | **Ölçülmedi** |
| **Ekip Toplamı** | 1 iş kartı (`#47`), 3 birleşmiş PR (`#48`, `#49`, `#50`) + bu kapanış PR'ı, 9 belge (`01–09`), `40/40` Node + `16/16` tarayıcı testi, yeşil CI (`#16–#18`). | `157093f` → `45b393e` (+ kapanış PR'ı) | `125 dk` uygulama + `75 dk` inceleme = `200 dk` *(tahmin; kritik yol `170 dk`)* | **Ölçülmedi** |

---

## 4. Açık İşler ve Kalan Sınırlar

| Tür | Kimlik / Konu | Durum | Açıklama ve Sonraki Adım |
|---|---|---|---|
| Ürün iş listesi | **`H3-05`** — Resepsiyona iptal yetkisi (`5` puan) | **Açık (ertelenmiş)** | `S-02` paydaş kararı alınmadan yetki değişikliği yapılmaz (`hafta-03/docs/03-product-backlog.md`). |
| Ürün iş listesi | **`H3-06`** — Kayıtları cihazlar arasında ortak tutmak (`8` puan) | **Açık (ertelenmiş)** | `S-04` sunucu ve ortak veritabanı altyapısı gerektirir; mevcut çevrimdışı `file://` kapsamı dışındadır. |
| Paydaş soruları | **`S-01–S-04`** (`docs/08-prototip-gozlemleri.md`) | **Açık** | Özel onay düğmesi metni, resepsiyon iptal yetkisi, dolu saat görünürlüğü ve çoklu cihaz eşzamanlama kararları henüz alınmamıştır. |
| Kalite hedefleri | **`NFR-01`, `NFR-02`, `NFR-03`** | **Ölçülmedi** | 4 gerçek katılımcılı kullanılabilirlik (`NFR-01`), ekran kaydıyla ≤ 1 sn yanıt süresi (`NFR-02`) ve klavye/ekran okuyucu denetimi (`NFR-03`) bu haftada da yapılmamıştır. |
| Emek ölçümü | **H7 kişi başı gerçekleşen süre** | **Ölçülmedi** | Gerçek süre kaydı tutulmadığı için tahminle karşılaştırma yapılmadı; ilerleyen haftalarda ölçüm istenirse başlangıçta süre çizelgesi tutulmalıdır. |
| Test sınırı | **Elle kullanıcı / ekran okuyucu denemesi** | **Yapılmadı** | `H7-B01–B05` ve `T01–B09` doğrulamaları otomatik tarayıcıyla (Chromium / Edge headless) yürütülmüştür; `#slots` üzerindeki `aria-describedby="doctor-slot-help"` gerçek ekran okuyucu ile denenmemiştir. |
| Teknik temizlik notu | `.github/workflows/ci.yml` adım ve artifact adı | **Açık (engellemeyen)** | Çalışan komut `tests/browser_smoke.py` içindeki tüm `16/16` testi (H7 dahil) yürütmektedir; ancak iş akışındaki adım etiketi hâlâ `T01–T06, B07–B09, ALT02-A/B` ve artifact adı `h6-browser-evidence` olarak kalmıştır. Sonraki bakımda güncellenebilir. |
| Kapanış adımı | **Issue `#47`** | **Bu PR birleşince kapanacak** | `08-devretme.md` ve `09-izlenebilirlik.md` dosyalarını ekleyen bu PR bağımsız onay sonrası `Closes #47` ile `main`'e birleştiğinde Issue `#47` otomatik olarak kapanacaktır. |
