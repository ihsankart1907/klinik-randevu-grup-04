# 8. Hafta — Teknik Başvuru Kaynakları (`0.3.0-rc.1`)

- **Ekip:** Grup 04 · **Hazırlayan:** İhsan Kart (`ihsankart1907`)
- **Erişim Tarihi:** `23.12.2026`
- **Yardım beyanı:** Yapay zekâ asistanı yardımıyla hazırlandı; İhsan okudu ve onayladı.

Grup 04'ün sürüm adayı (`0.3.0-rc.1`) sonuçları bu başvuru belgelerinden değil, `hafta08/docs/04–09` ve `nfr-03-klavye.md` dosyalarındaki gerçek yürütüm kayıtlarından gelir.

- [Python `zipfile` resmi belgesi](https://docs.python.org/3/library/zipfile.html): `ZipInfo` sabit zaman (`1980-01-01 00:00:00`), `ZIP_STORED` ve Unix dosya modu (`100644`) ile tekrarlanabilir arşiv üretimi (`scripts/build_candidate.py`).
- [Python `hashlib` resmi belgesi](https://docs.python.org/3/library/hashlib.html): `SHA-256` içerik özeti hesaplama ve bütünlük doğrulaması (`SHA256SUMS.txt` — içerik doğrulamasıdır, dijital imza değildir).
- [GitHub: About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases): Sürüm notları, sürüm adayı ve indirilebilir paket yayımlama bağlamı (bu çalışmada GitHub Release yayımlanmamış, commit'e bağlı ders adayı ve PR hazırlanmıştır).
- [Node.js Test Runner resmi belgesi](https://nodejs.org/api/test.html): `node --test tests/*.test.cjs` ile 40 birim, karar tablosu ve regresyon testinin yürütülmesi.
- [Playwright for Python resmi belgesi](https://playwright.dev/python/docs/intro): `tests/browser_smoke.py --app-dir` ile ayıklanmış paketin `file://` üzerinden gerçek tarayıcıda (Chromium / Edge) sınanması.
- Ders öğretmen deposu (`pozelll/-klinik-randevu-ogretmen`, commit `7f5e3b9c316f19a12a4840f5ae946ed72ebc3943`): `scripts/build_candidate.py` ve `scripts/check_candidate.py` araçlarının değiştirilmeden alındığı ders kaynağı (`03-paket-tarifi.md`).

Sabit ZIP zamanı (`1980-01-01 00:00:00`) bir teslim tarihi değildir; Grup 04'ün gerçek üretim, inceleme ve test tarihleri ilgili hafta kayıtlarında ayrıca belirtilmiştir.
