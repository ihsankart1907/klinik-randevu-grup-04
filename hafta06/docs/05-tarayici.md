# 6. hafta — Tarayıcı doğrulaması (`T01–T06`, `B07–B09`, `ALT02-A/B`)

Sürüm 0.2 · Tarih: 22.12.2026 (Türkiye saati, UTC+3) · Hazırlayan: Metin Efe Uğur (`metinefeugur7-wq`) · İnceleyen: Ramazan Berat Koç (`beratkoc33`) / İhsan Kart (`ihsankart1907`)

İş kartı: #42 · Dal: `test/h6-karar-tablosu` · Uygulama kodu: `main` `c100d1c` (dal ucu `98073d7` üzerinde `index.html` ve `src/` değişmemiştir)

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 1. Çalıştırma ortamı ve komut

| Alan | Kayıt |
|---|---|
| Test betiği | `tests/browser_smoke.py` |
| Hedef | `index.html` doğrudan `file://` protokolüyle (yerel HTTP sunucusu kullanılmadan) |
| Çalıştırma komutu | `python tests/browser_smoke.py --evidence-dir <dizin>` |
| İşletim sistemi | Windows (`Microsoft Windows NT 10.0.26300.0`) |
| Çalışma zamanı | Python `3.14.6` + `playwright` (senkron API) |
| Tarayıcı | Microsoft Edge `159.0.4402.72` (`msedge` kanalı, headless; CI/Linux ortamında Playwright Chromium ilk tercih olarak denenir) |
| Zaman | 22.12.2026, ~13:50 (Türkiye saati, UTC+3) |
| Kanıt çıkışı (`--evidence-dir`) | 6 PNG ekran görüntüsü (`T03`, `B07`, `B08`, `B09`, `ALT02-A`, `ALT02-B`) ve `summary.json` üretildi |
| Sonuç | **11/11 geçti, 0 kaldı**, 0 konsol/sayfa hatası |

> Not (v0.2 güncellemesi): İlk sürüm (`5f2770b` / `c1cb0db`) sonrasında Ramazan'ın geri bildirimi doğrultusunda `B07`, `B08` (açılışta saklama engeli), `B09` (`390×844` dar ekran), `ALT02-B` (yalnız iptal yazımında hata) tanımları ve CI uyumlu `--evidence-dir` bayrağı güncellenerek aynı ortamda yeniden yürütülmüştür.

## 2. Senaryo sonuçları

| Kimlik | Kapsam / Kontrol | Sonuç |
|---|---|---|
| `T01` | `#cancel-rules` kural kutusu görünür; `Bekliyor`, `Tamamlandı`, `İptal edildi`, `silinmez`, `Tamam`, `İptal` ifadeleri mevcut | Geçti |
| `T02` | `ALT-01` iptalden vazgeçme (`confirm` → İptal): `R001` `Bekliyor`, `09:00` `Dolu`, `info` bildirimi (`R001 iptal edilmedi`) | Geçti |
| `T03` | `AC-03` / `BR-01` onaylı iptal (`confirm` → Tamam): `R001` `İptal edildi` (silinmez), iptal düğmesi kalkar, `09:00` `Uygun` olur | Geçti |
| `T04` | `R003` (`Tamamlandı`) kaydında `İptal et` düğmesi yok, `11:00` `Kapalı` (devre dışı) | Geçti |
| `T05` | Hasta filtresi (`Kaan Demir`): yalnız `[R002, R004]` görünür; `R004` için iptal düğmesi yok, B3 günlük toplamlar kilitli | Geçti |
| `T06` | Oluştur (`09:30` → `R008`) → vazgeç → onayla zinciri; Resepsiyon günlük toplamları `2/1/1/4 → 3/1/1/5 → 3/1/1/5 → 2/1/2/5` | Geçti |
| `B07` | Klasik `<script src>` yükleme sırası (`demo-data → repository → rules → ui`), sayfa yenilemede kalıcılık (`R001` iptal + `R008` oluşturma), Resepsiyon/Doktor rol sınırları, Doktor `R002` tamamlama (`10:00` `Kapalı`) ve `#reset-data` vazgeç/onay akışı | Geçti |
| `B08` | Açılışta saklama engeli (`localStorage` açılışta `SecurityError` fırlatır): açılış uyarısı (`izin vermiyor`), `#storage-label` `"Yalnız bu oturumun belleği"`, oturum içi `R001` iptali çalışır ve yenilemede `Bekliyor` durumuna döner | Geçti |
| `B09` | `390×844` dar ekran: yatay taşma yok (`scrollWidth = 390 <= innerWidth`), temel denetimler görünür ve `R001` iptal akışı taşma olmadan çalışır | Geçti |
| `ALT02-A` | Açılışta bozuk `localStorage` verisi (`{bozuk-json-verisi`): güvenli tohum veriye dönüş (`R001` `Bekliyor`, Resepsiyon `2/1/1/4`), `"Önceki demo kaydı okunamadı"` uyarısı | Geçti |
| `ALT02-B` | Yalnız iptal yazımında hata (açılışta yerel kayıt çalışır, yalnızca `R001` iptali sırasında `localStorage.setItem` `QuotaExceededError` fırlatır): bellek içi iptal uygulanır, `info` uyarısı (`Kalıcı kayıt yapılamadı`) ve `"Yalnız bu oturumun belleği"` gösterilir; önceki kalıcı kopya korunur ve yenilemede `R001` `Bekliyor` döner | Geçti |

## 3. Ham çalıştırma çıktısı

```text
Target: file:///.../index.html
Browser: msedge (channel) 159.0.4402.72
Evidence dir: ...\h6_evidence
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
Summary: 11/11 passed, 0 failed
```

## 4. Sınırlar ve ölçülmemiş maddeler

- Bu kayıt Metin'in Windows bilgisayarındaki yerel çalıştırmadır; GitHub Actions (CI) tarayıcı koşusu henüz yürütülmemiştir (`Yürütülmedi`).
- Ekran görüntüsü kanıtları `--evidence-dir` verildiğinde yerel veya CI çıktısı olarak üretilir; depoya ikili PNG dosyası eklenmemiştir.
- `NFR-01` (kullanılabilirlik), `NFR-02` (yanıt süresi) ve `NFR-03` (klavye erişilebilirliği) bu betikle ölçülmemiştir (**Ölçülmedi**).
