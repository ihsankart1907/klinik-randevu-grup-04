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

## 3. Sınırlar

Metin'in bağımsız tekrarı henüz **yürütülmemiştir**. Eşit özet, insan onayı veya dijital imza anlamına gelmemektedir.
