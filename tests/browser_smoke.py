#!/usr/bin/env python3
"""
H6 — Tarayıcı duman ve kabul doğrulaması (T01–T06, B07–B09, ALT02-A/B).

Modüler index.html (src/demo-data.js, src/repository.js, src/rules.js, src/ui.js)
uygulamasını doğrudan file:// protokolüyle gerçek tarayıcıda sınar.

Kullanım:
    python tests/browser_smoke.py
    python tests/browser_smoke.py --app-dir ciktilar/paket --evidence-dir artifacts/h8-browser

Yardım beyanı: yapay zekâ asistanı yardımıyla hazırlandı; Metin okudu ve onayladı.

H7-B01–B05 senaryoları (hafta07/docs/04-kabul-kosullari.md) Ramazan Berat Koç'un
görevi olarak yapay zekâ asistanı yardımıyla eklenmiştir.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Callable, Optional

from playwright.sync_api import Browser, BrowserContext, Dialog, Page, sync_playwright


REPO_ROOT = Path(__file__).resolve().parents[1]
INDEX_URL = (REPO_ROOT / "index.html").resolve().as_uri()
STORAGE_KEY = "ygs-klinik-randevu-demo-v1"
EXPECTED_SCRIPTS = [
    "src/demo-data.js",
    "src/repository.js",
    "src/rules.js",
    "src/ui.js",
]


def launch_browser(pw) -> tuple[Browser, str]:
    """Önce Playwright Chromium'u, yoksa yerel Edge veya Chrome kanalını başlatır."""
    attempts = [
        ("chromium (bundled)", {}),
        ("msedge (channel)", {"channel": "msedge"}),
        ("chrome (channel)", {"channel": "chrome"}),
    ]
    last_error: Optional[Exception] = None
    for label, kwargs in attempts:
        try:
            browser = pw.chromium.launch(headless=True, **kwargs)
            return browser, f"{label} {browser.version}"
        except Exception as exc:  # pragma: no cover - ortam bağımlı geri dönüş
            last_error = exc
    raise RuntimeError(f"Tarayıcı başlatılamadı: {last_error}")


def open_fresh_page(
    browser: Browser,
    *,
    init_script: Optional[str] = None,
    viewport: Optional[dict[str, int]] = None,
) -> tuple[BrowserContext, Page, list[str], list[str]]:
    """Temiz bağlamda index.html açar; konsol/sayfa hatalarını toplar."""
    context_kwargs = {"viewport": viewport or {"width": 1280, "height": 900}}
    context = browser.new_context(**context_kwargs)
    if init_script:
        context.add_init_script(init_script)
    page = context.new_page()
    console_errors: list[str] = []
    page_errors: list[str] = []
    page.on(
        "console",
        lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
    )
    page.on("pageerror", lambda err: page_errors.append(str(err)))

    page.goto(INDEX_URL, wait_until="load")
    if init_script is None:
        page.evaluate(
            """(key) => {
                try {
                    localStorage.removeItem(key);
                    localStorage.removeItem(key + '-probe');
                } catch (_) {}
            }""",
            STORAGE_KEY,
        )
        page.reload(wait_until="load")
    return context, page, console_errors, page_errors


def assert_no_errors(console_errors: list[str], page_errors: list[str]) -> None:
    assert not console_errors, f"Konsol hatası oluştu: {console_errors}"
    assert not page_errors, f"Sayfa hatası oluştu: {page_errors}"


def maybe_shot(page: Page, evidence_dir: Optional[Path], filename: str) -> None:
    if evidence_dir is not None:
        page.screenshot(path=str(evidence_dir / filename), full_page=True)


def get_totals(page: Page) -> dict[str, int]:
    return {
        "pending": int(page.locator("#metric-pending").inner_text().strip()),
        "completed": int(page.locator("#metric-completed").inner_text().strip()),
        "cancelled": int(page.locator("#metric-cancelled").inner_text().strip()),
        "total": int(page.locator("#metric-total").inner_text().strip()),
    }


def appointment_ids(page: Page) -> list[str]:
    return page.locator("#appointments article.appointment").evaluate_all(
        "els => els.map(e => e.dataset.appointmentId)"
    )


def row_status(page: Page, appointment_id: str) -> str:
    return (
        page.locator(f'article[data-appointment-id="{appointment_id}"] .status-pill')
        .inner_text()
        .strip()
    )


def click_with_dialog(page: Page, selector: str, *, accept: bool) -> str:
    captured: list[str] = []

    def handle(dialog: Dialog) -> None:
        captured.append(dialog.message)
        if accept:
            dialog.accept()
        else:
            dialog.dismiss()

    page.once("dialog", handle)
    page.locator(selector).click()
    assert captured, f"{selector} tıklandığında onay penceresi açılmadı"
    return captured[0]


# ---------------------------------------------------------------------------
# T01–T06: H3 tarayıcı kabul senaryoları (modüler H5/H6 üzerinde doğrulama)
# ---------------------------------------------------------------------------

def test_t01_cancel_rules_box(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        box = page.locator("#cancel-rules")
        assert box.is_visible(), "#cancel-rules görünür değil"
        text = box.inner_text()
        for phrase in [
            "Randevu iptali nasıl çalışır?",
            "Bekliyor",
            "Tamamlandı",
            "İptal edildi",
            "silinmez",
            "Tamam",
            "İptal",
        ]:
            assert phrase in text, f"#cancel-rules içinde '{phrase}' bulunamadı"
        assert_no_errors(cerr, perr)
        return "#cancel-rules kutusu görünür ve tüm kural/onay metinlerini içeriyor"
    finally:
        ctx.close()


def test_t02_cancel_abort_alt01(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        dialog_msg = click_with_dialog(
            page, 'article[data-appointment-id="R001"] button[data-action="cancel"]', accept=False
        )
        assert "Tamam:" in dialog_msg and "İptal:" in dialog_msg, f"Onay metni eksik: {dialog_msg}"
        assert row_status(page, "R001") == "Bekliyor", "Vazgeçme sonrası R001 Bekliyor kalmadı"
        assert page.locator('[data-testid="slot-0900"]').is_disabled(), "09:00 dolu kalmalıydı"
        notice = page.locator("#notice-text").inner_text()
        assert "R001 iptal edilmedi" in notice, f"Vazgeçme bildirimi beklenenden farklı: {notice}"
        assert page.locator("#notice").get_attribute("data-tone") == "info"
        assert_no_errors(cerr, perr)
        return "R001 vazgeçme sonrası Bekliyor, 09:00 Dolu ve info bildirimi doğrulandı"
    finally:
        ctx.close()


def test_t03_cancel_confirm_reopens_slot(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        click_with_dialog(
            page, 'article[data-appointment-id="R001"] button[data-action="cancel"]', accept=True
        )
        assert row_status(page, "R001") == "İptal edildi"
        assert (
            page.locator('article[data-appointment-id="R001"] button[data-action="cancel"]').count()
            == 0
        ), "İptal edilen R001 için iptal düğmesi kalkmalıydı"
        slot_0900 = page.locator('[data-testid="slot-0900"]')
        assert not slot_0900.is_disabled(), "09:00 yeniden Uygun olmalıydı"
        assert "Uygun" in slot_0900.inner_text()
        assert page.locator("#notice").get_attribute("data-tone") == "success"
        maybe_shot(page, evidence_dir, "T03-iptal-sonrasi.png")
        assert_no_errors(cerr, perr)
        return "R001 İptal edildi (silinmedi), düğme kalktı ve 09:00 Uygun oldu"
    finally:
        ctx.close()


def test_t04_completed_not_cancellable(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        assert row_status(page, "R003") == "Tamamlandı"
        assert (
            page.locator('article[data-appointment-id="R003"] button[data-action="cancel"]').count()
            == 0
        ), "Tamamlandı kaydında İptal et düğmesi olmamalı"
        slot_1100 = page.locator('[data-testid="slot-1100"]')
        assert slot_1100.is_disabled() and "Kapalı" in slot_1100.inner_text()
        assert_no_errors(cerr, perr)
        return "R003 Tamamlandı: İptal et düğmesi yok, 11:00 Kapalı (devre dışı)"
    finally:
        ctx.close()


def test_t05_patient_filter_kaan(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        page.locator("#patient-select").select_option("kaan")
        ids = appointment_ids(page)
        assert ids == ["R002", "R004"], f"Kaan listesi beklenenden farklı: {ids}"
        assert (
            page.locator('article[data-appointment-id="R002"] button[data-action="cancel"]').count()
            == 1
        )
        assert (
            page.locator('article[data-appointment-id="R004"] button[data-action="cancel"]').count()
            == 0
        )
        assert page.locator("#summary-lock").is_visible()
        assert page.locator("#summary-metrics").is_hidden()
        assert_no_errors(cerr, perr)
        return "Kaan yalnızca [R002, R004] görür; R004 iptal düğmesi yok ve B3 kilitli"
    finally:
        ctx.close()


def test_t06_create_abort_cancel_totals(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        page.locator("#role-reception").click()
        assert get_totals(page) == {"pending": 2, "completed": 1, "cancelled": 1, "total": 4}

        page.locator("#role-patient").click()
        page.locator('[data-testid="slot-0930"]').click()
        page.locator("#book-appointment").click()
        assert "R008" in appointment_ids(page)

        page.locator("#role-reception").click()
        assert get_totals(page) == {"pending": 3, "completed": 1, "cancelled": 1, "total": 5}

        page.locator("#role-patient").click()
        click_with_dialog(
            page, 'article[data-appointment-id="R008"] button[data-action="cancel"]', accept=False
        )
        page.locator("#role-reception").click()
        assert get_totals(page) == {"pending": 3, "completed": 1, "cancelled": 1, "total": 5}

        page.locator("#role-patient").click()
        click_with_dialog(
            page, 'article[data-appointment-id="R008"] button[data-action="cancel"]', accept=True
        )
        page.locator("#role-reception").click()
        assert get_totals(page) == {"pending": 2, "completed": 1, "cancelled": 2, "total": 5}
        assert_no_errors(cerr, perr)
        return "Toplam zinciri 2/1/1/4 -> 3/1/1/5 -> 3/1/1/5 -> 2/1/2/5 doğrulandı"
    finally:
        ctx.close()


# ---------------------------------------------------------------------------
# B07–B09: H6 ek tarayıcı senaryoları (rehber s. 20)
# ---------------------------------------------------------------------------

def test_b07_persistence_roles_and_reset(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        scripts = page.locator("script[src]").evaluate_all(
            "els => els.map(e => e.getAttribute('src'))"
        )
        assert scripts == EXPECTED_SCRIPTS, f"Script sırası hatalı: {scripts}"

        # Hasta R001 iptal eder ve 09:00'a R008 açar; sayfa yenilenince kalır
        click_with_dialog(
            page, 'article[data-appointment-id="R001"] button[data-action="cancel"]', accept=True
        )
        page.locator('[data-testid="slot-0900"]').click()
        page.locator("#book-appointment").click()
        assert "R008" in appointment_ids(page)

        page.reload(wait_until="load")
        assert row_status(page, "R001") == "İptal edildi"
        assert row_status(page, "R008") == "Bekliyor"

        # Resepsiyon işlem düğmesi görmez; Doktor R002'yi tamamlar ve yenilemede kalır
        page.locator("#role-reception").click()
        assert page.locator("#appointments button[data-action]").count() == 0
        assert get_totals(page) == {"pending": 2, "completed": 1, "cancelled": 2, "total": 5}

        page.locator("#role-doctor").click()
        assert page.locator("#appointments button[data-action='cancel']").count() == 0
        page.locator('article[data-appointment-id="R002"] button[data-action="complete"]').click()
        assert row_status(page, "R002") == "Tamamlandı"
        assert page.locator('[data-testid="slot-1000"]').is_disabled()
        assert get_totals(page) == {"pending": 1, "completed": 2, "cancelled": 2, "total": 5}

        page.reload(wait_until="load")
        page.locator("#role-reception").click()
        assert row_status(page, "R002") == "Tamamlandı"
        assert get_totals(page) == {"pending": 1, "completed": 2, "cancelled": 2, "total": 5}

        # Sıfırlamada vazgeçme korur, onay başlangıç verisine döndürür
        click_with_dialog(page, "#reset-data", accept=False)
        assert "R008" in appointment_ids(page)

        click_with_dialog(page, "#reset-data", accept=True)
        assert "R008" not in appointment_ids(page)
        assert row_status(page, "R001") == "Bekliyor"
        page.locator("#role-reception").click()
        assert get_totals(page) == {"pending": 2, "completed": 1, "cancelled": 1, "total": 4}
        maybe_shot(page, evidence_dir, "B07-kalicilik-sifirlama.png")
        assert_no_errors(cerr, perr)
        return "Script sırası, yenileme kalıcılığı, Doktor tamamlama ve sıfırlama doğrulandı"
    finally:
        ctx.close()


def test_b08_startup_storage_blocked(browser: Browser, evidence_dir: Optional[Path]) -> str:
    block_script = """
        Object.defineProperty(window, 'localStorage', {
            configurable: true,
            get() {
                throw new DOMException('Storage blocked at startup', 'SecurityError');
            }
        });
    """
    ctx, page, cerr, perr = open_fresh_page(browser, init_script=block_script)
    try:
        storage_label = page.locator("#storage-label").inner_text()
        assert "Yalnız bu oturumun belleği" in storage_label, f"Beklenmeyen etiket: {storage_label}"
        startup_notice = page.locator("#notice-text").inner_text()
        assert "izin vermiyor" in startup_notice, f"Açılış uyarısı eksik: {startup_notice}"
        assert page.locator("#notice").get_attribute("data-tone") == "info"

        # Açılışta saklama engelli olsa da oturum içi iptal çalışmalı
        click_with_dialog(
            page, 'article[data-appointment-id="R001"] button[data-action="cancel"]', accept=True
        )
        assert row_status(page, "R001") == "İptal edildi"
        assert not page.locator('[data-testid="slot-0900"]').is_disabled()
        cancel_notice = page.locator("#notice-text").inner_text()
        assert "Kalıcı kayıt yapılamadı" in cancel_notice, f"Kalıcılık uyarısı eksik: {cancel_notice}"
        assert page.locator("#notice").get_attribute("data-tone") == "info"
        maybe_shot(page, evidence_dir, "B08-acilis-saklama-engeli.png")

        # Sayfa yenilenince değişiklik kaybolur ve örnek veriye dönülür
        page.reload(wait_until="load")
        assert row_status(page, "R001") == "Bekliyor"
        assert_no_errors(cerr, perr)
        return "Açılışta saklama engeli: bellek uyarısı, oturum içi iptal ve yenilemede dönüş doğrulandı"
    finally:
        ctx.close()


def test_b09_narrow_viewport_390x844(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser, viewport={"width": 390, "height": 844})
    try:
        metrics = page.evaluate(
            """() => ({
                innerWidth: window.innerWidth,
                scrollWidth: document.documentElement.scrollWidth,
                bodyScrollWidth: document.body.scrollWidth
            })"""
        )
        assert metrics["scrollWidth"] <= metrics["innerWidth"], (
            f"390x844 dar ekranda yatay taşma var: {metrics}"
        )

        for selector in [
            "#role-patient",
            "#cancel-rules",
            "#slots",
            'article[data-appointment-id="R001"] button[data-action="cancel"]',
        ]:
            loc = page.locator(selector)
            assert loc.is_visible(), f"Dar ekranda görünmüyor: {selector}"
            box = loc.bounding_box()
            assert box is not None and box["x"] >= 0 and box["x"] + box["width"] <= 391, (
                f"Dar ekranda taşan öğe ({selector}): {box}"
            )

        click_with_dialog(
            page, 'article[data-appointment-id="R001"] button[data-action="cancel"]', accept=True
        )
        assert row_status(page, "R001") == "İptal edildi"
        after_scroll = page.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")
        assert after_scroll, "İptal sonrası 390x844 ekranda yatay taşma oluştu"
        maybe_shot(page, evidence_dir, "B09-dar-ekran-390x844.png")
        assert_no_errors(cerr, perr)
        return (
            f"390x844 dar ekranda yatay taşma yok (scrollWidth={metrics['scrollWidth']}), "
            "kontroller görünür ve iptal akışı çalıştı"
        )
    finally:
        ctx.close()


# ---------------------------------------------------------------------------
# ALT02-A ve ALT02-B: Bozuk kayıt ve yalnız iptal yazımında hata
# ---------------------------------------------------------------------------

def test_alt02a_corrupt_storage_fallback(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        page.evaluate(
            "(key) => localStorage.setItem(key, '{bozuk-json-verisi')",
            STORAGE_KEY,
        )
        page.reload(wait_until="load")

        assert row_status(page, "R001") == "Bekliyor"
        notice = page.locator("#notice-text").inner_text()
        assert "Önceki demo kaydı okunamadı" in notice, f"Bozuk kayıt uyarısı eksik: {notice}"
        assert page.locator("#notice").get_attribute("data-tone") == "info"

        page.locator("#role-reception").click()
        assert get_totals(page) == {"pending": 2, "completed": 1, "cancelled": 1, "total": 4}
        maybe_shot(page, evidence_dir, "ALT02-A-bozuk-kayit.png")
        assert_no_errors(cerr, perr)
        return "Bozuk JSON güvenli biçimde tohum verilere (2/1/1/4) döndü ve uyarı verdi"
    finally:
        ctx.close()


def test_alt02b_cancel_write_error_only(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        # Açılışta yerel kayıt sağlıklı olmalıdır
        assert "yerel kayıt" in page.locator("#storage-label").inner_text()
        before_raw = page.evaluate("(key) => localStorage.getItem(key)", STORAGE_KEY)
        assert before_raw is not None and '"id":"R001"' in before_raw

        # Yalnızca iptal sırasındaki localStorage.setItem yazımı hata fırlatır
        page.evaluate(
            """(key) => {
                const orig = Storage.prototype.setItem;
                Storage.prototype.setItem = function(k, v) {
                    if (k === key) {
                        throw new DOMException('QuotaExceededError on cancel write', 'QuotaExceededError');
                    }
                    return orig.call(this, k, v);
                };
            }""",
            STORAGE_KEY,
        )

        click_with_dialog(
            page, 'article[data-appointment-id="R001"] button[data-action="cancel"]', accept=True
        )
        assert row_status(page, "R001") == "İptal edildi"
        assert not page.locator('[data-testid="slot-0900"]').is_disabled()

        notice = page.locator("#notice-text").inner_text()
        assert "Kalıcı kayıt yapılamadı" in notice, f"Yazma hatası uyarısı eksik: {notice}"
        assert page.locator("#notice").get_attribute("data-tone") == "info"
        assert "Yalnız bu oturumun belleği" in page.locator("#storage-label").inner_text()
        maybe_shot(page, evidence_dir, "ALT02-B-iptal-yazma-hatasi.png")

        # Önceki kalıcı kopya bozulmadan kalmış olmalı; yenileyince R001 Bekliyor döner
        after_raw = page.evaluate("(key) => localStorage.getItem(key)", STORAGE_KEY)
        assert after_raw == before_raw, "Yazma hatasında önceki kalıcı kopya değişmemeliydi"

        page.reload(wait_until="load")
        assert "yerel kayıt" in page.locator("#storage-label").inner_text()
        assert row_status(page, "R001") == "Bekliyor"
        assert_no_errors(cerr, perr)
        return "Yalnız iptal yazımında hata: bellek içi iptal + uyarı + önceki kalıcı kopya korundu"
    finally:
        ctx.close()


# ---------------------------------------------------------------------------
# H7-B01–B05: Doktor rolü saat açıklaması (hafta07/docs/04-kabul-kosullari.md)
# ---------------------------------------------------------------------------

HELP_TEXT = "“Uygun” saat boştur. Doktor rolünde saat seçemez ve randevu açamazsınız."
START_TOTALS = {"pending": 2, "completed": 1, "cancelled": 1, "total": 4}


def reception_totals(page: Page) -> dict[str, int]:
    page.locator("#role-reception").click()
    return get_totals(page)


def stored_count(page: Page) -> int:
    return len(appointment_ids(page))


def assert_all_slots_disabled(page: Page) -> None:
    assert page.locator("#slots button").count() == 10
    assert page.locator("#slots button:disabled").count() == 10
    assert page.locator("#book-appointment").is_disabled()


def test_h7_b01_help_before_slots(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        assert page.locator("#doctor-select").input_value() == "deniz"
        page.locator("#role-doctor").click()
        help_box = page.locator("#doctor-slot-help")
        assert help_box.is_visible()
        assert help_box.inner_text().strip() == HELP_TEXT
        before = page.evaluate(
            """() => Boolean(document.getElementById('doctor-slot-help')
                .compareDocumentPosition(document.getElementById('slots'))
                & Node.DOCUMENT_POSITION_FOLLOWING)"""
        )
        assert before, "Açıklama saat ızgarasından önce değil"
        slot = page.locator('[data-testid="slot-0930"]')
        assert "Uygun" in slot.inner_text() and slot.is_disabled()
        maybe_shot(page, evidence_dir, "H7-B01-doktor-aciklama.png")
        assert_no_errors(cerr, perr)
        return "Açıklama saatlerden önce görünür; 09:30 Uygun ve seçime kapalı"
    finally:
        ctx.close()


def test_h7_b02_doctor_cannot_book(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        assert reception_totals(page) == START_TOTALS
        count = stored_count(page)
        page.locator("#role-doctor").click()
        assert_all_slots_disabled(page)
        page.locator('[data-testid="slot-0930"]').click(force=True)
        page.locator("#book-appointment").click(force=True)
        assert_all_slots_disabled(page)
        assert reception_totals(page) == START_TOTALS
        assert stored_count(page) == count and "R008" not in appointment_ids(page)
        assert_no_errors(cerr, perr)
        return "On saat ve onay düğmesi pasif; B3 2/1/1/4 kaldı, yeni kayıt yok"
    finally:
        ctx.close()


def test_h7_b03_role_switch(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        help_box = page.locator("#doctor-slot-help")
        slot = page.locator('[data-testid="slot-0930"]')
        book = page.locator("#book-appointment")
        assert not help_box.is_visible()
        slot.click()
        assert slot.get_attribute("aria-pressed") == "true" and book.is_enabled()
        page.locator("#role-doctor").click()
        assert help_box.is_visible()
        assert slot.get_attribute("aria-pressed") != "true" and book.is_disabled()
        page.locator("#role-patient").click()
        assert not help_box.is_visible()
        assert help_box.text_content() == ""
        assert slot.get_attribute("aria-pressed") != "true" and book.is_disabled()
        assert_no_errors(cerr, perr)
        return "Hasta -> Doktor -> Hasta: açıklama yalnız Doktorda; eski seçim temizlendi, onay pasif"
    finally:
        ctx.close()


def test_h7_b04_reception_books_once(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser)
    try:
        page.locator("#role-doctor").click()
        page.locator("#role-reception").click()
        assert not page.locator("#doctor-slot-help").is_visible()
        page.locator("#patient-select").select_option("kaan")
        assert get_totals(page) == START_TOTALS
        page.locator('[data-testid="slot-0930"]').click()
        assert get_totals(page) == START_TOTALS
        assert "R008" not in appointment_ids(page)
        page.locator("#book-appointment").click()
        ids = appointment_ids(page)
        assert ids.count("R008") == 1 and "R009" not in ids
        assert "Kaan" in page.locator('article[data-appointment-id="R008"]').inner_text()
        assert get_totals(page) == {"pending": 3, "completed": 1, "cancelled": 1, "total": 5}
        maybe_shot(page, evidence_dir, "H7-B04-resepsiyon-R008.png")
        assert_no_errors(cerr, perr)
        return "Seçimde kayıt yok; onayla Kaan için tek R008 oluştu, B3 3/1/1/5"
    finally:
        ctx.close()


def test_h7_b05_narrow_doctor(browser: Browser, evidence_dir: Optional[Path]) -> str:
    ctx, page, cerr, perr = open_fresh_page(browser, viewport={"width": 390, "height": 844})
    try:
        page.locator("#role-doctor").click()
        page.locator("#doctor-select").select_option("selin")
        help_box = page.locator("#doctor-slot-help")
        assert help_box.is_visible()
        box = help_box.bounding_box()
        assert box is not None and box["x"] >= 0 and box["x"] + box["width"] <= 390, box
        width = page.evaluate("() => document.documentElement.scrollWidth")
        assert width <= 390, f"Yatay taşma var: {width}"
        for testid, label in [("slot-0930", "Dolu"), ("slot-1100", "Kapalı"), ("slot-1300", "Uygun")]:
            text = page.locator(f'[data-testid="{testid}"]').inner_text()
            assert label in text, f"{testid}: {text}"
        assert_all_slots_disabled(page)
        maybe_shot(page, evidence_dir, "H7-B05-dar-ekran-doktor.png")
        assert_no_errors(cerr, perr)
        return f"390x844 taşma yok (scrollWidth={width}); Selin Kaya: 09:30 Dolu, 11:00 Kapalı, 13:00 Uygun"
    finally:
        ctx.close()


TESTS: list[tuple[str, Callable[[Browser, Optional[Path]], str]]] = [
    ("T01", test_t01_cancel_rules_box),
    ("T02", test_t02_cancel_abort_alt01),
    ("T03", test_t03_cancel_confirm_reopens_slot),
    ("T04", test_t04_completed_not_cancellable),
    ("T05", test_t05_patient_filter_kaan),
    ("T06", test_t06_create_abort_cancel_totals),
    ("B07", test_b07_persistence_roles_and_reset),
    ("B08", test_b08_startup_storage_blocked),
    ("B09", test_b09_narrow_viewport_390x844),
    ("ALT02-A", test_alt02a_corrupt_storage_fallback),
    ("ALT02-B", test_alt02b_cancel_write_error_only),
    ("H7-B01", test_h7_b01_help_before_slots),
    ("H7-B02", test_h7_b02_doctor_cannot_book),
    ("H7-B03", test_h7_b03_role_switch),
    ("H7-B04", test_h7_b04_reception_books_once),
    ("H7-B05", test_h7_b05_narrow_doctor),
]


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Klinik Randevu tarayıcı duman ve kabul testleri (T01–T06, B07–B09, ALT02-A/B, H7-B01–B05)."
    )
    parser.add_argument(
        "--app-dir",
        type=Path,
        default=REPO_ROOT,
        help="index.html dosyasının bulunduğu uygulama dizini (varsayılan: depo kökü).",
    )
    parser.add_argument(
        "--evidence-dir",
        type=Path,
        default=None,
        help="Ekran görüntüleri ve özet JSON kanıtının yazılacağı dizin (isteğe bağlı).",
    )
    return parser.parse_args(argv)


def main(argv: list[str]) -> int:
    global INDEX_URL
    args = parse_args(argv)
    app_dir = args.app_dir.resolve()
    index_path = app_dir / "index.html"
    if not index_path.is_file():
        print(f"ERROR | --app-dir içinde index.html bulunamadı: {index_path}", file=sys.stderr)
        return 2
    INDEX_URL = index_path.as_uri()

    evidence_dir: Optional[Path] = None
    if args.evidence_dir is not None:
        evidence_dir = args.evidence_dir.resolve()
        evidence_dir.mkdir(parents=True, exist_ok=True)

    passed = 0
    failed = 0
    results: list[dict[str, str]] = []

    with sync_playwright() as pw:
        browser, browser_label = launch_browser(pw)
        print(f"Target: {INDEX_URL}")
        print(f"Browser: {browser_label}")
        if evidence_dir is not None:
            print(f"Evidence dir: {evidence_dir}")
        try:
            for test_id, fn in TESTS:
                try:
                    detail = fn(browser, evidence_dir)
                    passed += 1
                    results.append({"id": test_id, "status": "PASS", "detail": detail})
                    print(f"PASS | {test_id:7s} | {detail}")
                except Exception as exc:
                    failed += 1
                    results.append({"id": test_id, "status": "FAIL", "detail": str(exc)})
                    print(f"FAIL | {test_id:7s} | {exc}")
        finally:
            browser.close()

    if evidence_dir is not None:
        summary_path = evidence_dir / "summary.json"
        summary_path.write_text(
            json.dumps(
                {
                    "target": INDEX_URL,
                    "browser": browser_label,
                    "total": len(TESTS),
                    "passed": passed,
                    "failed": failed,
                    "results": results,
                },
                ensure_ascii=False,
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )

    print(f"Summary: {passed}/{len(TESTS)} passed, {failed} failed")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
