# H4-P0 — İlk İş Planının Sabit Karşılaştırma Kopyası (Grup 04)

- **İlk taslak tarihi:** 4 Kasım 2026 · **Kayıt tarihi:** 21.12.2026
- **Ekip:** Grup 04 — Ramazan Berat Koç (`beratkoc33`), Metin Efe Uğur (`metinefeugur7-wq`), İhsan Kart (`ihsankart1907`) *(aşağıdaki dondurulmuş 4 Kasım taslağında örnek 4 kişilik `U1–U4` modeli korunmuştur)*
- **Başlangıç sürümü:** `main` `f64c82d`
- **İnceleyen:** İhsan Kart (`ihsankart1907`)
- **Durum:** Değişiklik kartı (`H4-DK-01`) öncesindeki dondurulmuş ilk iş planıdır (`H4-P0`). İçindeki görev ve süreler değiştirilmeden korunmuştur; güncel `H4-P1` planı ve fark hesabı [03-is-plani-ve-riskler.md](../docs/03-is-plani-ve-riskler.md) belgesindedir. Gerçekleşen süre/emek: `Ölçülmedi`.
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

---

## 1. Kapsam ve Planlama Varsayımları
- **Amaç:** [02-mimari-karar.md](../docs/02-mimari-karar.md) içinde alınan `H4-MK-01` katmanlı mimari kararını (`01 Arayüz`, `02 İş Kuralları`, `03 Randevu Deposu`) 5. haftada uygulamak ve mevcut `FR-03`, `BR-01`, `AC-03`, `ALT-01` ile `H3` kabul koşullarını bozmadan doğrulamak için 9 görevlik (`A–I`) ilk iş planını oluşturmak.
- **Süre birimi:** **1 çalışma bloğu = 30 dakika (0,5 saat)** net çalışma.
- **Başlangıç noktası:** `t = 0` (uygulama çalışmasına başlanacak an). Molalar ve ders dışı günler hariç net çalışma bloğu hesabıdır.
- **Ekip ve kaynak ataması (Grup 04):**
  - `U1` (Üye 1): Ortak sözleşme (`A`), Randevu Deposu (`B`), Birleştirme (`E`), Düzeltme (`H`), Son paketleme (`I`)
  - `U2` (Üye 2): Ortak sözleşme (`A`), İş kuralları (`C`), Birleştirme (`E`), Denemeler (`F`), Düzeltme (`H`)
  - `U3` (Üye 3): Arayüz (`D`), Birleştirme (`E`), Denemeler (`F`)
  - `U4` (Üye 4): Kod yazımına katılmaz; Bağımsız inceleme (`G`) ve Son kontrol/paketleme (`I`) görevlerini yürütür.

---

## 2. İlk İş Planı Tablosu (`H4-P0`)

| İş ID | Somut Görev / Çıktı | Öncül İş(ler) | Sorumlu(lar) | Süre: Blok (Saat) | Kişi Sayısı | Emek (Kişi-Saat) |
|---|---|---|---|---:|---:|---:|
| **A** | Ortak sözleşmeyi (`findById`, `list`, `update`), örnek kayıtları ve açılış/test koşullarını netleştir. | Yok | U1 + U2 | 2 (1,0 sa) | 2 | 2,0 |
| **B** | Randevu Deposu (`Repository`) erişimini hazırla: okuma, güncelleme, şema kontrolü ve `localStorage` kalıcılık sonucu. | A | U1 | 4 (2,0 sa) | 1 | 2,0 |
| **C** | İptal uygunluğunu (`canCancel`), durum geçişini ve `BR-01` saat sonucunu DOM ve depodan bağımsız iş kuralı olarak ayır. | A | U2 | 3 (1,5 sa) | 1 | 1,5 |
| **D** | Onay/vazgeçme (`window.confirm`), bildirim mesajı ve görünüm yenileme akışını iş kuralı sonuçlarına bağla. | A | U3 | 3 (1,5 sa) | 1 | 1,5 |
| **E** | Üç katmanı (`UI + Kurallar + Depo`) birleştir; oluşturma, iptal ve tamamlama işlemlerinin ortak güncel veriyi kullandığını doğrula. | B, C, D | U1 + U2 + U3 | 2 (1,0 sa) | 3 | 3,0 |
| **F** | Kabul ve sınır denemelerini (`AC-03`, `ALT-01`, rol/sahiplik/durum reddi, kalıcılık sınırı) çalıştır ve kanıtları kaydet. | E | U2 + U3 | 3 (1,5 sa) | 2 | 3,0 |
| **G** | Kod yazımına katılmayan üye (`U4`) tarafından kod, test kayıtları ve mimari uyumun bağımsız incelenmesi. | F | U4 | 2 (1,0 sa) | 1 | 1,0 |
| **H** | İnceleme bulgularının düzeltilmesi ve etkilenen denemelerin tekrar çalıştırılması. | G | U1 + U2 | 2 (1,0 sa) | 2 | 2,0 |
| **I** | İnceleyenle birlikte son doğrulama; commit, test ve inceleme kayıtlarıyla teslim adayının paketlenmesi. | H | U1 + U4 | 1 (0,5 sa) | 2 | 1,0 |
| **Toplam** | **9 Görev (`A–I`)** | — | **U1–U4** | **22 blok (11,0 sa)** | — | **17,0 kişi-saat** |

---

## 3. Bağımlılık Ağı ve Kritik Yol (`H4-P0`)

```mermaid
flowchart TD
    A["A · Sözleşme ve koşullar · 2"]
    B["B · Randevu Deposu · 4"]
    C["C · İş kuralları · 3"]
    D["D · Arayüz · 3"]
    E["E · Birleştirme · 2"]
    F["F · Denemeler · 3"]
    G["G · Bağımsız inceleme · 2"]
    H["H · Düzeltme ve tekrar · 2"]
    I["I · Son kontrol ve paket · 1"]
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
    class A,B,E,F,G,H,I kritik
```

| Başlangıçtan Sona Yol | Blok Toplamı | Saat Karşılığı | Durum |
|---|---:|---:|---|
| **`A → B → E → F → G → H → I`** | `2 + 4 + 2 + 3 + 2 + 2 + 1 = 16 blok` | **8,0 saat** | **Kritik Yol (0 bolluk)** |
| `A → C → E → F → G → H → I` | `2 + 3 + 2 + 3 + 2 + 2 + 1 = 15 blok` | 7,5 saat | 1 blok (0,5 saat) bolluk |
| `A → D → E → F → G → H → I` | `2 + 3 + 2 + 3 + 2 + 2 + 1 = 15 blok` | 7,5 saat | 1 blok (0,5 saat) bolluk |

---

## 4. Erken / Geç Zamanlar ve Toplam Bolluk Tablosu (`H4-P0`)

| İş ID | Süre (Blok) | En Erken Başlangıç (EBa) | En Erken Bitiş (EBi) | En Geç Başlangıç (GBa) | En Geç Bitiş (GBi) | Toplam Bolluk (`GBa - EBa`) | Kritik mi? |
|---|---:|---:|---:|---:|---:|---:|---|
| **A** | 2 | 0 | 2 | 0 | 2 | **0** | Evet |
| **B** | 4 | 2 | 6 | 2 | 6 | **0** | Evet |
| **C** | 3 | 2 | 5 | 3 | 6 | **1** | Hayır |
| **D** | 3 | 2 | 5 | 3 | 6 | **1** | Hayır |
| **E** | 2 | 6 | 8 | 6 | 8 | **0** | Evet |
| **F** | 3 | 8 | 11 | 8 | 11 | **0** | Evet |
| **G** | 2 | 11 | 13 | 11 | 13 | **0** | Evet |
| **H** | 2 | 13 | 15 | 13 | 15 | **0** | Evet |
| **I** | 1 | 15 | 16 | 15 | 16 | **0** | Evet |

---

## 5. Süre, Emek ve Kaynak Özeti (`H4-P0`)
- **Görev sürelerinin aritmetik toplamı:** `22 blok = 11,0 saat`
- **Ağın net geçen bitiş süresi (Kritik yol):** `16 blok = 8,0 saat` (`E` birleşme noktasında `EBa = max(6, 5, 5) = 6` olduğu için `B`, `C`, `D` paralel yürür)
- **Toplam emek:** `17,0 kişi-saat`
  - **U1:** `A (1,0) + B (2,0) + E (1,0) + H (1,0) + I (0,5) = 5,5 kişi-saat`
  - **U2:** `A (1,0) + C (1,5) + E (1,0) + F (1,5) + H (1,0) = 6,0 kişi-saat`
  - **U3:** `D (1,5) + E (1,0) + F (1,5) = 4,0 kişi-saat`
  - **U4:** `G (1,0) + I (0,5) = 1,5 kişi-saat`
- **Kaynak çakışması kontrolü:** `2–5` blok aralığında `B` (`U1`), `C` (`U2`) ve `D` (`U3`) farklı üyeler tarafından paralel yürütülür; hiçbir zaman bloğunda aynı üyeye iki farklı görev düşmemektedir.
