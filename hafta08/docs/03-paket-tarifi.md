# 8. Hafta — Paket Tarifi (`0.3.0-rc.1`)

- **Ekip:** Grup 04
- **Hazırlayan:** Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026`
- **Kaynak sürümü:** `fb3eae762adb7515e88ee093184845f011379754`
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlanmış ve yürütülmüştür.

## 1. Paket içeriği

| Dosya | Görevi | Kaynağı |
|---|---|---|
| `index.html` | Ekran, stil ve betik yükleme işlerini yürütür. | Kaynak sürümü |
| `src/demo-data.js` | Sentetik başlangıç verisini tutar. | Kaynak sürümü |
| `src/repository.js` | Veriye erişimi ve saklamayı sağlar. | Kaynak sürümü |
| `src/rules.js` | İş kurallarını uygular. | Kaynak sürümü |
| `src/ui.js` | Arayüzü ve doktor açıklamasını yönetir. | Kaynak sürümü |
| `LICENSE` | MIT lisansını bildirir. | Kaynak sürümü |
| `README.md` | Paketin açılışını ve sınırlarını anlatır. | `hafta08/config/PAKET_README.md` |
| `SURUM.json` | Aday adını, kaynak sürümünü ve dosya özetlerini taşır. | `hafta08/config/surum-adayi.json` |
| `SHA256SUMS.txt` | Diğer sekiz dosyanın SHA-256 özetlerini listeler. | Üretim aracı |

## 2. Üretim araçları

`scripts/build_candidate.py` ve `scripts/check_candidate.py` dosyaları, öğretmen deposundan (`pozelll/-klinik-randevu-ogretmen`, commit `7f5e3b9c316f19a12a4840f5ae946ed72ebc3943` geçmişindeki sürüm) değiştirilmeden alınmıştır.

## 3. Paketleme tercihleri

Arşivde `ZIP_STORED` yöntemi kullanılmakta, dosyalar ada göre sıralanmakta, zaman `1980-01-01 00:00:00` olarak ve dosya modu `100644` olarak sabitlenmektedir.

## 4. Eksik dosya denetimi

Uygulama dosyalarından biri eksik olduğunda `verify` komutunun paketi reddetmesi beklenmektedir. Bu denetim `H8-P04` (`src/rules.js` eksik kopya) kapsamında yürütülmüş ve [`05-butunluk-kontrolu.md`](05-butunluk-kontrolu.md) belgesinde kaydedilmiştir (**PASS**).

## 5. Satır sonu uyarısı

Özetler `LF` satır sonlu dosyalardan hesaplanmıştır. Windows üzerinde tekrar yapan kişinin depoyu `git clone -c core.autocrlf=false` komutuyla alması gerekmektedir.
