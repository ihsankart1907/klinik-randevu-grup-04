# H9 - Grubun çalışma kaydı

| Alan | Kayıt |
|---|---|
| Grup, üyeler, görev sorumlusu | Grup 04: İhsan Kart, Metin Efe Uğur, Ramazan Berat Koç |
| Başlangıç commit'i ve kapsam | e065d64, sürüm paneli 0.9.0-dev |
| Dal modeli ve gerekçe | Gitflow (main, develop, feature, release, hotfix); ders uygulaması bu modeli istemektedir |
| Ortak taban ve katkı commit'leri | e065d64; c913a5c (Metin), 8e5c882 (İhsan) |
| Çakışan alan ve çözüm gerekçesi | duyuru; hastanın durum, personelin uygun saat ihtiyacı birlikte korunmuştur |
| Çözüm commit'i ve kontrol | 03b1cdf; öncesinde 0/5, sonrasında 5/5 |
| Release dalı, etiket | release/0.9.0; açıklamalı v0.9.0, hedef 85a5a3d |
| Hotfix bulgusu ve başarısız kontrol | Yanlış iptal cümlesi; 5/6 FAIL |
| Hotfix sonucu | fa34926; main 135d14c, develop e22387f; iki dalda atalık ve içerik eşitliği doğrulanmıştır |
| Komut, ortam, tarih, sonuç | 43 numaralı belge |
| CI | klinik main e8c1aaa, koşu #32 başarılı; panel deposunda CI yoktur |
| Planlanan ve gerçekleşen emek | Ölçülmedi (45) |
| Yazar dışında inceleyen | Release ve hotfix: Metin; çakışma çözümü: Ramazan (43) |
| NFR ve performans | NFR-01 ve NFR-02 ölçülmedi, NFR-03 kaldı; performans ölçülmedi |
| Yayın kararı | BEKLET; grup (44) |
| Paket SHA-256, alıcı, sonuç | metin-h9.bundle c67b1baf…2497; Metin; 6/6 (43) |
| 14 konu tablosu | 46 numaralı belge |
| Sonraki görev ve sorumlusu | Klavye kullanımında odağın korunması. Sorumlu: İhsan Kart, inceleyen: Metin Efe Uğur. Çıktı: kod düzeltmesi ve test kaydı. Bitiş ölçütü: randevu oluşturma, iptal, iptalden vazgeçme ve tamamlama yalnız klavyeyle yapılırken odak kaybolmamalıdır. |

## Klinik paketinin grup içi denemesi

Metin Efe Uğur, 24.12.2026 tarihinde Windows 11 Pro ve Chrome 159 ile Klinik_Randevu_0.3.0-rc.1.zip paketini (SHA-256 05a62bde…0d9f) yeni bir klasöre çıkarıp denemiştir. Randevu oluşturma, iptal, iptalden vazgeçme ve tamamlama işlemlerinde hata görülmediğini bildirmiştir. İlk denemede yerel kayıt sıfırlanmamıştır. Sayfayı yeniden açınca verinin korunması gözlenmemiştir. Deneyen grup üyesi olduğu için bu kayıt bağımsız alıcı kabulü değildir.

Yapay zekâ kullanımı: Bu kayıt, Metin'in mesajlarından Claude yardımıyla düzenlenmiştir.

Aşağıdaki maddeler grup tarafından işaretlenecektir.

- [ ] Gerçek çakışmayı ve iki katkıyı gösterdik.
- [ ] Eski etiketi taşımadan yeni sürümü kaydettik.
- [ ] Hotfix iki gerekli hedefte hem geçmişte hem son içerikte var.
- [ ] Test sayıları, ölçülmemiş NFR ve insan kabulünü ayırdık.
- [ ] Diğer grup paketi açıp geçmişi ve uygulamayı doğruladı. (Yapılmamıştır.)

Yapay zekâ kullanımı: Bu form Claude yardımıyla doldurulmuştur.
