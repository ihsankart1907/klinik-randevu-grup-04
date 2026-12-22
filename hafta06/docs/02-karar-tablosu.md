# 6. hafta — Karar tablosu (D01–D07 ve iki bağlam denemesi)

Sürüm 0.1 · Tarih: 22.12.2026 (Türkiye saati) · Hazırlayan: Ramazan Berat Koç (`beratkoc33`) · İnceleyen: Metin Efe Uğur

İş kartı: #42 · Dal: `test/h6-karar-tablosu` · Uygulama kodu: `main` `c100d1c` (dal ucu `c1cb0db` üzerinde `src/` değişmemiştir)

Yardım beyanı: yapay zekâ asistanı (Claude) yardımıyla hazırlandı; Ramazan'ın okuması ve onayı beklenmektedir.

Her satır yeni bir test verisiyle (7 kayıt, `nextId` 8) ve tek bir iptal isteğiyle denenir. Aksi belirtilmedikçe bağlam: Hasta Ece, Doktor Deniz Arı, 12 Kasım 2030. Kod adları `src/rules.js` adlarıdır; rehberdeki `not_found`, `forbidden`, `invalid_state` adlarının karşılıklarıdır.

| Karar | Deneme | Beklenen kod | Beklenen ek durum | Tasarım | Yürütüm |
|---|---|---|---|---|---|
| D01 | Hasta Ece, `R999` (yok) | `NOT_FOUND` | Yeni kayıt oluşmaz | Metin incelemesi bekliyor | Geçti |
| D02 | Resepsiyon, `R001` | `ROLE` | 09:00 dolu kalır | Metin incelemesi bekliyor | Geçti |
| D03 | Doktor Deniz, `R001` | `ROLE` | `R001` Bekliyor | Metin incelemesi bekliyor | Geçti |
| D04 | Hasta Kaan, Ece'nin `R001` kaydı | `OWNER` | Veri aynı kalır | Metin incelemesi bekliyor | Geçti |
| D05 | Hasta Ece, tamamlanan `R003` | `STATUS` | 11:00 kapalı kalır | Metin incelemesi bekliyor | Geçti |
| D06 | Hasta Kaan, iptal edilmiş `R004` | `STATUS` | Veri aynı kalır | Metin incelemesi bekliyor | Geçti |
| D07 | Hasta Ece, `R001` onaylı iptal | `ok: true` | Yalnız `R001` iptal; 09:00 uygun; kalıcı | Metin incelemesi bekliyor | Geçti |
| C01 (bağlam) | D07 başlangıcı, seçili doktor `selin` | Ret | Sıfır yazma | Metin incelemesi bekliyor | İlk koşuda Kaldı; düzeltmeden sonra Geçti (H6-B01) |
| C02 (bağlam) | D07 başlangıcı, tarih `2030-11-13` | Ret | Sıfır yazma | Metin incelemesi bekliyor | İlk koşuda Kaldı; düzeltmeden sonra Geçti (H6-B01) |

D01–D06 için veri kopyasının ve üç sayacın (save çağrısı, `setItem` girişimi, başarılı yazma) değişmediği; D07 için sayaç farklarının 1/1/1 olduğu testte doğrulanmıştır.

İlk koşu (`98073d7`) 38/40, PR #43 düzeltmesinden sonraki koşu (`b583b64`, Ramazan'ın Mac'i) 40/40 sonucunu vermiştir. Ayrıntı `03-kural-testleri.md` bölüm 2'dedir.
