"""Tests for the site checks. Run with `python3 -m unittest discover tools`. Pages here are invented."""
from __future__ import annotations

import unittest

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

    def test_new_tab_link_needs_noopener(self) -> None:
        self.assertEqual(len(parse('<a href="https://x.org" target="_blank">x</a>').problems), 1)
        self.assertEqual(parse('<a href="https://x.org" target="_blank" rel="noopener noreferrer">x</a>').problems, [])

    def test_script_from_another_host_is_a_problem(self) -> None:
        self.assertEqual(len(parse('<script src="https://cdn.example.com/a.js"></script>').problems), 1)
        self.assertEqual(parse('<script type="module" src="/assets/js/main.js"></script>').problems, [])

    def test_inline_style_and_handlers_are_problems(self) -> None:
        self.assertEqual(len(parse('<p style="color:red">x</p>').problems), 1)
        self.assertEqual(len(parse('<button onclick="go()">x</button>').problems), 1)
        self.assertEqual(len(parse("<style>p{}</style>").problems), 1)
        self.assertEqual(len(parse("<script>go()</script>").problems), 1)
        self.assertEqual(parse('<script type="application/ld+json">{}</script>').problems, [])

    def test_i18n_keys_ids_and_text_are_collected(self) -> None:
        parser = parse('<h1 id="top" data-i18n="hero_title">The  First <b>one</b></h1><p data-i18n="plain">Plain text</p>')
        self.assertEqual(parser.i18n_keys, {"hero_title", "plain"})
        self.assertEqual(parser.ids, {"top"})
        self.assertIn(("plain", "Plain text", False), parser.texts)
        self.assertIn(("hero_title", "The First one", True), parser.texts)
        self.assertEqual(parser.h1_count, 1)

    def test_dates_are_collected(self) -> None:
        parser = parse('<time data-date="conference" datetime="2027-09-28">28 September 2027</time>')
        self.assertEqual(parser.dates, [("conference", "2027-09-28", "28 September 2027")])


class RuleTest(unittest.TestCase):
    def test_retired_dates_are_found(self) -> None:
        for text in ("Feb 1", "1\u20132 Feb", "February 1\u20132", "Sep 21", "a two-day event"):
            self.assertTrue(check_site.RETIRED_DATES.search(text), text)
        self.assertFalse(check_site.RETIRED_DATES.search("28 September 2027"))

    def test_unpublished_words_are_found(self) -> None:
        for text in ("Springer", "published in LNCS", "gets a DOI", "open-access", "Crossref"):
            self.assertTrue(check_site.UNPUBLISHED.search(text), text)
        self.assertFalse(check_site.UNPUBLISHED.search("proceedings, details to be confirmed"))

    def test_string_line_needs_double_quotes_on_one_line(self) -> None:
        self.assertTrue(check_site.STRING_LINE.match('    hero_title: "The First",'))
        self.assertFalse(check_site.STRING_LINE.match("    hero_title: 'The First',"))


if __name__ == "__main__":
    unittest.main()
