# Klinik Randevu — Paket Kullanım Kılavuzu (`0.3.0-rc.1`)

- **Uygulama:** Klinik Randevu — Eğitim Prototipi (Grup 04)
- **Sürüm Adayı:** `0.3.0-rc.1` (`main` `fb3eae7`)
- **Tarih:** `23.12.2026`
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. ZIP Dosyası Nasıl Açılır?

1. İndirdiğiniz ZIP arşivini bilgisayarınızda yeni ve boş bir klasöre **tamamen çıkarın** (Windows'ta sağ tık → *Tümünü Ayıkla*, macOS'ta çift tık, Linux'ta `unzip`).
2. **ZIP dosyasının içinden doğrudan çalıştırmayın.** `index.html` dosyasının `src/` klasörüyle aynı dizinde çıkarılmış olması gerekir; aksi hâlde tarayıcı betikleri yükleyemez.
3. Çıkarılan klasörde şu temel dosyaların bulunduğunu doğrulayın:
   - `index.html`
   - `src/demo-data.js`
   - `src/repository.js`
   - `src/rules.js`
   - `src/ui.js`
   - `PAKET_README.md` (bu belge), `BILINEN_KISITLAR.md`, `LICENSE`

---

## 2. `index.html` Nasıl Çalıştırılır?

1. Çıkardığınız klasördeki **`index.html`** dosyasına çift tıklayın (veya güncel bir tarayıcıya sürükleyip bırakın / `file://` yoluyla açın).
2. **Kurulum, sunucu, internet bağlantısı veya paket yükleme gerekmez.** Yalnızca tarayıcıda JavaScript'in açık olması yeterlidir.
3. Uygulama açıldığında başlangıç durumu şu şekildedir: **Hasta** rolü, **Ece Yılmaz**, **Doktor Deniz Arı** ve **12 Kasım 2030**.
4. Başlangıç verilerine dönmek için sağ üstteki **"Örnek veriyi sıfırla"** düğmesine basıp onay verebilirsiniz.

---

## 3. Doktor Rolü Açıklaması Nerede Görünür?

1. Üstteki **Simülasyon rolü** çubuğundan **Doktor** düğmesine tıklayın.
2. **B1 — Uygun saatler** panelinde, renk göstergesinin (`Uygun / Dolu / kapalı / Seçili`) hemen altında ve **saat ızgarasının üstünde** mavi bilgi kutusu (`#doctor-slot-help`) görünür:
   > “Uygun” saat boştur. Doktor rolünde saat seçemez ve randevu açamazsınız.
3. Doktor rolünde tüm saat düğmeleri ve **"Randevuyu onayla"** düğmesi pasiftir; görevli doktor yalnızca **B2 — Günlük randevu listesi** üzerinden `Bekliyor` durumundaki randevuları **Tamamlandı** yapabilir.
4. **Hasta** veya **Resepsiyon** rolüne geçildiğinde bu açıklama kutusu gizlenir ve uygun saatler yeniden seçilebilir olur.

---

## 4. Bilinen Sınırlar

- **Yerel saklama:** Veriler hiçbir sunucuya gönderilmez. Tarayıcı izin verirse değişiklikler yalnızca bu tarayıcının yerel deposunda (`localStorage`, anahtar `ygs-klinik-randevu-demo-v1`) saklanır. Klasörü taşımak, farklı tarayıcı/cihaz kullanmak veya tarayıcı verilerini temizlemek kayıtları erişilemez kılar. Tarayıcı yerel saklamaya izin vermezse uygulama yalnız o oturumun belleğinde çalışır ve sayfa yenilenince başlangıç verisine döner; sayfanın altındaki **Kaydetme** satırı gerçek durumu gösterir.
- **Tek sekme:** Uygulamayı aynı anda **tek sekmede** kullanın. Sekmeler, tarayıcılar veya cihazlar arasında eşzamanlama ve eşzamanlı çakışma engelleme garantisi yoktur; ikinci bir sekme diğer sekmenin yaptığı kaydı üzerine yazabilir.
- **Sahte (sentetik) veri:** Ekrandaki tüm hasta adları (`Ece Yılmaz`, `Kaan Demir`), doktorlar (`Doktor Deniz Arı`, `Doktor Selin Kaya`), tarihler (`12–13 Kasım 2030`) ve başlangıç kayıtları (`R001–R007`) eğitim amaçlı **sahte (sentetik)** verilerdir. Gerçek hasta veya kişisel veri girmeyin. Üstteki rol seçici gerçek kimlik doğrulama ya da güvenlik sağlamaz.

Daha ayrıntılı teknik sınırlar için paketteki `BILINEN_KISITLAR.md` dosyasına bakabilirsiniz.
