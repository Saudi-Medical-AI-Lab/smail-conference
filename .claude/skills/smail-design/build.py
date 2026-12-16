"""Builds a SMAIL PDF (slides or an A4 document) from a spec file, in the SMAIL look.

  python3 build.py <spec.py>

The spec is a small Python file:
  FORMAT = "slides" or "doc"      16:9 slides, or A4 pages
  LANG = "en" or "ar"             the language of every page (default "en"); "ar" gives right-to-left pages.
                                  A single page can override it: page(..., lang="ar")
  TITLE = "..."                   the PDF's title
  OUT_PDF = "folder/name.pdf"     relative to the folder you run the command from (keep it outside the repo)
  PAGES = [cover(...), page(...), ...]   built with the parts in parts.py
  EXTRA_CSS = "..."               optional, for parts only this file needs

HTML pages, printed to PDF with Chrome (Playwright). Then every page is rendered to a PNG
for a visual check. It stops (exit 1) when a page overflows, when something sticks out at
the side, or when the last line sits too close to the bottom edge.

This is a tool the owner installs on their own machine (Python 3, Playwright with Chrome,
optionally pypdfium2 for the page images). It is not a dependency of the repo.
"""
import importlib.util
import shutil
import subprocess
import sys
import tempfile
from html import escape
from pathlib import Path

SKILL = Path(__file__).resolve().parent
ASSETS = SKILL / "assets"
MIN_ROOM_PX = {"slides": 30, "doc": 60}  # the last line must stay this far from the bottom edge
ARABIC_FALLBACK = "'Geeza Pro', 'Segoe UI', 'Noto Sans Arabic', Tahoma, Arial, sans-serif"


def furl(p: Path) -> str:
    return "file:///" + str(p.resolve()).replace("\\", "/").lstrip("/")


def has_font(name: str) -> bool:
    """True when a font family is installed on this machine. Nothing is downloaded."""
    fc = shutil.which("fc-list")
    if fc:
        out = subprocess.run([fc, ":", "family"], capture_output=True, text=True).stdout
        return name.lower() in out.lower()
    dirs = [Path.home() / "Library/Fonts", Path("/Library/Fonts"), Path("/System/Library/Fonts"),
            Path("C:/Windows/Fonts"), Path.home() / "AppData/Local/Microsoft/Windows/Fonts"]
    return any(p.name.lower().startswith(name.lower()) for d in dirs if d.is_dir() for p in d.iterdir())


def load_spec(path: Path):
    sys.path.insert(0, str(SKILL))  # so the spec can `from parts import *`
    spec = importlib.util.spec_from_file_location("smail_spec", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def bar(n, total, logo):
    return f'<div class="bar"><img src="{logo}" alt="SMAIL"><span class="n">{n} / {total}</span></div>'


def build(spec_path: Path):
    S = load_spec(spec_path)
    fmt = getattr(S, "FORMAT", "slides")
    if fmt not in ("slides", "doc"):
        sys.exit("FORMAT must be 'slides' or 'doc'.")
    lang = getattr(S, "LANG", "en")
    if lang not in ("en", "ar"):
        sys.exit("LANG must be 'en' or 'ar'.")
    page_dir = f'lang="{lang}" dir="{"rtl" if lang == "ar" else "ltr"}"'

    css = "\n".join((ASSETS / f).read_text(encoding="utf-8") for f in ("base.css", f"{fmt}.css"))
    cairo = has_font("Cairo")
    if not cairo:  # Cairo is only named in the CSS when this machine has it
        css += f"\n:root {{ --font-ar: {ARABIC_FALLBACK}; }}"
    css += "\n" + getattr(S, "EXTRA_CSS", "")
    logo = furl(ASSETS / "smail-logo.svg")
    total = len(S.PAGES)
    body = "".join(p.replace("__BAR__", bar(i + 1, total, logo)).replace("__LOGO__", logo).replace("__DIR__", page_dir)
                   for i, p in enumerate(S.PAGES))
    doc = (f'<!doctype html><html {page_dir}><head><meta charset="utf-8"><title>{escape(S.TITLE)}</title>'
           f"<style>{css}</style></head><body>{body}</body></html>")

    out_pdf = Path(S.OUT_PDF)
    out_pdf.parent.mkdir(parents=True, exist_ok=True)
    check = Path(tempfile.gettempdir()) / "smail-design-check" / out_pdf.stem
    check.mkdir(parents=True, exist_ok=True)
    html_path = check / "pages.html"
    html_path.write_text(doc, encoding="utf-8")

    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        pg = browser.new_page()
        pg.goto(furl(html_path))
        pg.wait_for_load_state("networkidle")
        pg.evaluate("document.fonts.ready.then(() => true)")
        overflow = pg.evaluate("[...document.querySelectorAll('section.page')].map((s, i) => [i + 1, s.scrollHeight - s.clientHeight]).filter(([, d]) => d > 1)")
        room = pg.evaluate("""[...document.querySelectorAll('section.page')].map((s, i) => {
            const kids = [...s.querySelectorAll('*')].filter(e => !e.classList.contains('pbody') && e.getBoundingClientRect().height > 0);  // .pbody stretches to the bottom on slides
            const low = Math.max(...kids.map(e => e.getBoundingClientRect().bottom));
            return [i + 1, Math.round(s.getBoundingClientRect().bottom - low)]; })""")
        # something sticking out on either side (the right on an LTR page, the left on an RTL page)
        wide = pg.evaluate("""[...document.querySelectorAll('section.page')].flatMap((s, i) => {
            const r = s.getBoundingClientRect(), cs = getComputedStyle(s);
            const padR = parseFloat(cs.paddingRight), padL = parseFloat(cs.paddingLeft);
            return [...s.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect();
                return b.width > 0 && (b.right > r.right - padR + 2 || b.left < r.left + padL - 2); })
              .slice(0, 2).map(e => [i + 1, e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''), (e.textContent || '').trim().slice(0, 40)]); })""")
        tight = [r for r in room if r[1] < MIN_ROOM_PX[fmt]]
        print("overflowing pages:", overflow or "none")
        print("sticking out at the side:", wide or "none")
        print("room at the bottom (px):", room)
        print("too close to the bottom:", tight or "none")
        pg.pdf(path=str(out_pdf), prefer_css_page_size=True, print_background=True,
               margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
        browser.close()

    for old in check.glob("page-*.png"):
        old.unlink()
    try:
        import pypdfium2 as pdfium
        pdf = pdfium.PdfDocument(str(out_pdf))
        for i in range(len(pdf)):
            pdf[i].render(scale=1.3 if fmt == "doc" else 1.1).to_pil().save(check / f"page-{i + 1}.png")
        n = len(pdf)
    except ImportError:
        n = total
        print("pypdfium2 is not installed: no page images.")
    print("pages:", n, "| format:", fmt, "| default language:", lang)
    print("Arabic font:", "Cairo (installed on this machine)" if cairo else "the system Arabic font (install Cairo to match the site)")
    print("pdf:", out_pdf.resolve())
    print("check images:", check)
    if overflow or tight or wide:
        sys.exit("FIX: a page overflows, sticks out at the side, or ends too close to its bottom edge.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    build(Path(sys.argv[1]))
