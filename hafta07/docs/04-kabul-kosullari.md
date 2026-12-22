# 7. Hafta — Kabul Koşulları (`H7-B01–B05`)

- **Ekip:** Grup 04 · **Hazırlayan:** Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `22.12.2026` · **İş kartı:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) (`H3-04`)
- **Dal:** `feat/h7-doktor-saat-aciklamasi` · **Başlangıç sürümü:** `main` `157093f` (kod değişikliğinden önce)
- **İlgili gereksinimler:** `FR-01`, `FR-02`, `AC-08b`
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlanmıştır.

## Ortak başlangıç

Her denemeden önce örnek veri yeniden yüklenir. Deneme, Doktor Deniz Arı ve 12 Kasım 2030 seçimiyle başlar. Başlangıçta toplam yedi kayıt bulunur ve o günün B3 sayıları `2/1/1/4` olarak görünür.

Açıklama öğesinin kimliği `doctor-slot-help` olarak belirlenir. Beklenen metin şudur: “Uygun” saat boştur. Doktor rolünde saat seçemez ve randevu açamazsınız.

## Kabul tablosu

| Kimlik | Tür | Eylem | Beklenen sonuç | Gerçek sonuç | Kanıt |
|---|---|---|---|---|---|
| `H7-B01` | Olumlu | Doktor rolüne geçilir; saatlerin üstü ve `09:30` okunur. | Açıklama B1 panelinde saat ızgarasından önce görünür. `09:30` saati “Uygun” etiketlidir ve seçime kapalıdır. | Geçti: açıklama saatlerden önce görünmüş; `09:30` “Uygun” ve seçime kapalı kalmıştır. | [`06-test-kaniti.md`](06-test-kaniti.md) (`0b3d439`) |
| `H7-B02` | Olumsuz | Doktor rolünde `09:30` seçilmeye ve onay verilmeye çalışılır. | On saat düğmesinin tümü pasiftir. Onay düğmesi kapalıdır. B3 sayıları ve toplam kayıt sayısı değişmez; yeni kayıt oluşmaz. | Geçti: on saat ve onay düğmesi pasif kalmış; B3 `2/1/1/4` değişmemiş, yeni kayıt oluşmamıştır. | [`06-test-kaniti.md`](06-test-kaniti.md) (`0b3d439`) |
| `H7-B03` | Durum değişimi | Hasta rolünde `09:30` seçilir; Doktor rolüne, ardından yeniden Hasta rolüne geçilir. | Açıklama yalnız Doktor rolünde görünür. Eski seçim temizlenir. Yeniden seçim yapılmadan onay düğmesi pasif kalır. | Geçti: açıklama yalnız Doktor rolünde görünmüş; eski seçim temizlenmiş, onay pasif kalmıştır. | [`06-test-kaniti.md`](06-test-kaniti.md) (`0b3d439`) |
| `H7-B04` | Durum değişimi | Doktor rolünden Resepsiyon rolüne geçilir; Kaan ve `09:30` seçilir, ardından bir kez onaylanır. | Açıklama gizlenir. Yalnız saat seçildiğinde kayıt oluşmaz. Onaydan sonra tek bir `R008` kaydı oluşur ve B3 sayıları `3/1/1/5` olur. | Geçti: seçimde kayıt oluşmamış; onayla Kaan için tek `R008` oluşmuş, B3 `3/1/1/5` olmuştur. | [`06-test-kaniti.md`](06-test-kaniti.md) (`0b3d439`) |
| `H7-B05` | Dar ekran | `390×844` görünümde Doktor rolü açılır ve Doktor Selin Kaya seçilir. | Açıklama yatay taşmaya yol açmaz. `09:30` “Dolu”, `11:00` “Kapalı”, `13:00` “Uygun” görünür. Hiçbir saat seçilemez. | Geçti: yatay taşma görülmemiş (`scrollWidth=390`); saat durumları beklendiği gibi ve seçime kapalıdır. | [`06-test-kaniti.md`](06-test-kaniti.md) (`0b3d439`) |

## Korunacak davranışlar

Yetki ve iş kuralları değiştirilmez. Mevcut `40` Node testi ile `T01–T06`, `B07–B09` ve `ALT02-A/B` tarayıcı senaryoları yeniden çalıştırılır. Metin, `H7-B03` içindeki rol geçişlerini ve `T02` vazgeçme senaryosunu ayrıca tekrar eder.

“Gerçek sonuç” sütunu, `22.12.2026 15:43` tarihinde `0b3d439` sürümünde yapay zekâ asistanının çalışma alanında yürütülen otomatik tarayıcı denemelerine göre doldurulmuştur. `NFR-01–03` bu çalışmada ölçülmemektedir.
