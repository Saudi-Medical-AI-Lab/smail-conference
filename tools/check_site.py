"""Checks the static site. Run with `make check`. Uses only the Python standard library.

Checks:
  links     every local href and src points to a file, and every #anchor exists
  sitemap   every page is listed in sitemap.xml
  i18n      every data-i18n key is defined in both English and Arabic
  sri       every CDN script and stylesheet has integrity and crossorigin
  alt       every image has an alt attribute
  noopener  every target="_blank" link has rel="noopener"
  dashes    no em dash in any text file
  authors   no AI tool name or co-author line in any text file
"""
from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {".git", "node_modules"}
TEXT_SUFFIXES = {".html", ".css", ".js", ".json", ".md", ".txt", ".xml", ".yml", ".yaml", ".py", ".svg", ".cff"}
TEXT_NAMES = {"CNAME", "LICENSE", "NOTICE", "Makefile", ".gitignore"}
SRI_EXEMPT_HOSTS = {"fonts.googleapis.com", "fonts.gstatic.com"}  # Google Fonts CSS changes per browser, so it cannot carry a hash
EM_DASH = "\u2014"
AUTHOR_PATTERN = re.compile(r"\bClaude\b|Anthropic|Co-Authored-By|Generated with")


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[tuple[str, str]] = []
        self.ids: set[str] = set()
        self.i18n_keys: set[str] = set()
        self.problems: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k: (v or "") for k, v in attrs}
        if "id" in a:
            self.ids.add(a["id"])
        if "data-i18n" in a:
            self.i18n_keys.add(a["data-i18n"])
        for key in ("data-i18n-placeholder", "data-i18n-aria-label", "data-i18n-title"):
            if key in a:
                self.i18n_keys.add(a[key])
        url = a.get("href") if tag in ("a", "link") else a.get("src") if tag in ("img", "script", "source") else None
        if url:
            self.refs.append((tag, url))
        if tag == "img" and "alt" not in a:
            self.problems.append(f'<img src="{a.get("src", "")}"> has no alt attribute')
        if tag == "a" and a.get("target") == "_blank" and "noopener" not in a.get("rel", ""):
            self.problems.append(f'link to {a.get("href", "")} opens a new tab without rel="noopener"')
        host = urlparse(url or "").netloc
        if tag in ("script", "link") and host and host not in SRI_EXEMPT_HOSTS:
            if not a.get("integrity") or not a.get("crossorigin"):
                self.problems.append(f"{url} is loaded from a CDN without integrity and crossorigin")


def text_files() -> list[Path]:
    found = []
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file() or SKIP_DIRS & set(path.relative_to(ROOT).parts):
            continue
        if path.suffix in TEXT_SUFFIXES or path.name in TEXT_NAMES:
            found.append(path)
    return found


def i18n_keys_by_language() -> dict[str, set[str]]:
    source = (ROOT / "assets/js/i18n.js").read_text(encoding="utf-8")
    match = re.search(r"^\s{2}ar:\s*\{", source, re.MULTILINE)
    if not match:
        return {"en": set(), "ar": set()}
    key = re.compile(r"^\s{4}([A-Za-z0-9_]+):", re.MULTILINE)
    return {"en": set(key.findall(source[: match.start()])), "ar": set(key.findall(source[match.start():]))}


def check_pages(errors: list[str]) -> None:
    languages = i18n_keys_by_language()
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8") if (ROOT / "sitemap.xml").exists() else ""
    pages = sorted(ROOT.glob("*.html"))
    parsed: dict[str, PageParser] = {}
    for page in pages:
        parser = PageParser()
        parser.feed(page.read_text(encoding="utf-8"))
        parsed[page.name] = parser
    for page in pages:
        parser = parsed[page.name]
        errors.extend(f"{page.name}: {p}" for p in parser.problems)
        for lang, keys in languages.items():
            for missing in sorted(parser.i18n_keys - keys):
                errors.append(f"{page.name}: data-i18n key '{missing}' is missing in {lang}")
        if page.name != "footer.html" and f"/{page.name}<" not in sitemap and page.name != "index.html":
            errors.append(f"{page.name}: not listed in sitemap.xml")
        for tag, url in parser.refs:
            parts = urlparse(url)
            if parts.scheme in ("http", "https", "mailto", "tel", "data") or url.startswith("//"):
                continue
            target = page if not parts.path else (ROOT / unquote(parts.path)).resolve()
            if not target.is_file():
                errors.append(f"{page.name}: {url} points to a file that does not exist")
            elif parts.fragment and target.suffix == ".html":
                ids = parsed[target.name].ids if target.name in parsed else set()
                if parts.fragment not in ids:
                    errors.append(f"{page.name}: {url} points to an anchor that does not exist")


def check_text(errors: list[str]) -> None:
    this_file = Path(__file__).resolve()
    for path in text_files():
        text = path.read_text(encoding="utf-8", errors="replace")
        rel = path.relative_to(ROOT)
        if EM_DASH in text:
            errors.append(f"{rel}: has an em dash. Use a period, comma, colon or parentheses.")
        if path.resolve() != this_file and AUTHOR_PATTERN.search(text):
            errors.append(f"{rel}: names an AI tool or has a co-author line. Remove it.")


def main() -> int:
    errors: list[str] = []
    check_pages(errors)
    check_text(errors)
    for error in errors:
        print(error)
    print(f"{len(errors)} problem(s)" if errors else "site checks passed")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
