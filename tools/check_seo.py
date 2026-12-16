"""Checks for search engines, link previews and AI assistants on the built site. Standard library only. Used by check_site.py."""
from __future__ import annotations

import json
import struct
from pathlib import Path

from site_parser import PageParser

SHARE_TAGS = ["og:type", "og:site_name", "og:title", "og:description", "og:url", "og:locale", "og:image", "og:image:alt", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]
ICON_RELS = {"icon", "apple-touch-icon", "manifest"}
ROOT_FILES = ["favicon.ico", "favicon-32.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "site.webmanifest", "robots.txt", "sitemap.xml", "llms.txt", ".well-known/security.txt"]
MAX_TITLE = 70
MAX_DESCRIPTION = 320


def png_size(path: Path) -> tuple[int, int]:
    header = path.read_bytes()[:24]
    if header[:8] != b"\x89PNG\r\n\x1a\n":
        return (0, 0)
    return struct.unpack(">II", header[16:24])


def check_head(url: str, rel: Path, parser: PageParser, site: str, dist: Path, errors: list[str]) -> None:
    """Title, description, canonical, language alternates, share tags, icons and structured data of one page."""
    description = parser.meta.get("description", "")
    if not description or len(description) > MAX_DESCRIPTION:
        errors.append(f"{rel}: the meta description must be 1 to {MAX_DESCRIPTION} characters")
    if len(parser.title) > MAX_TITLE or not parser.title:
        errors.append(f"{rel}: the title must be 1 to {MAX_TITLE} characters")
    english = url.removeprefix("/ar") or "/"
    arabic = "/ar" + english if english != "/" else "/ar/"
    canonical = [link["href"] for link in parser.links if link.get("rel") == "canonical"]
    if canonical != [site + url]:
        errors.append(f"{rel}: needs exactly one canonical link, {site}{url}")
    alternates = {link.get("hreflang"): link.get("href") for link in parser.links if link.get("rel") == "alternate"}
    if alternates != {"en": site + english, "ar": site + arabic, "x-default": site + english}:
        errors.append(f"{rel}: hreflang links must be en, ar and x-default for this page")
    for name in SHARE_TAGS:
        if not parser.meta.get(name):
            errors.append(f"{rel}: missing the {name} tag, so the link preview would be incomplete")
    if parser.meta.get("og:url") != site + url:
        errors.append(f"{rel}: og:url must be {site}{url}")
    if parser.meta.get("og:title") != parser.title or parser.meta.get("og:description") != description:
        errors.append(f"{rel}: og:title and og:description must match the page title and description")
    image = parser.meta.get("og:image", "")
    image_file = dist / image.removeprefix(site).lstrip("/")
    if not image.startswith(site + "/") or not image_file.is_file():
        errors.append(f"{rel}: og:image must be an absolute address of a file on this site")
    elif png_size(image_file) != (1200, 630):
        errors.append(f"{rel}: the og:image must be a 1200 by 630 PNG")
    if not ICON_RELS <= {link.get("rel") for link in parser.links}:
        errors.append(f"{rel}: needs the icon, apple-touch-icon and manifest links")
    if not parser.json_ld:
        errors.append(f"{rel}: needs JSON-LD structured data")
    for block in parser.json_ld:
        try:
            parsed = json.loads(block)
        except json.JSONDecodeError as error:
            errors.append(f"{rel}: the JSON-LD does not parse ({error})")
            continue
        if parsed.get("@context") != "https://schema.org" or not parsed.get("@graph"):
            errors.append(f"{rel}: the JSON-LD needs a schema.org @context and an @graph")


def check_files(site: str, dist: Path, errors: list[str]) -> None:
    """The files every site should have at its root, and what they must contain."""
    for name in ROOT_FILES:
        if not (dist / name).is_file():
            errors.append(f"dist/{name}: the file is missing")
    for size_name, size in (("icon-192.png", 192), ("icon-512.png", 512), ("icon-maskable-512.png", 512), ("apple-touch-icon.png", 180)):
        if (dist / size_name).is_file() and png_size(dist / size_name) != (size, size):
            errors.append(f"dist/{size_name}: must be {size} by {size} pixels")
    if (dist / "robots.txt").is_file() and f"Sitemap: {site}/sitemap.xml" not in (dist / "robots.txt").read_text(encoding="utf-8"):
        errors.append("dist/robots.txt: must point to the sitemap")
    if (dist / "site.webmanifest").is_file():
        manifest = json.loads((dist / "site.webmanifest").read_text(encoding="utf-8"))
        for icon in manifest.get("icons", []):
            if not (dist / icon["src"].lstrip("/")).is_file():
                errors.append(f"dist/site.webmanifest: icon {icon['src']} does not exist")
    if (dist / ".well-known/security.txt").is_file():
        text = (dist / ".well-known/security.txt").read_text(encoding="utf-8")
        if "Contact:" not in text or "Expires:" not in text:
            errors.append("dist/.well-known/security.txt: needs Contact and Expires")


def check_not_found(page: Path, parser: PageParser, errors: list[str]) -> None:
    if parser.meta.get("robots") != "noindex":
        errors.append(f"{page.name}: the 404 page must say noindex")
