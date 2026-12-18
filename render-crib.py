"""Render the built crib.html to two Letter pages using local Chrome + Playwright."""
from pathlib import Path
import re

from playwright.sync_api import sync_playwright


root = Path(__file__).resolve().parent
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.goto((root / "crib.html").as_uri())
    pdf = page.pdf(prefer_css_page_size=True, print_background=True)
    if len(re.findall(rb"/Type\s*/Page\b", pdf)) != 2:
        raise RuntimeError("Expected exactly two PDF pages; check print layout.")
    (root / "phys152-crib.pdf").write_bytes(pdf)
