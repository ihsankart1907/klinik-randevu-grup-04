# 7. hafta — Başlangıç kaydı (`H7` / `H3-04`)

- **Ekip:** Grup 04 — Metin Efe Uğur (`metinefeugur7-wq`), İhsan Kart (`ihsankart1907`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `22.12.2026` (Türkiye saati, UTC+3)
- **Sürüm:** `0.1`
- **Hazırlayan:** Metin Efe Uğur (`metinefeugur7-wq`) · **İnceleyen:** İhsan Kart (`ihsankart1907`) / Ramazan Berat Koç (`beratkoc33`)
- **İlgili GitHub Issue:** [#47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47)
- **Çalışma dalı:** `feat/h7-doktor-saat-aciklamasi`
- **Başlangıç sürümü (SHA):** `main` `157093f` (`157093f8fd164474d40965cfe64070df8c605248`, PR `#46` — H6 kapanış sürümü)
- **Yardım beyanı:** yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

---

## 1. Başlangıç tespiti (`main` `157093f`)

`22.12.2026 ~15:18 (TR)` saatinde `main` `157093f` üzerinde `index.html` (`file://`, Windows, Microsoft Edge headless) açılıp **Doktor** rolüne (Doktor Deniz Arı · 12 Kasım 2030) geçildiğinde şu başlangıç durumu doğrulanmıştır:

- **B1 — Uygun saatler** panelinde saat ızgarasının (`#slots`) üstünde yalnızca gösterge satırı (`.legend`: `Uygun`, `Dolu / kapalı`, `Seçili`) yer almaktadır.
- `09:30`, `10:30`, `11:30`, `13:00`, `13:30`, `14:00`, `14:30` olmak üzere 7 saat `"Uygun"` etiketli ancak `disabled` durumundadır; bu saatlerin Doktor rolünde neden seçilemediğini anlatan görünür bir açıklama **saatlerin üstünde bulunmamaktadır**.
- Mevcut açıklama yalnızca saat ızgarasının altında (`#booking-summary`) ve ekran okuyucuya yönelik `aria-label` niteliğinde geçmektedir.

Bu tespit doğrultusunda 3. hafta iş listesinden ertelenen `H3-04` kalemi için [Issue #47](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/47) açılmıştır.

## 2. Başlangıç test ve kapsam durumu

| Öğe | Başlangıç durumu (`main` `157093f`) |
|---|---|
| Mevcut Node.js testleri (`tests/*.test.cjs`) | 40/40 geçti (Metin Windows yerel doğrulaması, `157093f`) |
| Mevcut tarayıcı duman testleri (`tests/browser_smoke.py`) | 11/11 (H6 kapanış sürümü); H7 değişikliği sonrası yeniden yürütülecek (`Yürütülmedi`) |
| H7 kabul koşulları (`hafta07/docs/04-kabul-kosullari.md`, `H7-B01–B05`) | Kod değişikliği öncesi tanımlandı (`fea6f16`); `Yürütülmedi` |
| Kod değişikliği (`index.html`, `src/ui.js`) | Henüz yapılmadı; yetki ve iş kuralları (`src/rules.js`, `AC-08b`) değişmeyecek |
| `NFR-01`, `NFR-02`, `NFR-03` | `Ölçülmedi` |
