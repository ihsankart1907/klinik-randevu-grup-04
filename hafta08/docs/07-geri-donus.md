# 8. Hafta — Geri Dönüş Planı (`0.3.0-rc.1`)

- **Ekip:** Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)
- **Tarih:** `23.12.2026` (Türkiye saati, UTC+3)
- **Hazırlayan:** İhsan Kart (`ihsankart1907`) · **İnceleyen:** Metin Efe Uğur (`metinefeugur7-wq`) / Ramazan Berat Koç (`beratkoc33`)
- **Hedef Sürüm Adayı:** `0.3.0-rc.1` (`main` `fb3eae762adb7515e88ee093184845f011379754`, ZIP SHA-256 `05a62bde1deca0ddd4d61d7d7fe0d3aa6cb6b8991156c592a8854522b47d0d9f`)
- **Plan Durumu:** **Plan hazır; geri dönüş tatbikatı uygulanmadı**
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

---

## 1. Geri Dönüş Planı Tablosu

H6 kapanış sürümü (`157093f8fd164474d40965cfe64070df8c605248`, PR `#46`), H7'de eklenen doktor saat açıklaması (`#doctor-slot-help`, `H3-04`) değişikliğinden önceki son doğrulanmış temel sürüm olarak belirlenmiştir.

| Alan | Plan |
|---|---|
| **Tetikleyici** | `#doctor-slot-help` açıklamasının yanlış rolde görünmesi veya rol geçişinde ekranda kalması (`H7-B03`), `390×844` dar ekranda yatay taşma oluşması (`H7-B05`), dağıtım ZIP'inin bütünlük doğrulaması (`verify`) veya ayıklama/açılışının başarısız olması, ya da mevcut randevu oluşturma/iptal/tamamlama akışlarında gerileme görülmesi. |
| **İlk eylem** | `Klinik_Randevu_0.3.0-rc.1.zip` dağıtımını derhâl durdur; gözlenen hatayı, işletim sistemini, tarayıcı sürümünü, paket SHA-256 özetini (`05a62bde...`) ve tam kaynak commit'ini (`fb3eae76...`) yeni bir GitHub Issue kaydına yaz. |
| **Kararı verecek sorumlu** | Grup 04 ekip kararı (sürüm adayı sorumlusu İhsan Kart, doğrulama/inceleme sorumluları Metin Efe Uğur ve Ramazan Berat Koç); ders kapsamında öğretim üyesine bilgi verilir. |
| **Bilinen temel sürüm** | H6 kapanış `main` sürümü: **`157093f8fd164474d40965cfe64070df8c605248`** (`157093f`, [PR #46](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/pull/46), yeşil CI [Run #15 (`51048505173`)](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/actions/runs/51048505173)). |
| **Uygulama yolu** | Mevcut çalışma klasörünün veya kullanıcı verisinin üzerine yazmadan, `157093f8fd164474d40965cfe64070df8c605248` commit'inin uygulama dosyalarını (`index.html`, `src/*`, `LICENSE`) **ayrı ve temiz bir klasöre** al (`git archive 157093f8fd164474d40965cfe64070df8c605248 ...` veya ayrı klon). Depo tarafında geri alma gerekiyorsa `main` geçmişi yeniden yazılmadan (`force-push` yapılmadan) yeni dalda `git revert` ve incelenmiş PR kullanılır. |
| **Doğrulama (kontrol)** | Temel sürümün (`157093f`) kendi test setiyle doğrulama yürütülür: `node --test tests/*.test.cjs` (**40/40 geçti**) ve o sürümün `python3 tests/browser_smoke.py` tarayıcı duman testleri (**11/11 geçti**: `T01–T06`, `B07–B09`, `ALT02-A/B`). |
| **Veri sınırı (`localStorage`)** | Kaynak dosyalarını önceki sürüme almak, tarayıcıdaki `localStorage` (`ygs-klinik-randevu-demo-v1`) verisini yedeklemez veya eski hâline döndürmez. Ayrıca `index.html` ayrı bir klasörden açıldığında `file://` yolu değişebileceği için önceki oturum kayıtlarının otomatik görüneceği varsayılmaz; veri yedekleme gerekiyorsa bu prototipin kapsamı dışında ayrı yedekleme/göç gereksinimi tanımlanmalıdır. |
| **Kapanış** | Dönülen tam commit SHA'sı, yeni test çıktısı, sorunun kök nedeni ve yeniden dağıtım kararı ilgili Issue/PR ve yeni sürüm kaydına işlenir. |

---

## 2. Uygulama ve Tatbikat Durumu

- **Plan durumu:** Plan hazır; **uygulanmadı**.
- Bu hazırlıkta gerçek üretim yayını, geri dönüş tatbikatı veya kullanıcı verisi geri yüklemesi **yapılmamıştır**. Yapılmayan bir tatbikat tamamlanmış olarak kaydedilmemiştir.
