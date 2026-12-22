# 7. hafta — Değişiklik kartı (`H3-04`)

- **Ekip:** Grup 04 — Metin Efe Uğur (`metinefeugur7-wq`), İhsan Kart (`ihsankart1907`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `22.12.2026` (Türkiye saati, UTC+3)
- **Sürüm:** `0.1`
- **Hazırlayan:** Metin Efe Uğur (`metinefeugur7-wq`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / İhsan Kart (`ihsankart1907`)
- **İlgili GitHub Issue:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) (`https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47`)
- **Çalışma dalı:** `feat/h7-doktor-saat-aciklamasi`
- **Başlangıç sürümü (SHA):** `main` `157093f` (`157093f8fd164474d40965cfe64070df8c605248`, PR `#46` — H6 kapanış sürümü)
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

---

## 1. Değişiklik konusu ve başlangıç gözlemi (`main` `157093f`)

- **İş kalemi:** `H3-04` (`hafta-03/docs/03-product-backlog.md`, dayanak `G-07`, puan: `2` — 3. haftada ertelenen iş kalemi)
- **Doğrulanan gözlem (`22.12.2026 ~15:18 TR`, Windows, Microsoft Edge headless, `file://.../index.html`, `main` `157093f`; ayrıntı `hafta07/docs/01-baslangic.md`):**
  - **Doktor** rolüne geçildiğinde (Doktor Deniz Arı · 12 Kasım 2030), **B1 — Uygun saatler** panelinde saat ızgarasının (`#slots`) üstünde yalnızca renk/durum göstergesi (`Uygun`, `Dolu / kapalı`, `Seçili`) görünmektedir.
  - 7 adet `"Uygun"` saat düğmesi (`09:30`, `10:30`, `11:30`, `13:00`, `13:30`, `14:00`, `14:30`) pasif (`disabled`) durumdadır; ancak `"Uygun"` yazan bu saatlerin Doktor rolünde neden seçilemediğini açıklayan görünür bir metin **saatlerin üstünde yer almamaktadır**.
  - Mevcut açıklama yalnızca saatlerin altında (`#booking-summary`) ve ekran okuyucu etiketinde (`aria-label`) bulunmaktadır.

## 2. İzlenebilirlik bağlantıları

| Tür | Kimlik | Kaynak belge / bağlantı | Değişiklikle ilişkisi |
|---|---|---|---|
| GitHub Issue | `#47` | [Issue #47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) | H7 değişiklik isteği (`H3-04`) |
| Ürün iş listesi | `H3-04` | `hafta-03/docs/03-product-backlog.md` | Doktor rolünde "Uygun ama seçilemez" saatleri açıklamak (`G-07`) |
| Gereksinim | `FR-01` | `docs/03-gereksinimler.md` · [Issue #5](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/5) | Üç rol de 10 saati görür; yalnız Hasta ve Resepsiyon saat seçebilir |
| Gereksinim | `FR-02` | `docs/03-gereksinimler.md` · [Issue #3](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/3) | Doktor rolü randevu oluşturamaz (`BR-01` ve rol sınırı korunur) |
| Kabul koşulu | `AC-08b` | `docs/04-kabul-kriterleri.md` · kanıt `G-07` | Doktor rolünde bütün saat düğmeleri ve "Randevuyu onayla" pasiftir; doktor kayıt açamaz |
| H7 kabul koşulları | `H7-B01–B05` | `hafta07/docs/04-kabul-kosullari.md` (`fea6f16`) | `doctor-slot-help` öğesinin konumu, metni, rol geçişi ve dar ekran (`390×844`) doğrulaması |

## 3. Kapsam ve etki sınırı

- **Değişecek alan:** Yalnızca arayüz katmanı (`index.html` ve `src/ui.js`) — Doktor rolü seçiliyken saatlerin (`#slots`) üstünde (`#doctor-slot-help`), `"Uygun"` saatlerin neden seçilemediğini açıklayan görünür bilgi notu gösterilir; Hasta ve Resepsiyon rollerinde bu açıklama gizlenir ve mevcut akış bozulmaz.
- **Değişmeyecek alan:** `src/rules.js` iş kuralları (`FR-02`, `BR-01`, `AC-08b`), `src/repository.js` ve `src/demo-data.js` yetki/veri modeli değişmez; Doktor rolüne kayıt oluşturma yetkisi verilmez.
- **Doğrulama:** Mevcut `node --test tests/*.test.cjs` (40 test) ve `tests/browser_smoke.py` tarayıcı testleri (`H7-B01–B05` ek kontrolleriyle) kod değişikliği sonrası yürütülecektir (**Yürütülmedi**). `NFR-01–03` bu değişiklikle ölçülmüş sayılmaz (**Ölçülmedi**).
