"""Checks the built site in dist/. Run with `make check` (it builds first). Uses only the Python standard library.

Checks:
  pages     every page exists in English and Arabic, has one h1, and its <html lang dir> matches its folder
  links     every local href and src points to a file, and every #anchor exists
  sitemap   every page is listed in sitemap.xml
  shell     the header and footer are identical on every page of a language
  dates     every <time> date is one of the dates in src/content/dates.json, and no retired date is left
  csp       no inline style element, script or handler, nothing loaded from another host
  seo       canonical and language links, link-preview tags, icons, JSON-LD, and the root files (robots, sitemap, llms.txt, security.txt)
  words     nothing the organizer asked us not to publish, nothing internal in the visitor text,
            no em dash, no AI tool name or co-author line (in the source too)
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

from check_seo import check_files, check_head, check_not_found
from site_parser import PageParser

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SITE = "https://conference.smail.org.sa"
PAGE_NAMES = ["program", "papers", "registration", "attend", "organizers", "sponsors", "news"]
SKIP_DIRS = {".git", "node_modules", "dist", "dist-server"}
TEXT_SUFFIXES = {".html", ".css", ".js", ".mjs", ".ts", ".tsx", ".json", ".md", ".txt", ".xml", ".yml", ".yaml", ".py", ".svg", ".cff"}
TEXT_NAMES = {"CNAME", "LICENSE", "NOTICE", "Makefile", ".gitignore"}
SKIP_FILES = {"package-lock.json"}
EM_DASH = "\u2014"
AUTHOR_PATTERN = re.compile(r"\bClaude\b|Anthropic|Co-Authored-By|Generated with")
UNPUBLISHED = re.compile(r"Springer|LNCS|CCIS|LNBIP|Crossref|\bDOIs?\b|open[- ]access", re.IGNORECASE)
RETIRED_DATES = re.compile(r"Feb(ruary)?\.? ?1\b|1[\u2013-]2 Feb|February 1[\u2013-]2|Sep(tember)?\.? ?21\b|two-day|two days|\u064a\u0648\u0645\u0627\u0646")
# Words that describe how the organizers work behind the scenes. Visitors should not read them.
INTERNAL = re.compile(
    r"organizing committee (confirm|decid)|committee decision|pending (confirmation|a committee)|route your question|once (we|the committee)|\bTBA\b|\bTODO\b|placeholder",
    re.IGNORECASE,
)
SHELL = {"header": re.compile(r"<header.*?</header>", re.S), "footer": re.compile(r"<footer.*?</footer>", re.S)}


def page_files() -> dict[str, Path]:
    """Maps each URL path to its built file."""
    urls = ["/", *(f"/{name}/" for name in PAGE_NAMES)]
    urls += ["/ar/", *(f"/ar/{name}/" for name in PAGE_NAMES)]
    return {url: DIST / url.strip("/") / "index.html" for url in urls}


def check_page(url: str, page: Path, parser: PageParser, ids: dict[Path, set[str]], sitemap: str, errors: list[str]) -> None:
    rel = page.relative_to(ROOT)
    errors.extend(f"{rel}: {p}" for p in parser.problems)
    if parser.h1_count != 1:
        errors.append(f"{rel}: needs exactly one h1, has {parser.h1_count}")
    lang, direction = ("ar", "rtl") if url.startswith("/ar") else ("en", "ltr")
    if parser.html_attrs.get("lang") != lang or parser.html_attrs.get("dir") != direction:
        errors.append(f'{rel}: <html> must have lang="{lang}" dir="{direction}"')
    if f"<loc>{SITE}{url}</loc>" not in sitemap:
        errors.append(f"{rel}: not listed in sitemap.xml as {SITE}{url}")
    for tag, ref in parser.refs:
        parts = urlparse(ref)
        if parts.scheme or ref.startswith("//"):
            continue
        base = DIST if ref.startswith("/") else page.parent
        target = page if not parts.path else (base / unquote(parts.path).lstrip("/")).resolve()
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            errors.append(f"{rel}: {ref} points to a file that does not exist")
        elif parts.fragment and target.suffix == ".html" and parts.fragment not in ids.get(target, set()):
            errors.append(f"{rel}: {ref} points to an anchor that does not exist")


def check_dates(page: Path, parser: PageParser, dates: dict, errors: list[str]) -> None:
    known = {value["date"] for key, value in dates.items() if isinstance(value, dict)}
    for stamp in parser.dates:
        if stamp not in known:
            errors.append(f"{page.relative_to(ROOT)}: date {stamp} is not in src/content/dates.json")


def check_shell(html: dict[str, str], errors: list[str]) -> None:
    def shell(source: str, name: str) -> str:
        found = SHELL[name].search(source)
        if not found:
            return ""
        text = re.sub(r'\s*aria-current="page"', "", found.group(0))
        text = re.sub(r'\s*class="[^"]*"', "", text)  # the current page link is styled differently
        return re.sub(r'<a [^>]*hreflang="[^"]*"[^>]*>.*?</a>', "", text, flags=re.S | re.I)  # the language switch differs per page

    for prefix in ("/ar/", "/"):
        group = {u: h for u, h in html.items() if u.startswith("/ar/") == (prefix == "/ar/")}
        first = next(iter(group))
        for name in SHELL:
            reference = shell(group[first], name)
            for url, source in group.items():
                if shell(source, name) != reference:
                    errors.append(f"{url}: <{name}> differs from {first}. The layout component must render the same shell everywhere.")


def check_visitor_text(url: str, source: str, errors: list[str]) -> None:
    text = re.sub(r"<(script|style)\b.*?</\1>", "", source, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    for found in INTERNAL.finditer(text):
        errors.append(f"{url}: internal wording for visitors: '{found.group(0)}'. Say what a visitor needs instead.")


def check_text(errors: list[str]) -> None:
    this_dir = Path(__file__).resolve().parent
    for path in sorted(ROOT.rglob("*")):
        rel = path.relative_to(ROOT)
        if not path.is_file() or SKIP_DIRS & set(rel.parts) or path.name in SKIP_FILES:
            continue
        if path.suffix not in TEXT_SUFFIXES and path.name not in TEXT_NAMES:
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        if EM_DASH in text:
            errors.append(f"{rel}: has an em dash. Use a period, comma, colon or parentheses.")
        if path.parent != this_dir and AUTHOR_PATTERN.search(text):
            errors.append(f"{rel}: names an AI tool or has a co-author line. Remove it.")
        if rel.parts[0] == "src" and path.suffix in {".ts", ".tsx"} and not path.name.endswith((".test.ts", ".test.tsx")):
            if UNPUBLISHED.search(text):
                errors.append(f"{rel}: has a word we may not publish yet (publisher, DOI, open access). See docs/decisions.")
            if RETIRED_DATES.search(text):
                errors.append(f"{rel}: has a retired date or a two-day wording. The conference is one day, see src/content/dates.json.")


def main() -> int:
    errors: list[str] = []
    if not (DIST / "index.html").is_file():
        print("dist/ is missing. Run `npm run build` first (make check does it).")
        return 1
    dates = json.loads((ROOT / "src/content/dates.json").read_text(encoding="utf-8"))
    sitemap = (DIST / "sitemap.xml").read_text(encoding="utf-8")
    files = page_files()
    html: dict[str, str] = {}
    for url, page in files.items():
        if not page.is_file():
            errors.append(f"{page.relative_to(ROOT)}: page was not built")
            continue
        html[url] = page.read_text(encoding="utf-8")
    parsed = {}
    for url, source in html.items():
        parsed[url] = PageParser()
        parsed[url].feed(source)
    ids = {files[url].resolve(): parser.ids for url, parser in parsed.items()}
    for url, parser in parsed.items():
        check_page(url, files[url], parser, ids, sitemap, errors)
        check_dates(files[url], parser, dates, errors)
        check_visitor_text(url, html[url], errors)
        check_head(url, files[url].relative_to(ROOT), parser, SITE, DIST, errors)
    check_shell(html, errors)
    check_files(SITE, DIST, errors)
    not_found = PageParser()
    not_found.feed((DIST / "404.html").read_text(encoding="utf-8"))
    check_not_found(DIST / "404.html", not_found, errors)
    check_text(errors)
    for error in errors:
        print(error)
    print(f"{len(errors)} problem(s)" if errors else "site checks passed")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
