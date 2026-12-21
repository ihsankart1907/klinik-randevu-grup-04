# 5. hafta — Katman ve modül sözleşmesi (5.2)

Sürüm 0.1 · Hazırlayan: Metin Efe Uğur · İnceleyen: Ramazan Berat Koç

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

## 1. Modül biçimi ve yükleme sırası

- Tüm modüller klasik **UMD** kalıbındadır: Node.js testlerinde `require(...)` (`module.exports`), tarayıcıda klasik `<script src="...">` ile doğrudan `file://` üzerinden çalışır (`KlinikDemo`, `KlinikRepository`, `KlinikRules`).
- `index.html` yükleme sırası:
  1. `src/demo-data.js` → `globalThis.KlinikDemo`
  2. `src/repository.js` → `globalThis.KlinikRepository` (`demo-data.js`'e bağlı)
  3. `src/rules.js` → `globalThis.KlinikRules` (`demo-data.js`'e bağlı)
  4. `src/ui.js` → `(KlinikDemo, KlinikRepository, KlinikRules)` ile `createService(createRepository())` bağlantısını kurar.
- Not: İlk taslakta (`46e0c10`) ES modülü (`export`/`import`) kullanılmıştı; `file://` ile çift tıklayarak açılabilmesi için 21.12.2026'da klasik UMD kalıbına (`8dd4a2c`, `280f4f9`, `a819c31`) geçirildi.

## 2. Veri modeli ve sabitler (`src/demo-data.js` · `KlinikDemo`)

- Sabitler: `STORAGE_KEY = 'ygs-klinik-randevu-demo-v1'`, `SCHEMA_VERSION = 1`, `MAX_APPOINTMENTS = 1000`, `PATIENTS`, `DOCTORS`, `DATES`, `TIMES`, `STATUS_LABELS`, `ROLE_LABELS`, `INITIAL_STATE`.
- Yardımcılar: `dateLabel(date)`, `cloneAppointment(a)`, `cloneDataset(dataset)`, `createSeedData()` (`seedData` takma adı), `validateAppointment(a)`, `validateData(candidate)`.
- Kayıt biçimi: `{ id: 'R001', patientId, doctorId, date, time, status }` (`status`: `'pending' | 'completed' | 'cancelled'`).
- Veri kümesi biçimi: `{ schema: 1, nextId: 8, appointments: [...] }`.

## 3. Randevu Deposu sözleşmesi (`src/repository.js` · `KlinikRepository`)

Fabrika: `createRepository({ storage, initialData, storageKey } = {})`

| İşlem | Girdi | Dönüş biçimi | Sınır / kural |
|---|---|---|---|
| `findById(id)` | `string` | Kaydın bağımsız kopyası veya `null` | İç referans sızdırılmaz. |
| `list(filter?)` | Opsiyonel `{ doctorId, patientId, date, time, status }` | Kopya kayıt dizisi | Diziyi/öğeleri değiştirmek depoyu etkilemez. |
| `snapshot()` | — | `{ schema, nextId, appointments }` derin kopyası | Test/karşılaştırma için anlık kopya. |
| `update(recordOrId, patch?)` | Güncel kayıt nesnesi veya `(id, patch)` | `{ applied, persistent, appointment, reason? }` | Eksik ID için kayıt açmaz (`applied: false, reason: 'not-found'`); geçersiz alan veya çakışma varsa bellek değişmez. |
| `add(input)` | `{ patientId, doctorId, date, time, status?, id? }` | `{ applied, persistent, appointment, reason? }` | ID verilmezse `R` + `nextId` üretir; 1.000 kayıt sınırı veya çakışmada `nextId` artmaz (`applied: false`). |
| `reset(customData?)` | Opsiyonel veri kümesi / dizi | `{ applied, persistent, snapshot, reason? }` | Parametresiz çağrıda `createSeedData()` yüklenir. |
| `flush()` | — | `{ applied: true, persistent, reason? }` | Mevcut bellek durumunu `storage`'a yazmayı dener. |
| `storageStatus()` | — | `{ available, persistent, mode, storageKey, loadMessage, lastError }` | `mode`: `'localStorage'` veya `'memory'`. |

- **Bellek / kalıcılık ayrımı:** Yazma hatasında veya `storage: null` iken geçerli değişiklik bellekte uygulanır (`applied: true`), ancak kalıcı yazma sonucu `persistent: false` olarak bildirilir; otomatik geri alma yapılmaz (`H4-R04`).
- **Yetki sınırı:** Depo rol/sahiplik/iptal yetkisine karar vermez ve DOM / `window.confirm` kullanmaz.

## 4. İş Kuralları sözleşmesi (`src/rules.js` · `KlinikRules`)

Fabrika: `createService(repository)` (`hasConflicts(rows)` yardımcısıyla birlikte dışa aktarılır).

- `cancelEligibility(id, context)` → `{ ok: true, appointment }` veya `{ ok: false, code: 'NOT_FOUND' | 'ROLE' | 'OWNER' | 'STATUS' }`.
- `cancel(id, context)` → uygunluğu yeniden denetler; `{ ok: true, appointment, persistent, slotAvailable }` veya `{ ok: false, code }`.
- `book(context, time)` → `{ ok: true, appointment, persistent }` veya `{ ok: false, code: 'CONTEXT' | 'ROLE' | 'TIME' | 'OCCUPIED' | 'LIMIT' | 'WRITE' }`.
- `complete(id, context)` → `{ ok: true, appointment, persistent }` veya `{ ok: false, code: 'ROLE' | 'WRITE' }`.
- `view(context)` → `{ appointments, totals, canBook, canViewDaily }`.
- `occupiedAt(context, time)`, `canComplete(appointment, context)`, `storageStatus()`, `reset()`, `startupMessage`.

## 5. Arayüz sınırı (`src/ui.js` ve `index.html`)

- Arayüz, tek ortak servis örneğini (`createService(createRepository())`) kullanır.
- Doğrudan `localStorage` okumaz/yazmaz ve randevu dizisine doğrudan erişmez; onay penceresini (`window.confirm`) yalnızca `cancelEligibility(id, state).ok` sağlandıktan sonra açar ve `result.persistent` değerine göre saklama uyarısını kullanıcıya gösterir.
