# 6. hafta — Tarayıcı doğrulaması (`tests/browser_smoke.py`)

Sürüm 0.1 · Tarih: 22.12.2026 13:38 (Türkiye saati, UTC+3) · Hazırlayan: Metin Efe Uğur (`metinefeugur7-wq`) · İnceleyen: Ramazan Berat Koç / İhsan Kart

İlgili iş kartı: [#42](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/42) · Çalışma dalı: `test/h6-karar-tablosu` · Taban sürüm: `main` `c100d1c`

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 1. Çalıştırma kaydı

| Alan | Kayıt |
|---|---|
| Çalıştıran | Metin Efe Uğur (`metinefeugur7-wq`, kendi Windows bilgisayarı) |
| Tarih ve saat | `22.12.2026 13:38` (Türkiye saati, UTC+3) |
| Uygulama sürümü | `test/h6-karar-tablosu` (`c100d1c`, modüler `index.html` + `src/demo-data.js`, `src/repository.js`, `src/rules.js`, `src/ui.js`) |
| Açma yöntemi | Doğrudan `file://` üzerinden `index.html` (yerel HTTP sunucusu yok; klasik UMD `<script src>`) |
| İşletim sistemi | `Microsoft Windows NT 10.0.26300.0` |
| Python ve tarayıcı | `Python 3.14.6` · `Microsoft Edge (Playwright msedge) 159.0.4402.72` (headless) |
| Komut (proje kökünde) | `python tests/browser_smoke.py` |
| Planlanan / yürütülen | `11 / 11` (`T01–T06`, `B07–B09`, `ALT02-A`, `ALT02-B`) |
| Geçen / başarısız | `11 / 0` (0 konsol hatası, 0 sayfa hatası) |

## 2. Senaryo ve sonuç tablosu

Her senaryo taze ve yalıtılmış bir tarayıcı bağlamında (`browser.new_context`) çalıştırılmıştır:

| Test | Referans | Beklenen davranış | Gerçek sonuç | Durum |
|---|---|---|---|---|
| **T01** | `H3-AC01, H3-AC02` | `#cancel-rules` alanında tüm iptal kuralı ifadeleri pencere açılmadan görünür | Eksik ifade: yok | **Geçti** |
| **T02** | `H3-AC04a, ALT-01` | `R001` iptal → `İptal` (vazgeç): kayıt `Bekliyor`, `09:00` `Dolu`, `"iptal edilmedi"` mesajı, toplamlar değişmez | `R001=Bekliyor`, `09:00=Dolu`, `2/1/1/4 → 2/1/1/4`, `"R001 iptal edilmedi..."` | **Geçti** |
| **T03** | `H3-AC03, H3-AC04b, AC-03` | `R001` iptal → `Tamam`: onay metninde `R001`/`Ece Yılmaz`/`09:00`/`Tamam:`/`İptal:`; kayıt `İptal edildi` listede; `09:00` `Uygun`; toplam kayıt 4 | `R001=İptal edildi`, `09:00=Uygun`, `2/1/1/4 → 1/1/2/4`, `onay_metni_ok=True` | **Geçti** |
| **T04** | `H3-AC05` | `R003` (`Tamamlandı`) satırında `İptal et` düğmesi yok, `11:00` `Kapalı` | `R003=Tamamlandı`, `iptal_dugmesi=0`, `11:00=Kapalı` | **Geçti** |
| **T05** | `H3-AC06, FR-03` | Hasta rolünde Kaan seçilince yalnız Kaan'ın kayıtları (`R002`, `R004`) listelenir | `Kaan kayıtları=['R002', 'R004']` | **Geçti** |
| **T06** | `H3-AC04, FR-06` | `09:30`'a yeni randevu oluştur → iptalden vazgeç → onayla zincirinde Resepsiyon toplamları `2/1/1/4 → 3/1/1/5 → 3/1/1/5 → 2/1/2/5` | `yeni=R008`, `2/1/1/4 → 3/1/1/5 → 3/1/1/5 → 2/1/2/5` | **Geçti** |
| **B07** | `H5-5.5, AC-04a/b, AC-08b` | `script[src]` sırası `demo-data → repository → rules → ui`; Resepsiyon `0` işlem düğmesi; Doktor tüm saatler pasif ve `0` iptal düğmesi | 4 betik doğru sırada, `resepsiyon_dugme=0`, `doktor_iptal=0`, `doktor_tamamla=2`, `slotlar_pasif=True` | **Geçti** |
| **B08** | `AC-05, BR-01` | Doktor `R001`'i `Tamamlandı` yapınca durum `Tamamlandı`, `09:00` `Kapalı` (pasif), toplamlar `2/1/1/4 → 1/2/1/4` | `R001=Tamamlandı`, `09:00=Kapalı (pasif=True)`, `2/1/1/4 → 1/2/1/4` | **Geçti** |
| **B09** | `H5-5.3/5.5, BR-01` | `R001` iptal + `09:00`'a `R008` oluşturma sonrası `reload` kalıcılığı; `#reset-data` vazgeç veriyi korur, onayla başlangıca döner | `reload` sonrası `R001=İptal edildi`, `R008=Bekliyor`, `09:00=Dolu`; `reset` vazgeç korudu, onay sonrası `Bekliyor` ve `2/1/1/4` | **Geçti** |
| **ALT02-A** | `H4-R04, H5-S06` | `localStorage.setItem` yazma hatasında iptal bellekte uygulanır (`persistent: false`), `info` tonunda kalıcılık uyarısı ve `"Yalnız bu oturumun belleği"` görünür, `reload` başlangıca döner | `R001=İptal edildi`, `09:00=Uygun`, `tone=info`, `"Kaydetme: Yalnız bu oturumun belleği."`, `reload` sonrası `R001=Bekliyor` | **Geçti** |
| **ALT02-B** | `H5-5.3, validateData` | `localStorage`'da bozuk JSON (`{bozuk-json-verisi`) varsa uygulama çökmeden sentetik başlangıç verisine döner ve kurtarma mesajı gösterir | `"Önceki demo kaydı okunamadı. Başlangıçtaki sentetik veriler yüklendi."`, `R001=Bekliyor`, `2/1/1/4` | **Geçti** |

## 3. Ham çıktı

```text
Browser: Microsoft Edge (Playwright msedge) 159.0.4402.72
Target : file:///.../index.html
[PASS] T01      (H3-AC01, H3-AC02) | Eksik ifade: yok
[PASS] T02      (H3-AC04a, ALT-01) | R001=Bekliyor, 09:00=Dolu, toplamlar 2/1/1/4->2/1/1/4, mesaj='R001 iptal edilmedi. Randevunuz Bekliyor durumunda kalmaya devam ediyor.'
[PASS] T03      (H3-AC03, H3-AC04b, AC-03) | R001=İptal edildi, 09:00=Uygun, toplamlar 2/1/1/4->1/1/2/4, onay_metni_ok=True
[PASS] T04      (H3-AC05) | R003=Tamamlandı, iptal_dugmesi=0, 11:00=Kapalı
[PASS] T05      (H3-AC06, FR-03) | Kaan kayıtları=['R002', 'R004']
[PASS] T06      (H3-AC04, FR-06) | yeni=R008, zincir=2/1/1/4->3/1/1/5->3/1/1/5->2/1/2/5
[PASS] B07      (H5-5.5, AC-04a/b, AC-08b) | scripts=['src/demo-data.js', 'src/repository.js', 'src/rules.js', 'src/ui.js'], resepsiyon_dugme=0, doktor_iptal=0, doktor_tamamla=2, slotlar_pasif=True
[PASS] B08      (AC-05, BR-01) | R001=Tamamlandı, 09:00=Kapalı(pasif=True), toplamlar 2/1/1/4->1/2/1/4
[PASS] B09      (H5-5.3/5.5, BR-01) | reload(R001=İptal edildi, R008=Bekliyor, 09:00=Dolu), reset_vazgec_korundu=True, reset_sonrasi=Bekliyor/2/1/1/4
[PASS] ALT02-A  (H4-R04, H5-S06) | bellek(R001=İptal edildi, 09:00=Uygun, tone=info), etiket='Kaydetme: Yalnız bu oturumun belleği.', reload_sonrasi_R001=Bekliyor
[PASS] ALT02-B  (H5-5.3, validateData) | kurtarma_mesaji='Önceki demo kaydı okunamadı. Başlangıçtaki sentetik veriler yüklendi.', R001=Bekliyor, toplamlar=2/1/1/4
Summary: 11/11 passed, 0 failed
```

## 4. Sınırlar ve ölçülmeyenler

- Bu betik (`tests/browser_smoke.py`) yalnızca `file://` üzerindeki yukarıdaki 11 tarayıcı duman ve alternatif akış senaryosunu doğrular; GitHub Actions CI iş akışındaki `node --test tests/*.test.cjs` komutunun parçası değildir (yerel tarayıcı doğrulamasıdır).
- `NFR-01` (4 gerçek katılımcılı kullanılabilirlik), `NFR-02` (10 doktor değişimi ekran kayıtlı yanıt süresi) ve `NFR-03` (klavyeyle kullanım ve odak görünürlüğü) bu betikle ölçülmemiştir ve **`Ölçülmedi`** olarak kalır.
- Betik önce Playwright Chromium'u, kurulu değilse yerel Microsoft Edge (`msedge`) veya Chrome (`chrome`) kanalını otomatik seçer; bu çalıştırmada yerel Edge (`159.0.4402.72`) kullanılmıştır.
