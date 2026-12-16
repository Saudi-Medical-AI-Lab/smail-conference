"""SMAIL conference overview: 8 slides (16:9), in English.

Every fact comes from the repo content in src/content/en/ and src/content/dates.json.
Dates are subject to change. No prices, no fees, no names of people.

  python3 <skill folder>/build.py <skill folder>/examples/conference-overview-slides.py

(The PDF goes to a scratch folder, not into the repo.)
"""
import os
import tempfile

from parts import *

FORMAT = "slides"
LANG = "en"
TITLE = "SMAIL conference - overview"
OUT_PDF = os.path.join(tempfile.gettempdir(), "smail-conference-overview.pdf")

SOURCES = "Source: the conference site (src/content/en/ and src/content/dates.json)."

PAGES = [
    cover("SMAIL first conference · 28 September 2027",
          "Medical AI research<br>in Saudi Arabia",
          "A one-day, peer-reviewed medical AI research conference in Riyadh, under the supervision of SDAIA.",
          facts=[("1", "conference day"), ("7", "research tracks"), ("200", "participants, at most"), ("4", "paper formats")],
          left="Dates are subject to change"),

    page("1 · About", "A peer-reviewed stage for medical AI research",
         cards([
             dict(n="1", t="Research papers", d="From students and researchers in medical AI."),
             dict(n="2", t="Reviewed in stages", d="The strongest work is presented in one day."),
             dict(n="3", t="A Saudi venue", d="For researchers from the Kingdom and the wider MENA region."),
             dict(n="4", t="Under SDAIA supervision", d="Organized by the Specialized Medical AI Lab (SMAIL), a Saudi non-profit."),
         ], cols=4),
         rule("Held <b>in person in Riyadh</b>, for up to 200 participants."),
         small(SOURCES)),

    page("2 · Scope", "Seven research tracks",
         cards([
             dict(t="Clinical ML and risk prediction", d="Diagnosis, prognosis, decision support."),
             dict(t="AI in medical imaging", d="Radiology, neuro, cardiac and retinal imaging."),
             dict(t="Foundation models and agentic AI", d="Medical language models, AI agents, Arabic and English text."),
             dict(t="Multimodal digital health", d="Health records, wearables, remote monitoring."),
             dict(t="Trustworthy and responsible medical AI", d="Fairness, interpretability, privacy, governance."),
             dict(t="Translational and real-world applications", d="External validation, deployment, health economics."),
             dict(t="Genomics, drug discovery and computational biology", d="Genomes, molecules, multi-omics."),
         ], cols=4),
         small(SOURCES)),

    page("3 · Papers", "Four ways to submit",
         cards([
             dict(k="Main type", t="Full paper", d="Accepted papers need a final camera-ready copy.", cls="top-red"),
             dict(k="4 to 6 pages", t="Short paper", d="A more compact contribution."),
             dict(k="Juried", t="Poster", d="Applied or early-stage work, shown in the poster session."),
             dict(k="Live or recorded", t="Demo", d="Deployed or deployable medical AI systems."),
         ], cols=4),
         rule("A <b>Best paper using Saudi or MENA data</b> award goes to the strongest paper built on regional data."),
         small(SOURCES)),

    page("4 · Review", "Every full paper gets three reviewers or more",
         flow([
             dict(n="1", t="Submit", d="Through OpenReview."),
             dict(n="2", t="Screening", d="For scope and formal requirements."),
             dict(n="3", t="Double-blind review", d="At least three reviewers per full paper."),
             dict(n="4", t="Decision", d="With reviewer comments, and a presentation format."),
             dict(n="5", t="Present", d="Every accepted paper is a poster. About 10% are also oral.", cls="dark"),
         ]),
         rule("Reviewers judge <b>novelty, rigor, clinical significance, and evaluation and reproducibility</b>."),
         small(SOURCES)),

    page("5 · Program", "One day, one running order",
         cards([
             dict(k="Talks", t="Keynotes and perspectives",
                  lines=["Keynote talks", "Invited clinical perspective", "Real-world deployment case studies"]),
             dict(k="Papers", t="Oral and poster sessions",
                  lines=["Two oral sessions", "Two poster sessions", "Awards: best paper, best poster, best paper using Saudi or MENA data"]),
             dict(k="Panels", t="Industry and governance",
                  lines=["Panel on industry", "Panel on governance of medical AI"]),
         ], cols=3),
         small("The detailed schedule is published on the program page. " + SOURCES)),

    page("6 · Dates", "Dates for authors and the conference day",
         timeline([
             dict(w="30 April 2027", t="Paper submission deadline", lines=["Subject to change"], cls="now"),
             dict(w="25 June 2027", t="Acceptance notification", lines=["Subject to change"], cls="next"),
             dict(w="15 July 2027", t="Final papers due", lines=["Subject to change"], cls="next"),
             dict(w="28 September 2027", t="Conference day", lines=["Riyadh, in person"], cls="next"),
         ]),
         small(SOURCES)),

    statement("Questions?",
              "Write to the organizing team at admin@smail.org.sa.",
              kicker="SMAIL first conference",
              left="Dates are subject to change"),
]
