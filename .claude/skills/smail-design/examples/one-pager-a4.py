"""A 2-page A4 document in the SMAIL look: a cover and one content page, in English.
Facts come from the repo page index.html. Dates are proposed.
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
          "A two-day, peer-reviewed medical AI research conference, under the supervision of SDAIA.",
          facts=[("2", "conference days"), ("7", "research tracks"), ("200", "target participants"), ("4", "paper formats")],
          left="Dates are proposed, pending final committee approval"),

    page("Overview", "Two days, seven tracks",
         bigs([("2", "days, proposed 1-2 Feb 2027"), ("7", "research tracks", True)]),
         gap("10mm"),
         flow([dict(n="1", t="Submit", d="Full paper, short paper, poster or demo."),
               dict(n="2", t="Review", d="Double-blind, at least three reviewers per full paper."),
               dict(n="3", t="Present", d="An oral slot or the poster and demo session.", cls="dark")]),
         rule("<b>Accepted papers get a permanent DOI</b> and open-access proceedings on smail.org.sa."),
         small("Source: the conference site, pages index and call-for-papers. The submission portal is coming soon.")),
]
