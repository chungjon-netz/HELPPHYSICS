"""Render the built crib.html to two Letter pages using local Chrome + Playwright."""
from pathlib import Path
import argparse
import re
import subprocess

from playwright.sync_api import sync_playwright


root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument("--notebook", action="store_true", help="Render the separate pencil edition")
edition = "notebook" if parser.parse_args().notebook else "crib"
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.goto((root / f"{edition}.html").as_uri())
    page.emulate_media(media="print")
    page.evaluate("document.fonts.ready")
    if edition == "notebook" and not page.evaluate(
            'Array.from(document.fonts).some(f=>f.family.includes("Margin Pencil") && f.status==="loaded")'):
        raise RuntimeError("Notebook lettering did not load.")
    # PDF annotations must not point to the build machine's file:// URLs.
    if edition == "notebook":
        page.locator(".solve-strip a").evaluate_all(
            "links => links.forEach(a => a.href = new URL(a.getAttribute('href'), "
            "'https://chungjon-netz.github.io/HELPPHYSICS/').href)")
    pdf = page.pdf(prefer_css_page_size=True, print_background=True)
    if len(re.findall(rb"/Type\s*/Page\b", pdf)) != 2:
        raise RuntimeError("Expected exactly two PDF pages; check print layout.")
    (root / f"phys152-{edition}.pdf").write_bytes(pdf)
subprocess.run(["node", str(root / "build.cjs")], check=True)
