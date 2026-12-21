# 4. hafta — Karar tablosu ve satır bazında kanıt kartı

Ekip: Grup 04 — İhsan Kart, Metin Efe Uğur, Ramazan Berat Koç  
Tarih: 21.12.2026  
Sürüm: 0.3 (5. bölüm Metin'in H4-P1 planına [PR #29, birleşti] göre dolduruldu)  
Sorumlu: Ramazan Berat Koç · İnceleyen: Metin Efe Uğur  
Başlangıç sürümü: `main` — f64c82d (3. hafta kapanışı, PR #27 birleşmesi)  
Yardım beyanı: Claude (yapay zekâ asistanı) yardımıyla hazırlandı; Ramazan okudu ve onayladı.

## 1. Kaynak ve kapsam

Bu kart, dersin H4-DK-01 senaryosunu (ders kartı) kendi uygulamamızın alanlarına uyarlar. Ders kartındaki yedi satırlık yapı korunur. Rol, sahiplik ve durum alanları `index.html` içindeki gerçek adlarla eşleştirilir. Ders kartının örnek sayıları (C ve F için blok değişimleri) bu karta kopyalanmaz. Bizim gerçek süreler 03 belgesinde ve ilk planda yer alır.

Yeni ürün davranışı veya yeni iptal yetkisi istenmiyor. Eklenen iş, mevcut iptal koşullarının satır bazında izlenebilir kanıta bağlanmasıdır.

## 2. Uygulamadaki ilgili alanlar

Bu bölüm `index.html` dosyasının okunmasına dayanır. Davranış testi değildir.

| Kavram | Uygulamadaki karşılığı |
|---|---|
| Rol | `state.role`: hasta (`patient`), resepsiyon, doktor |
| Seçili hasta | `state.patientId` (Ece veya Kaan) |
| Kaydın sahibi | `appointment.patientId` |
| Durum | `appointment.status`: `pending` (Bekliyor), `completed` (Tamamlandı), `cancelled` (İptal edildi) |
| İptal koşulu | `canCancel(a)`: rol hasta, kayıt seçili hastanın, durum Bekliyor |
| İptal işlemi | `cancelAppointment(id)`: koşul sağlanmazsa hata mesajı gösterir ve geri döner; onayda `status = 'cancelled'` yapar ve kaydı kaydeder |

## 3. Karar tablosu

Her satır kendi taze başlangıç verisiyle denenecektir. Bir satırın değiştirdiği kayıt sonraki satırın başlangıcı olmayacaktır. "Gerçek sonuç" ve "Kanıt" sütunları, satır gerçekten yürütülene kadar boş kalır.

| Satır | Kayıt bulundu mu? | Rol | Kayıt seçili hastanın mı? | Başlangıç durumu | Beklenen sonuç | Gerçek sonuç | Kanıt |
|---|---|---|---|---|---|---|---|
| DK-K01 | Hayır | Hasta | Uygulanmaz | Uygulanmaz | İptal uygulanmaz; hiçbir kayıt değişmez. | Yürütülmedi | — |
| DK-K02 | Evet | Resepsiyon | Evet | Bekliyor | Rol koşulu sağlanmaz; kayıt ve toplamlar korunur. | Yürütülmedi | — |
| DK-K03 | Evet | Doktor | Evet | Bekliyor | Rol koşulu sağlanmaz; kayıt ve toplamlar korunur. | Yürütülmedi | — |
| DK-K04 | Evet | Hasta | Hayır | Bekliyor | Sahiplik koşulu sağlanmaz; kayıt ve toplamlar korunur. | Yürütülmedi | — |
| DK-K05 | Evet | Hasta | Evet | Tamamlandı | Durum koşulu sağlanmaz; kayıt Tamamlandı kalır. | Yürütülmedi | — |
| DK-K06 | Evet | Hasta | Evet | İptal edildi | İkinci iptal uygulanmaz; kayıt ve sayılar korunur. | Yürütülmedi | — |
| DK-K07 | Evet | Hasta | Evet | Bekliyor | Onay verilirse kayıt silinmeden İptal edildi olur; toplam kayıt sayısı aynı kalır. | Yürütülmedi | — |

Altı satır reddi, bir satır izin verilen iptali gösterir. Tamamlandı (DK-K05) ve İptal edildi (DK-K06) ayrı sınanır. Bu yedi satır koşulları temsil eden örneklerdir; bütün olası birleşimlerin eksiksiz testi değildir.

## 4. Planda kalan bağlantılar

- **ALT-01 (vazgeçme):** İptal penceresinde vazgeçilince kayıt Bekliyor kalır. Bu davranış yedi satırın dışındadır ve ilk plandaki kapsamıyla sürer.
- **BR-01:** DK-K07'de iptal sonrası saatin yeniden Uygun olması BR-01'e göre belirlenir.
- **Beklemede olan iş:** Satır bazında yürütüm ve kanıt kaydı 5. ve 6. haftada yapılacaktır. Bu kartta yazan beklenen sonuçlar, yürütülmemiş testler için "Geçti" anlamına gelmez.

## 5. Süre ve plana etkisi

Bu bölüm Metin'in H4-P1 planına (PR #29, `hafta04/docs/03-is-plani-ve-riskler.md`) dayanır. Plan PR #29 21.12.2026'da `main`'e birleşmiştir. Planın 195 dk'lık penceresi 5. hafta uygulaması için varsayımdır; gerçek oturum belli olunca plan değişirse bu bölüm güncellenir. Karar tablosu ve kanıt hazırlığının eklediği işin süresi ve emeği, ilk planı değiştirmeden güncel plana yazılır.

| Alan | Kayıt |
|---|---|
| Eklenen iş | Karar tablosunu hazırlama ve satırları kurallara bağlama; yalıtılmış başlangıç verisi; satır bazında yürütüm ve kanıt |
| Etkilenen işler | C (kural eşlemesi ve yalıtılmış başlangıç verisi): 30 dk → 60 dk. F (yedi satırın yürütümü ve kanıt kaydı): 30 dk → 45 dk. |
| Süre ve emek farkı | Görev süreleri toplamı +45 dk (225 → 270 dk). Net takvim süresi +30 dk (165 → 195 dk); kritik yol B'den C'ye geçer. Toplam emek +1,00 kişi-saat (6,25 → 7,25). Gerçekleşen süre ve emek: Ölçülmedi. |

## 6. Ramazan'ın kendi açıklaması

Bu açıklama Claude'un taslağıdır. Ramazan okudu ve kendi sözleriyle doğruladı.

Yedi satırdan yalnız DK-K07 izin verilen iptaldir. Bu satırda hasta kendi Bekliyor kaydını iptal eder, onay penceresinde Tamam'a basar ve kayıt silinmeden İptal edildi olur. Diğer altı satır iptalin reddedilmesi gereken durumlardır.

Altı ret ayrı satırdır, çünkü her biri iptal koşulunun farklı bir parçasını bozar. DK-K01'de kayıt yoktur. DK-K02 ve DK-K03'te rol hasta değildir (resepsiyon ve doktor). DK-K04'te kayıt seçili hastanın değildir. DK-K05'te durum Tamamlandı, DK-K06'da İptal edildi olduğu için Bekliyor koşulu sağlanmaz. Tek bir ret denemesi diğer beşinin kanıtı sayılmaz.

Tamamlandı ve İptal edildi ayrı sınanır, çünkü ikisi de iptali reddeder ama farklı sonuçları vardır. Tamamlandı kaydı iptal edilirse saat yeniden açılmaz, tamamlanmış randevunun bilgisi korunur (BR-01). İptal edildi kaydı ikinci kez iptal edilirse sayılar bir daha değişmemelidir. İki durumun ayrı satırda olması, kayıt durumu karışırsa hatanın hangisinde olduğunu gösterir.

Bu tablodaki sonuçlar beklenen sonuçlardır. Satırlar yürütülmediği için henüz hiçbirine Geçti yazmadım.

## 7. Kontrol

- [ ] Yedi satırın her biri ayrı başlangıç verisiyle tanımlı.
- [ ] Altı ret ve bir izin verilen iptal ayrı.
- [ ] Yürütülmemiş satırlar "Yürütülmedi" olarak kaldı, "Geçti" yazılmadı.
- [ ] Süre ve emek planı Metin'in planıyla tutarlı.
- [ ] Metin bağımsız inceleme yaptı.

Hazırlayan: Ramazan Berat Koç  
İnceleyen: Metin Efe Uğur — inceleme tarihi ve geri bildirim: [PR'da yazılacak]
