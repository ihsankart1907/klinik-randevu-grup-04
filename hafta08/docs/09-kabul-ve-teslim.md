# 8. Hafta — Kabul ve Teslim Kapıları (`0.3.0-rc.1`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026` (Türkiye saati, UTC+3)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / Metin Efe Uğur (`metinefeugur7-wq`)
- **Aday Sürüm:** `0.3.0-rc.1` · **Kaynak Commit:** `fb3eae762adb7515e88ee093184845f011379754`
- **Teslim ZIP'i:** [`hafta08/dagitim/Klinik_Randevu_0.3.0-rc.1.zip`](../dagitim/Klinik_Randevu_0.3.0-rc.1.zip) (`62728` bayt · SHA-256 `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f`)
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Kabul ve Teslim Kapıları Tablosu

Bu tablo `0.3.0-rc.1` sürüm adayının teknik kontrol sonuçlarını ve henüz tamamlanmamış kapıları birbirinden ayırarak gösterir.

| Koşul | Gerçek Durum | Kanıt / Sorumlu |
|---|---|---|
| Aday kaynağı sabit | **Tamamlandı** | [`hafta08/config/surum-adayi.json`](../config/surum-adayi.json) (`fb3eae76...`, Ramazan) |
| Paket iki üretimde ve iki işletim sisteminde aynı | **Tamamlandı** | `H8-P01`, [`04-tekrarlanabilirlik.md`](04-tekrarlanabilirlik.md) (Ramazan Linux + Metin Windows + İhsan Linux: `05a62bde...`) |
| Tam içerik, bozulma ve kaynak kontrolü | **Tamamlandı** | `H8-P02–H8-P08` **8/8 PASS**, [`05-butunluk-kontrolu.md`](05-butunluk-kontrolu.md) (Metin Windows + İhsan Linux) |
| İş kuralları (Node.js otomatik testleri) | **40/40 Node geçti** | [`06-paketten-test.md`](06-paketten-test.md) (Metin Windows + İhsan Linux) |
| Kaynakta tarayıcı akışı | **16/16 geçti** | [`06-paketten-test.md`](06-paketten-test.md) (`T01–T06`, `B07–B09`, `ALT02-A/B`, `H7-B01–B05`, Metin Windows Edge) |
| Teslim ZIP'i yeniden üretimle aynı | **Tamamlandı** | [`Klinik_Randevu_0.3.0-rc.1.zip`](../dagitim/Klinik_Randevu_0.3.0-rc.1.zip) (`62728` bayt, `build_candidate.py verify`: **PASS**, `05a62bde...`) |
| Ayıklanmış teslim paketinde davranış (`--app-dir`) | **16/16 geçti** | [`06-paketten-test.md`](06-paketten-test.md) (Metin Windows Edge + İhsan Linux Chromium; negatif `--app-dir` çıkış kodu `2`) |
| Sürüm notu, kullanım yönergesi, paket tarifi ve geri dönüş planı | **Hazır** | [`02-surum-notlari.md`](02-surum-notlari.md), [`PAKET_README.md`](../config/PAKET_README.md), [`01-surum-adayi.md`](01-surum-adayi.md), [`03-paket-tarifi.md`](03-paket-tarifi.md), [`07-geri-donus.md`](07-geri-donus.md), [`10-kaynaklar.md`](10-kaynaklar.md) |
| Bağımsız kişi incelemesi | **Tamamlandı** | Metin'in `05`–`06` ve `184f9ef` kayıtları İhsan tarafından onaylandı (`08-teslim-ve-degerlendirme.md` §3); `07`–`09` ve ZIP Ramazan tarafından [PR #54](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/54)'te onaylandı; [PR #56](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/56)'da `02` ve `10` Ramazan tarafından incelenip Metin tarafından onaylandı; `03` ve `nfr-03` yalnız Metin tarafından incelenip onaylandı (`APPROVED`) |
| `NFR-01` (kullanılabilirlik) / `NFR-02` (yanıt süresi) | **Ölçülmedi** | 4 gerçek katılımcı ve ekran kaydıyla süre ölçümü yapılmadı |
| `NFR-03` (klavye / odak görünürlüğü) | **Ölçüt sağlanmadı (açık iş)** | [`nfr-03-klavye.md`](nfr-03-klavye.md) (otomatik Chromium denemesi: 4 işlem tamamlandı ama yeniden çizimde odak `body` öğesine düştü; onay penceresi ve ekran okuyucu sınanmadı) |
| Gerçek alıcı cihazında erişim ve kabul | **Bekliyor** | Alıcı, cihaz, tarayıcı ve kabul kararı aşağıdaki forma işlenecek |
| `release/h8-surum-adayi` → `main` PR ve yeşil CI | **Tamamlandı** | [PR #56](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/56) → `main` `bba3300` (`23.12.2026 21:43 TR`); PR CI [Run #23 (`51407141914`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51407141914) ve `main` CI [Run #24 (`51410096210`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51410096210) **Başarılı** |
| Nihai yayın onayı / GitHub Release / dijital imza | **Yapılmadı** | Ders sürüm adayı olarak sunuldu |
| Geri dönüş tatbikatı | **Yapılmadı** | Yalnız plan hazır ([`07-geri-donus.md`](07-geri-donus.md)) |

**Hazırlık kaydının sonucu:** Teknik kontrolleri (tekrarlanabilir üretim, bütünlük, `40/40` Node, `16/16` paketten tarayıcı) tamamlanmış, incelenebilir ders sürüm adayı (`0.3.0-rc.1`). Bu teknik kayıt tek başına nihai kullanıcı kabulünün tamamlandığını göstermez.

---

## 2. Gerçek Kabul Kaydı — Doldurulacak

*(Gerçek alıcı değerlendirmesi yapıldığında doldurulacaktır; yapılmadan doldurulmaz.)*

| Alan | Gerçek değerlendirme sırasında doldurun |
|---|---|
| Alıcı / tarih / cihaz / tarayıcı | |
| Değerlendirilen ZIP SHA-256 | |
| Açılan uygulama / yapılan akış | |
| Beklenen ve gerçek sonuç | |
| Kabul kararı / açık bulgu | |
| Düzeltme sürümü / yeniden kontrol | |
