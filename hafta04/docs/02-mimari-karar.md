# 4. hafta — Mimari karar (`H4-MK-01`) ve mevcut/önerilen yapı (M-07)

Ekip: Grup 04 — İhsan Kart, Metin Efe Uğur, Ramazan Berat Koç  
Tarih: 21.12.2026  
Sürüm: 0.2 (Grup 04 `H4-P0`/`H4-P1` ve `H4-DK-01` ile uyumlu; PR incelemesi bekleniyor)  
Sorumlu: İhsan Kart · İnceleyen: Ramazan Berat Koç  
Başlangıç sürümü: `main` — f64c82d (3. hafta kapanışı; `index.html` son değişiklik commit'i `9b28116`, blob `9ffaf37`, SHA-256 `53e076a7c6cbb67d9ef2491158d1b04b53b2a65f61a9d6dc5ddbc0f2e6b8f07c`)  
İlgili belgeler: `03-is-plani-ve-riskler.md` (`H4-P1`) · `../kartlar/01-karar-tablosu-ve-kanit.md` (`H4-DK-01`)  
İlgili diyagram: `../diyagramlar/01-mevcut-ve-onerilen-mimari.drawio` · `../diyagramlar/01-mevcut-ve-onerilen-mimari.png`  
Yardım beyanı: Yapay zekâ asistanı yardımıyla taslak olarak hazırlandı; İhsan okudu, kendi sözleriyle onayladı.

## 1. Kapsam ve önemli ayrım

Bu belge, Klinik Randevu uygulamasının **bugün çalışan mevcut kod yapısını** (`index.html`) inceler ve 5. haftada uygulanması planlanan **`H4-MK-01` katmanlı mimari kararını** (`01 Arayüz`, `02 İş Kuralları`, `03 Randevu Deposu`) tanımlar.

> **Önemli not:** Bu belgedeki önerilen yapı bir **4. hafta tasarım kararıdır**, kök `index.html` bu haftada değiştirilmez ve önerilen katmanlar henüz kodlanmamıştır. Bugün çalışan gerçek sürüm hâlâ tek dosyalı `index.html` prototipidir (`main` — `f64c82d`).

## 2. Mevcut kodun yapısı (`index.html`)

Mevcut sürüm, 317 satırlık tek bir `index.html` dosyası içinde çalışan istemci taraflı çevrimdışı prototiptir. Arayüz, iş kuralları, rol kontrolleri ve veri saklama aynı dosya ve aynı `<script>` IIFE kapsamı içinde iç içe bulunur:

| Sorumluluk alanı | Mevcut dosyadaki yeri (`index.html`) | Mevcut davranış ve sınır |
|---|---|---|
| **Arayüz (HTML + CSS + DOM)** | Satır 9–65 (HTML/CSS), `renderControls`, `renderSlots`, `renderAppointments`, `renderSummary`, `renderStorage`, `render`, `notify` ve olay dinleyicileri | B1 (saatler), B2 (liste), B3 (toplamlar) ve iptal kuralı kutusu (`#cancel-rules`) doğrudan DOM manipülasyonu ile güncellenir. |
| **Rol ve yetki kontrolleri** | `state.role`, `canBook()`, `canViewDaily()`, `canCancel(a)`, `canComplete(a)` | Roller yalnızca tarayıcı içi simülasyondur. Gerçek kimlik doğrulama veya sunucu tarafı yetki kontrolü yoktur (`BILINEN_KISITLAR.md`). |
| **İş kuralları ve işlemler** | `occupiedAt()`, `scopedAppointments()`, `bookAppointment()`, `cancelAppointment(id)`, `completeAppointment(id)` | `BR-01` kontrolü ve durum geçişleri (`pending → completed`, `pending → cancelled`) doğrudan UI akışına bağlıdır. Özellikle `cancelAppointment(id)` içinde `window.confirm(...)` çağrısı iş kuralının ortasındadır; ardından doğrudan `saveData()` ve `render()` çağrılır. |
| **Veri saklama ve doğrulama** | `seedData()`, `validateData()`, `loadData()`, `saveData()`, `STORAGE_KEY`, `schema: 1` | Kayıtlar yalnızca açılan tarayıcının `localStorage` alanında (veya izin yoksa oturum belleğinde) tutulur. En fazla 1.000 kayıt, sabit 2 hasta / 2 doktor / 2 tarih; sekmeler veya cihazlar arası eşzamanlılık koruması yoktur. |

### Mevcut yapıda neden değişiklik gerekiyor?

1. **Test ve bakım zorluğu:** İş kuralları (`BR-01`, `canCancel`, `DK-K01–DK-K07` koşulları) DOM'a, `window.confirm`'e ve `localStorage`'a doğrudan bağlı olduğu için her karar satırını yalıtılmış başlangıç verisiyle bağımsız doğrulamak zordur.
2. **Eşzamanlı ekip çalışması sınırı:** Her şey tek `<script>` bloğunda iç içe olduğu için 3 kişilik ekipte (`H4-P1`: `B`, `C`, `D` görevleri) paralel çalışmak çakışma riski doğurur.
3. **Kalıcılık ve büyüme sınırı (`RSK-02`, `S-04`):** `saveData()` hatasını üst katmanlara açık bir sözleşmeyle (`persisted`) bildirmez; ileride ortak veritabanına veya MVC sunucu yapısına geçmek için veri erişiminin iş kurallarından ayrılması gerekir.

## 3. Mimari karar (`H4-MK-01`): Üç Katmanlı Yapı (Önerilen yapı)

5. haftada mevcut işlevsel davranışı (`FR-01`–`FR-06`, `BR-01`, `AC-03`, `ALT-01` ve `H3` iptal açıklığı) bozmadan uygulamayı **üç ayrı sorumluluk katmanına** ayırmayı öneriyoruz:

| Katman | Sorumluluğu | Sözleşme ve mevcut kod karşılığı |
|---|---|---|
| **01 — Arayüz (UI / Görünüm)** | B1 (uygun saatler), B2 (randevu listesi), B3 (günlük toplamlar), bildirim (`notify`), onay/vazgeçme (`window.confirm`) ve görünüm yenileme (`render*`) akışını yürütmek. İş kuralı ve `localStorage` kodu içermez. | İş kuralı katmanından dönen `{ ok, reason, persisted }` sonucuna göre kullanıcı mesajını ve ekranı günceller (`H4-P1` görevi `D`). |
| **02 — İş Kuralları (Kurallar / Domain)** | İptal uygunluğu (`canCancel`), durum geçişleri (`Bekliyor → İptal edildi` / `Tamamlandı`), `BR-01` saat sonucu ve karar tablosundaki 7 satırın (`DK-K01–DK-K07`) kural mantığını DOM'dan ve `window.confirm`'den bağımsız uygulamak. | Yalnızca depo sözleşmesini (`findById`, `list`, `update`) kullanır; her işlemde standart `{ ok, reason, persisted }` sonucu döndürür (`H4-P1` görevi `C`). |
| **03 — Randevu Deposu (Repository / Depo)** | Randevu verisini okuma, listeleme, güncelleme, şema doğrulama (`validateData`, mevcut `STORAGE_KEY` ve `schema: 1`) ve `localStorage` / bellek kalıcılık durumunu yönetmek. | `findById`, `list`, `update` arayüzünü sunar ve kalıcılık başarısını `persisted` bayrağıyla üst katmana bildirir (`H4-P1` görevi `B`). İleride `S-04` onaylanırsa ortak veritabanı adaptörü aynı sözleşmenin arkasına eklenebilir. |

### Ortak katman sözleşmesi (5. hafta `A` görevi için temel)

- **Depo arayüzü:** `findById(id)`, `list(filter?)`, `update(id, patch)` — mevcut `STORAGE_KEY` ve `schema: 1` veri biçimi korunur.
- **İşlem sonuç sözleşmesi:** `{ ok, reason, persisted }` — `ok` işlemin kural açısından geçip geçmediğini, `reason` red/bilgi nedenini, `persisted` ise değişikliğin `localStorage`'a yazılıp yazılamadığını belirtir (gizli modda veya depolama kapalıyken yanlış başarı bildirimi önlenir; bkz. `H4-R04`).

### Bu kararın beklenen kazanımları (hedef)

- **Yalıtılmış test ve kanıt (`H4-DK-01`):** `02 İş Kuralları` DOM ve `window.confirm`'den ayrıldığı için `DK-K01–DK-K07` satırlarının tamamı (özellikle `DK-K05` Tamamlandı ve `DK-K06` İptal edildi ayrımı) taze test verisiyle bağımsız doğrulanabilir.
- **3 kişilik ekipte paralel geliştirme (`H4-P1`):** Ortak sözleşme (`A`) sabitlendikten sonra `B` (Depo — İhsan), `C` (Kurallar — Ramazan) ve `D` (Arayüz — Metin) birbirini engellemeden paralel yürüyebilir ve `G` adımında çapraz inceleme yapılabilir.
- **İleride MVC ve ortak veritabanına geçiş kolaylığı:** `README.md` ve `docs/01-vizyon-kapsam.md`'de sonraki aşamalar için öngörülen sunucu/MVC ve ortak veritabanı (`S-04`) hedefine geçilirken iş kuralları katmanı bozulmadan korunur.

## 4. Mevcut kod ile önerilen yapının karşılaştırması

| Boyut | Mevcut kod (`index.html`, bugün çalışan) | Önerilen yapı (`H4-MK-01`, 3 katmanlı hedef) |
|---|---|---|
| **Yapı / ayrım** | Tek dosya (`index.html`, 317 satır), tüm katmanlar tek IIFE içinde iç içe. | Üç ayrı katman: `01 Arayüz`, `02 İş Kuralları`, `03 Randevu Deposu`. |
| **İş kuralı (`BR-01`) ve iptal** | `cancelAppointment` içinde `window.confirm`, `canCancel`, `saveData` ve `render` bir arada. | `02 İş Kuralları` DOM ve `window.confirm`'den bağımsız; `{ ok, reason, persisted }` döndürür. |
| **Veri saklama** | `loadData` / `saveData` doğrudan işlevlerden çağrılır; `localStorage` hatası sessizce düşer. | `03 Randevu Deposu` (`findById`, `list`, `update`, `STORAGE_KEY`, `schema: 1`) kalıcılığı `persisted` ile bildirir; `S-04` sonrası ortak DB'ye açık. |
| **Test edilebilirlik** | Kural denemesi için tam tarayıcı oturumu gerekir. | Her `DK-K01–DK-K07` satırı taze veriyle doğrudan `02 İş Kuralları` + `03 Depo` üzerinde sınanabilir. |
| **Mevcut durum** | **Çalışıyor ve test edildi** (`08-test-kaydi.md`: 6/6 işlevsel kontrol). | **Henüz uygulanmadı** (4. hafta mimari kararı; uygulama 5. hafta `A–I`). |

## 5. Mimari diyagram

Diyagramda **sol tarafta mevcut kod (`index.html` — tek dosya ve `localStorage`)**, **sağ tarafta önerilen `H4-MK-01` üç katmanlı yapı (`01 Arayüz` · `02 İş Kuralları` · `03 Randevu Deposu`)** birbirinden ayrı bloklar olarak gösterilmiştir:

- Kaynak dosya: [`01-mevcut-ve-onerilen-mimari.drawio`](../diyagramlar/01-mevcut-ve-onerilen-mimari.drawio)
- Dışa aktarılan görsel (`diagrams.net` üzerinden PNG): [`01-mevcut-ve-onerilen-mimari.png`](../diyagramlar/01-mevcut-ve-onerilen-mimari.png)

## 6. Sınırlar ve kapsam dışı

- Bu karar **yeni ürün davranışı veya yeni rol yetkisi eklemez**. Resepsiyon iptal yetkisi (`S-02`) ve ortak veritabanı (`S-04`) hâlâ açık paydaş sorularıdır.
- Kök `index.html` 4. haftada değiştirilmemiştir; `A–I` uygulama ve `DK-K01–DK-K07` yürütüm sonuçları henüz `Yürütülmedi` / `Ölçülmedi` durumundadır.
- Mimari ayrımın kendisi `NFR-01` (kullanılabilirlik), `NFR-02` (yanıt süresi) veya `NFR-03` (klavye) hedeflerinin sağlandığını kanıtlamaz; bu ölçümler hâlâ **Ölçülmedi** durumundadır.

## 7. İhsan'ın kendi açıklaması

Mevcut uygulamamız olan `index.html` tek bir dosya içinde çalışıyor ve dersin ilk haftalarında prototipi hızlıca incelemek için çok işe yaradı. Ancak koda baktığımızda ekran çizimi (`render*`), yetki ve `BR-01` kuralları (`canCancel`, `occupiedAt`), onay penceresi (`window.confirm`) ve `localStorage` kayıt işlemleri aynı yerde iç içe duruyor. Bu yüzden bir kuralı tek başına test etmek zorlaşıyor ve üç kişi aynı dosya üzerinde birbirini engellemeden çalışamıyor.

Mimari karar (`H4-MK-01`) olarak, 5. haftada mevcut kodu üç ayrı katmana ayırmayı önerdim: kullanıcıya ekranı ve onay penceresini gösteren **01 Arayüz**, `BR-01` ile rol/durum kurallarını DOM'dan bağımsız işleten **02 İş Kuralları** ve mevcut `STORAGE_KEY` / `schema: 1` yapısını koruyarak `findById`, `list`, `update` erişimini yöneten **03 Randevu Deposu**. Katmanlar arasında `{ ok, reason, persisted }` sözleşmesi kullanıldığında hem karar tablosundaki 7 satırı (`DK-K01–DK-K07`) taze veriyle bağımsız test edebileceğiz hem de ileride ortak veritabanına (`S-04`) veya MVC sunucu yapısına geçildiğinde iş kurallarını baştan yazmak zorunda kalmayacağız.

Diyagramda da bu ayrımın karışmaması için bugün çalışan tek dosyalı `index.html` yapısını sol tarafa, önerilen `H4-MK-01` üç katmanlı yapıyı ise sağ tarafa ayrı bir blok olarak çizdim ve `diagrams.net` üzerinden PNG çıktısını aldım.

## 8. Kontrol

- [x] Mevcut kod (`index.html`) gerçek fonksiyon ve sınırlarıyla belgelendi.
- [x] Önerilen yapı (`H4-MK-01`: `01 Arayüz`, `02 İş Kuralları`, `03 Randevu Deposu`) tasarım kararı olarak açıkça ayrıldı; uygulanmış gibi gösterilmedi.
- [x] `H4-P1` (`03-is-plani-ve-riskler.md`) ve `H4-DK-01` (`01-karar-tablosu-ve-kanit.md`) ile sözleşme ve katman adları tutarlı.
- [x] Diyagramda mevcut kod ile önerilen yapı ayrı bölümlerde gösterildi.
- [x] `.drawio` dosyası `diagrams.net`'te açılıp PNG dışa aktarıldı ve görsel doğrulandı.
- [x] İhsan kendi sözleriyle son kez okuyup onayladı.
- [ ] Ramazan Berat Koç bağımsız PR incelemesi yaptı.

Hazırlayan: İhsan Kart  
İnceleyen: Ramazan Berat Koç — inceleme tarihi ve geri bildirim: [PR'da yazılacak]
