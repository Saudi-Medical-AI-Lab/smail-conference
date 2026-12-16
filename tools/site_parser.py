"""Reads one built HTML page for check_site.py. Standard library only."""
from __future__ import annotations

from html.parser import HTMLParser
from urllib.parse import urlparse


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[tuple[str, str]] = []
        self.ids: set[str] = set()
        self.dates: list[str] = []  # datetime attributes of <time> elements
        self.problems: list[str] = []
        self.meta: dict[str, str] = {}  # <meta name|property> to content
        self.links: list[dict[str, str]] = []  # every <link>, as its attributes
        self.json_ld: list[str] = []  # the text of every JSON-LD block
        self._in_json_ld = False
        self._in_title = False
        self.title = ""
        self.h1_count = 0
        self.html_attrs: dict[str, str] = {}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k: (v or "") for k, v in attrs}
        if tag == "html":
            self.html_attrs = a
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "title":
            self._in_title = True
        if tag == "h1":
            self.h1_count += 1
        if tag == "time" and a.get("datetime"):
            self.dates.append(a["datetime"])
        if tag == "meta" and (a.get("name") or a.get("property")):
            self.meta[a.get("name") or a["property"]] = a.get("content", "")
        if tag == "link":
            self.links.append(a)
        if tag == "script" and a.get("type") == "application/ld+json":
            self._in_json_ld = True
            self.json_ld.append("")
            return  # data, not code: the CSP does not block it
        self._check_attributes(tag, a)

    def handle_data(self, data: str) -> None:
        if self._in_json_ld:
            self.json_ld[-1] += data
        if self._in_title:
            self.title += data

    def handle_endtag(self, tag: str) -> None:
        if tag == "script":
            self._in_json_ld = False
        if tag == "title":
            self._in_title = False

    def _check_attributes(self, tag: str, a: dict[str, str]) -> None:
        url = a.get("href") if tag in ("a", "link") else a.get("src") if tag in ("img", "script", "source") else None
        if url:
            self.refs.append((tag, url))
        if tag == "img" and "alt" not in a:
            self.problems.append(f'<img src="{a.get("src", "")}"> has no alt attribute')
        if tag == "a" and a.get("target") == "_blank" and "noopener" not in a.get("rel", ""):
            self.problems.append(f'link to {a.get("href", "")} opens a new tab without rel="noopener"')
        if tag in ("script", "img", "source") and urlparse(url or "").netloc:
            self.problems.append(f"{url} is loaded from another host. Self-host it.")
        if tag == "link" and a.get("rel") in ("stylesheet", "preload", "icon") and urlparse(url or "").netloc:
            self.problems.append(f"{url} is loaded from another host. Self-host it.")
        if tag == "style":
            self.problems.append("inline <style> is blocked by the CSP. Use a stylesheet file.")
        if tag == "script" and not url:
            self.problems.append("inline <script> is blocked by the CSP. Use a module file.")
        for name in a:
            if name.startswith("on"):
                self.problems.append(f"<{tag}> has an {name} handler. The CSP blocks it.")
