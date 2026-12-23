# NFR-03 — Klavyeyle Dört İşlem (`0.3.0-rc.1`)

- **Hazırlayan:** Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026 21:00` (Türkiye saati)
- **Paket SHA-256:** `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f`
- **Kaynak sürümü:** `fb3eae762adb7515e88ee093184845f011379754`
- **Ortam:** Playwright ile otomatik Chromium `158.0.8127.107`, `1280×900`, Linux
- **Yardım beyanı:** Deneme, yapay zekâ asistanı tarafından otomatik olarak yürütülmüştür. İnsan katılımcı denemesi yapılmamıştır.

## 1. Sonuçlar

| İşlem | Klavyeyle tamamlandı mı? | İşlemden sonraki odak |
|---|---|---|
| Randevu oluşturma (`R008`, Selin Kaya, `09:00`) | Evet | Saat seçilince ve onaylanınca odak `body` öğesine düşmüştür. |
| İptalden vazgeçme (`R008`) | Evet (pencere yanıtı araçla verilmiştir) | Odak `İptal et` düğmesinde kalmış ve görünmüştür. |
| İptali onaylama (`R008`) | Evet (pencere yanıtı araçla verilmiştir) | Odak `body` öğesine düşmüştür. |
| Tamamlama (`R005`) | Evet | Odak `body` öğesine düşmüştür. |

## 2. Değerlendirme

Odaklanan öğenin her an görünür olması ölçütü bu denemede **sağlanmamıştır**. Saat seçimi, randevu onayı, iptal onayı ve tamamlama sonrasında görünür odak kaybolmuştur. Bir sonraki `Tab` tuşunda odak yeniden görünmüştür. Saat seçiminden onay düğmesine dokuz `Tab` basışıyla ulaşılmıştır.

## 3. Sınırlar ve açık iş

- Tarayıcının onay penceresi klavyeyle **sınanmamıştır**.
- Ekran okuyucu denemesi **yapılmamıştır**.
- Açık iş: Liste ve saatler yeniden çizildikten sonra odağın ilgili öğeye taşınması önerilmektedir. Aday sürümde kod değiştirilmemiştir.
