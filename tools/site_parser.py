"""Reads one HTML page for check_site.py. Standard library only."""
from __future__ import annotations

from html.parser import HTMLParser
from urllib.parse import urlparse

VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
I18N_ATTRIBUTES = ("data-i18n-placeholder", "data-i18n-aria-label", "data-i18n-title", "data-i18n-content")


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[tuple[str, str]] = []
        self.ids: set[str] = set()
        self.i18n_keys: set[str] = set()
        self.texts: list[tuple[str, str, bool]] = []  # key, text shown in the HTML, element has child tags
        self.dates: list[tuple[str, str, str]] = []  # data-date key, datetime value, text
        self.problems: list[str] = []
        self.h1_count = 0
        self.body_page = ""
        self._open: list[dict] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k: (v or "") for k, v in attrs}
        for item in self._open:
            item["children"] = True
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "h1":
            self.h1_count += 1
        if tag == "body":
            self.body_page = a.get("data-page", "")
        if "data-i18n" in a:
            self.i18n_keys.add(a["data-i18n"])
        for key in I18N_ATTRIBUTES:
            if key in a:
                self.i18n_keys.add(a[key])
        if ("data-i18n" in a or "data-date" in a) and tag not in VOID_TAGS:
            self._open.append({"tag": tag, "key": a.get("data-i18n"), "date": a.get("data-date"), "datetime": a.get("datetime", ""), "text": "", "children": False})
        self._check_attributes(tag, a)

    def _check_attributes(self, tag: str, a: dict[str, str]) -> None:
        url = a.get("href") if tag in ("a", "link") else a.get("src") if tag in ("img", "script", "source") else None
        if url:
            self.refs.append((tag, url))
        if tag == "img" and "alt" not in a:
            self.problems.append(f'<img src="{a.get("src", "")}"> has no alt attribute')
        if tag == "a" and a.get("target") == "_blank" and "noopener" not in a.get("rel", ""):
            self.problems.append(f'link to {a.get("href", "")} opens a new tab without rel="noopener"')
        if tag in ("script", "link", "img", "source") and urlparse(url or "").netloc:
            self.problems.append(f"{url} is loaded from another host. Self-host it.")
        if "style" in a:
            self.problems.append(f"<{tag}> has a style attribute. The CSP blocks it. Use a class.")
        if tag == "style":
            self.problems.append("inline <style> is blocked by the CSP. Use a stylesheet file.")
        if tag == "script" and not url and a.get("type") != "application/ld+json":
            self.problems.append("inline <script> is blocked by the CSP. Use a file in assets/js.")
        for name in a:
            if name.startswith("on"):
                self.problems.append(f"<{tag}> has an {name} handler. The CSP blocks it.")

    def handle_data(self, data: str) -> None:
        for item in self._open:
            item["text"] += data

    def handle_endtag(self, tag: str) -> None:
        if self._open and self._open[-1]["tag"] == tag:
            item = self._open.pop()
            text = " ".join(item["text"].split())
            if item["key"]:
                self.texts.append((item["key"], text, item["children"]))
            if item["date"]:
                self.dates.append((item["date"], item["datetime"], text))
