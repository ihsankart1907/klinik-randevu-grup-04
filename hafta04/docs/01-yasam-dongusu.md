# 4. hafta — Yaşam döngüsü modeli seçimi (M-07)

Ekip: Grup 04 — İhsan Kart, Metin Efe Uğur, Ramazan Berat Koç  
Tarih: 21.12.2026  
Sürüm: 0.1 (taslak; PR incelemesi bekleniyor)  
Sorumlu: İhsan Kart · İnceleyen: Ramazan Berat Koç  
Başlangıç sürümü: `main` — f64c82d (3. hafta kapanışı, PR #27 birleşmesi)  
Yardım beyanı: Yapay zekâ asistanı yardımıyla taslak olarak hazırlandı; İhsan okudu, kendi sözleriyle düzenleyip onayladı.

## 1. Kapsam ve amaç

Bu belge, Klinik Randevu projesinde (v0.1 prototipinden sonraki haftalarda planlanan katmanlı/MVC uygulamaya geçiş dahil) kullanacağımız **yazılım geliştirme yaşam döngüsü (SDLC)** modelini seçer ve bu seçimi ekibimizin gerçek koşullarıyla gerekçelendirir.

Burada seçilen model, 1–3. haftalarda uyguladığımız çalışma biçimini (gözlem, belgeleme, kısa Sprint, arkadaş incelemesi ve test kaydı) 4–6. haftalardaki planlama, mimari tasarım ve satır bazında test yürütümüyle uyumlu bir çerçeveye oturtur.

## 2. Seçilen model

**Seçilen model:** **Yinelemeli ve Artırımlı Yaşam Döngüsü (Iterative & Incremental — kısa Sprint uyarlaması)**

Bu modelde ürün tek seferde baştan sona tamamlanıp en sonda teslim edilmez. Bunun yerine her kısa döngüde (haftalık/Sprint bazlı):
1. Öncelikli ve küçük bir kapsam seçilir (örneğin 3. haftada 8 puanlık kapasite ile `H3-01`, `H3-02`, `H3-03`).
2. Analiz, tasarım/kodlama, arkadaş incelemesi (PR) ve taze veriyle doğrulama aynı döngü içinde tamamlanır.
3. Döngü sonunda çalışan, incelenmiş ve `main` dalına alınmış somut bir çıktı elde edilir; retro notlarıyla bir sonraki döngü iyileştirilir.

## 3. Seçimin iki temel nedeni

### Neden 1 — Gereksinimler ve paydaş kararları baştan tamamen kesin değil

Projemizdeki `docs/02-paydaslar.md` ve `docs/07-toplanti-notu.md` belgelerinde dört açık paydaş sorusu (`S-01` düğme metinleri, `S-02` resepsiyonun iptal yetkisi, `S-03` tamamlama yetkisi, `S-04` cihazlar arası ortak veritabanı) hâlâ açık bekliyor. Ayrıca `NFR-01`, `NFR-02` ve `NFR-03` kalite hedefleri henüz ölçülmedi.

Tüm gereksinimlerin başlangıçta sabit olduğunu varsayan **Şelale (Waterfall)** modelini seçseydik, bu açık soruların yanıtı değiştiğinde baştan tasarlanan belgeler ve kodlar geçersiz kalırdı. Yinelemeli ve artırımlı modelde ise önce mevcut kesin kapsamı (`FR-01`–`FR-06`, `BR-01`) koruyup küçük iyileştirmeler çıkarıyor (3. haftadaki iptal açıklığı gibi), yeni paydaş kararları netleştikçe bunları sonraki döngülere (`H3-05`, `H3-06` vb.) planlı olarak alabiliyoruz.

### Neden 2 — 3 kişilik ekipte riskleri ve tutarsızlıkları erken yakalama gereksinimi

Sınıf planı 4–5 kişilik gruplara göre hazırlandığı için 3 kişilik ekibimizde iş yükü ve eşzamanlı çalışma riski (`RSK-04`) ile belgeler/kod arası tutarsızlık riski (`RSK-03`) bulunuyor. Nitekim 3. haftada `PR #14` incelemesinde eksik issue numaraları ve toplantı onayı, `PR #19` incelemesinde eski `AC` kimlikleri erken aşamada yakalanıp düzeltildi.

İşi küçük ve bağımsız parçalara (ayrı dallar ve küçük PR'lar) bölen artırımlı model sayesinde üç üye birbirini engellemeden çalışabiliyor, her parça `main`'e girmeden başka bir üye tarafından incelenebiliyor ve `RSK-01` (yanlışlıkla iptal) gibi kullanıcı risklerine son haftayı beklemeden önlem alınabiliyor.

## 4. Diğer modellerle kısa karşılaştırma

| Model | Güçlü yönü | Projemiz için neden tek başına uygun değil? |
|---|---|---|
| **Şelale (Waterfall)** | Aşamalar net ve belge odaklıdır. | Açık paydaş soruları (`S-01`–`S-04`) varken geri dönüş maliyeti yüksektir; çalışan ürünü ve kullanıcı sorunlarını (ör. `G-04` / `RSK-01`) görmek en sona kalır. |
| **V-Model** | Her geliştirme aşamasını karşılık gelen test aşamasına doğrudan bağlar. | Tamamen doğrusal uygulandığında kapsam değişikliklerine kapalıdır. Ancak **test–gereksinim izlenebilirliği** disiplinini (kabul kriterleri `docs/04`, karar tablosu `DK-K01–K07`) yinelemeli modelimizin içinde kullanıyoruz. |
| **Yinelemeli ve Artırımlı (Seçilen)** | Küçük çalışan çıktılar, erken geri bildirim, riskin döngü bazında azaltılması. | Disiplin sağlanmazsa belgeler kodun gerisinde kalabilir (`RSK-03`). Bunu her PR'da arkadaş incelemesi ve Bitti Tanımı (DoD) ile kontrol altında tutuyoruz. |

## 5. Haftalara göre döngü görünümü

| Döngü | Odak ve somut çıktı | Doğrulama / durum |
|---|---|---|
| **1–2. hafta** | Prototip gözlemi (`G-01`–`G-10`), vizyon, paydaşlar, gereksinimler (`FR-01`–`FR-06`, `BR-01`), kabul kriterleri, bağlam ve kullanım durumu diyagramları. | Tamamlandı (`main` üzerinde). |
| **3. hafta** | `RSK-01` için küçük kapsamlı Sprint (`H3-01`, `H3-02`, `H3-03` — 8 puan): iptal açıklaması, onay penceresi metni, vazgeçme mesajı (`index.html`). | 6/6 işlevsel kontrol geçti (`08-test-kaydi.md`); `NFR-01–03` ölçülmedi. |
| **4. hafta (bu hafta)** | Yaşam döngüsü seçimi ve `H4-MK-01` katmanlı mimari kararı (`M-07`), karar tablosu kartı (`M-08` / `H4-DK-01`, `DK-K01–K07`), süre/emek planı (`H4-P0` ve `H4-P1`). | Devam ediyor (PR inceleme aşaması). |
| **5–6. hafta (planlanan)** | `H4-MK-01` üç katmanlı yapının (`01 Arayüz`, `02 İş Kuralları`, `03 Randevu Deposu`) uygulanması (`A–I` görevleri), `DK-K01–K07` satırlarının taze veriyle yürütülmesi ve çapraz inceleme. | Henüz başlamadı (`Yürütülmedi`). |

## 6. İhsan'ın kendi açıklaması

Bu projede yazılım geliştirme yaşam döngüsü olarak **yinelemeli ve artırımlı modeli** seçtim. Tek seferde bütün sistemi bitirmeye çalışmak yerine, her hafta küçük ve kontrol edilebilir bir parça çıkarıp test ederek ilerlemek bizim projemize çok daha uygun.

Bu modeli seçmemin iki ana nedeni var. Birincisi, projenin bütün gereksinimleri baştan kesinleşmiş değil: resepsiyonun iptal yetkisi (`S-02`) veya ortak veritabanı (`S-04`) gibi sorular hâlâ açık, kalite hedeflerimiz de henüz ölçülmedi. Şelale modeli gibi her şeyin baştan sabit olmasını bekleyen bir yapıda, bu sorulardan biri değiştiğinde geriye dönmek çok zor olurdu. Yinelemeli yapıda ise elimizdeki net kapsamla çalışır bir çıktı üretip, yeni kararlar geldikçe sonraki haftaya planlayabiliyoruz.

İkinci neden ise 3 kişilik küçük bir ekip olmamız (`RSK-04`) ve hataları erken görmek istememiz. 3. haftada iptal sürecindeki karışıklığı (`RSK-01`) küçük bir değişiklikle hemen ele aldık; ayrıca arkadaş incelemelerinde belge eksiklerini büyümeden yakaladık. İşi küçük PR'lara bölerek ilerlemek hem birbirimizin işini beklememizi önlüyor hem de her adımın izlenebilir ve test edilebilir kalmasını sağlıyor.

## 7. Kontrol

- [x] Seçilen yaşam döngüsü modeli açıkça adlandırıldı.
- [x] Seçim için projeye dayalı iki somut neden yazıldı.
- [x] Açık paydaş soruları (`S-01`–`S-04`) ve ölçülmemiş kalite hedefleri (`NFR-01`–`03`) dürüst biçimde korundu.
- [x] İhsan kendi sözleriyle son kez okuyup onayladı.
- [ ] Ramazan Berat Koç bağımsız PR incelemesi yaptı.

Hazırlayan: İhsan Kart  
İnceleyen: Ramazan Berat Koç — inceleme tarihi ve geri bildirim: [PR'da yazılacak]
