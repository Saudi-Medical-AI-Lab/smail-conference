"""Tests for the site checks. Run with `python3 -m unittest discover tools`. Pages here are invented."""
from __future__ import annotations

import unittest
from pathlib import Path

import check_seo
import check_site
from site_parser import PageParser


def parse(html: str) -> PageParser:
    parser = PageParser()
    parser.feed(html)
    return parser


class PageParserTest(unittest.TestCase):
    def test_image_without_alt_is_a_problem(self) -> None:
        self.assertEqual(len(parse('<img src="a.png">').problems), 1)

    def test_image_with_alt_is_fine(self) -> None:
        self.assertEqual(parse('<img src="a.png" alt="A logo">').problems, [])
        self.assertEqual(parse('<img src="a.png" alt="">').problems, [])

    def test_new_tab_link_needs_noopener(self) -> None:
        self.assertEqual(len(parse('<a href="https://x.org" target="_blank">x</a>').problems), 1)
        self.assertEqual(parse('<a href="https://x.org" target="_blank" rel="noopener noreferrer">x</a>').problems, [])

    def test_script_from_another_host_is_a_problem(self) -> None:
        self.assertEqual(len(parse('<script src="https://cdn.example.com/a.js"></script>').problems), 1)
        self.assertEqual(parse('<script type="module" src="/assets/index.js"></script>').problems, [])

    def test_inline_style_script_and_handlers_are_problems(self) -> None:
        self.assertEqual(len(parse("<style>p{}</style>").problems), 1)
        self.assertEqual(len(parse("<script>go()</script>").problems), 1)
        self.assertEqual(len(parse('<button onclick="go()">x</button>').problems), 1)

    def test_style_attributes_are_allowed_because_the_policy_allows_them(self) -> None:
        self.assertEqual(parse('<p style="color:red">x</p>').problems, [])

    def test_ids_dates_h1_and_html_attributes_are_collected(self) -> None:
        parser = parse('<html lang="ar" dir="rtl"><h1 id="top">x</h1><time datetime="2027-09-28">28</time></html>')
        self.assertEqual(parser.ids, {"top"})
        self.assertEqual(parser.dates, ["2027-09-28"])
        self.assertEqual(parser.h1_count, 1)
        self.assertEqual(parser.html_attrs["dir"], "rtl")


class RuleTest(unittest.TestCase):
    def test_retired_dates_are_found(self) -> None:
        for text in ("Feb 1", "1\u20132 Feb", "February 1\u20132", "Sep 21", "a two-day event"):
            self.assertTrue(check_site.RETIRED_DATES.search(text), text)
        self.assertFalse(check_site.RETIRED_DATES.search("28 September 2027"))

    def test_unpublished_words_are_found(self) -> None:
        for text in ("Springer", "published in LNCS", "gets a DOI", "open-access", "Crossref"):
            self.assertTrue(check_site.UNPUBLISHED.search(text), text)
        self.assertFalse(check_site.UNPUBLISHED.search("Accepted papers will be published in proceedings."))

    def test_internal_wording_is_found(self) -> None:
        for text in ("once the organizing committee confirms the schedule", "pending a committee decision", "we will route your question", "TBA"):
            self.assertTrue(check_site.INTERNAL.search(text), text)
        self.assertFalse(check_site.INTERNAL.search("Dates are subject to change."))


PAGE = (
    '<html lang="en"><head><title>Papers</title><meta name="description" content="About papers.">'
    '<meta property="og:title" content="Papers"><link rel="canonical" href="https://example.org/papers/">'
    '<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebPage"}]}</script></head></html>'
)


class SeoTest(unittest.TestCase):
    def test_head_details_are_collected(self) -> None:
        parser = parse(PAGE)
        self.assertEqual(parser.title, "Papers")
        self.assertEqual(parser.meta["og:title"], "Papers")
        self.assertEqual(parser.links[0]["rel"], "canonical")
        self.assertEqual(len(parser.json_ld), 1)

    def test_json_ld_is_data_not_an_inline_script(self) -> None:
        self.assertEqual(parse(PAGE).problems, [])

    def test_a_head_without_share_tags_or_icons_is_reported(self) -> None:
        errors: list[str] = []
        check_seo.check_head("/papers/", Path("papers/index.html"), parse(PAGE), "https://example.org", Path("."), errors)
        self.assertTrue(any("hreflang" in e for e in errors))
        self.assertTrue(any("og:image" in e for e in errors))
        self.assertTrue(any("manifest" in e for e in errors))

    def test_not_found_page_must_not_be_indexed(self) -> None:
        errors: list[str] = []
        check_seo.check_not_found(Path("404.html"), parse("<html></html>"), errors)
        self.assertEqual(len(errors), 1)


if __name__ == "__main__":
    unittest.main()
