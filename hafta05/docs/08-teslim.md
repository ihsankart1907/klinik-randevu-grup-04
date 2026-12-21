# 5. hafta — Teslim kaydı ve kişisel açıklama

Sürüm 0.1 · Tarih: 21.12.2026 (saatler Türkiye saatidir, UTC+3) · Ekip: Grup 04 (İhsan Kart, Metin Efe Uğur, Ramazan Berat Koç)

Hazırlayan: Metin Efe Uğur · İnceleyen: Ramazan Berat Koç / İhsan Kart · İlgili Issue: [#33](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/33)

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 1. Teslim sürümü özeti

| Alan | Kayıt |
|---|---|
| Depo | `https://github.com/metinefeugur7-wq/klinik-randevu-grup-04` |
| H5 başlangıç sürümü | `main` `4b40375` (`4b40375838b6a2c9a8bcfdbf5db4f8bbd0f6bead`, PR `#32`, 21.12.2026 18:09) |
| H5 ana birleşme sürümü | `main` `64c9e5a` (`64c9e5a935612fd1bdb37eb118b3e57e78368be3`, PR `#35`, 21.12.2026 19:27) |
| H4 kayıt düzeltmesi sonrası `main` | `main` `0317695` (`031769529d881b9a9d212f626f37ed444617ce75`, PR `#37`, 21.12.2026 19:37) |
| Kapanış dalı | `docs/h5-teslim` (`0317695` üzerinden açıldı; `07-commit-pr.md`, `08-teslim.md`, `hafta05/README.md`) |

## 2. Görev bazlı teslim, SHA, sonuç ve inceleme tablosu

| Görev | Sorumlu | Tarih ve saat (TR) | Commit / Birleşme SHA | Sonuç | İnceleme bağlantısı |
|---|---|---|---|---|---|
| **5.1** H5 Issue `#33`, `feat/h5-moduler-uygulama` dalı ve `01-baslangic.md` | Metin Efe Uğur | 21.12.2026 18:20 · 18:31 | `6848290`, `6c66baa` | Tamamlandı (`main` `4b40375` tabanlı) | [PR #35](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35) |
| **5.2** Katman ve modül sözleşmesi (`02-sozlesme.md`) | Metin Efe Uğur | 21.12.2026 19:04 | `95bcec6` | Tamamlandı (`KlinikDemo` / `KlinikRepository` / `KlinikRules` + `{applied, persistent}`) | [Ramazan incelemesi (PR #35)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35#issuecomment-7918605113) |
| **5.3** Veri erişimi (`src/demo-data.js`, `src/repository.js`, `03-veri-erisimi.md`) | Metin Efe Uğur | 21.12.2026 18:21 · 18:30 · 19:04 · 19:20 | `46e0c10`, `8dd4a2c`, `95bcec6`, `4f85838` | Tamamlandı (UMD, savunmacı kopyalama, `flush()` notu eklendi) | [Ramazan incelemesi (PR #35)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35#issuecomment-7918605113) |
| **5.4** İş kuralları (`src/rules.js`, `04-is-kurallari.md`) | Ramazan Berat Koç | 21.12.2026 18:23 · 18:25 · 18:35 | `ef56c46`, `443fa95`, `280f4f9`, `f2b6d09` | Tamamlandı (DOM/storage bağımsız, UMD `KlinikRules`) | [İhsan incelemesi (PR #35)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35#pullrequestreview-6444015297) |
| **5.5** Arayüz bağlantısı (`src/ui.js`, `index.html`, `05-arayuz.md`) | İhsan Kart | 21.12.2026 18:39 · 18:57 · 19:19 · 19:24 | `a819c31` → `f35328e` (PR `#34`); `7cd95c1` → `3da50c6` (PR `#36`) | Tamamlandı (`file://` açılışı, iptal/vazgeçme ve `persistent: false` uyarısı doğrulandı) | [Metin onayı (PR #34)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/34#pullrequestreview-6443638046) · [Metin onayı (PR #36)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/36#pullrequestreview-6444250279) |
| **5.6** Sekiz ilk kontrol ve karar tablosu testleri (`tests/`, `06-kontrol.md`) | Ramazan Berat Koç + Metin (Windows doğrulaması) | 21.12.2026 18:24–18:25 · 18:58 · 19:05 | `65f1008`, `773ba0c`, `9133c87`, `2785faf`, `8c24497` | Geçti: `h5-smoke` **8/8**, `h5-dk` **7/7** (Linux Node `v22.23.5` ve Metin Windows taze klon Node `v24.19.0`) | [İhsan incelemesi (PR #35)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35#pullrequestreview-6444015297) |
| **5.7** Ana H5 birleşmesi (`feat/h5-moduler-uygulama` → `main`) | Metin Efe Uğur | 21.12.2026 19:27 | `64c9e5a` (PR `#35`) | Birleşti (19 commit, 14 dosya, çakışmasız) | [PR #35](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35) |
| **Ek** H4 kayıt düzeltmesi (`00` ve `04`) | Ramazan Berat Koç | 21.12.2026 19:30–19:37 | `72b21a9`, `635c568` → `0317695` (PR `#37`) | Birleşti (`00` kaydı ve H5 tabanı `4b40375` düzeltildi) | [Metin onayı (PR #37)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/37#pullrequestreview-6444435313) |
| **5.8** H5 kapanış belgeleri (`07-commit-pr.md`, `08-teslim.md`, `hafta05/README.md`) | Metin Efe Uğur | 21.12.2026 | `docs/h5-teslim` (bu PR) | İnceleme bekliyor | Bu PR |

## 3. Gerçekleşen doğrulamaların özeti

- **Otomatik 8 ilk kontrol (`node --test tests/h5-smoke.test.cjs`):**
  - `f35328e` (Linux, Node `v22.23.5`, 21.12.2026 18:57): **8/8 geçti, 0 başarısız** (`95.10 ms`).
  - `2785faf` (Metin Windows taze klon, Node `v24.19.0`, 21.12.2026 19:02): **8/8 geçti, 0 başarısız** (`83.04 ms`).
- **Karar tablosu testleri (`node --test tests/h5-dk.test.cjs`, DK-K01–DK-K07):** Her iki ortamda **7/7 geçti, 0 başarısız** (Windows'ta `80.44 ms`).
- **Doğrudan `file://` tarayıcı açılışı:** `index.html` yerel HTTP sunucusu olmadan açıldı; **Chrome (Claude çalışma alanında, Ramazan adına, 4 adım)**, **Edge headless (Metin)** ve **Playwright Chromium (İhsan — PR `#34` kaydı)** ile `R001` başlangıç durumu, vazgeçme (`confirm=false`), iptal (`confirm=true`), saat açılması ve yenileme kalıcılığı doğrulandı.

## 4. Açık kalanlar ve ölçülmeyenler

- **NFR-01–NFR-03** (klavye, erişilebilirlik, performans): Bu haftada **Ölçülmedi**.
- **Gerçekleşen kişi-saat emeği:** Dakika bazında ayrı kayıt tutulmadı (**Ölçülmedi**; ortak çalışma penceresi `21.12.2026 18:10–19:45` arasında yürütüldü).
- **`06-kontrol.md` §5:** Ramazan'ın kendi bilgisayarındaki tekrar çalıştırma ve ek tarayıcı kontrolleri tamamlandı: [PR #39](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/39) (macOS Terminal kaydı, `7fd5374`, `8/8` ve `7/7`, birleşme `695b3db`) ve [PR #41](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/41) (diğer roller, sıfırlama ve saklama hatası — otomatik betikle, elle değil; birleşme `24e9bb3`).
- **H4 karar kartı (`hafta04/kartlar/01-karar-tablosu-ve-kanit.md`):** H4 dondurulmuş kartındaki satırlar hâlâ `"Yürütülmedi"` olarak korunuyor; H5 test sonuçları `hafta05/docs/06-kontrol.md` §4'tedir.
- **Issue `#33`:** H5 PR'ları (`#35` `64c9e5a`, `#38` `7fd5374`, `#39` `695b3db`) `main`'e birleşti; Issue `#33` kapatıldı.
- **`S-01–S-04`** açık soruları henüz karara bağlanmamıştır.

## 5. Kişisel açıklamalar

### Kişisel açıklama — Metin Efe Uğur (metinefeugur7-wq)

5. haftada `main` `4b40375` üzerinden `#33` numaralı Issue'yu açıp `feat/h5-moduler-uygulama` dalını oluşturdum; `01-baslangic.md`, `02-sozlesme.md`, `03-veri-erisimi.md`, `src/demo-data.js` ve `src/repository.js` dosyalarını hazırladım. Depo katmanında özellikle savunmacı kopyalamaya (`findById`/`list`/`snapshot` kopya döndürür) ve bellek değişikliği ile kalıcılık sonucunun ayrılmasına (`{ applied, persistent }`) dikkat ettim.

Bu haftada benim için en somut teknik ders modül biçimi seçimi oldu: `demo-data.js` ve `repository.js`'i başta ES modülü olarak yazmıştım; ancak `index.html`'in doğrudan `file://` ile çift tıklayarak açılabilmesi için Ramazan'la konuşup tüm katmanları klasik UMD kalıbına (`KlinikDemo`, `KlinikRepository`, `KlinikRules`) çevirdik. Ayrıca İhsan'ın `src/ui.js` + `index.html` (PR `#34`) ve `05-arayuz.md` (PR `#36`) değişiklikleriyle Ramazan'ın H4 kayıt düzeltmesini (PR `#37`) inceleyip onayladım, dalı kendi Windows bilgisayarıma temiz klonlayıp 8 duman ve 7 karar tablosu testini bizzat çalıştırdım (`15/15` geçti) ve sonucu `06-kontrol.md` §5'e ekledim. Bir sonraki çalışmada modül yükleme yöntemini (tarayıcı `file://` vs. HTTP sunucusu) ilk kodu yazmadan önce sözleşmede baştan sabitleyeceğim.

### Kişisel açıklama — Ramazan Berat Koç (beratkoc33)

Bu hafta İş Kuralları katmanını (src/rules.js) ve sekiz ilk kontrolü (tests/h5-smoke.test.cjs, H5-S01–S08) hazırladım. Kural dosyasını öğretmen örneğinden uyarlayarak yazdım; iptal uygunluğu sırayla kayıt, rol, sahiplik ve durum kontrolleriyle denetleniyor ve onaydan sonra yeniden denetleniyor. Bu uyarlamayı 04-is-kurallari.md belgesinde açıkça belirttim. Sekiz testi çalıştırdım; sonuç 8/8 geçti, başarısız test çıkmadı. Kaydı 06-kontrol.md belgesine ham çıktıyla işledim (f35328e, 21.12.2026 18:57, Node v22.23.5). İncelemem olarak Metin'in repository.js, demo-data.js, 02-sozlesme.md ve 03-veri-erisimi.md dosyalarını sözleşmeyle karşılaştırdım. İhsan'ın src/ui.js ve index.html dosyalarını (PR #34) birleştirme sonrasında inceledim; engelleyici bulgu çıkmadı. Kendi dosyalarımı İhsan inceledi. Klavye erişimi (NFR-03) ve performans ölçülmedi; kod, belge ve testler yapay zekâ asistanı yardımıyla hazırlandı.

Yardım beyanı: Claude (yapay zekâ asistanı) yardımıyla hazırlandı; Ramazan okudu ve onayladı.

### Kişisel açıklama — İhsan Kart (ihsankart1907 · 24118001)

Bu hafta arayüz bağlantısı (`5.5`) ile iş kuralları (`5.4`) ve test/kontrol kaydı (`5.6`) incelemelerini üstlendim:
- **Arayüz bağlantısı (5.5):** `index.html` içindeki satır içi betiği çıkarıp klasik `<script src>` (UMD) sırasıyla (`demo-data`, `repository`, `rules`, `ui`) yükledim ve `src/ui.js` dosyasını yazdım (PR `#34`). Oluşturma, iptal, tamamlama, ekran listeleme ve sıfırlama işlemlerinin tamamını tek ortak `createService(createRepository())` örneği üzerinden bağladım; arayüzün randevu dizisine veya `localStorage`'a doğrudan dokunmamasını, onay penceresinin yalnız `cancelEligibility` geçtiğinde açılmasını ve `persistent: false` olduğunda kullanıcıya açık bellek uyarısı gösterilmesini sağladım. Bu yapıyı `hafta05/docs/05-arayuz.md` belgesinde belgeledim (PR `#36`).
- **Bağımsız incelemeler (5.4 ve 5.6):** Ramazan'ın `src/rules.js` ile `04-is-kurallari.md` dosyalarını H4 karar tablosu (`DK-K01–K07`) ve `index.html` davranışıyla karşılaştırıp PR `#34` yorumunda inceledim. Ardından `tests/helpers.cjs`, `tests/h5-smoke.test.cjs` ve `06-kontrol.md` dosyalarını inceleyip testleri bağımsız olarak çalıştırdım (`8/8` smoke, `7/7` DK) ve bulgularımı Issue `#33` ile PR `#35`'e kaydettim.
- **Öğrendiğim ve dikkat ettiğim:** Modül biçiminin (ES modülünden klasik UMD'ye geçişin) `file://` üzerinden sunucusuz çalışmak için neden kritik olduğunu gördüm; ayrıca 4. haftadaki B-02 bulgusundan ders çıkarıp bu hafta hiçbir PR'ı onay gelmeden birleştirmedim. NFR-01–03 bu hafta ölçülmedi ve belgelerde "Ölçülmedi" olarak bırakıldı.

Yardım beyanı: Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.
