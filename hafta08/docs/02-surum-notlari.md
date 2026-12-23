# 8. Hafta — Sürüm Notları (`0.3.0-rc.1`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026` (Türkiye saati, UTC+3)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / Metin Efe Uğur (`metinefeugur7-wq`)
- **Aday Sürüm:** `0.3.0-rc.1` · **Kaynak Commit:** `fb3eae762adb7515e88ee093184845f011379754`
- **Dağıtım Paketi:** [`hafta08/dagitim/Klinik_Randevu_0.3.0-rc.1.zip`](../dagitim/Klinik_Randevu_0.3.0-rc.1.zip) (`62728` bayt · SHA-256 `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f`)
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Yenilik

- **Doktor rolünde saat ızgarası üstü açıklama (`H3-04`, Issue `#47`, commit `ede2b2d`):** Doktor rolüne geçildiğinde **B1 — Uygun saatler** panelinde gösterge satırının altında ve saat ızgarasının (`#slots`) üstünde görünür bir bilgi kutusu (`#doctor-slot-help`) gösterilir:
  > “Uygun” saat boştur. Doktor rolünde saat seçemez ve randevu açamazsınız.
- **Rol değişiminde temizlik (`H7-B03`):** Hasta veya Resepsiyon rolüne geçildiğinde açıklama gizlenir ve metni temizlenir; önceki saat seçimi sıfırlanır ve yeniden seçim yapılmadan **"Randevuyu onayla"** düğmesi pasif kalır.
- **Doğrulanabilir çevrimdışı dağıtım paketi (`0.3.0-rc.1`):** Sabit arşiv biçimi (`ZIP_STORED`, `SURUM.json`, `SHA256SUMS.txt`, `README.md`) ile tekrarlanabilir 9 dosyalık ZIP paketi ve ayıklanmış paket klasöründe çalışan `--app-dir` tarayıcı test desteği eklenmiştir.

---

## 2. Korunan davranışlar

- `FR-01–FR-06` işlevleri, `BR-01` aynı saat çakışma engeli, `AC-08b` (Doktor rolünde tüm saat düğmeleri ve onay düğmesi pasif), Hasta iptal açıklaması/onay/vazgeçme akışı (`H3-01–03`), seçili doktor/tarih iptal kapsamı (`H6-B01`) ve Doktor tamamlama kuralı aynen korunur.
- Dört katmanlı modüler yapı (`src/demo-data.js` → `src/repository.js` → `src/rules.js` → `src/ui.js`) ve `localStorage` kayıt biçimi (`ygs-klinik-randevu-demo-v1`, `schema: 1`) değişmemiştir; veri şeması göçü yoktur.

---

## 3. Açılış adımları

1. [`Klinik_Randevu_0.3.0-rc.1.zip`](../dagitim/Klinik_Randevu_0.3.0-rc.1.zip) dosyasını bilgisayarınızda yeni ve boş bir klasöre **tamamen çıkarın** (ZIP içinden doğrudan açmayın; `index.html` ile `src/` klasörü birlikte bulunmalıdır).
2. Çıkarılan klasörde `index.html`, `src/` altındaki dört JS dosyası, `LICENSE`, `README.md`, `SURUM.json` ve `SHA256SUMS.txt` dosyalarının bulunduğunu kontrol edin.
3. `index.html` dosyasına çift tıklayarak güncel bir tarayıcıda (`file://`) açın. İnternet, sunucu veya paket kurulumu gerekmez; JavaScript açık olmalıdır.
4. Başlangıçta **Hasta / Ece Yılmaz / Doktor Deniz Arı / 12 Kasım 2030** açılır. Doktor rolüne geçerek B1'deki açıklamayı görebilir, sayfanın altındaki **Kaydetme** satırından saklama durumunu izleyebilirsiniz.

---

## 4. Bilinen sınırlar

- **Yerel saklama:** Veriler sunucuya gönderilmez; tarayıcı izin verirse yalnız bu tarayıcının yerel deposunda (`localStorage`) saklanır. Klasör taşınırsa veya tarayıcı verisi silinirse kayıtlar erişilemez olur; yerel saklama kapalıysa değişiklikler yalnız oturum belleğinde tutulur ve yenilemede kaybolur.
- **Tek sekme:** Uygulamayı aynı anda tek sekmede kullanın; sekmeler, tarayıcılar ve cihazlar arasında eşzamanlama veya çakışma önleme garantisi yoktur.
- **Sahte (sentetik) veri ve simülasyon rolleri:** Tüm kişi, doktor, tarih (`12–13 Kasım 2030`) ve kayıtlar (`R001–R007`) sentetiktir. Gerçek hasta verisi girmeyin; rol seçici gerçek kimlik doğrulama sağlamaz.
- **Kalite ve erişilebilirlik sınırları:** `NFR-01` (4 gerçek katılımcı) ve `NFR-02` (ekran kaydıyla yanıt süresi) **Ölçülmedi**. `NFR-03` otomatik Chromium klavye denemesinde ([`nfr-03-klavye.md`](nfr-03-klavye.md)) 4 işlem tamamlanmış ancak yeniden çizim sonrası odak `body` öğesine düştüğü için görünür odak ölçütü **sağlanmamıştır** (açık iş); onay penceresi ve ekran okuyucu sınanmamıştır.
- **Yayın ve tatbikat sınırı:** Bu bir ders sürüm adayıdır; GitHub Release, etiket veya dijital imza oluşturulmamıştır. Geri dönüş planı ([`07-geri-donus.md`](07-geri-donus.md)) hazırdır ancak tatbikat uygulanmamıştır.

---

## 5. Kabul durumu

- **Tamamlanan teknik kontroller ve `main` birleştirmesi:** Tekrarlanabilir üretim (`H8-P01`, Linux + Windows + İhsan Linux birebir `05a62bde...`), paket bütünlüğü/bozulma denemeleri (`H8-P02–H8-P08` 8/8 PASS, [`05-butunluk-kontrolu.md`](05-butunluk-kontrolu.md)), `40/40` Node testi, kaynakta ve ayıklanan pakette `16/16` tarayıcı testi ([`06-paketten-test.md`](06-paketten-test.md), Metin'in paketten elle `H7-B03` denemesi dahil), bağımsız ekip incelemeleri ([PR #56](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/56) → `main` `bba3300`) ve yeşil `main` CI ([Run #24 (`51410096210`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51410096210)).
- **Bekleyen kapılar:** Teknik test başarısı ve `main` birleştirmesi, alıcının gerçek kabul kararıyla aynı değildir. Gerçek alıcı cihazında erişim ve kabul değerlendirmesi ile nihai yayın onayı **beklemektedir**. Tüm kapılar ve boş alıcı formu [`09-kabul-ve-teslim.md`](09-kabul-ve-teslim.md) dosyasındadır.
