# 8. Hafta — Sürüm Adayı Kaydı (`0.3.0-rc.1`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Sürüm:** `0.1` (sürüm adayı dalı açıldı; paketleme ve temiz kurulum doğrulamaları bekleniyor)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Metin Efe Uğur (`metinefeugur7-wq`) / Ramazan Berat Koç (`beratkoc33`)
- **Aday Adı:** `0.3.0-rc.1`
- **Çalışma Dalı:** `release/h8-surum-adayi`
- **Taban `main` Sürümü (SHA):** `fb3eae7` (`fb3eae762adb7515e88ee093184845f011379754` — [PR #51](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/51), H7 kapanış sürümü, [Issue #47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) kapandı)
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Sürüm Adayı Kimliği ve Tabanı

| Alan | Değer |
|---|---|
| Sürüm adayı | **`0.3.0-rc.1`** |
| Dal | `release/h8-surum-adayi` |
| Taban `main` commit SHA (tam) | `fb3eae762adb7515e88ee093184845f011379754` |
| Taban `main` commit SHA (kısa) | `fb3eae7` |
| Taban kaynak birleştirmeleri | H7 ana kodu [PR #50](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/50) (`45b393e`), H7 kapanış belgeleri [PR #52](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/52) (`9b181c7`) ve [PR #51](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/51) (`fb3eae7`) |
| Paket kullanım kılavuzu | [`hafta08/config/PAKET_README.md`](../config/PAKET_README.md) |
| PR durumu | Henüz `main` hedefli PR açılmadı (ekip paketleme ve kurulum doğrulamaları sonrası açılacak) |

---

## 2. H7 Test ve CI Kanıt Bağlantıları (Taban Sürüm Dayanağı)

`0.3.0-rc.1` adayının tabanı olan `fb3eae7` sürümü, H7 kapsamında doğrulanmış ve yeşil CI'dan geçmiş son `main` sürümüdür:

| Kaynak | Bağlantı | Özet Sonuç |
|---|---|---|
| H7 Test Kanıtı Belgesi | [`hafta07/docs/06-test-kaniti.md`](../../hafta07/docs/06-test-kaniti.md) | `node --test tests/*.test.cjs`: **40/40 geçti** · `python3 tests/browser_smoke.py`: **16/16 geçti** (`T01–T06`, `B07–B09`, `ALT02-A/B`, `H7-B01–B05`; Claude Linux Chromium + Metin Windows Edge `159.0.4402.72` bağımsız tekrarı) |
| H7 Kabul Koşulları | [`hafta07/docs/04-kabul-kosullari.md`](../../hafta07/docs/04-kabul-kosullari.md) | `H7-B01–B05` **5/5 geçti** (`#doctor-slot-help` konumu, metni, `AC-08b`, rol geçişi, `390×844` dar ekran) |
| H7 Devretme ve İzlenebilirlik | [`hafta07/docs/08-devretme.md`](../../hafta07/docs/08-devretme.md) · [`09-izlenebilirlik.md`](../../hafta07/docs/09-izlenebilirlik.md) | `FR-02 → AC-08b → H3-04 → ede2b2d → H7-B02 → kanıt yolu` doğrulandı; `45b393e` üzerinde yerel **40/40 + 16/16** |
| H7 Ana Birleştirme CI (`45b393e`) | [GitHub Actions Run #18 (`51062842648`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648) | Node 24 (`40/40`) ve Chromium (`16/16`) **Başarılı**; kanıt paketi `h6-browser-evidence` |
| Son `main` CI (`fb3eae762adb7515e88ee093184845f011379754`) | [GitHub Actions Run #22 (`51066234138`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51066234138) | Node 24 (`40/40`) ve Chromium (`16/16`) **Başarılı** |

---

## 3. Aday Kapsamı ve Kalan H8 Adımları

- **Adaya dahil paket dosyaları:** `index.html`, `src/demo-data.js`, `src/repository.js`, `src/rules.js`, `src/ui.js`, `LICENSE`, `README.md` (`hafta08/config/PAKET_README.md` kaynağından), `SURUM.json`, `SHA256SUMS.txt`.
- **Kod ve yetki sınırı:** Bu adımda uygulama kodunda (`index.html`, `src/*`) herhangi bir değişiklik yapılmamıştır; yalnızca `release/h8-surum-adayi` dalı, `PAKET_README.md` ve bu sürüm adayı kaydı oluşturulmuştur.
- **Henüz yürütülmeyen H8 adımları:** ZIP paketinin oluşturulması, temiz klasörde kurulum/açılış denemesi, SHA-256 doğrulaması, sürüm notu ve `main` PR/etiketleme adımları **Yürütülmedi**.
- **Ölçülmemiş hedefler:** `NFR-01`, `NFR-02` ve `NFR-03` **Ölçülmedi** durumundadır.
