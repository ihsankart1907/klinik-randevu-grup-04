# 6. hafta — Bütünleşme ve regresyon

Sürüm 0.1 · Tarih: 22.12.2026 (Türkiye saati) · Hazırlayan: Ramazan Berat Koç (`beratkoc33`) · İnceleyen: Metin Efe Uğur

İş kartı: #42 · Dal: `test/h6-karar-tablosu` · Uygulama kodu: `main` `c100d1c` (dal ucu `c1cb0db` üzerinde `src/` değişmemiştir)

Yardım beyanı: yapay zekâ asistanı (Claude) yardımıyla hazırlandı; Ramazan'ın okuması ve onayı beklenmektedir.

## 1. Üç işlem aynı veriyi kullanıyor (I01)

| Adım | İşlem | Günlük B/T/İ/Toplam | Tüm depo | Sonuç |
|---|---|---|---|---|
| Başlangıç | Ece / Deniz Arı / 12 Kasım | 2/1/1/4 | 7 kayıt, `nextId` 8 | Geçti |
| İptal | Ece `R001` iptal eder | 1/1/2/4 | 7 kayıt, `nextId` 8 | Geçti |
| Oluşturma | Ece 09:00'a `R008` açar | 2/1/2/5 | 8 kayıt, `nextId` 9 | Geçti |
| Tamamlama | Doktor `R002` kaydını tamamlar | 1/2/2/5 | 8 kayıt, `nextId` 9 | Geçti |

Son durumda 09:00 `R008` ile, 10:00 tamamlanan `R002` ile doludur. Bu dizi H3-T06'daki 09:30 akışından ayrıdır.

## 2. Regresyon R01–R15

| Kimlik | Konu | Sonuç |
|---|---|---|
| R01–R03 | Yenileme sonrası eşitlik, bozuk JSON, geçersiz şema | 3/3 Geçti |
| R04–R05 | Açılışta BR-01 çakışması, olmayan kaydı güncelleme | 2/2 Geçti |
| R06–R07 | Yazma hatasında eski kalıcı kopya, saklama yokken oturum | 2/2 Geçti |
| R08–R09 | Hasta görünümünde toplam gizli, sabit toplam | 2/2 Geçti |
| R10–R12 | Kayıt yetkisi, tamamlama reddi, geçersiz saat/hasta | 3/3 Geçti |
| R13–R15 | 1000 kayıt sınırı, saatin açılmaması, sıfırlama | 3/3 Geçti |

Sınırlar:
- R04'te çakışmalı kayıt depo katmanında (`validateData`) elenir; servisteki sıfırlama dalı bu testle ayrıca çalıştırılmış sayılmaz.
- R14'te normal depo çakışmaya izin vermediği için sahte depo kullanılmıştır.

Ortam ve komut `03-kural-testleri.md` bölüm 1 ile aynıdır. Bu sonuçlar yerel sonuçtur; GitHub Actions koşusu değildir.
