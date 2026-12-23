# 8. Hafta — Paketten Tarayıcı Testi (`0.3.0-rc.1`)

- **Ekip:** Grup 04 — Metin Efe Uğur (`metinefeugur7-wq`), İhsan Kart (`ihsankart1907`), Ramazan Berat Koç (`beratkoc33`)
- **Hazırlayan:** Metin Efe Uğur (`metinefeugur7-wq`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / İhsan Kart (`ihsankart1907`)
- **Tarih / Saat:** `23.12.2026 ~21:01` (Türkiye saati, UTC+3)
- **Dal ve sınanan paket:** `release/h8-surum-adayi` · paket `aday-a.zip` (`0.3.0-rc.1`, SHA-256 `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f`, kaynak commit `fb3eae762adb7515e88ee093184845f011379754`)
- **Ortam:** Metin'in Windows bilgisayarı (`Microsoft Windows NT 10.0.26300.0`), `Python 3.14.6`, `Playwright` + Microsoft Edge `159.0.4402.78` (`msedge` kanalı, headless), `Node v24.19.0`
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

---

## 1. `tests/browser_smoke.py` `--app-dir` Güncellemesi

`tests/browser_smoke.py` betiğine `--app-dir` seçeneği eklendi:

- **Varsayılan:** Depo kökü (`REPO_ROOT`) — mevcut `python tests/browser_smoke.py` ve CI çağrıları bozulmadan çalışır.
- **`--app-dir <klasor>` verildiğinde:** `<klasor>/index.html` dosyasının varlığını denetler; dosya yoksa açık hata mesajı yazıp `2` çıkış koduyla sonlanır, varsa `INDEX_URL` hedefini o dizine (`file://.../index.html`) ayarlayarak 16 senaryonun tamamını paket klasöründe koşar (`summary.json` içine de bu hedef yazılır).
- `tests/browser_smoke.py` sürüm adayı tanımındaki (`surum-adayi.json`) uygulama dosyaları listesinde yer almadığı için paketin SHA-256 özeti (`05a62bde...`) değişmemiştir.

---

## 2. Çalıştırılan Komutlar ve Özet Sonuçlar

```powershell
python -B scripts/build_candidate.py extract ..\h8_out\aday-a.zip --target ..\h8_out\paket
python tests/browser_smoke.py
python tests/browser_smoke.py --app-dir ..\h8_out\paket --evidence-dir ..\h8_out\kanit-paket
python tests/browser_smoke.py --app-dir ..\h8_out
node --test tests/h5-smoke.test.cjs tests/h5-dk.test.cjs tests/h6-decision.test.cjs tests/h6-regression.test.cjs
```

| Deneme | Hedef | Sonuç | Çıkış Kodu |
|---|---|---|---|
| ZIP ayıklama (`extract`) | `..\h8_out\paket` (9 dosya) | **`PASS`** (`62728` bayt, `05a62bde...`) | `0` |
| Kaynak dizinde tarayıcı testi | `file:///.../h8/index.html` | **16/16 geçti, 0 kaldı** (`T01–T06`, `B07–B09`, `ALT02-A/B`, `H7-B01–B05`) | `0` |
| Ayıklanan ZIP paketinde tarayıcı testi (`--app-dir`) | `file:///.../h8_out/paket/index.html` | **16/16 geçti, 0 kaldı** (+ 9 PNG ve `summary.json` kanıtı üretildi) | `0` |
| Negatif `--app-dir` kontrolü (`index.html` yok) | `..\h8_out` | Beklenen hata: `ERROR \| --app-dir içinde index.html bulunamadı` | `2` |
| Node.js otomatik testleri | `tests/*.test.cjs` | **40/40 geçti, 0 kaldı** | `0` |

---

## 3. Ayıklanan Paketten Ham Tarayıcı Çıktısı (`--app-dir`)

```text
Target: file:///.../h8_out/paket/index.html
Browser: msedge (channel) 159.0.4402.78
Evidence dir: ...\h8_out\kanit-paket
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

Kaynak klasördeki (`file:///.../h8/index.html`) çalıştırma da aynı `16/16 passed, 0 failed` sonucunu vermiştir.

---

## 4. Metin'in Paketten Elle Denemesi (`H7-B03`)

- **Tarih / Saat:** `23.12.2026 ~21:13` (Türkiye saati, UTC+3)
- **Denenen dosya:** Ayıklanan paketteki `index.html` (`file://.../h8_out/paket/index.html`, paket SHA-256 `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f`)
- **Ortam:** Metin'in Windows bilgisayarında kendi tarayıcısı (elle tıklama)
- **Gözlenen adımlar ve sonuç:**
  1. Hasta rolünde `09:30` başlangıçta `"Uygun"` görünüyordu; `09:30` seçildi ancak onaylanmadı.
  2. Onaylanmadan **Doktor** rolüne geçildiğinde `09:30` hâlâ `"Uygun"` görünüyordu (onaysız seçim kayıt oluşturmadı).
  3. Tekrar **Hasta** rolüne geçilip randevu onaylandı.
  4. Ardından tekrar **Doktor** rolüne geçildiğinde `09:30` `"Dolu"` olarak göründü.
- **Not:** Açıklama metninin (`#doctor-slot-help`) görünürlüğü ve Doktor→Hasta dönüşünde yeniden seçim yapılmadan onay düğmesinin pasif kalması bu kısa elle denemede ayrı olarak not edilmemiştir; bu iki ayrıntı Bölüm 3'teki otomatik `H7-B03` paketten tarayıcı testinde (`16/16`) doğrulanmıştır.

---

## 5. Sınırlar

- Bu kayıt Metin'in Windows bilgisayarındaki yerel çalıştırmadır; GitHub Actions CI koşusu değildir.
- Ayıklanan geçici paket klasörü ve ekran görüntüleri depoya ikili dosya olarak eklenmemiştir.
- `NFR-01` (4 gerçek katılımcılı kullanılabilirlik), `NFR-02` (yanıt süresi) ve `NFR-03` (klavye / ekran okuyucu) bu adımla ölçülmemiştir (**Ölçülmedi**).
