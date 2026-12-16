"""Turn one Markdown file into a .docx in the SMAIL look. Drive makes it a Google Doc.

The look: the SMAIL icon, a small red label, a big title with a red dot, red uppercase part
headings with a hairline, ink-headed tables, grey boxes with a red bar, and a footer with the
page number. Ink #1a1a1a, red #CC3333, page grey #f7f7f8, Arial (it has Latin and Arabic and
Google Docs has it), Courier New for code. Arabic text gets right-to-left paragraphs by itself.

  python3 build.py <source.md>                          -> <source>.docx next to it
  python3 build.py <source.md> --label "Conference · Feature page · Draft v0.1"
  python3 build.py <source.md> --out <file.docx> --preview

--preview saves a PDF and one PNG per page (Word or LibreOffice, plus pypdfium2) and
prints the folder, so the pages can be checked as images before the upload.

Needs python-docx. It is a tool the owner installs on their own machine, not a dependency of the repo.
"""
from __future__ import annotations
import argparse
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

HERE = Path(__file__).resolve().parent
LOGO = HERE / "assets" / "smail-icon.png"

INK, INK2, MUTED, LINE, RED, DEEP, CARD = "1a1a1a", "3a3a3a", "5a5a5a", "e0e0e0", "CC3333", "8b1a16", "f7f7f8"
FONT, MONO = "Arial", "Courier New"  # Arial covers Latin and Arabic, and Google Docs has it
WIDTH = 16.6  # cm between the margins

# OOXML child order: new elements go before these siblings, or Word calls the file broken.
TC_AFTER_SHD = ("w:noWrap", "w:tcMar", "w:textDirection", "w:tcFitText", "w:vAlign", "w:hideMark")
P_AFTER_BDR = ("w:shd", "w:tabs", "w:suppressAutoHyphens", "w:kinsoku", "w:wordWrap", "w:overflowPunct", "w:topLinePunct",
               "w:autoSpaceDE", "w:autoSpaceDN", "w:bidi", "w:adjustRightInd", "w:snapToGrid", "w:spacing", "w:ind",
               "w:contextualSpacing", "w:mirrorIndents", "w:suppressOverlap", "w:jc", "w:textDirection", "w:textAlignment",
               "w:textboxTightWrap", "w:outlineLvl", "w:divId", "w:cnfStyle", "w:rPr", "w:sectPr", "w:pPrChange")
R_AFTER_SPACING = ("w:w", "w:kern", "w:position", "w:sz", "w:szCs", "w:highlight", "w:u", "w:effect", "w:bdr", "w:shd",
                   "w:fitText", "w:vertAlign", "w:rtl", "w:cs", "w:em", "w:lang", "w:eastAsianLayout", "w:specVanish", "w:oMath")

# Run properties in the order OOXML wants them. R_AFTER[tag] lists what must come after that tag.
R_ORDER = ["w:rStyle", "w:rFonts", "w:b", "w:bCs", "w:i", "w:iCs", "w:caps", "w:smallCaps", "w:strike", "w:dstrike",
           "w:outline", "w:shadow", "w:emboss", "w:imprint", "w:noProof", "w:snapToGrid", "w:vanish", "w:webHidden",
           "w:color", "w:spacing", "w:w", "w:kern", "w:position", "w:sz", "w:szCs", "w:highlight", "w:u", "w:effect",
           "w:bdr", "w:shd", "w:fitText", "w:vertAlign", "w:rtl", "w:cs", "w:em", "w:lang", "w:eastAsianLayout",
           "w:specVanish", "w:oMath"]
R_AFTER = {t: tuple(R_ORDER[i + 1:]) for i, t in enumerate(R_ORDER)}


def rgb(h: str) -> RGBColor:
    return RGBColor.from_string(h.upper())


# ------------------------------------------------------------------ right-to-left (Arabic)
AR = re.compile(r"[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]")
LATIN = re.compile(r"[A-Za-z]")


def has_ar(s: str) -> bool:
    return bool(AR.search(s))


def starts_ar(s: str) -> bool:
    """True when the first letter of the text is Arabic: then the paragraph runs right to left."""
    for ch in re.sub(r"[*`]|\[[^\]]*\]\([^)]*\)", "", s):
        if AR.match(ch):
            return True
        if LATIN.match(ch):
            return False
    return False


P_AFTER_BIDI = ("w:adjustRightInd", "w:snapToGrid", "w:spacing", "w:ind", "w:contextualSpacing", "w:mirrorIndents",
                "w:suppressOverlap", "w:jc", "w:textDirection", "w:textAlignment", "w:textboxTightWrap", "w:outlineLvl",
                "w:divId", "w:cnfStyle", "w:rPr", "w:sectPr", "w:pPrChange")
TBL_AFTER_BIDI = ("w:tblW", "w:jc", "w:tblCellSpacing", "w:tblInd", "w:tblBorders", "w:shd", "w:tblLayout",
                  "w:tblCellMar", "w:tblLook", "w:tblCaption", "w:tblDescription")


def set_bidi(p) -> None:
    """Make a paragraph right to left (its start side is the right)."""
    pPr = p._p.get_or_add_pPr()
    if pPr.find(qn("w:bidi")) is None:
        pPr.insert_element_before(OxmlElement("w:bidi"), *P_AFTER_BIDI)


def set_table_rtl(t) -> None:
    """Make a table run right to left: the first column is on the right."""
    tblPr = t._tbl.tblPr
    if tblPr.find(qn("w:bidiVisual")) is None:
        tblPr.insert_element_before(OxmlElement("w:bidiVisual"), *TBL_AFTER_BIDI)


# ------------------------------------------------------------------ docx helpers
def shade(cell, fill: str) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)
    tcPr.insert_element_before(shd, *TC_AFTER_SHD)


def cell_borders(cell, **sides) -> None:
    """sides: top/bottom/left/right = (size_eighths, color) or None for no border."""
    tcPr = cell._tc.get_or_add_tcPr()
    b = OxmlElement("w:tcBorders")
    for side in ("top", "left", "bottom", "right"):
        el = OxmlElement(f"w:{side}")
        v = sides.get(side)
        if v:
            el.set(qn("w:val"), "single")
            el.set(qn("w:sz"), str(v[0]))
            el.set(qn("w:color"), v[1])
        else:
            el.set(qn("w:val"), "nil")
        b.append(el)
    tcPr.insert_element_before(b, "w:shd", *TC_AFTER_SHD)


def cell_margins(cell, top=90, bottom=90, left=140, right=140) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    m = OxmlElement("w:tcMar")
    for side, v in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        el = OxmlElement(f"w:{side}")
        el.set(qn("w:w"), str(v))
        el.set(qn("w:type"), "dxa")
        m.append(el)
    tcPr.insert_element_before(m, *TC_AFTER_SHD[1:])


def para_border_bottom(p, color=LINE, size=6, space=4) -> None:
    pPr = p._p.get_or_add_pPr()
    bdr = OxmlElement("w:pBdr")
    b = OxmlElement("w:bottom")
    b.set(qn("w:val"), "single")
    b.set(qn("w:sz"), str(size))
    b.set(qn("w:space"), str(space))
    b.set(qn("w:color"), color)
    bdr.append(b)
    pPr.insert_element_before(bdr, *P_AFTER_BDR)


def fmt(p, before=0, after=6, line=1.25, left=None, first=None, keep=False):
    pf = p.paragraph_format
    pf.space_before, pf.space_after, pf.line_spacing = Pt(before), Pt(after), line
    if left is not None:
        pf.left_indent = Cm(left)
    if first is not None:
        pf.first_line_indent = Cm(first)
    if keep:
        pf.keep_with_next = True
    return p


def run(p, text, size=10, color=INK, bold=False, italic=False, font=FONT, caps=False, spacing=None):
    r = p.add_run(text)
    r.font.name, r.font.size, r.font.color.rgb = font, Pt(size), rgb(color)
    r._element.rPr.rFonts.set(qn("w:eastAsia"), font)
    r._element.rPr.rFonts.set(qn("w:cs"), FONT)  # the font for Arabic letters
    r.font.bold, r.font.italic, r.font.all_caps = bold, italic, caps
    if has_ar(text):  # Arabic run: complex-script size, bold and direction. No caps and no letter spacing: they break joined letters.
        r.font.all_caps = False
        spacing = None
        rPr = r._element.rPr
        for tag, on in (("w:rtl", True), ("w:szCs", True), ("w:bCs", bold), ("w:iCs", italic)):
            if on:
                el = OxmlElement(tag)
                if tag == "w:szCs":
                    el.set(qn("w:val"), str(int(size * 2)))
                rPr.insert_element_before(el, *R_AFTER[tag])
    if spacing is not None:
        sp = OxmlElement("w:spacing")
        sp.set(qn("w:val"), str(spacing))
        r._element.rPr.insert_element_before(sp, *R_AFTER_SPACING)
    return r


TOKEN = re.compile(r"(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)")
LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")


def styled(p, text, size=10, color=INK, bold=False):
    """**bold**, *italic* (placeholders and guidance: muted), `code`."""
    for part in TOKEN.split(text):
        if not part:
            continue
        if part.startswith("**"):
            run(p, part[2:-2], size, color, bold=True)
        elif part.startswith("`"):
            run(p, part[1:-1], size - 1, INK2, bold=bold, font=MONO)
        elif part.startswith("*"):
            run(p, part[1:-1], size, MUTED, bold=bold, italic=True)
        else:
            run(p, part, size, color, bold=bold)


def link(p, text, url, size):
    h = OxmlElement("w:hyperlink")
    h.set(qn("r:id"), p.part.relate_to(url, RT.HYPERLINK, is_external=True))
    r = run(p, text, size, DEEP)
    r.font.underline = True
    h.append(r._element)  # moves the run inside the link
    p._p.append(h)


def inline(p, text, size=10, color=INK, bold=False):
    """styled() plus [text](https://...) links in red. A line that starts in Arabic becomes a right-to-left paragraph."""
    if starts_ar(text):
        set_bidi(p)
    pos = 0
    for m in LINK.finditer(text):
        if m.start() > pos:
            styled(p, text[pos:m.start()], size, color, bold)
        link(p, m.group(1), m.group(2), size)
        pos = m.end()
    if pos < len(text):
        styled(p, text[pos:], size, color, bold)


def add_page_field(p, size=8):
    r = run(p, "", size, MUTED)
    for kind, text in (("begin", None), (None, "PAGE"), ("end", None)):
        if kind:
            fc = OxmlElement("w:fldChar")
            fc.set(qn("w:fldCharType"), kind)
            r._element.append(fc)
        else:
            it = OxmlElement("w:instrText")
            it.set(qn("xml:space"), "preserve")
            it.text = text
            r._element.append(it)


def plain_len(s):
    return re.sub(r"[*`]", "", LINK.sub(r"\1", s))


def fit_widths(rows, total=WIDTH, least=2.2):
    """Column widths from the longest text in each column (capped), so short columns stay narrow."""
    longest = [max(min(len(plain_len(r[j])), 60) for r in rows) for j in range(len(rows[0]))]
    raw = [max(n, 6) ** 0.8 for n in longest]
    word = [max(len(wd) for r in rows for wd in (plain_len(r[j]).split() or [""])) for j in range(len(rows[0]))]
    floor = [max(least, 0.2 * n + 0.6) for n in word]  # never break a word inside a cell
    w = [max(f, total * x / sum(raw)) for f, x in zip(floor, raw)]
    k = total / sum(w)
    return [Cm(x * k) for x in w]


def spacer(doc):
    doc.add_paragraph()  # breathing room after a table or a box
    fmt(doc.paragraphs[-1], 0, 2, 1.0)


def table(doc, rows, header=True, widths=None, label_col=False):
    cols = max(len(r) for r in rows)
    rows = [r + [""] * (cols - len(r)) for r in rows]
    t = doc.add_table(rows=len(rows), cols=cols)
    t.alignment = WD_TABLE_ALIGNMENT.LEFT
    t.autofit = False
    if starts_ar(rows[0][0] or rows[0][-1]):
        set_table_rtl(t)
    if widths:
        for j, w in enumerate(widths):
            t.columns[j].width = w
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            c = t.cell(i, j)
            if widths:
                c.width = widths[j]
            cell_margins(c)
            p = c.paragraphs[0]
            fmt(p, 0, 0, 1.15)
            if header and i > 0 and rows[0][j] == "Swatch":  # a color swatch: the cell is the color
                if re.fullmatch(r"#[0-9a-fA-F]{6}", val):
                    shade(c, val[1:].upper())
                    cell_borders(c, bottom=(4, LINE), top=(4, LINE), left=(4, LINE), right=(4, LINE))
                else:
                    cell_borders(c, bottom=(4, LINE))
                continue
            if header and i == 0:
                shade(c, INK)
                cell_borders(c, bottom=(4, INK))
                inline(p, val, 9, "FFFFFF", bold=True)
            elif label_col and j == 0:
                shade(c, CARD)
                cell_borders(c, bottom=(4, LINE))
                inline(p, val.replace("**", ""), 9, MUTED, bold=True)
            else:
                cell_borders(c, bottom=(4, LINE))
                inline(p, val, 9)
    spacer(doc)
    return t


def box(doc, lines, fill=CARD, mono=False, bar=RED):
    t = doc.add_table(rows=1, cols=1)
    c = t.cell(0, 0)
    c.width = Cm(WIDTH)
    shade(c, fill)
    rtl = starts_ar(lines[0]) if lines else False  # an Arabic box has its red bar on the right
    cell_borders(c, **{("right" if rtl else "left"): (18, bar) if bar else None})
    cell_margins(c, 140, 140, 220, 220)
    for n, ln in enumerate(lines):
        p = c.paragraphs[0] if n == 0 else c.add_paragraph()
        if mono:
            fmt(p, 0, 0, 1.0)
            run(p, ln, 9, INK, font=MONO)
        else:
            fmt(p, 0, 2, 1.25)
            inline(p, ln, 9, INK2)
    spacer(doc)


def heading(doc, text, level):
    if level == 2:  # a part: red, uppercase, a hairline under it
        p = doc.add_heading(level=1)
        fmt(p, 12, 6, 1.1, keep=True)
        run(p, text, 11, DEEP, bold=True, caps=True, spacing=20)
        para_border_bottom(p, LINE, 6, 6)
    else:
        p = doc.add_heading(level=2)
        fmt(p, 9, 3, 1.15, keep=True)
        run(p, text, 12.5, INK, bold=True)
    if starts_ar(text):
        set_bidi(p)
    return p


def picture(doc, src: Path, caption: str):
    p = fmt(doc.add_paragraph(), 4, 2 if caption else 8, 1.0)
    if not src.exists():
        run(p, f"[missing picture: {src.name}]", 10, RED, bold=True)
        print(f"WARN: picture not found: {src}")
        return p
    p.add_run().add_picture(str(src), width=Cm(WIDTH))
    if caption:
        run(fmt(doc.add_paragraph(), 0, 8, 1.15), caption, 8.5, MUTED, italic=True)
    return p


def new_doc(label, title):
    rtl = starts_ar(title)
    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Cm(21), Cm(29.7)
    sec.orientation = WD_ORIENT.PORTRAIT
    sec.left_margin = sec.right_margin = Cm(2.2)
    sec.top_margin, sec.bottom_margin = Cm(1.7), Cm(1.6)
    st = doc.styles["Normal"]
    st.font.name, st.font.size = FONT, Pt(10)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    for name in ("Heading 1", "Heading 2"):  # keep the outline, drop Word's blue theme look
        hs = doc.styles[name]
        hs.font.name, hs.font.color.rgb = FONT, rgb(INK)
        for attr in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
            hs.element.rPr.rFonts.attrib.pop(qn(attr), None)
    # footer
    fp = sec.footer.paragraphs[0]
    fmt(fp, 0, 0, 1.0)
    if rtl:
        set_bidi(fp)
        run(fp, f"مؤتمر سمايل  ·  {title}  ·  صفحة ", 8, MUTED)
    else:
        run(fp, f"SMAIL Conference  ·  {title}  ·  page ", 8, MUTED)
    add_page_field(fp)
    # logo, label, title
    p = doc.paragraphs[0] if doc.paragraphs else doc.add_paragraph()
    fmt(p, 0, 16, 1.0)
    p.add_run().add_picture(str(LOGO), height=Cm(1.0))
    p = fmt(doc.add_paragraph(), 0, 4, 1.0)
    run(p, label, 9, DEEP, bold=True, caps=True, spacing=24)
    p = fmt(doc.add_paragraph(), 0, 14, 1.0)
    for part in re.split(r"(<[^>]+>)", title):  # <placeholders> in a template title are muted
        if part.startswith("<"):
            run(p, part, 24, MUTED, bold=True)
        elif part:
            run(p, part, 24, INK, bold=True)
    run(p, ".", 24, RED, bold=True)
    if rtl:  # an Arabic doc: logo, label and title sit on the right
        for q in doc.paragraphs[:3]:
            set_bidi(q)
        set_bidi(sec.footer.paragraphs[0])
    return doc


# ------------------------------------------------------------------ markdown -> docx
PAGE_BREAK = re.compile(r"^<!--\s*page\s*break\s*-->$", re.I)
IMAGE = re.compile(r"^!\[([^\]]*)\]\(([^)]+)\)$")
CALLOUT = re.compile(r"^\[!\w+\][-+]?\s*")


def md_to_docx(src: Path, label: str | None = None) -> Document:
    lines = src.read_text(encoding="utf-8").splitlines()
    title = lines[0].lstrip("# ").strip()
    doc = new_doc(label or title.replace(" - ", " · "), title)
    break_next = False

    def mark(p):  # a "<!-- page break -->" line moves the next block to a new page
        nonlocal break_next
        if break_next:
            p.paragraph_format.page_break_before = True
            break_next = False
        return p

    def before_block():  # a table, a box or a picture can't carry the break: an empty line before it does
        if break_next:
            mark(fmt(doc.add_paragraph(), 0, 0, 1.0))

    i = 1
    while i < len(lines):
        ln = lines[i]
        s = ln.strip()
        if not s or s == "---":
            i += 1
            continue
        if PAGE_BREAK.match(s):
            break_next = True
            i += 1
            continue
        if s.startswith(("```", ">", "|")) or IMAGE.match(s) or (s.startswith("*How to use") and s.endswith("*")):
            before_block()
        if s.startswith("```"):
            block = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                block.append(lines[i])
                i += 1
            box(doc, block, fill=CARD, mono=True, bar=None)
            i += 1
            continue
        if s.startswith(">"):  # a quote or an Obsidian callout: a cream box with a red bar
            block = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                block.append(lines[i].strip()[1:].strip())
                i += 1
            if block and CALLOUT.match(block[0]):
                head = CALLOUT.sub("", block[0])
                block = ([f"**{head}**"] if head else []) + block[1:]
            box(doc, [b for b in block if b])
            continue
        if s.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-+:?", c) for c in cells):
                    rows.append(cells)
                i += 1
            if all(not c for c in rows[0]):  # "| | |": a facts table, no header
                rows = rows[1:]
                table(doc, rows, header=False, widths=[Cm(4.2), Cm(WIDTH - 4.2)], label_col=True)
            else:
                table(doc, rows, header=True, widths=fit_widths(rows))
            continue
        m = IMAGE.match(s)
        if m:
            caption, path = m.groups()
            picture(doc, (src.parent / path.strip()).resolve(), caption)
            i += 1
            continue
        if s.startswith("#### "):
            p = mark(fmt(doc.add_paragraph(), 8, 2, 1.2, keep=True))
            inline(p, f"**{s[5:]}**")
        elif s.startswith("### "):
            mark(heading(doc, s[4:], 3))
        elif s.startswith("## "):
            mark(heading(doc, s[3:], 2))
        elif s.startswith("- [ ] ") or s == "- [ ]" or s.startswith("- [x] "):
            p = mark(fmt(doc.add_paragraph(), 0, 2, 1.15, left=0.9, first=-0.6))
            run(p, "☑  " if s.startswith("- [x]") else "☐  ", 10, DEEP, bold=True)
            inline(p, s[6:])
        elif s.startswith("- ") or s == "-":
            nested = len(ln) - len(ln.lstrip()) >= 2
            p = mark(fmt(doc.add_paragraph(style="List Bullet 2" if nested else "List Bullet"), 0, 3, 1.2))
            inline(p, s[2:] if s != "-" else "")
        elif re.match(r"^\d+\. ?", s):
            num, rest = re.match(r"^(\d+)\. ?(.*)$", s).groups()
            p = mark(fmt(doc.add_paragraph(), 0, 4, 1.25, left=0.9, first=-0.6))
            run(p, f"{num}.\t", 10, DEEP, bold=True)
            p.paragraph_format.tab_stops.add_tab_stop(Cm(0.9))
            inline(p, rest)
        elif s.startswith("*How to use") and s.endswith("*"):
            box(doc, [s[1:-1]])  # the "how to use" note at the top: a cream callout
        elif s.startswith("*") and s.endswith("*") and not s.startswith("**"):
            p = mark(fmt(doc.add_paragraph(), 0, 6, 1.25))
            run(p, s[1:-1], 9, MUTED, italic=True)
        elif re.fullmatch(r"\*\*[^*]+\*\*", s) or (s.endswith(":") and len(s) < 40):
            p = mark(fmt(doc.add_paragraph(), 8 if s.startswith("**") else 0, 2, 1.2, keep=True))
            inline(p, s)  # a bold-only line or a short "Done means:" line: a small subheading
        else:
            p = mark(fmt(doc.add_paragraph(), 0, 4, 1.25))
            inline(p, s)
        i += 1
    return doc


# ------------------------------------------------------------------ checks and preview
def check(src: Path):
    """Warn about things the SMAIL doc rules don't allow, with the line number."""
    rules = [(re.compile("[\u2014\u2013]"), "an em or en dash: use a comma, a colon or a full stop"),
             (re.compile(r"\b(SAR|USD|EUR)\s?\d|[$€£]\s?\d|\d\s?(SAR|ريال)", re.I), "a money figure: no fees or prices unless the owner gave them for this document"),
             (re.compile(r"\b1\s?-\s?2 Feb(ruary)? 2027", re.I), "the conference date without the word 'proposed' on the same line (checked below)"),
             (re.compile(r"!\[\["), "an Obsidian embed: use ![caption](file.png)")]
    n = 0
    for k, ln in enumerate(src.read_text(encoding="utf-8").splitlines(), start=1):
        for rx, why in rules:
            if rx.search(ln) and not ("proposed" in why and re.search(r"propos|مقترح|TBA", ln, re.I)):
                print(f"WARN line {k}: {why}")
                n += 1
    return n


PS_WORD = r"""param($src, $out)
$wasOpen = [bool](Get-Process WINWORD -ErrorAction SilentlyContinue)
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
$doc = $word.Documents.Open($src, $false, $true)
$doc.SaveAs2($out, 17)
$doc.Close([ref]0)
if (-not $wasOpen) { $word.Quit() }  # never close the person's own Word
"""


def to_pdf(docx: Path, folder: Path) -> Path | None:
    pdf = folder / (docx.stem + ".pdf")
    if sys.platform == "win32":
        ps1 = folder / "word_to_pdf.ps1"
        ps1.write_text(PS_WORD, encoding="utf-8")
        r = subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(ps1), str(docx), str(pdf)],
                           capture_output=True, text=True)
        if pdf.exists():
            return pdf
        print("Word could not make the preview:", (r.stderr or r.stdout).strip()[:300])
    office = shutil.which("soffice") or shutil.which("libreoffice")
    if office:
        subprocess.run([office, "--headless", "--convert-to", "pdf", "--outdir", str(folder), str(docx)], capture_output=True)
        if pdf.exists():
            return pdf
    return None


def preview(docx: Path):
    folder = Path(tempfile.gettempdir()) / "smail-doc-preview" / docx.stem
    if folder.exists():
        shutil.rmtree(folder)
    folder.mkdir(parents=True)
    pdf = to_pdf(docx, folder)
    if not pdf:
        print("No preview: install Word or LibreOffice, or open the .docx and look at it.")
        return
    try:
        import pypdfium2 as pdfium
    except ImportError:
        print("preview pdf:", pdf, "(pip install pypdfium2 for page images)")
        return
    pages = pdfium.PdfDocument(str(pdf))
    for n in range(len(pages)):
        pages[n].render(scale=1.4).to_pil().save(folder / f"page-{n + 1:02d}.png")
    print(f"preview: {len(pages)} pages in {folder}")


def main():
    ap = argparse.ArgumentParser(description="Markdown -> .docx in the SMAIL look")
    ap.add_argument("source", type=Path)
    ap.add_argument("--label", help='the red line over the title, e.g. "Conference · Feature page · Draft v0.1"')
    ap.add_argument("--out", type=Path, help="the .docx to write (default: next to the source)")
    ap.add_argument("--preview", action="store_true", help="also save a PDF and page images to check")
    args = ap.parse_args()

    src = args.source.resolve()
    out = (args.out or src.with_suffix(".docx")).resolve()
    check(src)
    try:
        md_to_docx(src, args.label).save(out)
    except PermissionError:
        sys.exit(f"STOP: {out.name} is open in Word. Close it and run again.")
    print("docx:", out)
    if args.preview:
        preview(out)


if __name__ == "__main__":
    main()
