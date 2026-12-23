# 8. Hafta — Tekrarlanabilir Üretim (`0.3.0-rc.1`)

- **Ekip:** Grup 04
- **Hazırlayan:** Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026 20:53` (Türkiye saati)
- **Kaynak sürümü:** `fb3eae762adb7515e88ee093184845f011379754`
- **Ortam:** Linux `6.18.44` (yapay zekâ asistanının çalışma ortamı), Python `3.13.18`
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlanmış ve yürütülmüştür.

## 1. Komutlar

```bash
python3 -B scripts/build_candidate.py build --output ciktilar/aday-a.zip
python3 -B scripts/build_candidate.py build --output ciktilar/aday-b.zip
sha256sum ciktilar/aday-a.zip ciktilar/aday-b.zip
cmp ciktilar/aday-a.zip ciktilar/aday-b.zip
echo $?
```

## 2. Sonuçlar

| Dosya | Boyut (bayt) | SHA-256 |
|---|---|---|
| `aday-a.zip` | 62728 | `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` |
| `aday-b.zip` | 62728 | `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` |

`cmp` komutu `0` çıkış kodunu vermiştir. İki paketin baytları eşittir.

## 3. Metin tekrarı (Windows)

- **Tarih / Saat:** `23.12.2026 ~21:00` (Türkiye saati, UTC+3)
- **Yürütülen dal ve taban commit:** `release/h8-surum-adayi` (`4a4531a`, kaynak sürümü `fb3eae762adb7515e88ee093184845f011379754`)
- **Ortam:** Metin Efe Uğur'un Windows bilgisayarı (`Microsoft Windows NT 10.0.26300.0`), `Python 3.14.6`
- **Alma ve üretim komutları:**

```powershell
git clone -c core.autocrlf=false -b release/h8-surum-adayi https://github.com/metinefeugur7-wq/klinik-randevu-grup-04 h8
python -B scripts/build_candidate.py build --output ..\h8_out\aday-a.zip
python -B scripts/build_candidate.py build --output ..\h8_out\aday-b.zip
Get-FileHash ..\h8_out\aday-a.zip, ..\h8_out\aday-b.zip -Algorithm SHA256
```

| Dosya | Boyut (bayt) | SHA-256 | Ramazan (Linux) ile eşleşme |
|---|---|---|---|
| `aday-a.zip` | 62728 | `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` | **Birebir aynı** |
| `aday-b.zip` | 62728 | `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` | **Birebir aynı** |

İki paketin ham bayt karşılaştırması (`bytes_equal: True`) eşittir ve Windows üzerinde `core.autocrlf=false` ile üretilen özet, Ramazan'ın Linux ortamındaki özetiyle birebir örtüşmüştür.

Yardım beyanı (Metin tekrarı): yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 4. Sınırlar

Metin'in bağımsız Windows tekrarı tamamlanmıştır; iki farklı işletim sisteminde aynı özet elde edilmiştir. Eşit özet, insan onayı veya dijital imza anlamına gelmemektedir.
