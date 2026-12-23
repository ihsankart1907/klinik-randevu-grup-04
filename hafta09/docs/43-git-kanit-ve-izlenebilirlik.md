# 43 - Git kanıtı ve izlenebilirlik

Depo: https://github.com/metinefeugur7-wq/klinik-panel-grup-04 · Tarih: 23.12.2026

## Paket
metin-h9.bundle (8707 bayt), Ramazan Berat Koç'un bilgisayarında üretilmiştir.
SHA-256: c67b1baf08afe65030408f0347cca3ec3e0783bbea33b2fe5f13024646a92497

## Alıcı doğrulaması
Doğrulayan: Metin Efe Uğur (paketi hazırlamayan üye; depoya katkısı bulunmaktadır).
Ortam: Windows NT 10.0.26300.0, git 2.51.2.windows.1, Python 3.14.6, yaklaşık 22:51.

| Kontrol | Sonuç |
|---|---|
| Paket özeti | Beklenen değerle aynıdır |
| git bundle verify | Geçerli, 14 referans, tam geçmiş (çıkış 0) |
| HEAD (develop) | e22387f2818d34db126178fdd16eba0f96b86ff0 |
| hotfix/0.9.1, main geçmişindedir | Çıkış 0 |
| hotfix/0.9.1, develop geçmişindedir | Çıkış 0 |
| panel/surum.json iki dalda aynıdır | Çıkış 0 |
| surum_kontrol.py --anlam | 6/6 PASS |

## Katkı izi
| İş | Yapan | Commit |
|---|---|---|
| Başlangıç | Metin | e065d64 |
| feature/hasta-bilgi | Metin | c913a5c |
| feature/personel-bilgi | İhsan | 8e5c882 |
| Birleştirme ve çakışma çözümü | İhsan | 8f4d03b, 03b1cdf |
| Kontrol aracının eklenmesi | Metin | 021ee3b |
| Release ve hotfix | Ramazan | 33114f6, 85a5a3d, 0e1ade1, fa34926, 135d14c, e22387f |

İhsan'ın commit'leri ortak depoya kendi fork'undan Metin tarafından aktarılmıştır; yazar bilgisi korunmuştur. PR #1 birleştirme için kullanılmamıştır.

## Laboratuvar denemesi (grup katkısı değildir)
gitflow_lab.py otomatik commit'ler üretmektedir. Metin Efe Uğur'un yürütümünde H9-G01–H9-G12 kontrollerinin 12/12'si geçmiştir (git 2.51.2.windows.1, Python 3.14.6, 2026-12-23T19:12:00Z). Deney paketinin SHA-256 değeri 034170026b129d613556f5b0cca2319030ca2918729192138a5bc64532e74e52, boyutu 6806 bayttır. Panel anlam kontrolü 6/6 geçmiştir.

## Çakışma kanıtı
İhsan Kart, develop 8f4d03b üzerine feature/personel-bilgi 8e5c882 birleştirilirken aldığı kaydı teslim etmiştir: git merge çıkış kodu 1, git status "UU panel/surum.json", çözümden önce yapı kontrolü 0/5 FAIL (çıkış 1), 03b1cdf çözümünden sonra 5/5 PASS. Kontrol aracı o sırada depoda bulunmadığından öğretmen deposundaki kopya kullanılmıştır. Claude aynı iki commit ile çakışmayı yeniden üretmiş; fark çıktısının ve 0/5 sonucunun teslim edilen kayıtla uyuştuğunu doğrulamıştır. İhsan, kaydın yapay zekâ yardımıyla tutulduğunu ve kendisinin okuyup onayladığını beyan etmiştir.

## İnceleme kayıtları
- Çakışma çözümü incelemesi tamamlanmıştır: Ramazan Berat Koç, 03b1cdf ile oluşan duyuru metnini hasta ve personel ihtiyacı açısından incelemiş ve uygun bulmuştur (23.12.2026).
- Release ve hotfix incelemesi tamamlanmıştır: Metin Efe Uğur 41 ve 42'deki commit, etiket ve kontrol sonuçlarını depodan denetlemiş, "İnceledim, uygun" kararını vermiştir (23.12.2026, engelleyici bulgu yoktur).

Yapay zekâ kullanımı: Bu kayıt, Metin Efe Uğur ve İhsan Kart'ın ilettiği kayıtlardan Claude yardımıyla düzenlenmiştir.
