# 7. Hafta — İzlenebilirlik Kaydı (`H7` / `H3-04`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `22.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Sürüm:** `1.0` (`main` `45b393e` birleştirmesi ve yeşil CI Run `#18` sonrası)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **Ortak gözden geçiren / İnceleyen:** Metin Efe Uğur (`metinefeugur7-wq`) · Ramazan Berat Koç (`beratkoc33`)
- **İlgili İş Kartı:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) (`H3-04`) · **Ana Birleştirme:** [PR #50](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/50) → `main` `45b393e`
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Ana Uçtan Uca İzlenebilirlik Zinciri (`FR-02 → AC-08b → H3-04 → ede2b2d → H7-B02 → Kanıt`)

```text
FR-02 (docs/03-gereksinimler.md · Issue #3: Doktor rolü randevu oluşturamaz)
  └─► AC-08b (docs/04-kabul-kriterleri.md · gözlem G-07: Doktor rolünde tüm saatler ve "Randevuyu onayla" pasiftir)
        └─► H3-04 (hafta-03/docs/03-product-backlog.md · Issue #47 · hafta07/docs/01-baslangic.md, 02-degisiklik-karti.md, 03-etki-ve-plan.md)
              └─► Kod: commit ede2b2d (PR #48 → cd83b02, PR #50 → main 45b393e)
                    • index.html (#doctor-slot-help öğesi .legend ile #slots arasına eklendi; .slot-help stili)
                    • src/ui.js (renderSlots içinde model.canBook üzerinden görünürlük ve metin yönetimi; src/rules.js değişmedi)
                    └─► Kabul koşulu ve test: H7-B02 (hafta07/docs/04-kabul-kosullari.md · tests/browser_smoke.py, commit 0b3d439)
                          └─► Kanıt yolu:
                                1. Yerel otomatik kanıt (Claude Linux Chromium 158.0.8127.107, 0b3d439): hafta07/docs/06-test-kaniti.md (§Yerel tarayıcı çıktısı: PASS | H7-B02, 16/16 + Node 40/40)
                                2. Bağımsız tekrar kanıtı (Metin Windows Edge 159.0.4402.72 + Node v24.19.0, 081ede8): hafta07/docs/06-test-kaniti.md (§Metin'in bağımsız tekrarı: 16/16 + Node 40/40)
                                3. main sonrası yerel kanıt (İhsan adına Linux Chromium 159.0.8154.6, 45b393e): hafta07/docs/08-devretme.md (§1: 16/16 + Node 40/40)
                                4. GitHub Actions CI (main 45b393e): Run #18 (51062842648) — Node 24 + Chromium (16/16) Başarılı, ekran görüntüsü artifact: h6-browser-evidence (id 17548728010)
```

---

## 2. H7 Tam İzlenebilirlik Matrisi

| Gereksinim / Kural | Kabul Koşulu / Risk | İş Kalemi / Issue | Kod / Dosya ve Commit | Otomatik Test (`tests/`) | Kanıt Yolu ve CI | Durum |
|---|---|---|---|---|---|---|
| **FR-01** Uygun saatleri listeleme (`Issue #5`) + **G-07** | `H7-B01` *(olumlu: `#doctor-slot-help` `#slots` üstünde, `09:30` Uygun ve pasif)* | `H3-04` / `#47` | `index.html`, `src/ui.js` (`ede2b2d` → PR `#48` `cd83b02` → PR `#50` `45b393e`) | `tests/browser_smoke.py` (`H7-B01`, `0b3d439`) | `hafta07/docs/04-kabul-kosullari.md`, `06-test-kaniti.md`, CI [Run #18 (`51062842648`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648) | **Geçti** |
| **FR-02** Doktor randevu açamaz (`Issue #3`) + **BR-01** | **`AC-08b`** → **`H7-B02`** *(olumsuz: 10 saat + onay pasif, B3 `2/1/1/4` ve 7 kayıt değişmez)* | `H3-04` / `#47` | `index.html`, `src/ui.js` (`ede2b2d`); `src/rules.js` değişmedi | `tests/browser_smoke.py` (`H7-B02`, `0b3d439`) + `tests/h6-regression.test.cjs` (`H6-R10`) | `hafta07/docs/04-kabul-kosullari.md`, `06-test-kaniti.md`, CI [Run #18 (`51062842648`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648) (`h6-browser-evidence`) | **Geçti** |
| **FR-01 / FR-02** Rol geçişinde durum ve açıklama temizliği | `H7-B03` *(durum değişimi)* · **`RSK-H7-02`** (`03-etki-ve-plan.md`) | `H3-04` / `#47` | `src/ui.js` (`renderSlots` `hidden = model.canBook`, metin temizleme, `state.selectedTime = null`; `ede2b2d`) | `tests/browser_smoke.py` (`H7-B03`, `0b3d439`) | `hafta07/docs/05-uygulama.md` (§3 rol geçişi kaydı), `06-test-kaniti.md` (Claude + Metin Windows Edge tekrarı), CI Run `#18` | **Geçti** |
| **FR-02** Resepsiyon akışının korunması | `H7-B04` *(Doktor → Resepsiyon: açıklama gizlenir, Kaan + `09:30` ile tek `R008`, B3 `3/1/1/5`)* | `H3-04` / `#47` | `index.html`, `src/ui.js` (`ede2b2d`) | `tests/browser_smoke.py` (`H7-B04`, `0b3d439`) + `H6-R10` | `hafta07/docs/04-kabul-kosullari.md`, `06-test-kaniti.md`, CI Run `#18` | **Geçti** |
| **FR-01 / AC-08b** Dar ekran (`390×844`) yatay taşmasız görünüm | `H7-B05` *(Selin Kaya: `09:30` Dolu, `11:00` Kapalı, `13:00` Uygun, `scrollWidth=390`)* · **`RSK-H7-01`** | `H3-04` / `#47` | `index.html` (`.slot-help`, `ede2b2d`), `src/ui.js` (`ede2b2d`) | `tests/browser_smoke.py` (`H7-B05`, `B09`, `0b3d439`) | `hafta07/docs/04-kabul-kosullari.md`, `06-test-kaniti.md`, CI Run `#18` (`h6-browser-evidence`) | **Geçti** |
| **H3–H6 Korunan Davranışlar** (`FR-01–FR-06`, `BR-01`, `ALT-01`, `ALT-02`, `H4-DK-01`) | Mevcut tüm H5/H6 kabul ve karar koşulları | Issue `#33`, `#42` *(koruma)* | `src/demo-data.js`, `src/repository.js`, `src/rules.js` *(değişmedi)*; `index.html`, `src/ui.js` | `tests/h5-*.test.cjs` (15), `tests/h6-*.test.cjs` (25) = **40/40** · `tests/browser_smoke.py` (`T01–T06`, `B07–B09`, `ALT02-A/B`) = **11/11** *(toplam 16/16)* | `hafta07/docs/06-test-kaniti.md` (`T02` Metin tekrarı dahil), `07-pr-ve-inceleme.md`, CI [Run #18 (`51062842648`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648) | **Geçti** |

---

## 3. Süreç, PR ve CI Bağlantıları

| Kayıt | Bağlantı / SHA | Rolü |
|---|---|---|
| H7 İş Kartı | [Issue #47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) | `H3-04` başlangıç tespiti ve izleme kartı *(bu kapanış PR'ı ile kapanacak)* |
| H7 Dalı Ara PR'ları | [PR #48](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/48) (`cd83b02`) · [PR #49](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/49) (`4c224a9`) | Plan/risk düzeltmesi (`5cfbf16`), uygulama kodu (`ede2b2d`) ve uygulama kaydı (`b9469b0`) |
| Ana H7 `main` Birleştirmesi | [PR #50](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/50) → `main` `45b393e` | Tüm H7 kodu, `H7-B01–B05` testleri ve `01–07` belgelerinin `main` birleştirmesi |
| PR ve `main` CI Koşuları | [Run #16 (`51061767312`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51061767312) · [Run #17 (`51062427581`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062427581) · **`main` [Run #18 (`51062842648`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648)** | Node 24 (`40/40`) ve Playwright Chromium (`16/16`) + `h6-browser-evidence` kanıt paketi — **Başarılı** |

---

## 4. Ölçülmemiş ve Kapsam Dışı Maddeler

| Kimlik | Konu | Durum | Not |
|---|---|---|---|
| **NFR-01, NFR-02, NFR-03** | Kullanılabilirlik, yanıt süresi (ekran kaydı), klavye / ekran okuyucu | **Ölçülmedi** | Otomatik tarayıcı testleri gerçek kullanıcı veya ekran okuyucu ölçümü yerine geçmez. |
| **Kişi başı gerçekleşen süre** | H7 gerçek harcanan dakika/saat | **Ölçülmedi** | `03-etki-ve-plan.md` değerleri tahmindir; ayrıntı `08-devretme.md` §3. |
| **H3-05, H3-06 ve S-01–S-04** | Resepsiyon iptal yetkisi, ortak sunucu/DB, paydaş soruları | **Açık / Kapsam dışı** | H7'de yetki ve veri modeli değiştirilmedi; ayrıntı `08-devretme.md` §4. |
