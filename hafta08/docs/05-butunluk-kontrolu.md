# 8. Hafta — Bütünlük Kontrolü (`0.3.0-rc.1`)

- **Ekip:** Grup 04 — Metin Efe Uğur (`metinefeugur7-wq`), İhsan Kart (`ihsankart1907`), Ramazan Berat Koç (`beratkoc33`)
- **Hazırlayan:** Metin Efe Uğur (`metinefeugur7-wq`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / İhsan Kart (`ihsankart1907`)
- **Tarih / Saat:** `23.12.2026 ~21:00` (Türkiye saati, UTC+3; `check_candidate.py` UTC zaman damgası: `2026-12-23T18:00:15.710132+00:00`)
- **Dal ve taban commit:** `release/h8-surum-adayi` (`4a4531a`; kaynak sürümü `fb3eae762adb7515e88ee093184845f011379754`)
- **Ortam:** Metin'in Windows bilgisayarı (`Microsoft Windows NT 10.0.26300.0`), `Python 3.14.6` (`git clone -c core.autocrlf=false`)
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

---

## 1. Çalıştırılan Komutlar

```powershell
python -B scripts/build_candidate.py verify ..\h8_out\aday-a.zip
python -B scripts/check_candidate.py
```

---

## 2. `build_candidate.py verify` Sonucu

| Alan | Gerçek Çıktı |
|---|---|
| Durum | **`PASS`** |
| Aday sürüm | `0.3.0-rc.1` |
| Kaynak commit | `fb3eae762adb7515e88ee093184845f011379754` |
| SHA-256 | `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` |
| Boyut (bayt) | `62728` |
| Dosya sayısı | `9` (`LICENSE`, `README.md`, `SHA256SUMS.txt`, `SURUM.json`, `index.html`, `src/demo-data.js`, `src/repository.js`, `src/rules.js`, `src/ui.js`) |

---

## 3. `check_candidate.py` Sonuçları (`H8-P01–H8-P08`)

Gerçek üretim ve geçici kopyalar üzerinde kontrollü bozulma denemelerinin **8/8'i geçmiştir** (dağıtım dosyası değiştirilmemiştir):

| Kimlik | Kontrol Konusu | Sonuç | Gözlenen Çıktı / Ret Mesajı |
|---|---|---|---|
| `H8-P01` | İki ayrı üretimin bayt ve özet eşitliği | **PASS** | `twoBuildsSameBytes: true`; her iki SHA-256: `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` |
| `H8-P02` | Paket manifesti ve dosya sayısı | **PASS** | `verifiedManifest: true`, `fileCount: 9`, `sourceCommit: fb3eae762adb7515e88ee093184845f011379754` |
| `H8-P03` | Değiştirilmiş uygulama dosyası (`src/ui.js`) reddi | **PASS** | `Dosya içeriği veya özeti uyuşmuyor: src/ui.js` |
| `H8-P04` | Eksik uygulama dosyası (`src/rules.js`) reddi | **PASS** | `Paket dosya listesi eksik, fazla veya tekrarlı.` |
| `H8-P05` | Fazladan dosya (`beklenmeyen.txt`) reddi | **PASS** | `Paket dosya listesi eksik, fazla veya tekrarlı.` |
| `H8-P06` | `src/ui.js` + `SHA256SUMS.txt` birlikte bozulmuş (kendi içinde tutarlı) paket reddi | **PASS** | `Dosya içeriği veya özeti uyuşmuyor: src/ui.js` |
| `H8-P07` | Kaynak kopyasında `src/ui.js` bozuksa üretim reddi (çıktı ZIP yazılmaz) | **PASS** | `Kaynak dosya aday tanımıyla uyuşmuyor: src/ui.js` (`must-not-exist.zip` oluşmadı) |
| `H8-P08` | Temiz klasöre ayıklama (9 dosya) ve `index.html` `<script src>` sırası | **PASS** | `extractionComplete: true`, sırayla `src/demo-data.js`, `src/repository.js`, `src/rules.js`, `src/ui.js` |

---

## 4. Kapsam ve Sınırlar

- Bu kayıt yalnızca içerik ve üretim bütünlüğü doğrulamasıdır (`SHA-256` kontrolü).
- Dijital imza, bağımsız kod/belge incelemesi veya kullanıcı kabulü (`NFR-01` — **Ölçülmedi**) yerine geçmez.
