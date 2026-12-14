import os
import pathlib
import shutil
from playwright.sync_api import Error as PlaywrightError
from playwright.sync_api import sync_playwright

BUILD_DIR = pathlib.Path(__file__).resolve().parent
PAPER_DIR = BUILD_DIR.parent
REPO_DIR = PAPER_DIR.parent
DOCS_DIR = REPO_DIR / "docs"

TEMPLATE_PATH = BUILD_DIR / "paper_template.html"
OUT_PAPER_PDF = PAPER_DIR / "Feudalesimo-Tascabile-v2.0.pdf"
OUT_DOCS_PDF = DOCS_DIR / "Feudalesimo-Tascabile-v2.0.pdf"


def launch_browser(p):
    try:
        return p.chromium.launch()
    except PlaywrightError:
        local_app = os.environ.get("LOCALAPPDATA", "")
        if local_app:
            ms_pw = pathlib.Path(local_app) / "ms-playwright"
            if ms_pw.exists():
                for exe in sorted(ms_pw.glob("chromium-*/chrome-win64/chrome.exe"), reverse=True):
                    return p.chromium.launch(executable_path=str(exe))
        for channel in ("msedge", "chrome"):
            try:
                return p.chromium.launch(channel=channel)
            except PlaywrightError:
                pass
        raise


def main() -> None:
    if not TEMPLATE_PATH.exists():
        raise FileNotFoundError(f"Template not found: {TEMPLATE_PATH}")

    DOCS_DIR.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = launch_browser(p)
        page = browser.new_page()
        page.goto(TEMPLATE_PATH.as_uri(), wait_until="load")
        page.emulate_media(media="print")
        page.pdf(
            path=str(OUT_PAPER_PDF),
            format="A4",
            print_background=True,
            prefer_css_page_size=True,
        )
        browser.close()

    shutil.copy2(OUT_PAPER_PDF, OUT_DOCS_PDF)
    print(f"Generated: {OUT_PAPER_PDF} ({OUT_PAPER_PDF.stat().st_size:,} bytes)")
    print(f"Copied to: {OUT_DOCS_PDF} ({OUT_DOCS_PDF.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
