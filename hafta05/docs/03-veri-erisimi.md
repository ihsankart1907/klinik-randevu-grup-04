# 5. hafta — Veri erişimi ve Randevu Deposu (`src/demo-data.js`, `src/repository.js`) (5.3)

Sürüm 0.1 · Hazırlayan: Metin Efe Uğur · İnceleyen: Ramazan Berat Koç

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 1. Kapsam ve H3/H4 uyumu

- `src/demo-data.js` (`KlinikDemo`), `main` `4b40375` sürümündeki `index.html` (`9b28116`) içinde yer alan sabitleri (`STORAGE_KEY = 'ygs-klinik-randevu-demo-v1'`, `PATIENTS`, `DOCTORS`, `DATES`, `TIMES`, `STATUS_LABELS`, `ROLE_LABELS`), `R001–R007` sentetik başlangıç verisini (`schema: 1`, `nextId: 8`) ve `validateData` doğrulama kurallarını DOM'dan bağımsız biçimde ayırır.
- `src/repository.js` (`KlinikRepository`), `H4-MK-01` mimari kararındaki `03 — Randevu Deposu` katmanını uygular (`createRepository({ storage, initialData, storageKey })`).
- Her iki dosya da klasik UMD kalıbıyla yazılmıştır (`8dd4a2c`): Node.js'de `require('./demo-data.js')`, tarayıcıda `<script src>` (`file://`) ile çalışır.

## 2. Temel tasarım kararları

1. **Savunmacı kopyalama (dış mutasyon koruması):** `findById`, `list`, `snapshot` çıktıları ile `initialData`, `update`, `add`, `reset` girdileri `cloneAppointment` / `cloneDataset` üzerinden kopyalanır. Çağıranın döndürülen nesneyi veya diziyi değiştirmesi depo iç verisini etkilemez (`H5-S02`).
2. **Başlangıç yükleme ve kurtarma:**
   - `probeStorage()` mevcut `storage` nesnesinde geçici anahtar yazıp silerek kalıcılık desteğini denetler.
   - `initialData` verilmişse (ör. yalıtılmış testlerde `storage: null` ile), dizi veya `{ appointments }` biçimi normalize edilip doğrulanır ve `localStorage` verisi yerine kullanılır.
   - `initialData` yoksa `localStorage` kaydı okunur; geçersiz JSON veya şema hatasında başlangıçtaki sentetik verilere (`createSeedData()`) dönülür ve `storageStatus().loadMessage` alanına bilgi mesajı yazılır.
3. **Bellek değişikliği ile kalıcılık sonucunun ayrılması (`H4-R04`):**
   - `storage: null` ise veya `setItem` çağrısı hata fırlatırsa geçerli `update` / `add` / `reset` değişikliği oturum belleğinde uygulanır (`applied: true`), ancak kalıcılık sonucu `persistent: false` olarak döner ve `storageStatus().mode` değeri `'memory'` olur (`H5-S06`).
   - Bir yazma hatasından sonra `storageAvailable` bayrağı `false` kalır; sonraki `update` / `add` / `reset` çağrıları, `flush()` çağrılıp başarılı olana kadar `storage.setItem` yazımını yeniden denemez.
   - `flush()` mevcut bellek durumunu `storage`'a yazmayı dener ve gerçek `{ applied: true, persistent }` sonucunu döndürür.
4. **Veri bütünlüğü sınırları:**
   - `update`: Kayıt yoksa yeni kayıt oluşturmaz (`applied: false, reason: 'not-found'`); şema veya etkin saat çakışması oluşuyorsa iç durum değişmez.
   - `add`: En fazla 1.000 kayıt sınırı (`MAX_APPOINTMENTS`) ve etkin `(doctorId, date, time)` çakışma kontrolü uygulanır; başarısız eklemede `nextId` artmaz.

## 3. Sorumluluk sınırları

- `src/demo-data.js` ve `src/repository.js` dosyalarında **yetki/rol kararı** (`Hasta`, `Resepsiyon`, `Doktor`), `window.confirm` veya DOM erişimi bulunmaz.
- İş kuralları `src/rules.js` (`hafta05/docs/04-is-kurallari.md`) içindedir.
- Gerçek test çalıştırma sonuçları bu belgede değil `hafta05/docs/06-kontrol.md` belgesinde tutulur.
