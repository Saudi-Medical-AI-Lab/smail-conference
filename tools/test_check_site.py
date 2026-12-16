"""Tests for check_site.py. Run with `python3 -m unittest discover tools`. Pages here are invented."""
from __future__ import annotations

import unittest

from check_site import PageParser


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

    def test_cdn_script_needs_integrity_and_crossorigin(self) -> None:
        self.assertEqual(len(parse('<script src="https://cdn.example.com/a.js"></script>').problems), 1)
        ok = '<script src="https://cdn.example.com/a.js" integrity="sha384-x" crossorigin="anonymous"></script>'
        self.assertEqual(parse(ok).problems, [])

    def test_google_fonts_css_is_exempt_from_sri(self) -> None:
        self.assertEqual(parse('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo">').problems, [])

    def test_i18n_keys_and_ids_are_collected(self) -> None:
        parser = parse('<h1 id="top" data-i18n="hero_title">x</h1>')
        self.assertEqual(parser.i18n_keys, {"hero_title"})
        self.assertEqual(parser.ids, {"top"})


if __name__ == "__main__":
    unittest.main()
