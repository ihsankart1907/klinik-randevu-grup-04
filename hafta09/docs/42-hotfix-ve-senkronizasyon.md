# 42 - Hotfix ve senkronizasyon

Depo: https://github.com/metinefeugur7-wq/klinik-panel-grup-04 · Tarih: 23.12.2026 · Yapan: Ramazan Berat Koç

## Bulgu
v0.9.0 sürümündeki "İptal edilen randevu listeden silinir." cümlesi yanlıştır. İptal edilen kayıt geçmişte korunmalı ve saat yeniden uygun olmalıdır. Uygulama kodu değiştirilmemiş, yalnız panel metni düzeltilmiştir.

## Düzeltme
Yeni cümle: "İptal edilen randevu geçmişte korunur; saat yeniden uygun olur."

| Ölçüm (surum_kontrol.py --anlam) | Sonuç |
|---|---|
| Düzeltmeden önce (v0.9.0) | 5/6 FAIL (çıkış 1) |
| Düzeltmeden sonra (v0.9.1) | 6/6 PASS (çıkış 0) |

| Alan | SHA |
|---|---|
| Düzeltme commit'i (hotfix/0.9.1) | fa349267e03979df9ca614ab37f00e76cfe402cc |
| main birleşimi | 135d14cba3c438f9be4006070c8367439d8dd8b9 |
| develop birleşimi | e22387f2818d34db126178fdd16eba0f96b86ff0 |
| v0.9.0 etiket hedefi (değişmemiştir) | 85a5a3dc28d09801c5aece7dfdfdd2afa218fb62 |
| v0.9.1 etiket hedefi (son main birleşimi) | 135d14cba3c438f9be4006070c8367439d8dd8b9 |

hotfix/0.9.1 dalının hem main hem develop geçmişinde bulunduğu ve panel/surum.json dosyasının iki dalda aynı olduğu doğrulanmıştır.

Sınır: A01 kontrolü yalnız kararlaştırılan cümleyle tam eşitliği denetlemektedir; doğal dili genel olarak doğrulamamaktadır.

## Karşı örnek: iptal edilen kayıt silinmez (FR-03)
0.3.0-rc.1 paketinde Hasta Ece için R008 (Doktor Deniz Arı, 12 Kasım 2030, 09:30) oluşturulup iptal edilmiştir. Toplam kayıt 5 olarak kalmış, iptal edilen sayısı 1'den 2'ye, bekleyen sayısı 3'ten 2'ye değişmiştir. Sayılar Claude tarafından otomatik tarayıcı denemesiyle ölçülmüştür. Ramazan Berat Koç aynı adımları elle uygulayarak R008'in "İptal edildi" olarak listede kaldığını ve 09:30'un yeniden "Uygun" olduğunu gözlemlemiştir.

Yapay zekâ kullanımı: Komut dosyası ve bu kayıt Claude yardımıyla hazırlanmış, komutlar Ramazan Berat Koç'un bilgisayarında çalıştırılmıştır. Uzak depodaki sonuçlar ayrıca Claude tarafından kontrol edilmiştir.
