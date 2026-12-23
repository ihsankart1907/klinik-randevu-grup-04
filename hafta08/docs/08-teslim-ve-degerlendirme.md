# 8. Hafta — Teslim ve Değerlendirme (`0.3.0-rc.1`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026` (saatler Türkiye saatidir, UTC+3)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Ramazan Berat Koç (`beratkoc33`) / Metin Efe Uğur (`metinefeugur7-wq`)
- **Çalışma Dalı:** `release/h8-surum-adayi` · **Aday Adı:** `0.3.0-rc.1`
- **Kaynak `main` Commit (SHA):** `fb3eae762adb7515e88ee093184845f011379754` (`fb3eae7`, [PR #51](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/51))
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Dağıtım Paketi ve Sürüm Kimliği

| Alan | Gerçek Kayıt |
|---|---|
| Dağıtım ZIP dosyası | [`hafta08/dagitim/Klinik_Randevu_0.3.0-rc.1.zip`](../dagitim/Klinik_Randevu_0.3.0-rc.1.zip) |
| Aday sürüm | `0.3.0-rc.1` |
| Kaynak commit SHA | `fb3eae762adb7515e88ee093184845f011379754` |
| Paket boyutu (bayt) | `62728` |
| Paket SHA-256 özeti | `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` |
| Dosya sayısı ve listesi | `9` dosya: `LICENSE`, `README.md`, `SHA256SUMS.txt`, `SURUM.json`, `index.html`, `src/demo-data.js`, `src/repository.js`, `src/rules.js`, `src/ui.js` |
| İlgili PR ve CI kayıtları | Ara aktarım [PR #53](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/53) (`ada5de7`), [PR #54](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/54) (`4adf40d`) · Ana `main` birleştirmesi [PR #56](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/56) → **`bba3300`** (`bba33008b666ecf22886bb6ae4875d8adbdda5e4`, `23.12.2026 21:43 TR`) · PR CI [Run #23 (`51407141914`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51407141914) ve `main` CI [Run #24 (`51410096210`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51410096210) — **Başarılı** |

---

## 2. Teslim Belgeleri ve Teknik Doğrulama Özeti

| Belge / Çıktı | Sorumlu | Özet Sonuç |
|---|---|---|
| [`01-surum-adayi.md`](01-surum-adayi.md), [`02-surum-notlari.md`](02-surum-notlari.md) & [`PAKET_README.md`](../config/PAKET_README.md) | İhsan Kart | `0.3.0-rc.1`, `fb3eae76...`, H7 CI bağlantıları (`#18`, `#22`), sürüm notları, açılış ve sınır yönergesi |
| [`surum-adayi.json`](../config/surum-adayi.json), `scripts/build_candidate.py`, `scripts/check_candidate.py`, [`03-paket-tarifi.md`](03-paket-tarifi.md) | Ramazan Berat Koç | 9 dosyalık sabit paket tanımı ve ders deposundan alınan deterministik üretim/kontrol araçları |
| [`04-tekrarlanabilirlik.md`](04-tekrarlanabilirlik.md) | Ramazan Berat Koç + Metin Efe Uğur | İki ayrı işletim sisteminde (Ramazan Linux Python `3.13.18` ve Metin Windows Python `3.14.6`) + İhsan'ın Linux üretiminde (`Python 3.12`) birebir aynı `62728` bayt ve `05a62bde...` |
| [`05-butunluk-kontrolu.md`](05-butunluk-kontrolu.md) | Metin Efe Uğur *(inceleyen: İhsan)* | `build_candidate.py verify` **PASS**; `check_candidate.py` `H8-P01–H8-P08` **8/8 PASS** |
| [`06-paketten-test.md`](06-paketten-test.md) & `tests/browser_smoke.py` (`--app-dir`) | Metin Efe Uğur *(inceleyen: İhsan)* | Ayıklanan ZIP paketinde **16/16 tarayıcı** (`T01–T06`, `B07–B09`, `ALT02-A/B`, `H7-B01–B05`) + **40/40 Node** geçti; negatif `--app-dir` çıkış kodu `2`; Metin'in paketten elle `H7-B03` denemesi eklendi (`9fa8326`) |
| [`nfr-03-klavye.md`](nfr-03-klavye.md) | Ramazan Berat Koç | Otomatik Chromium klavye denemesinde 4 işlem tamamlandı; ancak **görünür odak ölçütü sağlanmadı** (odak `body` öğesine düştü — açık iş) |
| [`07-geri-donus.md`](07-geri-donus.md) | İhsan Kart | H6 `157093f8...` temeline geri dönüş planı hazır; **tatbikat uygulanmadı** |
| [`09-kabul-ve-teslim.md`](09-kabul-ve-teslim.md), [`10-kaynaklar.md`](10-kaynaklar.md) & [`Klinik_Randevu_0.3.0-rc.1.zip`](../dagitim/Klinik_Randevu_0.3.0-rc.1.zip) | İhsan Kart | Kabul/teslim kapı tablosu, boş alıcı değerlendirme formu, teknik kaynaklar ve doğrulanmış ZIP paketi |

---

## 3. Bağımsız İnceleme Kaydı (İhsan Kart → Metin'in `05` ve `06` Dosyaları)

- **İncelenen kapsam (`release/h8-surum-adayi`):** `184f9ef` (`tests/browser_smoke.py` `--app-dir` seçeneği), `1c704f7` (`04-tekrarlanabilirlik.md` Windows tekrarı, `05-butunluk-kontrolu.md`, `06-paketten-test.md`) ve `9fa8326` (`06-paketten-test.md` §4 elle `H7-B03` denemesi).
- **Bağımsız yeniden çalıştırma (`23.12.2026 ~21:15 TR`, İhsan adına Linux çalışma alanı, Python `3.12`, Playwright Chromium `159.0.8154.6`):**
  - `python3 -B scripts/build_candidate.py build --output hafta08/dagitim/Klinik_Randevu_0.3.0-rc.1.zip` ve `verify`: **PASS**, `62728` bayt, SHA-256 `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f` (Metin ve Ramazan kayıtlarıyla birebir eşit).
  - `python3 -B scripts/check_candidate.py`: **8/8 PASS** (`H8-P01–H8-P08`); tüm reddetme mesajları `05-butunluk-kontrolu.md` tablosuyla birebir uyumlu.
  - `extract` + `python3 tests/browser_smoke.py --app-dir <geçici_paket>`: **16/16 passed, 0 failed**; negatif `--app-dir` denemesi beklenen hata mesajı ve çıkış kodu `2` verdi.
  - `node --test tests/*.test.cjs`: **40/40 passed** (`269.4 ms`).
- **Engellemeyen gözlem:** `06-paketten-test.md` §5'teki *"NFR-03 bu adımla ölçülmemiştir"* ifadesi Metin'in paketten test adımı açısından doğrudur; ancak aynı dalda Ramazan `nfr-03-klavye.md` (`41445c1`) ile otomatik klavye denemesi yapıp odak kaybını belgelediği için teslim ve kabul özetlerinde (`08` ve `09`) `NFR-03` durumu *"otomatik denendi — ölçüt sağlanmadı (açık iş)"* olarak ayrılmıştır.
- **Karar:** Engelleyici bulgu yoktur; Metin'in `05-butunluk-kontrolu.md`, `06-paketten-test.md` ve `184f9ef` değişikliklerini **onaylıyorum**.

---

## 4. Grup Katkıları ve Çalışma Süreleri

> H8 boyunca kişi başına gerçek çalışma süreleri kronometre ile tutulmadığı için **Gerçekleşen Süre** sütunu tüm üyeler için dürüstçe **`Ölçülmedi`** olarak bırakılmıştır.

| Ekip Üyesi | H8 Katkıları ve Dosyaları | Commit / PR | Gerçekleşen Süre |
|---|---|---|---|
| **İhsan Kart** (`ihsankart1907`) | `release/h8-surum-adayi` dalı, `hafta08/config/PAKET_README.md`, `01-surum-adayi.md`, `02-surum-notlari.md`, Metin'in `05`–`06` bağımsız incelemesi, `07-geri-donus.md`, `08-teslim-ve-degerlendirme.md`, `09-kabul-ve-teslim.md`, `10-kaynaklar.md` ve `hafta08/dagitim/Klinik_Randevu_0.3.0-rc.1.zip`. | `157c887`, `f7ca1b5` (PR `#53`), `d529094` (PR `#54`), `99b3ea3` (PR `#56`) | **Ölçülmedi** |
| **Ramazan Berat Koç** (`beratkoc33`) | `scripts/build_candidate.py`, `scripts/check_candidate.py`, `hafta08/config/surum-adayi.json`, `03-paket-tarifi.md`, `04-tekrarlanabilirlik.md` (Linux), `nfr-03-klavye.md`, PR `#53` birleştirmesi, PR `#54` inceleme ve birleştirmesi (`157093f` üzerinde `40/40` Node + `11/11` tarayıcı dahil), PR `#56` (`02`/`10` incelemesi ve `bba3300` birleştirmesi). | `ada5de7`, `9e7df68`, `c27d567`, `a642e88`, `7475a36`, `4a4531a`, `41445c1`, `4adf40d`, `bba3300` | **Ölçülmedi** |
| **Metin Efe Uğur** (`metinefeugur7-wq`) | `tests/browser_smoke.py` (`--app-dir`), `04-tekrarlanabilirlik.md` (Windows tekrarı), `05-butunluk-kontrolu.md` (`H8-P01–P08`), `06-paketten-test.md` (`16/16` paketten + `40/40` Node + paketten elle `H7-B03` denemesi), PR `#56` tam inceleme ve onayı (`02`, `03`, `07–10`, `nfr-03`, ZIP `verify` PASS). | `184f9ef`, `1c704f7`, `9fa8326`, PR `#56` onayı | **Ölçülmedi** |

---

## 5. Ayrı Değerlendirme Durumları

Teknik test başarısı, bağımsız kişi incelemesi, PR birleştirmesi ve kullanıcı kabulü aynı şey değildir ve aşağıda ayrı gösterilmiştir (ayrıntılı kapı tablosu [`09-kabul-ve-teslim.md`](09-kabul-ve-teslim.md) içindedir):

- **Teknik testler ve bütünlük:** Tamamlandı (`40/40` Node, `8/8` paket kontrolü, `16/16` paketten tarayıcı, 3 ortamda eşit SHA-256).
- **Bağımsız kişi incelemesi:** **Tamamlandı** — Metin'in `05`–`06` kayıtları İhsan tarafından onaylandı; İhsan'ın `07`–`09` ve ZIP paketi Ramazan tarafından [PR #54](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/54)'te onaylandı; [PR #56](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/56)'da `02-surum-notlari.md` ve `10-kaynaklar.md` Ramazan tarafından incelenip Metin tarafından onaylandı; Ramazan'ın yazdığı `03-paket-tarifi.md` ve `nfr-03-klavye.md` ise yalnız Metin tarafından incelenip onaylandı (`APPROVED`, paket ZIP `verify` PASS).
- **`main` birleştirmesi ve CI:** **Tamamlandı** — [PR #56](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/56) → `main` `bba3300` (`23.12.2026 21:43 TR`), PR CI [Run #23 (`51407141914`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51407141914) ve `main` CI [Run #24 (`51410096210`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51410096210) **Başarılı**. Nihai yayın / GitHub Release / dijital imza: **Yapılmadı**.
- **Alıcı değerlendirmesi ve kullanıcı kabulü:** Henüz **yapılmadı (bekliyor)** — alıcının kendi cihazında açılış ve kabul sonucu `09-kabul-ve-teslim.md` formuna işlenecektir.

---

## 6. Gerçek Bulgudan Türetilmiş Bir Sonraki İyileştirme Önerisi

- **Bulgu kaynağı:** [`hafta08/docs/nfr-03-klavye.md`](nfr-03-klavye.md) (`41445c1`, `0.3.0-rc.1` üzerinde otomatik Chromium klavye denemesi).
- **Gözlenen sorun:** `src/ui.js` içindeki `renderSlots` ve `renderAppointments` işlevleri `replaceChildren` ile düğmeleri yeniden oluşturduğunda saat seçimi, randevu onayı, iptal onayı ve tamamlama sonrasında görünür klavye odağı `body` öğesine düşmektedir (`NFR-03` odak ölçütü sağlanmamıştır). Ayrıca onay penceresi ve ekran okuyucu davranışı sınanmamıştır.
- **Öneri (bir sonraki sürüm iş listesine):** Aday sürüm `0.3.0-rc.1` dondurulduğu için bu hafta koda dokunulmamıştır. Bir sonraki haftada/sürümde (`H9` / `0.4.0`) yeniden çizim sonrası odağın seçilen saat düğmesine, `#book-appointment` düğmesine veya `#notice` bildirim alanına bilinçli olarak geri taşınması ve klavye/ekran okuyucu kabul testinin yeniden yürütülmesi önerilir.
- **Diğer açık işler:** `H3-05` (resepsiyon iptal yetkisi — `S-02`), `H3-06` (çoklu cihaz/sunucu — `S-04`), `NFR-01` ve `NFR-02` (**Ölçülmedi**), gerçek alıcı kabulü ve geri dönüş tatbikatı.
