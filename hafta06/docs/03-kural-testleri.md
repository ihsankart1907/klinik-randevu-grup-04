# 6. hafta — Kural testleri

Sürüm 0.1 · Tarih: 22.12.2026 (Türkiye saati) · Hazırlayan: Ramazan Berat Koç (`beratkoc33`) · İnceleyen: Metin Efe Uğur

İş kartı: #42 · Dal: `test/h6-karar-tablosu` · Uygulama kodu: `main` `c100d1c` (dal ucu `c1cb0db` üzerinde `src/` değişmemiştir)

Yardım beyanı: yapay zekâ asistanı (Claude) yardımıyla hazırlandı; Ramazan okudu ve onayladı.

## 1. Çalıştırma

| Alan | Kayıt |
|---|---|
| Komut | `node --test --test-reporter=tap tests/*.test.cjs` |
| Ortam | Claude'un Linux çalışma alanı, Node `v22.23.5` |
| Zaman | 22.12.2026, yaklaşık 13:45 (Türkiye saati) |
| Test dosyaları | `tests/h6-decision.test.cjs`, `tests/h6-helpers.cjs` (40 testlik toplam `tests/*.test.cjs` koşusudur) |
| Tüm testler | 40 (H5: 15, H6: 25); geçen 38, kalan 2, atlanan 0 |
| Tekrar (Ramazan'ın kendi Mac'i) | 22.12.2026, yaklaşık 13:49 (Türkiye saati) · commit `98073d7` · macOS Terminal · Node `v22.13.1` · 40 testten 38 geçti, 2 kaldı (`H6-C01`, `H6-C02`, `true !== false`), atlanan 0 · ekran görüntüleri Ramazan'dadır |

## 2. Bulgu H6-B01 (düzeltildi)

- **Beklenen:** Seçili doktor veya tarih kayda ait değilken `service.cancel` isteği reddeder ve veri yazmaz (rehber, sayfa 16).
- **Gözlenen:** C01 ve C02'de `ok` değeri `true` döndü (beklenen `false`).
- **Neden:** `src/rules.js` içindeki `cancelEligibility` rolü, sahipliği ve durumu denetler; `c.doctorId` ile `c.date` değerlerini denetlemez.
- **Etki:** Arayüz yalnız seçili doktor ve günün kayıtlarını listelediği için ekrandan tetiklenmesi beklenmez (bu ayrıca denenmedi); servis doğrudan çağrıldığında kayıt iptal edilir.
- **Önerilen düzeltme:** `cancelEligibility` içinde kaydın doktoru ve tarihi bağlamla karşılaştırılmalıdır. Dönecek kod ekipçe belirlenecektir.
- **Sorumlu:** İhsan Kart (`src/rules.js`).
- **Düzeltme:** İhsan, `cancelEligibility` içine doktor ve tarih denetimini eklemiştir (`83a9eae`, PR #43, birleşme `b583b64`). Ret kodu `SCOPE` olmuştur.
- **Tekrar sonucu:** 22.12.2026 yaklaşık 13:58 (Türkiye saati), Ramazan'ın Mac'i, macOS Terminal, commit `b583b64`, `node --test tests/*.test.cjs`: 40 testten 40 geçti, 0 kaldı, 0 atlandı (`H6-C01` ve `H6-C02` dahil). Ekran görüntüsü Ramazan'dadır. Claude'un çalışma alanında da aynı sonuç alınmıştır. Bölüm 1 ve 3, düzeltmeden önceki ilk koşuyu göstermektedir.

## 3. Çıktı (yalnız H6 karar satırları ve özet)

```text
ok 16 - H6-D01 | Olmayan kayıt (R999) reddedilir
ok 17 - H6-D02 | Resepsiyon iptal edemez
ok 18 - H6-D03 | Doktor iptal edemez
ok 19 - H6-D04 | Kaan, Ece kaydını iptal edemez
ok 20 - H6-D05 | Tamamlanan R003 iptal edilemez
ok 21 - H6-D06 | İptal edilmiş R004 yeniden iptal edilemez
ok 22 - H6-D07 | Ece onaylı iptalde yalnız R001 değişir
not ok 23 - H6-C01 | Seçili doktor Selin iken Deniz kaydı iptal edilmez
not ok 24 - H6-C02 | Seçili tarih 13 Kasım iken 12 Kasım kaydı iptal edilmez
# tests 40
# pass 38
# fail 2
# skipped 0
```
