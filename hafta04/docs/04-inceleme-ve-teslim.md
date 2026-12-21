# 4. hafta — İnceleme ve teslim kaydı

Ekip: Grup 04 — İhsan Kart, Metin Efe Uğur, Ramazan Berat Koç  
Tarih: 21.12.2026 (saatler Türkiye saatidir, UTC+3)  
Sürüm: 0.1 (taslak; Metin'in incelemesi bekleniyor)  
Sorumlu: Ramazan Berat Koç · İnceleyen: Metin Efe Uğur  
Başlangıç sürümü: `main` — f64c82d (3. hafta kapanışı)  
Yardım beyanı: Claude (yapay zekâ asistanı) yardımıyla hazırlandı; Ramazan okudu ve onayladı.

**Durum:** Üç H4 PR'ı da `main`'e birleşmiştir (güncel `main` = `be6a2c9`). Bir PR'da inceleme birleştirmeden sonra kaydedilmiştir; bu durum 3. bölümde açıkça yazılıdır. 5. hafta uygulaması ve testleri henüz yapılmamıştır.

## 1. PR ve birleştirme kaydı

| PR | İçerik | Yazar | İnceleyen | Birleştiren | Birleşme (saat) | Birleşme commit'i |
|---|---|---|---|---|---|---|
| #30 | 01 yaşam döngüsü, 02 mimari karar, `.drawio` ve PNG (M-07) | İhsan | Ramazan | İhsan | 17:34 | `ca6aaa1` |
| #29 | İlk iş planı (P0) ve 03 iş planı ile riskler (P0 ve P1) | Metin | İhsan | İhsan | 17:32 | `72ff316` |
| #28 | H4-DK-01 karar tablosu ve kanıt kartı (M-08) | Ramazan | Metin | Ramazan | 17:49 | `be6a2c9` |

Üç PR'ın başlangıç tabanı `f64c82d` olmuştur. Kök `index.html` hiçbir PR'da değişmemiştir.

## 2. İnceleme kaydı

| PR | İnceleyen | Sonuç | İncelenen commit | Saat |
|---|---|---|---|---|
| #28 | Metin | Onay | `e3a43ba` (ilk taslak) | 16:45 |
| #28 | Metin | Onay | `2601a80` (5. bölüm doldurma) | 17:36 |
| #28 | Metin | Onay | `f9676a4` ("PR #29 birleşti" notu) | 17:42 |
| #30 | Ramazan | Değişiklik istendi | `a991cf6` | 17:18 |
| #30 | Ramazan | Onay | `139f3b5` | 17:22 |
| #29 | İhsan | Yorum (birleştirme sonrası) | `d92793d` | 17:47 |

İnceleme bağlantıları PR sayfalarındaki inceleme kayıtlarından alınabilir: #28, #29 ve #30 sayfalarının "Conversation" bölümü.

## 3. Bulgular

| Kod | PR ve dosya | Bulgu | Düzeltme | Yeniden kontrol |
|---|---|---|---|---|
| B-01 | #30, `02-mimari-karar.md` başlığı | `index.html` için yazılan `c5b5b8d` kodu hatalıydı. `f64c82d` sürümündeki dosyanın blob kodu `9ffaf37`, dosyayı değiştiren son commit `9b28116` olmuştur. SHA-256 değeri doğru olduğu için dosya aynıdır, yalnızca kısa kod yanlıştır. | İhsan, `139f3b5` commit'i ile düzeltmiştir. | Ramazan `139f3b5` üzerinde yeniden bakmış ve onaylamıştır (17:22). |
| B-02 | #29, inceleme süreci | PR #29, İhsan'ın incelemesi girilmeden 17:32'de birleştirilmiştir. Kılavuza göre birleştirmeden önce bağımsız inceleme gerekir. | Düzeltme yolu olarak İhsan, planı birleştirmeden sonra gerçekten incelemiş ve 17:47'de kaydetmiştir. Bu kayıt birleştirmeden önceki inceleme yerine geçmemektedir. | İhsan incelemesinde P0'ın değişmediğini, 225 → 270 dk toplamını, 195 dk kritik yolu, 7,25 kişi-saat emeği ve pencere notunu kontrol ettiğini yazmıştır; bulgu bildirmemiştir. |
| B-03 | #30 ve #29, plan penceresi | İlk planda A–I görevleri bugünkü 16:45–20:00 penceresine yerleştirilmişti. Belgeler ise kodun 5. haftada yazılacağını söylüyordu. | Metin, `d92793d` commit'i ile 195 dk penceresinin 5. hafta uygulaması için referans varsayım olduğunu plana yazmıştır. | Karttaki 5. bölüm de aynı varsayımı belirtecek biçimde `f9676a4` ile güncellenmiştir; Metin onaylamıştır (17:42). |

## 4. Kontrol edilmeyenler ve açık kalanlar

- `.drawio` dosyası diagrams.net'te açılıp düzenlenebilirlik denemesi yapılarak kontrol edilmemiştir. Ramazan PNG'yi açıp incelemiş ve `.drawio` içindeki metin bloklarını PNG ile karşılaştırmıştır. İhsan belgesinde diagrams.net'te açıldığını beyan etmiştir; bu beyan bağımsız olarak doğrulanmamıştır.
- 5. hafta uygulaması (A–I görevleri) ve `DK-K01–DK-K07` satırlarının yürütümü yapılmamıştır. Kartta bu satırların gerçek sonucu "Yürütülmedi" olarak durmaktadır.
- Gerçekleşen süre ve emek ölçülmemiştir; planda "Ölçülmedi" yazılıdır.
- 5. haftanın gerçek oturum tarihi ve görev takvimi henüz belirlenmemiştir. Plandaki 195 dk penceresi varsayımdır.
- Başlangıç kaydı belgesi (`00`) bu PR kümesinde yer almıyordu. Sonradan PR #32 ile `main`'e eklenmiştir (`4b40375`, 21.12.2026 18:09); Metin onaylamıştır. Başlangıç sürümü her belgenin başlığında `f64c82d` olarak yazılıdır.
- NFR-01–03 ölçümleri 3. haftadan beri yapılmamıştır; "Ölçülmedi" olarak kalmıştır.
- Öğretmenin kontrol tarihi öğrenilmemiştir.

## 5. Birleştirme koşulları

- [x] Her H4 belgesi yazarı dışında bir kişi tarafından okunmuştur. (#29 için okuma birleştirme sonrasında yapılmıştır; B-02.)
- [x] Engelleyici bulgu (B-01) giderilmiş ve yeniden kontrol edilmiştir.
- [x] Üç PR'ın hedefi `main` olmuş, çakışma çıkmamıştır.
- [x] `index.html` değişmemiştir.
- [x] Yedi karar satırı "Yürütülmedi" olarak kalmış, hiçbirine "Geçti" yazılmamıştır.
- [ ] Bu belgenin Metin tarafından incelenmesi.
- [ ] 5. hafta (H5) başlangıcı: kod ayrımı, 8 duman testi ve gerçek yürütüm kayıtları.

## 6. Beşinci haftaya geçiş

H5, `main` üzerindeki `be6a2c9` sürümünden başlayacaktır. Katmanlı yapı (`H4-MK-01`) ve plan (`H4-P1`) bu sürümde belgelenmiştir; uygulama henüz yoktur.

Güncelleme (21.12.2026): H5 dalı fiilen `main` `4b40375` sürümünden (PR #32 birleştirmesi) açılmıştır; `be6a2c9` ve `1581b1e` öncesi ara sürümlerdir. H5, PR #35 ile `main`'e birleşmiştir (`64c9e5a`, 19:27).

Hazırlayan: Ramazan Berat Koç  
İnceleyen: Metin Efe Uğur — inceleme tarihi ve geri bildirim: [PR'da yazılacak]
