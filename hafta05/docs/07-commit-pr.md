# 5. hafta — Commit, PR ve inceleme kaydı

Sürüm 0.1 · Tarih: 21.12.2026 (saatler Türkiye saatidir, UTC+3) · Hazırlayan: Metin Efe Uğur · İnceleyen: Ramazan Berat Koç / İhsan Kart

Başlangıç sürümü: `main` `4b40375` (`4b40375838b6a2c9a8bcfdbf5db4f8bbd0f6bead`, 21.12.2026 18:09) · İlgili Issue: `#33`

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 1. H5 PR ve birleştirme kaydı

| PR | Kaynak dal → Hedef dal | İçerik | Yazar | Birleştiren | Birleşme (TR) | Birleşme SHA |
|---|---|---|---|---|---|---|
| [#34](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/34) | `ihsankart1907:feat/h5-moduler-uygulama` → `feat/h5-moduler-uygulama` | `src/ui.js` ve `index.html` klasik UMD arayüz bağlantısı (5.5) | İhsan Kart | Ramazan Berat Koç | 21.12.2026 18:57 | `f35328e` |
| [#36](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/36) | `ihsankart1907:feat/h5-moduler-uygulama` → `feat/h5-moduler-uygulama` | `hafta05/docs/05-arayuz.md` arayüz bağlantı belgesi (5.5) | İhsan Kart | Metin Efe Uğur | 21.12.2026 19:24 | `3da50c6` |
| [#35](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35) | `feat/h5-moduler-uygulama` → `main` | Ana H5 birleşmesi (`src/`, `index.html`, `tests/`, `hafta05/docs/01–06`, 19 commit, 14 dosya) | Metin Efe Uğur *(ekip dalı)* | Metin Efe Uğur | 21.12.2026 19:27 | `64c9e5a` |
| [#37](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/37) | `docs/h4-kayit-duzeltme` → `main` | H4 `00` ve `04` belgelerinde kayıt düzeltmesi (`00` eklendi, H5 tabanı `4b40375`) | Ramazan Berat Koç | Ramazan Berat Koç | 21.12.2026 19:37 | `0317695` |

## 2. Bağımsız inceleme bağlantıları

Her modül ve belge, yazarı dışındaki bir ekip üyesi tarafından incelenmiştir:

| PR | İncelenen kapsam | İnceleyen | Sonuç | Tarih ve saat (TR) | İnceleme bağlantısı |
|---|---|---|---|---|---|
| `#34` | `src/ui.js`, `index.html` (`a819c31`, `file://` açılışı, iptal/vazgeçme/kalıcılık) | Metin Efe Uğur (`metinefeugur7-wq`) | Onay (`Approve`) | 21.12.2026 18:53 | [PR #34 inceleme](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/34#pullrequestreview-6443638046) |
| `#35` | `src/rules.js`, `tests/`, `04-is-kurallari.md`, `06-kontrol.md` (5.4 ve 5.6) | İhsan Kart (`ihsankart1907`) | Yorumla onay *(kendi commit'leri dalda olduğundan)* | 21.12.2026 19:11 | [PR #35 inceleme](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35#pullrequestreview-6444015297) · [Issue #33 notu](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/33#issuecomment-7918393067) |
| `#35` | `src/demo-data.js`, `src/repository.js`, `02-sozlesme.md`, `03-veri-erisimi.md` (`8c24497`, 5.2 ve 5.3) | Ramazan Berat Koç (`beratkoc33`) | Yorumla onay + küçük `flush()` önerisi *(kendi commit'leri dalda olduğundan)* | 21.12.2026 19:14 | [PR #35 inceleme yorumu](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/35#issuecomment-7918605113) |
| `#36` | `hafta05/docs/05-arayuz.md` (`7cd95c1`, 5.5) | Metin Efe Uğur (`metinefeugur7-wq`) | Onay (`Approve`) | 21.12.2026 19:24 | [PR #36 inceleme](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/36#pullrequestreview-6444250279) |
| `#37` | H4 `00-baslangic-ve-surum.md` ve `04-inceleme-ve-teslim.md` (`72b21a9`, `635c568`) | Metin Efe Uğur (`metinefeugur7-wq`) | Onay (`Approve`) | 21.12.2026 19:35 | [PR #37 inceleme](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/37#pullrequestreview-6444435313) |

## 3. Kronolojik commit geçmişi (`main` `4b40375..0317695`)

| Saat (21.12.2026 TR) | Kısa SHA | Yazar | Commit özeti |
|---|---|---|---|
| 18:20 | `6848290` | Metin Efe Uğur | `Metin: H5 baslangic ve kapsam belgesi` |
| 18:21 | `46e0c10` | Metin Efe Uğur | `Metin: H5 demo-data ve repository modulleri` |
| 18:23 | `ef56c46` | Ramazan Berat Koç | `Ramazan: H5 src/rules.js is kurallari (5.4)` |
| 18:24 | `65f1008` | Ramazan Berat Koç | `Ramazan: H5 tests/helpers.cjs test yardimcilari (5.6)` |
| 18:24 | `773ba0c` | Ramazan Berat Koç | `Ramazan: H5 tests/h5-smoke.test.cjs sekiz ilk kontrol (5.6)` |
| 18:25 | `9133c87` | Ramazan Berat Koç | `Ramazan: H5 tests/h5-dk.test.cjs DK-K01-K07 eslemesi (5.6)` |
| 18:25 | `443fa95` | Ramazan Berat Koç | `Ramazan: H5 hafta05/docs/04-is-kurallari.md (5.4)` |
| 18:30 | `8dd4a2c` | Metin Efe Uğur | `Metin: demo-data ve repository klasik UMD kalibina cevrildi` |
| 18:31 | `6c66baa` | Metin Efe Uğur | `Metin: 01-baslangic modul duzeni UMD olarak guncellendi` |
| 18:35 | `280f4f9` | Ramazan Berat Koç | `Ramazan: H5 rules.js klasik UMD kalibina cevrildi (KlinikRules)` |
| 18:35 | `f2b6d09` | Ramazan Berat Koç | `Ramazan: 04 belgesinde modul bicimi UMD olarak duzeltildi` |
| 18:39 | `a819c31` | İhsan Kart | `İhsan: H5 src/ui.js ve index.html klasik script (UMD) arayüz bağlantısı (5.5)` |
| 18:57 | `f35328e` | Ramazan Berat Koç | `Merge pull request #34 from ihsankart1907/feat/h5-moduler-uygulama` |
| 18:58 | `2785faf` | Ramazan Berat Koç | `Ramazan: H5 06-kontrol.md sekiz testin gercek calistirma kaydi (5.6)` |
| 19:04 | `95bcec6` | Metin Efe Uğur | `Metin: H5 02-sozlesme ve 03-veri-erisimi belgeleri (5.2, 5.3)` |
| 19:05 | `8c24497` | Metin Efe Uğur | `Metin: 06-kontrol bolum 5 taze klon Windows test dogrulamasi` |
| 19:19 | `7cd95c1` | İhsan Kart | `İhsan: H5 hafta05/docs/05-arayuz.md arayüz bağlantı belgesi (5.5)` |
| 19:20 | `4f85838` | Metin Efe Uğur | `Metin: 03-veri-erisimi yazma hatasi sonrasi flush notu eklendi` |
| 19:24 | `3da50c6` | Metin Efe Uğur | `Merge pull request #36 from ihsankart1907/feat/h5-moduler-uygulama` |
| 19:27 | `64c9e5a` | Metin Efe Uğur | `Merge pull request #35 from metinefeugur7-wq/feat/h5-moduler-uygulama` |
| 19:30 | `72b21a9` | Ramazan Berat Koç | `Ramazan: H4 kayit duzeltmesi (00 belgesi eklendi, H5 baslangic SHA notu)` |
| 19:31 | `635c568` | Ramazan Berat Koç | `Ramazan: 00 belgesinde H5 devir surumu duzeltildi` |
| 19:37 | `0317695` | Ramazan Berat Koç | `Merge pull request #37 from metinefeugur7-wq/docs/h4-kayit-duzeltme` |

## 4. Süreçte yapılan teknik düzeltmeler

1. **ES modülü → klasik UMD geçişi:** İlk yüklenen `src/demo-data.js`, `src/repository.js` (`46e0c10`) ve `src/rules.js` (`ef56c46`) ES modülü biçimindeydi. `index.html`'in doğrudan `file://` üzerinden sunucusuz açılabilmesi için tüm modüller klasik UMD kalıbına (`KlinikDemo`, `KlinikRepository`, `KlinikRules`) çevrildi (`8dd4a2c`, `280f4f9`) ve belgeler (`6c66baa`, `f2b6d09`) güncellendi.
2. **İnceleme önerisinin uygulanması:** Ramazan'ın PR `#35` incelemesinde belirttiği yazma hatası sonrası `flush()` çağrılana kadar `setItem`'ın yeniden denenmediği davranışı `4f85838` commit'i ile `hafta05/docs/03-veri-erisimi.md` belgesine eklendi.
