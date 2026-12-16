"""SMAIL conference overview: 8 slides (16:9), in English.

Every fact comes from the repo pages index.html, program/index.html and papers/index.html.
Dates are proposed, speakers and times are TBA. No prices, no fees, no names of people.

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

SOURCES = "Source: the conference site, pages index, program and call-for-papers."

PAGES = [
    cover("SMAIL first conference · proposed 1-2 Feb 2027",
          "Medical AI research<br>in Saudi Arabia",
          "A two-day, peer-reviewed medical AI research conference, under the supervision of SDAIA.",
          facts=[("2", "conference days"), ("7", "research tracks"), ("200", "target participants"), ("4", "paper formats")],
          left="Dates are proposed, pending final committee approval"),

    page("1 · Why", "A rigorous stage for medical AI research",
         cards([
             dict(n="1", t="A real publication platform", d="Peer review and publication experience for early-career researchers and students."),
             dict(n="2", t="Bridges academia and healthcare", d="Connects universities, hospitals and Saudi health-tech companies."),
             dict(n="3", t="Aligned with Vision 2030", d="Supports digital health and the localization of AI."),
             dict(n="4", t="Regional research leadership", d="A hub for specialized events, open to Gulf and Arab institutions."),
         ], cols=4),
         rule("For the Kingdom, it is a chance to <b>strengthen medical AI research from the ground up</b>."),
         small(SOURCES)),

    page("2 · Scope", "Seven research tracks",
         cards([
             dict(t="Clinical ML and risk prediction", d="Diagnosis, prognosis, decision support."),
             dict(t="AI in medical imaging", d="Radiology, neuro, cardiac and retinal imaging."),
             dict(t="Generative and foundation models", d="Medical NLP, Arabic and English clinical text."),
             dict(t="Multimodal digital health", d="Health records, wearables, remote monitoring."),
             dict(t="Trustworthy and responsible AI", d="Fairness, interpretability, privacy, governance."),
             dict(t="Translational and real-world use", d="External validation, deployment, health economics."),
             dict(t="Genomics and drug discovery", d="Genome analysis, molecules, multi-omics."),
         ], cols=4),
         small(SOURCES)),

    page("3 · Papers", "Four ways to submit",
         cards([
             dict(k="Primary track", t="Full paper", d="Accepted papers need a print-ready camera-ready copy.", cls="top-red"),
             dict(k="4 to 6 pages", t="Short paper", d="A compact contribution. Optional category, pending committee decision."),
             dict(k="Juried", t="Poster", d="Applied or early-stage work, shown in the poster session."),
             dict(k="Live or recorded", t="Demo", d="Deployed or deployable medical AI systems."),
         ], cols=4),
         rule("A <b>Best Paper Award for Saudi and MENA Data</b> goes to the strongest paper built on regional data."),
         small(SOURCES)),

    page("4 · Review", "Every full paper gets three reviewers or more",
         flow([
             dict(n="1", t="Submit", d="Through OpenReview. The portal is coming soon."),
             dict(n="2", t="Double-blind review", d="At least three reviewers per full paper."),
             dict(n="3", t="Decisions and rebuttals", d="Planned for Dec 2026 to Jan 2027."),
             dict(n="4", t="Camera-ready", d="Final materials and final program, planned for Dec 2026 to Jan 2027."),
             dict(n="5", t="Present", d="An oral slot, or the poster and demo session.", cls="dark"),
         ]),
         rule("Reviewers judge <b>novelty, rigor, clinical significance, and evaluation and reproducibility</b>."),
         small(SOURCES)),

    page("5 · Program", "Two days, one running order",
         cards([
             dict(k="Day 1", t="Methodologies and new horizons",
                  lines=["Opening and welcome", "Keynote", "Track sessions 1 to 3", "Invited clinical perspective",
                         "Poster and demo session", "Industry panel"]),
             dict(k="Day 2", t="Clinical translation and impact",
                  lines=["Keynote", "Track sessions 4 to 7", "Real-world deployment case studies", "Governance and trust panel",
                         "Awards: best paper, poster, regional paper", "Closing: Saudi Medical AI Research Agenda 2028"]),
         ], cols=2),
         small("The order is fixed. Session times and speakers are TBA until the venue and speakers are confirmed. " + SOURCES)),

    page("6 · Dates", "The dates are proposed",
         timeline([
             dict(w="Oct - Dec 2026", t="Call for papers opens", lines=["Planned"], cls="now"),
             dict(w="TBA", t="Submission deadline", lines=["Announced once confirmed"], cls="next"),
             dict(w="Dec 2026 - Jan 2027", t="Review and decisions", lines=["Planned"], cls="next"),
             dict(w="Dec 2026 - Jan 2027", t="Camera-ready and final program", lines=["Planned"], cls="next"),
             dict(w="Proposed 1-2 Feb 2027", t="Conference", lines=["Pending committee approval"], cls="next"),
         ]),
         small("This is the committee's planning timeline. " + SOURCES)),

    statement("Questions?",
              "The organizing team routes each question to the right volunteer track.",
              kicker="SMAIL first conference",
              left="Dates are proposed, pending final committee approval"),
]
