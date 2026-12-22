# 7. Hafta — Etki Analizi, Uygulama Planı ve Riskler (`H7` / `H3-04`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Sürüm:** 0.1 (kabul koşulları bekleniyor; kod değişikliği henüz yapılmadı)
- **Tarih:** `22.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Metin Efe Uğur (`metinefeugur7-wq`) / Ramazan Berat Koç (`beratkoc33`)
- **İlgili İş Kartı:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) (`H3-04`)
- **Çalışma Dalı:** `feat/h7-doktor-saat-aciklamasi` · **Başlangıç Sürümü:** `main` `157093f` (`157093f`, PR `#46` — H6 kapanış sürümü)
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Metin'in Başlangıç Tespitinin Bağımsız Kontrolü (`Issue #47`)

Metin Efe Uğur'un [Issue #47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) içinde kaydettiği başlangıç tespiti, `main` `157093f` sürümünde hem kaynak dosyalar (`index.html`, `src/ui.js`, `src/demo-data.js`, `src/rules.js`) okunarak hem de `index.html` (`file://`, Playwright Chromium, `1280×900`, Doktor rolü · Doktor Deniz Arı · 12 Kasım 2030) doğrudan açılarak bağımsız biçimde doğrulandı:

| Kontrol Maddesi | Issue `#47` Tespiti | Bağımsız Doğrulama (`main` `157093f`) | Durum |
|---|---|---|---|
| Saatlerin durumu (`Doktor Deniz Arı · 12 Kasım 2030`) | `09:30`, `10:30`, `11:30`, `13:00`, `13:30`, `14:00`, `14:30` (7 saat) `"Uygun"` etiketli ama `disabled` | Aynen doğrulandı: 10 saatten 3'ü dolu/kapalı (`09:00` Dolu, `10:00` Dolu, `11:00` Kapalı), 7'si `"Uygun"` etiketli; 10/10 saat düğmesi ve `#book-appointment` pasif (`disabled=true`). | **Doğrulandı** |
| `#slots` üstündeki görünür içerik | Yalnız gösterge satırı (`.legend`: `Uygun / Dolu / kapalı / Seçili`) var; görünür açıklama yok | Aynen doğrulandı (`index.html:51`): `#slots` öğesinden önceki tek kardeş öğe `.legend`; Doktor rolünde saatlerin neden seçilemediğini anlatan görünür metin saat ızgarasının üstünde yok. | **Doğrulandı** |
| Mevcut açıklamanın konumu | Yalnız `#slots` altında `#booking-summary` ve ekran okuyucu `aria-label` içinde | Aynen doğrulandı: `#booking-summary` (`src/ui.js:100-101`, saatlerin altında) `"Doktor rolü saatleri inceler. Randevu oluşturmak için Hasta veya Resepsiyon rolünü seçin."` ve düğme `aria-label` (`src/ui.js:81-84`) `"09:30, Uygun, doktor rolünde kayıt oluşturulmaz"`. | **Doğrulandı** |
| İzlenebilirlik bağlantıları | `H3-04` (`G-07`, puan `2`), `FR-01` (`#5`), `FR-02` (`#3`), `AC-08b` | `hafta-03/docs/03-product-backlog.md:18`, `docs/08-prototip-gozlemleri.md:28,46`, `docs/03-gereksinimler.md:18-19`, `docs/04-kabul-kriterleri.md:31`, `docs/05-izlenebilirlik.md:11-12` ile birebir örtüşüyor. | **Doğrulandı** |

**Kontrol sonucu:** Engelleyici bulgu yoktur; Metin'in başlangıç tespiti `main` `157093f` üzerinde eksiksiz doğrulanmıştır.

---

## 2. Etki Analizi

### 2.1 Değişecek Dosyalar (Kapsam İçi)

| Dosya / Bileşen | Planlanan Değişiklik | Etki Düzeyi |
|---|---|---|
| `index.html` | B1 (`Uygun saatler`) panelinde `.legend` ile `#slots` arasına (saat ızgarasının hemen üstüne) yalnızca Doktor rolünde görünür olacak bir açıklama öğesi (ör. `id="slots-role-note"`, başlangıçta `hidden`) ve mevcut tasarım diliyle uyumlu, dar ekranda taşmayan küçük CSS kuralı eklenecek. | Düşük (yalnız B1 görünümü) |
| `src/ui.js` | `renderSlots(model)` içinde yeni açıklama öğesinin görünürlüğü ve metni doğrudan servisin `model.canBook` değerinden sürülecek (`hidden = model.canBook`). Arayüzde ayrı rol/yetki kuralı yazılmayacak; `service.view(state)` sözleşmesi korunacak. | Düşük (yalnız `renderSlots`) |
| `tests/browser_smoke.py` | Mevcut 11 senaryo (`T01–T06`, `B07–B09`, `ALT02-A/B`) korunarak Ramazan'ın belirleyeceği H7 kabul koşullarına uygun yeni tarayıcı doğrulama senaryosu (Doktor rolünde açıklamanın `#slots` üstünde görünür olması, Hasta/Resepsiyon rollerinde gizli olması, saatlerin pasif kalması ve `390×844` taşma olmaması) eklenecek. | Düşük–Orta (ek senaryo) |
| `hafta07/docs/*` | Başlangıç tespiti, kabul koşulları, etki-plan, inceleme ve kapanış kayıtları. | Belge |

### 2.2 Değişmeyecek Dosyalar ve Korunan Değişmezler (Kapsam Dışı)

- **`src/demo-data.js`:** Sabitler (`STORAGE_KEY`, `SCHEMA_VERSION`, `MAX_APPOINTMENTS`, `TIMES`) ve `R001–R07` başlangıç verisi değişmez.
- **`src/repository.js`:** Yerel saklama ve `{applied, persistent}` sözleşmesi değişmez.
- **`src/rules.js`:** İş kuralları, `canBook`, `cancelEligibility` (`SCOPE`), `BR-01` ve `AC-08b` değişmez — Doktor rolünde bütün saat düğmeleri ve `"Randevuyu onayla"` düğmesi pasif (`disabled`) kalmaya devam eder.
- **`tests/h5-*.test.cjs` ve `tests/h6-*.test.cjs` (40 Node testi):** Değişmeden **40/40 geçti** kalmalıdır.
- **`.github/workflows/ci.yml`:** Değişiklik gerekmez; mevcut Node 24 + `browser-smoke` (Playwright Chromium) işleri H7 dalında ve PR'larda otomatik olarak çalışır.
- **`NFR-01`, `NFR-02`, `NFR-03`:** Bu haftada da ölçüm düzeneği kurulmadığı için **Ölçülmedi** olarak bırakılır.

---

## 3. Uygulama Planı, Süre Tahmini ve İnceleme Zamanı

> **Ön koşul kuralı:** İhsan kod değişikliğine (`index.html`, `src/ui.js`) **Ramazan kabul koşullarını eklemeden başlamayacaktır.**

| Adım | İş Paketi ve Çıktı | Sorumlu | Bağımlılık | Uygulama Süresi (dk) | İnceleyen | İnceleme Zamanı (dk) | İnceleme Zamanlaması |
|---|---|---|---|---:|---|---:|---|
| **H7-1** | Başlangıç tespiti ve iş kartı (Issue `#47` / `01-baslangic.md`) | Metin Efe Uğur | `main` `157093f` | 15 | İhsan Kart | 10 | Issue `#47` açıldıktan hemen sonra *(tamamlandı)* |
| **H7-2** | `feat/h7-doktor-saat-aciklamasi` dalı, tespit kontrolü ve `03-etki-ve-plan.md` | İhsan Kart | `H7-1` | 20 | Metin / Ramazan | 10 | `03-etki-ve-plan.md` dala geldikten sonra, kodlamadan önce |
| **H7-3** | H7 kabul koşulları (`02-kabul-kriterleri.md` veya Issue `#47` kabul maddeleri) | Ramazan Berat Koç | `H7-1` | 20 | İhsan / Metin | 10 | Kabul koşulları eklendikten hemen sonra, `H7-4` öncesi |
| **H7-4** | Arayüz değişikliği (`index.html` + `src/ui.js` — `#slots` üstü açıklama) | İhsan Kart | `H7-2`, `H7-3` | 25 | Ramazan / Metin | 15 | Kod PR'ı açıldıktan sonra, tarayıcı doğrulamasıyla birlikte |
| **H7-5** | Regresyon ve yeni H7 tarayıcı doğrulaması (`node --test`, `browser_smoke.py`, CI) | Metin / Ramazan | `H7-4` | 25 | İhsan Kart | 15 | Test commit'i ve yeşil CI sonrası |
| **H7-6** | Kapanış belgeleri, son inceleme ve `feat/h7-doktor-saat-aciklamasi` → `main` birleştirmesi | Ekip (İhsan / Metin / Ramazan) | `H7-5` | 20 | Bağımsız üye *(yazarı hariç)* | 15 | `main` PR'ı açıldıktan sonra; onay gelmeden birleştirilmez |
| **Toplam** | **6 iş paketi** | **3 üye** | — | **125 dk** | — | **75 dk** | **Toplam emek: 200 dk (~3,33 kişi-saat)** |

- **Kritik yol:** `H7-1` (25 dk) → `H7-2` / `H7-3` *(paralel, 30 dk)* → `H7-4` (40 dk) → `H7-5` (40 dk) → `H7-6` (35 dk) = **170 dk** (`2 saat 50 dakika`, her adımın kendi inceleme süresi dahil).
- **İnceleme kuralı (H4 `B-02`):** Hiçbir PR bağımsız ekip üyesinin yazılı onayı ve yeşil GitHub Actions CI koşusu olmadan `main` dalına birleştirilmez.

---

## 4. Riskler ve Önlemler (İki Risk)

| Kod | Risk | Olasılık / Etki | Belirti | Önlem ve Sorumlu |
|---|---|---|---|---|
| **RSK-H7-01** | **Dar ekran (`B09`, `390×844`) ve mevcut tarayıcı testi regresyonu:** B1 panelinde `#slots` üstüne eklenen açıklama öğesinin `390×844` dar ekranda yatay taşmaya (`scrollWidth > clientWidth`) yol açması, Hasta/Resepsiyon rollerinde görünür kalarak akışı kalabalıklaştırması veya `.legend` / `#slots` / `#booking-summary` seçicilerine bağlı mevcut 11 tarayıcı testinden (`T01–T06`, `B07–B09`, `ALT02-A/B`) birini kırması. | Orta / Orta | `tests/browser_smoke.py` (`B09` veya rol senaryoları) başarısız olur ya da CI `browser-smoke` işi kırmızıya düşer. | Öğe Hasta ve Resepsiyon rollerinde `hidden` niteliğiyle tamamen gizlenir (`hidden = model.canBook`); mevcut `id`, `class` ve `data-testid` adları değiştirilmez; metin sarmalanabilir ve kısa tutulur. Kod sonrası `tests/browser_smoke.py` hem yerelde hem CI'da çalıştırılır. *(Sorumlu: İhsan / doğrulayan: Metin)* |
| **RSK-H7-02** | **Kabul koşulları beklenmeden kodlama yapılması veya kapsam kayması (`AC-08b` / `src/rules.js`):** Ramazan'ın kabul koşulları kesinleşmeden kodlamaya başlanması sonucu metin, konum, erişilebilirlik (`aria-*`) veya görünürlük beklentisinin sonradan değişip yeniden iş çıkarması; ya da değişiklik sırasında yanlışlıkla `src/rules.js` / saat düğmesi `disabled` davranışına dokunularak `AC-08b` ve 40 Node testinin bozulması. | Düşük–Orta / Yüksek | PR incelemesinde metin/konum uyumsuzluğu çıkar veya `node --test tests/*.test.cjs` (40 test) başarısız olur. | Kodlamaya (`index.html`, `src/ui.js`) **yalnızca Ramazan kabul koşullarını ekledikten sonra** başlanır; `src/demo-data.js`, `src/repository.js` ve `src/rules.js` dosyalarına hiç dokunulmaz (`src/ui.js` yalnız `model.canBook` değerini okur); her commit sonrası `40/40` Node testi ve bağımsız inceleme zorunlu tutulur. *(Sorumlu: İhsan / inceleyen: Ramazan)* |
