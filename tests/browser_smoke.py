#!/usr/bin/env python3
"""H6 — Tarayıcı duman ve alternatif akış doğrulaması (T01–T06, B07–B09, ALT02-A/B).

Doğrudan file:// üzerinden proje kökündeki index.html dosyasını (klasik UMD <script src> zinciri)
Playwright ile açar; her senaryoyu taze tarayıcı bağlamında (isolated context) çalıştırır.

Kullanım (proje kökünden):
    python tests/browser_smoke.py

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.
"""

import datetime
import json
import pathlib
import sys
from playwright.sync_api import sync_playwright

STORAGE_KEY = "ygs-klinik-randevu-demo-v1"
REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
APP_PATH = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else (REPO_ROOT / "index.html")
JSON_OUT = pathlib.Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else None


def launch_browser(pw):
    """Önce Playwright Chromium'u, yoksa kurulu Edge veya Chrome kanalını başlatır."""
    attempts = [
        ("Chromium (Playwright)", {}),
        ("Microsoft Edge (Playwright msedge)", {"channel": "msedge"}),
        ("Google Chrome (Playwright chrome)", {"channel": "chrome"}),
    ]
    last_err = None
    for label, kwargs in attempts:
        try:
            browser = pw.chromium.launch(headless=True, **kwargs)
            return browser, f"{label} {browser.version}"
        except Exception as err:
            last_err = err
    raise RuntimeError(f"Tarayıcı başlatılamadı: {last_err}")


def totals(page):
    page.click("#role-reception")
    return "/".join(page.inner_text(f"#metric-{k}") for k in ("pending", "completed", "cancelled", "total"))


def status_of(page, appt_id):
    return page.inner_text(f'#appointments article[data-appointment-id="{appt_id}"] .status-pill')


def slot_label(page, time_str):
    return page.inner_text(f'#slots button[data-time="{time_str}"] small')


def run_suite():
    if not APP_PATH.exists():
        raise FileNotFoundError(f"Uygulama dosyası bulunamadı: {APP_PATH}")

    app_url = APP_PATH.as_uri()
    results = []

    with sync_playwright() as pw:
        browser, browser_name = launch_browser(pw)

        def new_page(init_script=None, do_reset=True):
            ctx = browser.new_context(viewport={"width": 1280, "height": 900})
            page = ctx.new_page()
            dialogs = []
            errors = []
            mode = {"accept": True}

            def on_dialog(dialog):
                dialogs.append(dialog.message)
                if mode["accept"]:
                    dialog.accept()
                else:
                    dialog.dismiss()

            page.on("dialog", on_dialog)
            page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
            page.on(
                "console",
                lambda msg: errors.append(f"console.error: {msg.text}") if msg.type == "error" else None,
            )

            if init_script:
                page.add_init_script(init_script)

            page.goto(app_url)
            if do_reset:
                page.click("#reset-data")
                dialogs.clear()
            return ctx, page, dialogs, errors, mode

        def record(tid, ref, ok, detail, errors):
            passed = bool(ok) and not errors
            if errors:
                detail = f"{detail} | Hatalar: {'; '.join(errors)}"
            results.append(
                {
                    "id": tid,
                    "ref": ref,
                    "status": "Geçti" if passed else "Kaldı",
                    "passed": passed,
                    "detail": detail,
                }
            )

        # T01 — Ana ekranda iptal kuralı açıklaması (H3-AC01, H3-AC02)
        ctx, p, dlgs, errs, mode = new_page()
        txt = p.inner_text("#cancel-rules")
        needed = ["size ait", "Bekliyor", "Tamamlandı", "İptal edildi", "silinmez", "başka etkin randevu yoksa", "Tamam", "vazgeçer"]
        missing = [w for w in needed if w not in txt]
        record("T01", "H3-AC01, H3-AC02", not missing, f"Eksik ifade: {', '.join(missing) or 'yok'}", errs)
        ctx.close()

        # T02 — Onay penceresinden vazgeçme (H3-AC04a, ALT-01)
        ctx, p, dlgs, errs, mode = new_page()
        before = totals(p)
        p.click("#role-patient")
        mode["accept"] = False
        p.click('button[data-action="cancel"][data-id="R001"]')
        notice = p.inner_text("#notice-text")
        s1 = status_of(p, "R001")
        sl = slot_label(p, "09:00")
        after = totals(p)
        ok = s1 == "Bekliyor" and sl == "Dolu" and "iptal edilmedi" in notice and before == after and len(dlgs) == 1
        record("T02", "H3-AC04a, ALT-01", ok, f"R001={s1}, 09:00={sl}, toplamlar {before}->{after}, mesaj='{notice}'", errs)
        ctx.close()

        # T03 — Onaylı iptal ve BR-01 saat açılması (H3-AC03, H3-AC04b, AC-03)
        ctx, p, dlgs, errs, mode = new_page()
        before = totals(p)
        p.click("#role-patient")
        mode["accept"] = True
        p.click('button[data-action="cancel"][data-id="R001"]')
        dlg = dlgs[-1] if dlgs else ""
        s1 = status_of(p, "R001")
        sl = slot_label(p, "09:00")
        after = totals(p)
        dlg_ok = all(w in dlg for w in ("R001", "Ece Yılmaz", "09:00", "Tamam:", "İptal:"))
        ok = dlg_ok and s1 == "İptal edildi" and sl == "Uygun" and before.split("/")[3] == after.split("/")[3] and after == "1/1/2/4"
        record("T03", "H3-AC03, H3-AC04b, AC-03", ok, f"R001={s1}, 09:00={sl}, toplamlar {before}->{after}, onay_metni_ok={dlg_ok}", errs)
        ctx.close()

        # T04 — Tamamlandı kaydında iptal düğmesi yok, saat Kapalı (H3-AC05)
        ctx, p, dlgs, errs, mode = new_page()
        p.click("#role-patient")
        cancel_count = p.locator('button[data-action="cancel"][data-id="R003"]').count()
        s3 = status_of(p, "R003")
        sl = slot_label(p, "11:00")
        txt = p.inner_text("#cancel-rules")
        ok = cancel_count == 0 and s3 == "Tamamlandı" and sl == "Kapalı" and "Tamamlandı" in txt
        record("T04", "H3-AC05", ok, f"R003={s3}, iptal_dugmesi={cancel_count}, 11:00={sl}", errs)
        ctx.close()

        # T05 — Hasta filtresi yalnız seçili hastayı gösterir (H3-AC06, FR-03)
        ctx, p, dlgs, errs, mode = new_page()
        p.click("#role-patient")
        p.select_option("#patient-select", "kaan")
        ids = p.eval_on_selector_all("#appointments article", "els => els.map(x => x.dataset.appointmentId)")
        ok = ids == ["R002", "R004"]
        record("T05", "H3-AC06, FR-03", ok, f"Kaan kayıtları={ids}", errs)
        ctx.close()

        # T06 — Oluştur → vazgeç → onayla toplamlar zinciri (H3-AC04, FR-06)
        ctx, p, dlgs, errs, mode = new_page()
        t0 = totals(p)
        p.click("#role-patient")
        p.click('#slots button[data-time="09:30"]')
        p.click("#book-appointment")
        created_id = p.inner_text("#notice-text").split(" ")[0]
        t1 = totals(p)
        p.click("#role-patient")
        mode["accept"] = False
        p.click(f'button[data-action="cancel"][data-id="{created_id}"]')
        t2 = totals(p)
        p.click("#role-patient")
        mode["accept"] = True
        p.click(f'button[data-action="cancel"][data-id="{created_id}"]')
        t3 = totals(p)
        ok = (t0, t1, t2, t3) == ("2/1/1/4", "3/1/1/5", "3/1/1/5", "2/1/2/5")
        record("T06", "H3-AC04, FR-06", ok, f"yeni={created_id}, zincir={t0}->{t1}->{t2}->{t3}", errs)
        ctx.close()

        # B07 — Modüler file:// yükleme sırası ve Resepsiyon/Doktor rol sınırları (H5-5.5, AC-04a/b, AC-08b)
        ctx, p, dlgs, errs, mode = new_page()
        scripts = p.eval_on_selector_all("script[src]", "els => els.map(e => e.getAttribute('src'))")
        expected_scripts = ["src/demo-data.js", "src/repository.js", "src/rules.js", "src/ui.js"]
        p.click("#role-reception")
        rec_btns = p.locator("#appointments button[data-action]").count()
        rec_totals = totals(p)
        p.click("#role-doctor")
        doc_cancel = p.locator('#appointments button[data-action="cancel"]').count()
        doc_complete = p.locator('#appointments button[data-action="complete"]').count()
        doc_book_disabled = p.locator("#book-appointment").is_disabled()
        doc_all_slots_disabled = p.eval_on_selector_all("#slots button", "els => els.every(b => b.disabled)")
        ok = (
            scripts == expected_scripts
            and rec_btns == 0
            and rec_totals == "2/1/1/4"
            and doc_cancel == 0
            and doc_complete == 2
            and doc_book_disabled
            and doc_all_slots_disabled
        )
        record(
            "B07",
            "H5-5.5, AC-04a/b, AC-08b",
            ok,
            f"scripts={scripts}, resepsiyon_dugme={rec_btns}, doktor_iptal={doc_cancel}, doktor_tamamla={doc_complete}, slotlar_pasif={doc_all_slots_disabled}",
            errs,
        )
        ctx.close()

        # B08 — Doktor tamamlama akışı ve BR-01 Kapalı saat kuralı (AC-05, BR-01)
        ctx, p, dlgs, errs, mode = new_page()
        before = totals(p)
        p.click("#role-doctor")
        p.click('button[data-action="complete"][data-id="R001"]')
        s1 = status_of(p, "R001")
        sl = slot_label(p, "09:00")
        slot_disabled = p.locator('#slots button[data-time="09:00"]').is_disabled()
        rem_btn = p.locator('button[data-action="complete"][data-id="R001"]').count()
        after = totals(p)
        ok = s1 == "Tamamlandı" and sl == "Kapalı" and slot_disabled and rem_btn == 0 and (before, after) == ("2/1/1/4", "1/2/1/4")
        record("B08", "AC-05, BR-01", ok, f"R001={s1}, 09:00={sl}(pasif={slot_disabled}), toplamlar {before}->{after}", errs)
        ctx.close()

        # B09 — Reload kalıcılığı ve #reset-data vazgeç/onayla akışı (H5-5.3/5.5, BR-01)
        ctx, p, dlgs, errs, mode = new_page()
        p.click("#role-patient")
        mode["accept"] = True
        p.click('button[data-action="cancel"][data-id="R001"]')
        p.click('#slots button[data-time="09:00"]')
        p.click("#book-appointment")
        p.reload()
        s1_after_reload = status_of(p, "R001")
        s8_after_reload = status_of(p, "R008")
        sl_after_reload = slot_label(p, "09:00")
        mode["accept"] = False
        p.click("#reset-data")
        kept_r8 = p.locator('#appointments article[data-appointment-id="R008"]').count() == 1
        mode["accept"] = True
        p.click("#reset-data")
        reset_s1 = status_of(p, "R001")
        reset_r8 = p.locator('#appointments article[data-appointment-id="R008"]').count() == 0
        reset_totals = totals(p)
        ok = (
            s1_after_reload == "İptal edildi"
            and s8_after_reload == "Bekliyor"
            and sl_after_reload == "Dolu"
            and kept_r8
            and reset_s1 == "Bekliyor"
            and reset_r8
            and reset_totals == "2/1/1/4"
        )
        record(
            "B09",
            "H5-5.3/5.5, BR-01",
            ok,
            f"reload(R001={s1_after_reload}, R008={s8_after_reload}, 09:00={sl_after_reload}), reset_vazgec_korundu={kept_r8}, reset_sonrasi={reset_s1}/{reset_totals}",
            errs,
        )
        ctx.close()

        # ALT02-A — localStorage yazma hatası / kalıcılık sınırı (H4-R04, H5-S06)
        block_storage_js = f"""
        (() => {{
            const origSet = Storage.prototype.setItem;
            Storage.prototype.setItem = function(k, v) {{
                if (k === "{STORAGE_KEY}" || k === "{STORAGE_KEY}-probe") {{
                    throw new DOMException("QuotaExceededError", "QuotaExceededError");
                }}
                return origSet.call(this, k, v);
            }};
        }})();
        """
        ctx, p, dlgs, errs, mode = new_page(init_script=block_storage_js, do_reset=False)
        storage_label_init = p.inner_text("#storage-label")
        mode["accept"] = True
        p.click('button[data-action="cancel"][data-id="R001"]')
        s1_mem = status_of(p, "R001")
        sl_mem = slot_label(p, "09:00")
        notice_mem = p.inner_text("#notice-text")
        tone_mem = p.get_attribute("#notice", "data-tone")
        storage_label_after = p.inner_text("#storage-label")
        p.reload()
        s1_reload_seed = status_of(p, "R001")
        ok = (
            "Yalnız bu oturumun belleği" in storage_label_init
            and s1_mem == "İptal edildi"
            and sl_mem == "Uygun"
            and "Kalıcı kayıt yapılamadı" in notice_mem
            and tone_mem == "info"
            and "Yalnız bu oturumun belleği" in storage_label_after
            and s1_reload_seed == "Bekliyor"
        )
        record(
            "ALT02-A",
            "H4-R04, H5-S06",
            ok,
            f"bellek(R001={s1_mem}, 09:00={sl_mem}, tone={tone_mem}), etiket='{storage_label_after}', reload_sonrasi_R001={s1_reload_seed}",
            errs,
        )
        ctx.close()

        # ALT02-B — Bozuk localStorage JSON kaydından güvenli kurtarma (H5-5.3)
        corrupt_storage_js = f"""
        (() => {{
            localStorage.setItem("{STORAGE_KEY}", "{{bozuk-json-verisi");
        }})();
        """
        ctx, p, dlgs, errs, mode = new_page(init_script=corrupt_storage_js, do_reset=False)
        notice_recover = p.inner_text("#notice-text")
        s1_recover = status_of(p, "R001")
        t_recover = totals(p)
        ok = "okunamadı" in notice_recover and s1_recover == "Bekliyor" and t_recover == "2/1/1/4"
        record(
            "ALT02-B",
            "H5-5.3, validateData",
            ok,
            f"kurtarma_mesaji='{notice_recover}', R001={s1_recover}, toplamlar={t_recover}",
            errs,
        )
        ctx.close()

        browser.close()

    passed_count = sum(1 for r in results if r["passed"])
    failed_count = len(results) - passed_count
    meta = {
        "tarih": datetime.datetime.now().strftime("%d.%m.%Y %H:%M"),
        "tarayici": browser_name,
        "uygulama": str(APP_PATH),
        "toplam": len(results),
        "gecen": passed_count,
        "basarisiz": failed_count,
        "sonuclar": results,
    }
    if JSON_OUT:
        JSON_OUT.parent.mkdir(parents=True, exist_ok=True)
        JSON_OUT.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Browser: {browser_name}")
    print(f"Target : {app_url}")
    for r in results:
        mark = "PASS" if r["passed"] else "FAIL"
        print(f"[{mark}] {r['id']:<8} ({r['ref']}) | {r['detail']}")
    print(f"Summary: {passed_count}/{len(results)} passed, {failed_count} failed")
    return 0 if failed_count == 0 else 1


if __name__ == "__main__":
    sys.exit(run_suite())
