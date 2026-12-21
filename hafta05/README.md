# 5. hafta — Modüler uygulama ve doğrulama (`hafta05`)

Ekip: Grup 04 — İhsan Kart (`ihsankart1907`), Metin Efe Uğur (`metinefeugur7-wq`), Ramazan Berat Koç (`beratkoc33`)  
Tarih: 21.12.2026 · Başlangıç sürümü: `main` `4b40375` · H5 ana birleşme: `main` `64c9e5a` (PR `#35`) · İlgili Issue: [#33](https://github.com/metinefeugur7-wq/klinik-randevu-grup-04/issues/33)

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 1. Nasıl çalıştırılır?

### Tarayıcıda (`file://` — ek sunucu gerekmez)
1. Proje kökündeki [`../index.html`](../index.html) dosyasını doğrudan tarayıcıda açın (çift tıklama yeterlidir).
2. Sayfa, klasik UMD `<script src>` sırasıyla şu dört dosyayı yükler:
   - [`../src/demo-data.js`](../src/demo-data.js) (`KlinikDemo`)
   - [`../src/repository.js`](../src/repository.js) (`KlinikRepository`)
   - [`../src/rules.js`](../src/rules.js) (`KlinikRules`)
   - [`../src/ui.js`](../src/ui.js)

### Otomatik testler (Node.js)
Proje kök dizininde:

```bash
node --test tests/h5-smoke.test.cjs
node --test tests/h5-dk.test.cjs
```

- `tests/h5-smoke.test.cjs`: Sekiz ilk kontrol (`H5-S01–H5-S08`).
- `tests/h5-dk.test.cjs`: H4 karar tablosunun yedi satırı (`DK-K01–DK-K07`).

## 2. Belgeler dizini (`hafta05/docs/`)

| Belge | İçerik | Hazırlayan | İnceleyen |
|---|---|---|---|
| [01-baslangic.md](docs/01-baslangic.md) | H5 başlangıç SHA (`4b40375`), kapsam, görev paylaşımı ve gerçek müsaitlik | Metin Efe Uğur | Ramazan Berat Koç |
| [02-sozlesme.md](docs/02-sozlesme.md) | UMD modül biçimi, yükleme sırası ve katmanlar arası sözleşme (5.2) | Metin Efe Uğur | Ramazan Berat Koç |
| [03-veri-erisimi.md](docs/03-veri-erisimi.md) | `demo-data.js` ve `repository.js` tasarımı, savunmacı kopyalama ve `flush()` sınırı (5.3) | Metin Efe Uğur | Ramazan Berat Koç |
| [04-is-kurallari.md](docs/04-is-kurallari.md) | `src/rules.js` iş kuralları, `index.html` eşlemesi ve yeniden denetim kuralı (5.4) | Ramazan Berat Koç | İhsan Kart |
| [05-arayuz.md](docs/05-arayuz.md) | `src/ui.js` ve `index.html` bağlantısı, `window.confirm` ve `persistent: false` uyarıları (5.5) | İhsan Kart | Metin Efe Uğur |
| [06-kontrol.md](docs/06-kontrol.md) | Sekiz ilk kontrolün (`H5-S01–S08`) gerçek çalıştırma kaydı ve Windows taze klon doğrulaması (5.6) | Ramazan Berat Koç *(§5 Metin)* | İhsan Kart |
| [07-commit-pr.md](docs/07-commit-pr.md) | Tüm H5 PR, commit SHA ve bağımsız inceleme bağlantıları | Metin Efe Uğur | Ramazan / İhsan |
| [08-teslim.md](docs/08-teslim.md) | Görev bazlı teslim kaydı, açık kalanlar ve Metin'in kişisel açıklaması | Metin Efe Uğur | Ramazan / İhsan |

## 3. Kapsam ve sınırlar

- Uygulama çevrimdışı, tek tarayıcılı eğitim prototipidir; sunucu veya gerçek kimlik doğrulama eklenmemiştir.
- `NFR-01–NFR-03` ölçümleri bu haftada **Ölçülmedi** durumundadır; ayrıntılı açık maddeler [08-teslim.md](docs/08-teslim.md) §4 içindedir.
