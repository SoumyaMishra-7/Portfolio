from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        headless=True,
        executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    )
    standard = browser.new_context(viewport={"width": 1440, "height": 900})
    page = standard.new_page()
    page.goto("http://127.0.0.1:5173/", wait_until="domcontentloaded")
    assert page.locator(".opening-intro").count() == 1
    page.wait_for_timeout(3900)
    assert page.locator(".opening-intro").count() == 0
    page.reload(wait_until="domcontentloaded")
    assert page.locator(".opening-intro").count() == 0

    reduced = browser.new_context(reduced_motion="reduce")
    reduced_page = reduced.new_page()
    reduced_page.goto("http://127.0.0.1:5173/", wait_until="domcontentloaded")
    assert reduced_page.locator(".opening-intro").count() == 0
    print("intro lifecycle, session playback, and reduced motion: verified")
    browser.close()
