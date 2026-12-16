"""Checks the static site. Run with `make check`. Uses only the Python standard library.

Checks:
  links     every local href and src points to a file, and every #anchor exists
  sitemap   every page is listed in sitemap.xml
  i18n      every data-i18n key exists in English and Arabic, both languages have the same keys,
            and the English text in the HTML equals the English string
  shell     the header and footer are identical on every page
  dates     every date in a page matches content/dates.json, and no retired date is left
  csp       no inline style or script, no handler attribute, nothing loaded from another host
  words     no word the organizer asked us not to publish, no em dash, no AI tool name or co-author line
"""
from __future__ import annotations

import json
import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import unquote, urlparse

from site_parser import PageParser

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://conference.smail.org.sa"
NOT_PAGES = {".git", ".github", ".claude", "assets", "content", "docs", "tools", "node_modules"}
TEXT_SUFFIXES = {".html", ".css", ".js", ".json", ".md", ".txt", ".xml", ".yml", ".yaml", ".py", ".svg", ".cff"}
TEXT_NAMES = {"CNAME", "LICENSE", "NOTICE", "Makefile", ".gitignore"}
EM_DASH = "\u2014"
AUTHOR_PATTERN = re.compile(r"\bClaude\b|Anthropic|Co-Authored-By|Generated with")
UNPUBLISHED = re.compile(r"Springer|LNCS|CCIS|LNBIP|Crossref|\bDOIs?\b|open[- ]access", re.IGNORECASE)
RETIRED_DATES = re.compile(r"Feb(ruary)?\.? ?1\b|1[\u2013-]2 Feb|February 1[\u2013-]2|Sep(tember)?\.? ?21\b|two-day|two days|\u064a\u0648\u0645\u0627\u0646")
STRING_LINE = re.compile(r'^\s{4}([A-Za-z0-9_]+):\s*("(?:[^"\\]|\\.)*"),?\s*$')
SHELL = {"header": re.compile(r"<header.*?</header>", re.S), "footer": re.compile(r"<footer.*?</footer>", re.S)}


def pages() -> list[Path]:
    found = [ROOT / "index.html"]
    for child in sorted(ROOT.iterdir()):
        if child.is_dir() and child.name not in NOT_PAGES and (child / "index.html").is_file():
            found.append(child / "index.html")
    return found


def page_url(page: Path) -> str:
    folder = page.parent.relative_to(ROOT).as_posix()
    return "/" if folder == "." else f"/{folder}/"


def page_name(page: Path) -> str:
    return "home" if page.parent == ROOT else page.parent.name


def read_strings(path: Path, errors: list[str]) -> dict[str, dict[str, str]]:
    """Reads a strings module: two blocks, en then ar, one double-quoted string per line."""
    result: dict[str, dict[str, str]] = {"en": {}, "ar": {}}
    if not path.is_file():
        return result
    lang = ""
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if re.match(r"^\s{2}(en|ar):\s*\{", line):
            lang = line.strip()[:2]
        elif lang and (match := STRING_LINE.match(line)):
            result[lang][match.group(1)] = json.loads(match.group(2))
        elif lang and re.match(r"^\s{4}[A-Za-z0-9_]+:", line):
            errors.append(f"{path.relative_to(ROOT)}:{number}: write each string on one line in double quotes")
    return result


def check_strings_files(errors: list[str]) -> None:
    for path in sorted((ROOT / "assets/js/strings").glob("*.js")):
        strings = read_strings(path, errors)
        for lang, other in (("en", "ar"), ("ar", "en")):
            for key in sorted(strings[lang].keys() - strings[other].keys()):
                errors.append(f"{path.relative_to(ROOT)}: key '{key}' has no {other} version")


def check_page(page: Path, parser: PageParser, all_ids: dict[Path, set[str]], errors: list[str]) -> None:
    rel = page.relative_to(ROOT)
    errors.extend(f"{rel}: {p}" for p in parser.problems)
    if parser.h1_count != 1:
        errors.append(f"{rel}: needs exactly one h1, has {parser.h1_count}")
    if parser.body_page != page_name(page):
        errors.append(f'{rel}: <body data-page> must be "{page_name(page)}"')
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    if f"<loc>{SITE}{page_url(page)}</loc>" not in sitemap:
        errors.append(f"{rel}: not listed in sitemap.xml as {SITE}{page_url(page)}")
    for tag, url in parser.refs:
        parts = urlparse(url)
        if parts.scheme or url.startswith("//"):
            continue
        base = ROOT if url.startswith("/") else page.parent
        target = page if not parts.path else (base / unquote(parts.path).lstrip("/")).resolve()
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            errors.append(f"{rel}: {url} points to a file that does not exist")
        elif parts.fragment and target.suffix == ".html" and parts.fragment not in all_ids.get(target, set()):
            errors.append(f"{rel}: {url} points to an anchor that does not exist")


def check_i18n(page: Path, parser: PageParser, common: dict, errors: list[str]) -> None:
    rel = page.relative_to(ROOT)
    own = read_strings(ROOT / f"assets/js/strings/{page_name(page)}.js", errors)
    for lang in ("en", "ar"):
        for key in sorted(parser.i18n_keys - own[lang].keys() - common[lang].keys()):
            errors.append(f"{rel}: data-i18n key '{key}' is missing in {lang}")
    english = {**common["en"], **own["en"]}
    for key, text, has_children in parser.texts:
        if key in english and not has_children and "<" not in english[key] and text != english[key]:
            errors.append(f"{rel}: text of '{key}' differs from the English string")


def check_dates(page: Path, parser: PageParser, dates: dict, errors: list[str]) -> None:
    rel = page.relative_to(ROOT)
    for key, stamp, text in parser.dates:
        if key not in dates:
            errors.append(f"{rel}: data-date '{key}' is not in content/dates.json")
            continue
        day = date.fromisoformat(dates[key]["date"])
        if stamp != day.isoformat() or text != f"{day.day} {day.strftime('%B %Y')}":
            errors.append(f"{rel}: date '{key}' differs from content/dates.json ({day.isoformat()})")
    for ld in re.findall(r'<script type="application/ld\+json">(.*?)</script>', page.read_text(encoding="utf-8"), re.S):
        for field in ("startDate", "endDate"):
            if json.loads(ld).get(field, dates["conference"]["date"]) != dates["conference"]["date"]:
                errors.append(f"{rel}: JSON-LD {field} differs from content/dates.json")


def check_shell(parsed_pages: dict[Path, str], errors: list[str]) -> None:
    def shell(html: str, name: str) -> str:
        found = SHELL[name].search(html)
        return re.sub(r'\s*aria-current="page"', "", found.group(0)) if found else ""

    first = next(iter(parsed_pages))
    for name in SHELL:
        reference = shell(parsed_pages[first], name)
        for page, html in parsed_pages.items():
            if shell(html, name) != reference:
                errors.append(f"{page.relative_to(ROOT)}: <{name}> differs from {first.relative_to(ROOT)}. Copy it exactly.")


def check_css_urls(errors: list[str]) -> None:
    for css in sorted((ROOT / "assets/css").glob("*.css")):
        for url in re.findall(r'url\("?(/[^)"]+)"?\)', css.read_text(encoding="utf-8")):
            if not (ROOT / url.lstrip("/")).is_file():
                errors.append(f"{css.relative_to(ROOT)}: url({url}) points to a file that does not exist")


def check_text(errors: list[str]) -> None:
    this_dir = Path(__file__).resolve().parent
    for path in sorted(ROOT.rglob("*")):
        rel = path.relative_to(ROOT)
        if not path.is_file() or {".git", "node_modules"} & set(rel.parts):
            continue
        if path.suffix not in TEXT_SUFFIXES and path.name not in TEXT_NAMES:
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        if EM_DASH in text:
            errors.append(f"{rel}: has an em dash. Use a period, comma, colon or parentheses.")
        if path.parent != this_dir and AUTHOR_PATTERN.search(text):
            errors.append(f"{rel}: names an AI tool or has a co-author line. Remove it.")
        if path.suffix in {".html", ".js"} and rel.parts[0] != "tools":
            if UNPUBLISHED.search(text):
                errors.append(f"{rel}: has a word we may not publish yet (publisher, DOI, open access). See docs/decisions.")
            if RETIRED_DATES.search(text):
                errors.append(f"{rel}: has a retired date or a two-day wording. The conference is one day, see content/dates.json.")


def main() -> int:
    errors: list[str] = []
    dates = json.loads((ROOT / "content/dates.json").read_text(encoding="utf-8"))
    common = read_strings(ROOT / "assets/js/strings/common.js", errors)
    html = {page: page.read_text(encoding="utf-8") for page in pages()}
    parsed = {}
    for page, source in html.items():
        parsed[page] = PageParser()
        parsed[page].feed(source)
    all_ids = {page.resolve(): parser.ids for page, parser in parsed.items()}
    for page, parser in parsed.items():
        check_page(page, parser, all_ids, errors)
        check_i18n(page, parser, common, errors)
        check_dates(page, parser, dates, errors)
    check_shell(html, errors)
    check_strings_files(errors)
    check_css_urls(errors)
    check_text(errors)
    for error in errors:
        print(error)
    print(f"{len(errors)} problem(s)" if errors else "site checks passed")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
