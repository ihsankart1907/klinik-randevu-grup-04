# 7. Hafta — Test Kanıtı (`H7-B01–B05`)

- **Ekip:** Grup 04 · **Hazırlayan:** Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `22.12.2026 15:43` (Türkiye saati) · **İş kartı:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47)
- **Sınanan sürüm:** `0b3d4393fac1f4c0f2521ea1797b80e6d39a25ff` (`feat/h7-doktor-saat-aciklamasi`; uygulama kodu `ede2b2d`, PR `#48` birleşmesi `cd83b02`)
- **Yürütme ortamı:** Yapay zekâ asistanının (Claude) Linux çalışma alanı; Node `v22.23.5`, Python `3.13.18`, Playwright `1.63.0`, Chromium `158.0.8127.107`
- **Yardım beyanı:** Senaryolar, yürütme ve bu kayıt yapay zekâ asistanı yardımıyla hazırlanmıştır.

## Komutlar

```
node --test tests/*.test.cjs
python3 tests/browser_smoke.py
```

## Yerel Node sonucu

```
# tests 40
# pass 40
# fail 0
# skipped 0
```

## Yerel tarayıcı çıktısı

```
Target: file://…/index.html
Browser: chromium (bundled) 158.0.8127.107
PASS | T01     | #cancel-rules kutusu görünür ve tüm kural/onay metinlerini içeriyor
PASS | T02     | R001 vazgeçme sonrası Bekliyor, 09:00 Dolu ve info bildirimi doğrulandı
PASS | T03     | R001 İptal edildi (silinmedi), düğme kalktı ve 09:00 Uygun oldu
PASS | T04     | R003 Tamamlandı: İptal et düğmesi yok, 11:00 Kapalı (devre dışı)
PASS | T05     | Kaan yalnızca [R002, R004] görür; R004 iptal düğmesi yok ve B3 kilitli
PASS | T06     | Toplam zinciri 2/1/1/4 -> 3/1/1/5 -> 3/1/1/5 -> 2/1/2/5 doğrulandı
PASS | B07     | Script sırası, yenileme kalıcılığı, Doktor tamamlama ve sıfırlama doğrulandı
PASS | B08     | Açılışta saklama engeli: bellek uyarısı, oturum içi iptal ve yenilemede dönüş doğrulandı
PASS | B09     | 390x844 dar ekranda yatay taşma yok (scrollWidth=390), kontroller görünür ve iptal akışı çalıştı
PASS | ALT02-A | Bozuk JSON güvenli biçimde tohum verilere (2/1/1/4) döndü ve uyarı verdi
PASS | ALT02-B | Yalnız iptal yazımında hata: bellek içi iptal + uyarı + önceki kalıcı kopya korundu
PASS | H7-B01  | Açıklama saatlerden önce görünür; 09:30 Uygun ve seçime kapalı
PASS | H7-B02  | On saat ve onay düğmesi pasif; B3 2/1/1/4 kaldı, yeni kayıt yok
PASS | H7-B03  | Hasta -> Doktor -> Hasta: açıklama yalnız Doktorda; eski seçim temizlendi, onay pasif
PASS | H7-B04  | Seçimde kayıt yok; onayla Kaan için tek R008 oluştu, B3 3/1/1/5
PASS | H7-B05  | 390x844 taşma yok (scrollWidth=390); Selin Kaya: 09:30 Dolu, 11:00 Kapalı, 13:00 Uygun
Summary: 16/16 passed, 0 failed
```

## Değerlendirme

`H7-B01–B05` senaryolarının beşi de geçmiştir. Mevcut `11` tarayıcı senaryosu ile `40` Node testi korunmuştur. Bu yürütmede düzeltme gerektiren bir hata görülmemiştir. Denemeler otomatik tarayıcı ile yapılmıştır; elle yapılan bir kullanıcı denemesi veya ekran okuyucu denemesi yerine geçmez.

## Metin'in bağımsız tekrarı (`H7-B03`, `T02` ve tam paket)

- **Tarih / Saat:** `22.12.2026 ~15:46` (Türkiye saati, UTC+3)
- **Sınanan sürüm (SHA):** `081ede8` (`081ede8418bac5a176286f15bf84a242e2666a6a`, `feat/h7-doktor-saat-aciklamasi`)
- **Ortam:** Metin Efe Uğur'un Windows bilgisayarı (`Microsoft Windows NT 10.0.26300.0`), Node `v24.19.0`, Python `3.14.6`, Playwright + Microsoft Edge `159.0.4402.72` (headless), `file://.../index.html`
- **Komutlar ve sonuçlar:**
  - `node --test tests/*.test.cjs` → **40/40 geçti, 0 kaldı, 0 atlandı**.
  - `python tests/browser_smoke.py --evidence-dir ...` → **16/16 geçti, 0 kaldı**, 0 konsol/sayfa hatası (9 PNG ekran görüntüsü + `summary.json` üretildi).
  - **`H7-B03` (rol geçişi tekrarı):** Hasta rolünde `09:30` seçildi → Doktor rolüne geçilince `#doctor-slot-help` saat ızgarasının üstünde göründü → Hasta rolüne dönülünce açıklama gizlendi, eski seçim temizlendi ve onay düğmesi pasif kaldı (**Geçti**).
  - **`T02` (iptalden vazgeçme tekrarı):** `R001` iptal onay penceresinde vazgeçildi → `R001` `Bekliyor` kaldı, `09:00` `Dolu` kaldı ve `info` vazgeçme bildirimi doğrulandı (**Geçti**).
- **Yardım beyanı (Metin tekrar bölümü):** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## Açık kalanlar

- GitHub Actions sonucu: **Tamamlandı** — [PR #50](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/50) CI koşusu ([Run 51062427581](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062427581)) ve `main` (`45b393e`) birleşme sonrası CI koşusu ([Run 51062842648](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51062842648)) **Başarılı** (`Node.js 24` 40/40 + `Chromium` 16/16 ve kanıt çıktıları üretildi).
- Metin'in `H7-B03` rol geçişleri ve `T02` tekrarı: **Tamamlandı** (`22.12.2026 ~15:46 TR`, `081ede8`, Windows Edge `159.0.4402.72`, `16/16` tarayıcı + `40/40` Node geçti).
- `NFR-01–03`: **Ölçülmedi**.
