# 4. hafta — Başlangıç sürümü ve çalışma kaydı (Grup 04)

Sürüm 0.1 · 21.12.2026 · Hazırlayan: Ramazan Berat Koç · İnceleyen: Metin Efe Uğur

Yardım beyanı: Claude (yapay zekâ asistanı) yardımıyla hazırlandı; Ramazan okudu ve onayladı.

## 1. Başlangıç kaydı

| Alan | Kayıt |
|---|---|
| Depo | https://github.com/metinefeugur7-wq/klinik-randevu-grup-04 |
| H4 başlangıç sürümü | `main` `f64c82d` (hocanın 20.12.2026 GitHub incelemesinin dayandığı sürüm; `hafta04/` klasörü bu sürümde yoktu) |
| Uygulama | Proje kökündeki `index.html` (317 satır, `9b28116` commit'inde son değişti; H4'te değiştirilmedi) |
| H4 çalışma günü | 21.12.2026, yaklaşık 16:34–17:59 (Türkiye saati) |
| Başlangıç yedeği | Ayrı ZIP alınmadı. Yedek, GitHub'daki `f64c82d` commit'idir; commit değişmez ve dal silinse de adreslenebilir. |
| H5'e devredilen sürüm | H4 PR'larının son birleştirmesi `main` `1581b1e` (PR #31, 21.12.2026 17:58); bu belge PR #32 ile eklendikten sonra H5 dalı `main` `4b40375` sürümünden (21.12.2026 18:09) açılmıştır. |

## 2. H4 PR'ları ve kaynak dallar

| PR | Kaynak dal | İçerik | Yazar | Birleştirme (TR saati) | `main` commit'i |
|---|---|---|---|---|---|
| #29 | `docs/h4-plan` | İş planı P0/P1 ve risk kaydı | Metin | 17:32 | `72ff316` |
| #30 | `ihsankart1907:docs/h4-yasam-dongusu-mimari` | Yaşam döngüsü, H4-MK-01 mimari karar, diyagram | İhsan | 17:34 | `ca6aaa1` |
| #28 | `docs/h4-karar-kart` | Karar tablosu ve kanıt kartı | Ramazan | 17:49 | `be6a2c9` |
| #31 | `docs/h4-inceleme-teslim` | İnceleme ve teslim kaydı | Ramazan | 17:58 | `1581b1e` |

Gerçek inceleme bulguları, yazar–inceleyen eşleşmesi ve düzeltmeler
[04-inceleme-ve-teslim.md](04-inceleme-ve-teslim.md) belgesindedir.

## 3. Karar tablosu ve riskler

Karar tablosu (DK-K01–K07) `hafta04/kartlar/01-karar-tablosu-ve-kanit.md` içindedir.
Risk kaydı [03-is-plani-ve-riskler.md](03-is-plani-ve-riskler.md) §5'tedir (H4-R01–R05).

| Risk | Karar tablosuyla bağı |
|---|---|
| H4-R02: DK-K01–K07 testleri henüz yürütülmedi | Yedi satırın hepsinin sonucu **Yürütülmedi**; kanıt sütunu boş (—) |
| H4-R01: 5. hafta penceresi 195 dk'lık varsayım, tampon yok | Kartın 5. bölümündeki süre sayıları bu varsayıma bağlı |
| H4-R05: PR #28 ile plan arasında sayı kayması | Kart §5 ile 03 belgesi sayıları PR #29 birleştikten sonra karşılaştırıldı |

## 4. Kontrol edilmeyenler ve açık maddeler

- Karar tablosu satırları çalıştırılmadı; hiçbir satır "Geçti" değildir.
- `.drawio` dosyası diagrams.net'te açılıp düzenlenmedi; yalnız PNG ile metin karşılaştırıldı.
- Hocanın kontrol tarihi bilinmiyor.
- 5. hafta gerçek oturum tarihi ve saati henüz belli değil.
- S-01–S-04 (açık sorular) karara bağlanmadı.
