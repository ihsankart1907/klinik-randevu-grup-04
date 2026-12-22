# 7. Hafta — Uygulama Kaydı (`H7` / `H3-04`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `22.12.2026` (Türkiye saati, UTC+3)
- **Sürüm:** `1.0`
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / Metin Efe Uğur (`metinefeugur7-wq`)
- **İlgili İş Kartı:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) (`H3-04`)
- **Çalışma Dalı:** `feat/h7-doktor-saat-aciklamasi` · **Başlangıç Sürümü:** `main` `157093f`
- **Uygulama Commit'i:** `ede2b2d` (`ede2b2d683d32bc8e548a1764480c5a5cfc9f1f4`) · **PR `#48` Birleştirmesi:** `cd83b02` (`22.12.2026 15:42`)
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Uygulama Özeti ve Ön Koşul Uyumu

Kod değişikliğine, Ramazan Berat Koç'un `hafta07/docs/04-kabul-kosullari.md` (`fea6f16`, `H7-B01–B05`) dosyasını dala eklemesinden ve PR `#48` düzeltmelerinin (`5cfbf16`) uygulanmasından sonra başlanmıştır. Uygulama tek bir odaklanmış commit (`ede2b2d`) ile yalnızca arayüz katmanında yapılmış, [PR #48](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/48) üzerinde Ramazan'ın bağımsız incelemesi ve onayıyla `feat/h7-doktor-saat-aciklamasi` dalına birleştirilmiştir (`cd83b02`).

---

## 2. Değişen ve Değişmeyen Dosyalar (`ede2b2d`)

| Dosya | Değişiklik (`git show --stat ede2b2d`) | Açıklama |
|---|---|---|
| `index.html` | `+2 / -2` (2 tek satır güncelleme) | `<style>` içine `.slot-help` kuralı (mevcut `info` paleti, `390×844` dar ekranda yatay taşmasız blok kutu) ve B1 panelinde `.legend` ile `#slots` arasına `<p class="slot-help" id="doctor-slot-help" hidden></p>` öğesi eklendi. |
| `src/ui.js` | `+13` satır | `DOCTOR_SLOT_HELP_TEXT` sabiti (`“Uygun” saat boştur. Doktor rolünde saat seçemez ve randevu açamazsınız.`) eklendi. `renderSlots(model)` içinde `#doctor-slot-help` öğesinin görünürlüğü (`hidden = model.canBook`) ve metni (`model.canBook ? '' : DOCTOR_SLOT_HELP_TEXT`) doğrudan `service.view(state).canBook` bilgisinden sürüldü; Doktor rolünde `#slots` öğesine `aria-describedby="doctor-slot-help"` atanıp diğer rollerde kaldırıldı. |

**Değişmeyen dosyalar ve korunan sınırlar:**

- `src/demo-data.js`, `src/repository.js` ve `src/rules.js` dosyalarına dokunulmamıştır (`FR-01`, `FR-02`, `BR-01`, `AC-08b` ve `cancelEligibility` kuralları aynen korunmuştur).
- Doktor rolünde bütün saat düğmeleri ve `#book-appointment` düğmesi pasif (`disabled`) kalmaya devam eder.
- `.github/workflows/ci.yml` değiştirilmemiştir.

---

## 3. Bir Rol Geçişi Kaydı (`Hasta → Doktor → Hasta → Resepsiyon`)

- **Sınanan sürüm:** `081ede8` (`feat/h7-doktor-saat-aciklamasi`, uygulama `ede2b2d` + PR `#48` `cd83b02` + `H7-B01–B05` testleri `0b3d439`)
- **Tarih ve ortam:** `22.12.2026 15:47` (Türkiye saati) · İhsan adına Linux çalışma alanı, `file://.../index.html`, Playwright Chromium `159.0.8154.6`, görünüm `1280×900`, başlangıç verisi (Doktor Deniz Arı · 12 Kasım 2030, `R001–R007`)

| Adım | Eylem / Rol | `#doctor-slot-help` Görünür mü? (`hidden`) | `#doctor-slot-help` Metni | `#slots` `aria-describedby` | `09:30` Düğmesi | `#book-appointment` |
|---|---|---|---|---|---|---|
| 1 | Başlangıç (`Hasta`, Ece) | Hayır (`hidden=true`) | `""` (boş) | *(yok)* | `Uygun`, etkin, `aria-pressed="false"` | Pasif |
| 2 | `Hasta` — `09:30` seçildi | Hayır (`hidden=true`) | `""` (boş) | *(yok)* | `Seçili`, etkin, `aria-pressed="true"` | **Etkin** |
| 3 | **`Doktor`** rolüne geçildi | **Evet (`hidden=false`)** | `“Uygun” saat boştur. Doktor rolünde saat seçemez ve randevu açamazsınız.` | `doctor-slot-help` | `Uygun`, **pasif**, `aria-pressed="false"` | **Pasif** |
| 4 | Yeniden **`Hasta`** rolüne dönüldü | Hayır (`hidden=true`) | `""` (temizlendi) | *(kaldırıldı)* | `Uygun`, etkin, `aria-pressed="false"` *(eski seçim temiz)* | **Pasif** |
| 5 | **`Resepsiyon`** rolüne geçildi | Hayır (`hidden=true`) | `""` (boş) | *(yok)* | `Uygun`, etkin, `aria-pressed="false"` | Pasif |

**Gözlem özeti:** `H7-B03` riskinde (`RSK-H7-02`) izlenen eski metin/seçim kalması oluşmamıştır. `#doctor-slot-help` yalnızca Doktor rolünde `#slots` üstünde görünür olmuş, Hasta ve Resepsiyon rollerine geçilince gizlenip metni temizlenmiş, önceki `09:30` seçimi sıfırlanmış ve `#book-appointment` pasif kalmıştır.

---

## 4. Doğrulama Özeti ve Kısıtlar

- `node --test tests/*.test.cjs`: **40/40 geçti** (`0` başarısız, `418.4 ms`).
- `python3 tests/browser_smoke.py`: **16/16 geçti** (`T01–T06`, `B07–B09`, `ALT02-A/B`, `H7-B01–B05`; ayrıntılı kanıt `hafta07/docs/06-test-kaniti.md`).
- **Kısıtlar:** Bu kayıt otomatik tarayıcı (Playwright Chromium) doğrulamasına dayanır; elle kullanıcı veya ekran okuyucu denemesi yerine geçmez. `NFR-01`, `NFR-02` ve `NFR-03` **Ölçülmedi** durumundadır. `08-devretme.md` ve `09-izlenebilirlik.md` `main` birleştirmesi ve son testlerden sonra tamamlanacaktır.
