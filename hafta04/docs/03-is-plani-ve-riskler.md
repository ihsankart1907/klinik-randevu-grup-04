# 4. Hafta — İş Planı, Bağımlılıklar, Kritik Yol ve Riskler (`H4-P0` ve `H4-P1`)

- **Ekip:** Grup 04 — Ramazan Berat Koç (`beratkoc33`), Metin Efe Uğur (`metinefeugur7-wq`), İhsan Kart (`ihsankart1907`)
- **Hazırlayan:** Metin Efe Uğur (`metinefeugur7-wq`)
- **İnceleyen:** İhsan Kart (`ihsankart1907`)
- **Tarih:** 21.12.2026
- **Başlangıç sürümü:** `main` `f64c82d` (3. hafta son birleşmesi)
- **Çalışma dalı:** `docs/h4-plan`
- **Referans ortak çalışma penceresi (varsayım):** 3 üyenin birlikte müsait olduğu **3 saat 15 dakikalık (`195 dk`, örn. `16:45–20:00` tek ortak oturum)** penceresi, **5. hafta uygulaması için referans kapasite varsayımı** olarak alınmıştır (kişi başı `3,25 sa`; 3 kişi toplam tavan emek `9,75 kişi-saat`). Bugünkü `21.12.2026 16:45–20:00` oturumu yalnızca 4. hafta tasarım/plan belgeleri içindir.
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

> **Kapsam ve ölçüm durumu notu:** Bu belge 4. hafta planlamasını içerir. Kök `index.html` 4. haftada değiştirilmez; **`A–I` kod yazımı ve test görevleri 5. haftada uygulanacaktır** (henüz yürütülmemiştir). Aşağıdaki `16:45–20:00` saat aralıkları 5. haftadaki 3 saat 15 dakikalık tek ortak oturum için **varsayım** zaman dağılımıdır. Gerçekleşen süre, gerçekleşen emek ve karar tablosu test sonuçları ölçülmediği için **`Ölçülmedi`** / **`Yürütülmedi`** olarak bırakılmıştır.

---

## 1. Dondurulmuş İlk Plan Özeti — `H4-P0` (Değişiklik Öncesi)

İlk iş planı (`H4-P0`), 4 Kasım 2026 tarihli taslağın değiştirilmeden korunan karşılaştırma kopyasıdır ve tam metni [planlar/01-ilk-is-plani.md](../planlar/01-ilk-is-plani.md) dosyasında dondurulmuştur. Bu belge üzerinde `H4-P0` görev ve süreleri sonradan değiştirilmemiştir.

| Ölçü | `H4-P0` Dondurulmuş Değer (4 Kasım taslağı) | Not |
|---|---|---|
| **Kaynak modeli** | 4 örnek üye (`U1`, `U2`, `U3`, `U4`) | İlk taslakta 4 kişilik örnek model kullanıldı. |
| **Görev süreleri toplamı** | `22 blok` (`11,00 saat`) | `A(2), B(4), C(3), D(3), E(2), F(3), G(2), H(2), I(1)` (1 blok = 30 dk). |
| **Net takvim süresi (kritik yol)** | `16 blok` (`8,00 saat`) | Kritik yol: `A → B → E → F → G → H → I` (`C` ve `D` 1 blok bolluklu). |
| **Toplam tahmini emek** | `17,00 kişi-saat` | `U1: 5,5` · `U2: 6,0` · `U3: 4,0` · `U4: 1,5` kişi-saat. |
| **Gerçekleşen süre / emek** | `Ölçülmedi` | İlk plan yalnızca planlama taslağıdır; yürütülmedi. |

---

## 2. `H4-P0`'dan `H4-P1`'e Neler Değişti?

`H4-P0` dondurulduktan sonra güncel planı (`H4-P1`) doğuran iki somut değişiklik vardır:

1. **Gerçek ekip yapısı, prototip kapsamı ve çalışma penceresi netleşti:**
   - Grup 04 dört değil **3 kişidir** (Ramazan Berat Koç, Metin Efe Uğur, İhsan Kart). `U4` adlı ayrı bir 4. üye bulunmadığından `G` bağımsız inceleme adımı **çapraz inceleme** olarak düzenlendi (hiçbir üye kendi yazdığı `B/C/D` katmanını incelemez).
   - Süreler dersin örnek `8→9 saat` rakamları kopyalanmadan, ~300 satırlık tek dosyalı `index.html` prototipimiz için **gerçek tahminlerimizle** (15 dk katları / dakika cinsinden) yeniden tahmin edildi.
   - Üç üyenin bugün (`21.12.2026`) belirlenen **`16:45–20:00` (`195 dk = 3 saat 15 dakika`)** ortak müsaitliği, **5. hafta uygulama oturumu için referans pencere varsayımı** olarak alındı (kod yazımı 4. haftada değil, 5. haftada yapılacaktır).
2. **Değişiklik kartı eklendi — `H4-DK-01` (PR `#28`, Ramazan):**
   - İlgili kart: [hafta04/kartlar/01-karar-tablosu-ve-kanit.md](../kartlar/01-karar-tablosu-ve-kanit.md) (PR `#28`, Metin tarafından incelenip onaylandı; 7 satırın tamamı henüz `Yürütülmedi` durumundadır).
   - Eklenen kapsam: `DK-K01–DK-K07` (7 satırlık iptal karar tablosu, `DK-K05` `Tamamlandı` ile `DK-K06` `İptal edildi` ayrımı) için kural eşlemesi, her satıra yalıtılmış sentetik başlangıç verisi hazırlanması ve 5. haftada satır bazında yürütüm + kanıt kaydı.
   - **Karar kartı (`H4-DK-01`) kaynaklı ek iş (3 kişilik gerçek taban tahminimize göre):**
     - **`C` görevi:** `30 dk → 60 dk` (**`+30 dk / +0,50 saat`**, Ramazan tek kişi → **`+0,50 kişi-saat`**) — 7 karar satırının kural eşlemesi ve her satır için yalıtılmış başlangıç verisinin hazırlanması.
     - **`F` görevi:** `30 dk → 45 dk` (**`+15 dk / +0,25 saat`**, Metin + İhsan 2 kişi → **`+0,50 kişi-saat`**) — 7 satırın (`DK-K05` ve `DK-K06` ayrı) ayrı başlangıç verisiyle yürütümü ve kanıt sütununun kaydedilmesi.
   - **Plan kararı (`H4-PK-01`):** `G` çapraz incelemesi, `H` düzeltme payı ve `DK-K01–DK-K07` satır bazında kanıt koşulu kısılmadan `H4-DK-01` plana alındı; net takvim süresi `165 dk`'dan **`195 dk`'ya (`3 saat 15 dk`)**, toplam tahmini emek `6,25`'ten **`7,25 kişi-saat`'e** çıktı.

---

## 3. Güncel İş Planı — `H4-P1` (Grup 04 Gerçek 3 Kişilik Plan)

- **Süre birimi ve varsayım:** Dakika (`dk`) ve saat (`sa`). `A–I` görevleri **5. hafta uygulaması** içindir; `t = 0` → örnek ortak oturum başlangıcı `16:45`, `t = 195 dk` → `20:00` (`21.12.2026`'daki 3 saat 15 dakikalık ortak müsaitlik, 5. hafta için referans pencere varsayımı olarak kullanılmıştır).
- **Takvim süresi ile emek ayrımı:** Takvim süresi (net geçen süre), bağımlılıklar ve paralel çalışma altında başlangıçtan bitişe geçen duvar saati süresidir; emek (`kişi-saat`), her görevde çalışan kişi sayısı ile görev süresinin çarpımlarının toplamıdır.

| İş ID | Somut Görev / Çıktı | Öncül | Sorumlu(lar) | Kişi | `DK` Öncesi Taban | `H4-DK-01` Etkisi | `H4-P1` Süre | `H4-P1` Emek | Gerçekleşen |
|---|---|---|---|---:|---:|---:|---:|---:|---|
| **A** | Ortak sözleşme (`findById`, `list`, `update`), örnek kayıtlar, çalıştırma/test koşulları | Yok | Ramazan + İhsan | 2 | 15 dk (0,25 sa) | 0 | **15 dk (0,25 sa)** | 0,50 kişi-saat | Ölçülmedi |
| **B** | Randevu Deposu (`Repository`) erişimi: okuma, güncelleme, `localStorage` kalıcılık sonucu | A | İhsan | 1 | 45 dk (0,75 sa) | 0 | **45 dk (0,75 sa)** | 0,75 kişi-saat | Ölçülmedi |
| **C** | İptal kuralları (`canCancel`), durum geçişi, `BR-01` + **`H4-DK-01` 7 karar satırı eşlemesi ve yalıtılmış veri** | A | Ramazan | 1 | 30 dk (0,50 sa) | **+30 dk** | **60 dk (1,00 sa)** | 1,00 kişi-saat | Ölçülmedi |
| **D** | Arayüz (`window.confirm`, vazgeçme mesajı, `render`/`notify`) akışını kurallara bağlama | A | Metin | 1 | 30 dk (0,50 sa) | 0 | **30 dk (0,50 sa)** | 0,50 kişi-saat | Ölçülmedi |
| **E** | Üç katmanı (`Arayüz + İş Kuralları + Depo`) birleştirme ve ortak güncel veri kontrolü | B, C, D | Ramazan + Metin + İhsan | 3 | 15 dk (0,25 sa) | 0 | **15 dk (0,25 sa)** | 0,75 kişi-saat | Ölçülmedi |
| **F** | Kabul/sınır denemeleri + **`H4-DK-01` 7 satırın (`DK-K01–K07`, `K05`/`K06` ayrı) yürütümü ve kanıt kaydı** | E | Metin + İhsan | 2 | 30 dk (0,50 sa) | **+15 dk** | **45 dk (0,75 sa)** | 1,50 kişi-saat | Ölçülmedi |
| **G** | Bağımsız çapraz inceleme (kimse kendi yazdığı `B/C/D` katmanını incelemez; kod, kanıt, mimari uyum) | F | Ramazan + Metin + İhsan | 3 | 15 dk (0,25 sa) | 0 | **15 dk (0,25 sa)** | 0,75 kişi-saat | Ölçülmedi |
| **H** | İnceleme bulgularının sınırlı düzeltmesi ve etkilenen denemelerin tekrarı | G | Ramazan + İhsan | 2 | 30 dk (0,50 sa) | 0 | **30 dk (0,50 sa)** | 1,00 kişi-saat | Ölçülmedi |
| **I** | İnceleyenle son doğrulama; commit, test ve inceleme kayıtlarıyla teslim paketleme | H | Ramazan + Metin | 2 | 15 dk (0,25 sa) | 0 | **15 dk (0,25 sa)** | 0,50 kişi-saat | Ölçülmedi |
| **Toplam** | **9 Görev (`A–I`)** | — | **3 Kişi** | — | **225 dk (3,75 sa)** | **+45 dk** | **270 dk (4,50 sa)** | **7,25 kişi-saat** | **Ölçülmedi** |

### 3.1. `H4-P1` Bağımlılık Ağı ve Kritik Yol

```mermaid
flowchart TD
    A["A · Sözleşme ve koşullar · 15 dk"]
    B["B · Randevu Deposu (İhsan) · 45 dk"]
    C["C · Kurallar + H4-DK-01 verisi (Ramazan) · 60 dk"]
    D["D · Arayüz (Metin) · 30 dk"]
    E["E · Birleştirme (3 kişi) · 15 dk"]
    F["F · Denemeler + 7 satır kanıt (Metin+İhsan) · 45 dk"]
    G["G · Çapraz bağımsız inceleme (3 kişi) · 15 dk"]
    H["H · Düzeltme ve tekrar (Ramazan+İhsan) · 30 dk"]
    I["I · Son kontrol ve paket (Ramazan+Metin) · 15 dk"]
    A --> B
    A --> C
    A --> D
    B --> E
    C --> E
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    classDef kritik fill:#FFF2DD,stroke:#A65E00,color:#173343,stroke-width:2px
    class A,C,E,F,G,H,I kritik
```

| Başlangıçtan Sona Yol (`H4-P1`) | Süre Hesabı (`dk`) | Saat Karşılığı | Durum |
|---|---|---|---|
| `A → B → E → F → G → H → I` | `15 + 45 + 15 + 45 + 15 + 30 + 15 = 180 dk` | `3,00 saat` | `15 dk` bolluk *(Kart öncesi kritikti)* |
| **`A → C → E → F → G → H → I`** | `15 + 60 + 15 + 45 + 15 + 30 + 15 = 195 dk` | **`3,25 saat` (`3 sa 15 dk`)** | **Kritik Yol (`0 dk` bolluk)** |
| `A → D → E → F → G → H → I` | `15 + 30 + 15 + 45 + 15 + 30 + 15 = 165 dk` | `2,75 saat` | `30 dk` bolluk |

### 3.2. `H4-P1` Erken / Geç Zamanlar (`ES`, `EF`, `LS`, `LF`) ve Bolluk Tablosu

*(Tüm değerler 5. hafta tek ortak oturum varsayımı olan `t = 0 → 16:45` başlangıcına göre dakika cinsindendir. `Bolluk = LS - ES = LF - EF`.)*

| İş ID | Süre (`dk`) | `ES` (`EBa`) | `EF` (`EBi`) | `LS` (`GBa`) | `LF` (`GBi`) | Bolluk (`dk`) | Erken Saat Aralığı (5. hafta varsayımı) | Kritik mi? |
|---|---:|---:|---:|---:|---:|---:|---|---|
| **A** | 15 | 0 | 15 | 0 | 15 | **0** | `16:45–17:00` | **Evet** |
| **B** | 45 | 15 | 60 | 30 | 75 | **15** | `17:00–17:45` | Hayır |
| **C** | 60 | 15 | 75 | 15 | 75 | **0** | `17:00–18:00` | **Evet** |
| **D** | 30 | 15 | 45 | 45 | 75 | **30** | `17:00–17:30` | Hayır |
| **E** | 15 | 75 | 90 | 75 | 90 | **0** | `18:00–18:15` | **Evet** |
| **F** | 45 | 90 | 135 | 90 | 135 | **0** | `18:15–19:00` | **Evet** |
| **G** | 15 | 135 | 150 | 135 | 150 | **0** | `19:00–19:15` | **Evet** |
| **H** | 30 | 150 | 180 | 150 | 180 | **0** | `19:15–19:45` | **Evet** |
| **I** | 15 | 180 | 195 | 180 | 195 | **0** | `19:45–20:00` | **Evet** |

> **Birleşme noktası (`E`) ve bolluk hesabı:** `E` işi `B`, `C` ve `D` bitmeden başlayamaz: `ES(E) = max(60, 75, 45) = 75 dk` (`18:00`). Geri hesapta `LF(B) = LF(C) = LF(D) = LS(E) = 75 dk` olur; bu nedenle `B` görevinde `15 dk`, `D` görevinde `30 dk` bolluk oluşur, `C` ise `0 dk` bollukla kritik kola geçer.

### 3.3. Takvim Süresi, Emek ve Kişi Çakışması Kontrolü (`H4-P1`)

| Üye | Atanan Görevler | Aktif Tahmini Emek | Referans Oturum Penceresi (5. hafta varsayımı) | Çakışma Kontrolü | Gerçekleşen Emek |
|---|---|---:|---|---|---|
| **Ramazan Berat Koç (`beratkoc33`)** | A, C, E, G, H, I | **2,50 kişi-saat** (`150 dk`) | `16:45–20:00` (`3,25 sa`) | Yok (`F` sırasında boş) | Ölçülmedi |
| **Metin Efe Uğur (`metinefeugur7-wq`)** | D, E, F, G, I | **2,00 kişi-saat** (`120 dk`) | `16:45–20:00` (`3,25 sa`) | Yok (`A`, `H` ve `D` sonrası bollukta boş) | Ölçülmedi |
| **İhsan Kart (`ihsankart1907`)** | A, B, E, F, G, H | **2,75 kişi-saat** (`165 dk`) | `16:45–20:00` (`3,25 sa`) | Yok (`I` ve `B` sonrası bollukta boş) | Ölçülmedi |
| **Toplam / Pencere** | **`A–I` (9 görev)** | **7,25 kişi-saat** | **Net takvim süresi: 3,25 saat (`195 dk`)** | **Hiçbir aralıkta aynı kişide 2 iş yok** | **Ölçülmedi** |

---

## 4. Karşılaştırma Özeti (`H4-P0`, Kart Öncesi 3 Kişilik Taban ve `H4-P1`)

| Ölçüt | `H4-P0` (4 Kasım, 4 kişi `U1–U4`) | 3 Kişilik Taban (`H4-DK-01` Öncesi) | `H4-P1` (`H4-DK-01` Dahil) | Yalnız `H4-DK-01` (PR `#28`) Farkı |
|---|---|---|---|---|
| **Etkilenen işler** | — | `C: 30 dk`, `F: 30 dk` | `C: 60 dk`, `F: 45 dk` | **`C (+30 dk)` ve `F (+15 dk)`** |
| **Görev süreleri toplamı** | `22 blok` (`11,00 sa`) | `225 dk` (`3,75 sa`) | **`270 dk` (`4,50 sa`)** | **`+45 dk` (`+0,75 saat`)** |
| **Net takvim süresi (kritik yol)** | `16 blok` (`8,00 sa`) | `165 dk` (`2,75 sa`) | **`195 dk` (`3,25 sa`)** | **`+30 dk` (`+0,50 saat`)** |
| **Toplam tahmini emek** | `17,00 kişi-saat` | `6,25 kişi-saat` | **`7,25 kişi-saat`** | **`+1,00 kişi-saat`** (`C: +0,50`, `F: +0,50`) |
| **Kritik yol** | `A → B → E → F → G → H → I` | `A → B → E → F → G → H → I` | **`A → C → E → F → G → H → I`** | Kritik kol `B`'den `C`'ye geçti |
| **Gerçekleşen ölçüm** | `Ölçülmedi` | `Ölçülmedi` | `Ölçülmedi` | Kart satırları `Yürütülmedi` |

> **Neden `+45 dk` ek iş, takvim bitişini yalnız `+30 dk` uzattı?** `H4-DK-01` öncesinde `C` görevi `30 dk`, paralelindeki `B` görevi ise `45 dk` olduğu için `C`'nin **`15 dk` bolluğu** vardı. `C`'ye eklenen `+30 dk`'nın ilk `15 dk`'sı bu bolluk tarafından emildi; kalan `+15 dk` `E`'yi `17:45`'ten `18:00`'e itti. `F` zaten kritik yol üzerinde olduğundan `F`'deki `+15 dk` doğrudan bitişe eklendi (`+15 + 15 = +30 dk`). Böylece bitiş `19:30`'dan tam **`20:00`** sınırına ulaştı.

### PR `#28` (`H4-DK-01`) Bölüm 5 İçin Özet Kayıt
- **Etkilenen işler:** `C` (`30 dk → 60 dk`, `+30 dk`) ve `F` (`30 dk → 45 dk`, `+15 dk`).
- **Süre ve emek farkı:** Görev süreleri toplamı **`+45 dk (+0,75 saat)`**; net takvim süresi **`+30 dk (+0,50 saat)`** (`165 dk → 195 dk`, kritik yol `B`'den `C`'ye geçti, `16:45–20:00` penceresinin tamamı doldu); toplam emek **`+1,00 kişi-saat`** (`6,25 → 7,25 kişi-saat`: `C`'de Ramazan `+0,50`, `F`'de Metin + İhsan `+0,50`). Gerçekleşen süre/emek: **`Ölçülmedi`**.

---

## 5. Gerçek Risk Kaydı (`H4-P1`)

| Risk Kodu | Risk Tanımı | İşe / Bitişe Etkisi | Önlem | Sorumlu | İzlenecek İşaret |
|---|---|---|---|---|---|
| **H4-R01** | 5. hafta referans ortak oturum penceresinin (`16:45–20:00`, `195 dk` varsayımı) `H4-P1` sonunda **`0 dk` takvim tamponu** bırakması | Kritik yoldaki (`A→C→E→F→G→H→I`) herhangi bir 15 dk gecikme 5. hafta uygulamasını tek oturum sınırının (`20:00`) dışına taşırır. | `17:00`'de `C` gecikmeden başlatılır; `18:00` birleştirme kapısında sarkma görülürse kalite/inceleme kısılmadan `H–I` ikinci oturuma ayrılır. | Metin Efe Uğur + Ramazan Berat Koç | `18:00` itibarıyla `C` tamamlanmamışsa veya `F` `19:00`'ı aşarsa. |
| **H4-R02** | 5. hafta kod uygulama ve `DK-K01–DK-K07` testlerinin henüz yürütülmemiş olması | Gerçek yürütümde çıkacak beklenmedik bulgular `F` (`45 dk`) ve `H` (`30 dk`) süre tahminlerini aşabilir. | Her karar satırı için bağımsız başlangıç verisi `C`'de hazırlanır; ölçüm yapılana kadar sonuçlar `Ölçülmedi`/`Yürütülmedi` bırakılır. | Metin Efe Uğur + İhsan Kart | `DK-K05` (`Tamamlandı`) veya `DK-K06` (`İptal edildi`) satırlarında beklenmedik durum/sayaç sapması çıkması. |
| **H4-R03** | 3 kişilik ekipte kod yazmayan ayrı bir 4. üye (`U4`) bulunmaması | Bir üyenin kendi yazdığı katmanı incelemesi bağımsız inceleme kuralını ihlal eder. | `G` adımında çapraz inceleme uygulanır (hiçbir üye kendi yazdığı `B/C/D` katmanını incelemez); GitHub PR incelemelerinde yazar-inceleyen ayrımı korunur. | Tüm ekip (Ramazan, Metin, İhsan) | PR veya `G` kaydında aynı kişinin hem yazar hem onaylayan olarak yer alması. |
| **H4-R04** | `A` sözleşmesi netleşmeden `B/C/D` paralel çalışmasına geçilmesi ve `localStorage` kalıcılık sınırı | `E` birleştirme adımında alan adı uyuşmazlığı çıkar veya gizli modda yazma hatası başarı gibi görünür. | `16:45–17:00` aralığında `{ ok, reason, persisted }` sözleşmesi yazılı sabitlenir; mevcut `STORAGE_KEY` ve `schema: 1` yapısı korunur. | İhsan Kart + Ramazan Berat Koç | `E` birleştirmesinde farklı alan adları veya `localStorage` kapalıyken yanlış kalıcı kayıt bildirimi. |
| **H4-R05** | PR `#28` (`docs/h4-karar-kart`) ile `docs/h4-plan` arasındaki Bölüm 5 sayı eşlemesinin kayması | Karttaki Bölüm 5 ile `03-is-plani-ve-riskler.md` sayıları tutarsız kalır. | `docs/h4-plan` yalnızca plan dosyalarını içerir; Bölüm 5 için kesin `H4-DK-01` süre/emek farkı PR `#28`'e birebir aktarılır ve incelemede kontrol edilir. | Metin Efe Uğur + Ramazan Berat Koç | PR `#28` Bölüm 5 değerlerinin bu belgedeki Bölüm 4 özetiyle uyuşmaması. |
