# 5. hafta — Sekiz ilk kontrolün çalıştırılması (H5-S01–S08)

Sürüm 0.1 · Hazırlayan: Ramazan Berat Koç · İnceleyen: İhsan Kart

Yardım beyanı: Claude (yapay zekâ asistanı) yardımıyla hazırlandı; Ramazan okudu ve onayladı.

## 1. Çalıştırma kaydı

| Alan | Kayıt |
|---|---|
| Çalıştıran | Komutlar, Ramazan Berat Koç adına Claude'un Linux çalışma alanında çalıştırıldı. Ramazan'ın kendi bilgisayarındaki tekrar çalıştırma kaydı bölüm 5'tedir. |
| Tarih ve saat | 21.12.2026 18:57 (Türkiye saati) |
| Uygulama commit'i | `f35328e` (`feat/h5-moduler-uygulama`, PR #34 birleştirmesi; `index.html`, `src/ui.js`, `src/demo-data.js`, `src/repository.js`, `src/rules.js` birlikte) |
| Test commit'i | `f35328e` üzerindeki test dosyaları; `tests/helpers.cjs`, `tests/h5-smoke.test.cjs`, `tests/h5-dk.test.cjs` 21.12.2026'da `65f1008`, `773ba0c`, `9133c87` ile eklendi, sonra değişmedi |
| Node sürümü | `v22.23.5` |
| Komut (proje kökünde) | `node --test tests/h5-smoke.test.cjs` |
| Kaynak | Depo, dal `feat/h5-moduler-uygulama` baştan klonlanarak çalıştırıldı (derinlik 5, temiz dizin) |
| Planlanan / yürütülen | 8 / 8 |
| Geçen / başarısız | 8 / 0 |
| Engelli / çalıştırılmadı | 0 / 0 |
| Çıktı | Aşağıda ham çıktı olarak verildi (CI veya dış bağlantı yoktur) |

## 2. Beklenen ve gerçek sonuç

| Test | Beklenen davranış | Gerçek sonuç |
|---|---|---|
| H5-S01 | Onaylı iptalde kayıt silinmez, durum `cancelled` olur, kayıt sayısı ve `nextId` aynı kalır | Geçti |
| H5-S02 | `findById` ve `list` sonucunu değiştirmek depoyu değiştirmez; kayıt sayısı 7 kalır | Geçti |
| H5-S03 | Dolu doktor/tarih/saat için `book` `OCCUPIED` döner, depo değişmez (BR-01) | Geçti |
| H5-S04 | İptal, aynı saate yeni kayıt (`R008`) ve tamamlama aynı veriyi kullanır, birbirinin sonucunu kaybetmez | Geçti |
| H5-S05 | Hasta yalnız `R001`, `R003`'ü görür, toplam yok; Resepsiyon toplamı 2/1/1/4 | Geçti |
| H5-S06 | Saklama hatasında iptal bellekte uygulanır, `persistent` false olarak raporlanır | Geçti |
| H5-S07 | Resepsiyon iptal isteği `ROLE` ile reddedilir, `update` çağrılmaz, veri değişmez | Geçti |
| H5-S08 | İlk uygunluktan sonra tamamlanmış kayıt iptalde `STATUS` ile reddedilir, ek `update` yok | Geçti |

Bu çalıştırmada başarısız test çıkmadı; bu nedenle düzeltme commit'i ve yeniden çalıştırma yoktur. Önceki iki ön deneme (yalnız `rules.js` ile Metin'in `repository.js` dosyaları, ardından UMD'ye çevrilmiş sürüm) kayıt sayılmaz ve bu tabloya girmez.

## 3. Ham çıktı

```
TAP version 13
# Subtest: H5-S01 | Onaylı iptal kaydı silmez, nextId korunur
ok 1 - H5-S01 | Onaylı iptal kaydı silmez, nextId korunur
  ---
  duration_ms: 1.947035
  type: 'test'
  ...
# Subtest: H5-S02 | Yalnız kopyayı değiştirmek depoyu değiştirmez
ok 2 - H5-S02 | Yalnız kopyayı değiştirmek depoyu değiştirmez
  ---
  duration_ms: 0.231402
  type: 'test'
  ...
# Subtest: H5-S03 | BR-01 dolu saate ikinci kayıt açtırmaz
ok 3 - H5-S03 | BR-01 dolu saate ikinci kayıt açtırmaz
  ---
  duration_ms: 2.784469
  type: 'test'
  ...
# Subtest: H5-S04 | İptal, yeniden oluşturma ve tamamlama aynı veriyi kullanır
ok 4 - H5-S04 | İptal, yeniden oluşturma ve tamamlama aynı veriyi kullanır
  ---
  duration_ms: 0.737212
  type: 'test'
  ...
# Subtest: H5-S05 | Hasta filtresi ve günlük toplamların kapsamı korunur
ok 5 - H5-S05 | Hasta filtresi ve günlük toplamların kapsamı korunur
  ---
  duration_ms: 14.928793
  type: 'test'
  ...
# Subtest: H5-S06 | Yazma başarısızsa değişiklik bellekte, kalıcılık false
ok 6 - H5-S06 | Yazma başarısızsa değişiklik bellekte, kalıcılık false
  ---
  duration_ms: 0.304123
  type: 'test'
  ...
# Subtest: H5-S07 | Resepsiyon iptal isteğinde güncelleme yapılmaz
ok 7 - H5-S07 | Resepsiyon iptal isteğinde güncelleme yapılmaz
  ---
  duration_ms: 0.302049
  type: 'test'
  ...
# Subtest: H5-S08 | Onaydan önce uygun olan kayıt işlem anında yeniden denetlenir
ok 8 - H5-S08 | Onaydan önce uygun olan kayıt işlem anında yeniden denetlenir
  ---
  duration_ms: 0.214414
  type: 'test'
  ...
1..8
# tests 8
# suites 0
# pass 8
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 95.095152
```

## 4. Ek kontroller (H5 komutunun parçası değildir)

- `node --test tests/h5-dk.test.cjs`: H4 karar tablosunun yedi satırı (DK-K01–K07) koda eşlendi; 7 test, 7 geçti, 0 başarısız (aynı sürüm, aynı gün ve saat). Bunlar H4 kartındaki "Yürütülmedi" durumunu değiştirmez; kart satırları ayrı bir kanıt güncellemesiyle işlenecektir.
- Tarayıcı kontrolü (otomatik betik; Google Chrome, `file://` ile `index.html`, `main` `7fd5374`, 21.12.2026 yaklaşık 20:15 Türkiye saati; Claude'un çalışma alanında çalıştırıldı, elle yapılmadı). Önceki `f35328e` denemesi dört adımı kapsıyordu; bu deneme diğer rolleri, sıfırlamayı ve saklama hatasını da kapsar:
  - Hasta: vazgeçmede `R001` Bekliyor kaldı, onayda İptal edildi oldu, yenilemede İptal edildi kaldı; Kaan yalnız kendi kayıtlarını (`R002`, `R004`) gördü.
  - Resepsiyon: dört kayıt göründü, iptal ve tamamlama düğmesi yoktu (0); günlük toplam bekleyen/tamamlanan/iptal/toplam 2/1/1/4 idi.
  - Doktor: iptal düğmesi yoktu, kayıt oluşturma devre dışıydı; `R001` Tamamlandı yapılınca toplam 1/2/1/4 oldu ve saat Kapalı kaldı (iptal edilmiş `R004`'ün saati Uygun idi).
  - Sıfırlama: onaydan sonra başlangıç verileri yüklendi ve rol Hasta'ya döndü.
  - Saklama hatası (`setItem` hata fırlatacak biçimde): açılışta "Yalnız bu oturumun belleği" etiketi ve uyarı göründü; iptal bellekte uygulandı ve bildirimde kalıcı kayıt uyarısı yer aldı; sayfa yenilenince kayıt Bekliyor durumuna döndü (beklenen davranış).
  - Konsolda hata çıkmadı. Klavye erişimi (NFR-03) bu denemede ölçülmedi.

## 5. Açık işler ve sınırlar

- **Ramazan'ın kendi bilgisayarında tekrar çalıştırma (21.12.2026 yaklaşık 20:06, Türkiye saati):** Ramazan Berat Koç, `main` `7fd5374` (PR #38 birleştirmesi) temiz klonunu MacBook'unun macOS Terminal'inde Node `v22.13.1` ile kendisi çalıştırdı: `node --test tests/h5-smoke.test.cjs` **8/8 geçti, 0 başarısız** (`97.79 ms`); `node --test tests/h5-dk.test.cjs` **7/7 geçti, 0 başarısız** (`41.63 ms`). Ekran görüntüleri Ramazan'dadır. Aynı gün 20:02'de Claude, `main` `0317695` üzerinde aynı iki komutu Ramazan'ın bilgisayarındaki Linux sanal makinesinde (Node `v22.24.0`) çalıştırdı; sonuç aynıdır (8/8 ve 7/7).
- **Metin Efe Uğur'un bilgisayarında taze klon doğrulaması (21.12.2026 19:02, Türkiye saati):** `feat/h5-moduler-uygulama` (`2785faf`) temiz dizine klonlandı; Windows (`Microsoft Windows NT 10.0.26300.0`) ve Node `v24.19.0` üzerinde `node --test tests/h5-smoke.test.cjs` **8/8 geçti, 0 başarısız** (`83.04 ms`), `node --test tests/h5-dk.test.cjs` **7/7 geçti, 0 başarısız** (`80.44 ms`).
- Sekiz test, rehberdeki dersin örnek kataloğuna göre yazıldı; kapsam farkı yoktur. Test yapısı öğretmen örneğinden uyarlandı (`hafta05/docs/04-is-kurallari.md` bölüm 1).
- Klavye (NFR-03), performans ve diğer ölçülmemiş NFR'ler bu haftada **ölçülmedi**.
- Hasta dışı rollerin akışları ve saklama hatası durumu otomatik betikle denendi (bölüm 4); bir kişi tarafından elle denenmedi.
