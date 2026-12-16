"""A 2-page A4 document in the SMAIL look: a cover and one content page, in English.
Facts come from the repo content in src/content/en/home.ts and src/content/dates.json. Dates are subject to change.
It shows that the same parts work on A4 (white page, hairline cards).

  python3 <skill folder>/build.py <skill folder>/examples/one-pager-a4.py
"""
import os
import tempfile

from parts import *

FORMAT = "doc"
LANG = "en"
TITLE = "SMAIL conference - one-pager"
OUT_PDF = os.path.join(tempfile.gettempdir(), "smail-conference-one-pager.pdf")

PAGES = [
    cover("SMAIL first conference · one-pager", "Medical AI research<br>in Saudi Arabia",
          "A one-day, peer-reviewed medical AI research conference in Riyadh, under the supervision of SDAIA.",
          facts=[("1", "conference day"), ("7", "research tracks"), ("200", "target participants"), ("4", "paper formats")],
          left="Dates are subject to change"),

    page("Overview", "One day, seven tracks",
         bigs([("1", "day, 28 September 2027"), ("7", "research tracks", True)]),
         gap("10mm"),
         flow([dict(n="1", t="Submit", d="Full paper, short paper, poster or demo."),
               dict(n="2", t="Review", d="Double-blind, at least three reviewers per full paper."),
               dict(n="3", t="Present", d="An oral slot or the poster and demo session.", cls="dark")]),
         rule("<b>Every accepted paper is a poster</b>, and about 10 percent are also presented orally."),
         small("Source: the conference site (src/content/en/). Papers are submitted on OpenReview.")),
]
