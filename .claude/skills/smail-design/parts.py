"""The SMAIL page parts. Each function returns HTML for one part of a page.

Text arguments are HTML: use <b> for bold and <code> for names like a file.
Use esc() for text that may hold <, > or &. A spec file does `from parts import *`.

Language: the spec sets LANG = "en" or "ar" for every page. A page, cover or statement can
override it with lang="ar" or lang="en" (the page then gets dir="rtl" or dir="ltr").
Inside one line, ar("...") and en("...") mark a piece in the other language, and ltr("...")
keeps a number, a URL or a code word in its own direction.
"""

INK, RED, MUTED, LINE = "#1a1a1a", "#CC3333", "#5a5a5a", "#e0e0e0"
ARROW = (f'<svg viewBox="0 0 12 12" width="4.5mm" height="4.5mm" aria-hidden="true">'
         f'<path d="M3 1 l6 5 l-6 5" fill="none" stroke="{INK}" stroke-width="1.6"/></svg>')
ARROW_LEFT = ARROW.replace("M3 1 l6 5 l-6 5", "M9 1 l-6 5 l6 5")
ARROW_DOWN = ARROW.replace("M3 1 l6 5 l-6 5", "M1 3 l5 6 l5 -6")


def esc(s) -> str:
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def _title(t: str) -> str:
    """Every title ends in a red dot (or a red ?, ! or Arabic question mark)."""
    t = t.rstrip()
    if t[-1:] in "?!؟":
        return f'{t[:-1]}<span class="dot">{t[-1]}</span>'
    return f'{t.rstrip(".")}<span class="dot">.</span>'


def _style(**vars_) -> str:
    v = "; ".join(f"--{k.replace('_', '-')}: {val}" for k, val in vars_.items() if val is not None)
    return f' style="{v}"' if v else ""


def _dir(lang) -> str:
    """The lang and dir attributes of a page. None means the spec's LANG (build.py fills it in)."""
    if lang is None:
        return "__DIR__"
    return f'lang="{lang}" dir="{"rtl" if lang == "ar" else "ltr"}"'


# ---------------------------------------------------------------- inline language helpers
def ar(text):
    """A piece of Arabic inside an English line."""
    return f'<span lang="ar" dir="rtl">{text}</span>'


def en(text):
    """A piece of English inside an Arabic line."""
    return f'<span lang="en" dir="ltr">{text}</span>'


def ltr(text):
    """A number, a URL or a code word that must keep left-to-right order inside an Arabic line."""
    return f'<span class="ltr">{text}</span>'


# ---------------------------------------------------------------- pages
def cover(kicker, title, sub="", facts=(), left="", right="conference.smail.org.sa", lang=None):
    """The first page: logo, kicker, a huge title, one sentence, up to 4 numbers, a footer line."""
    tiles = "".join(f'<div><div class="v">{v}</div><div class="l">{l}</div></div>' for v, l in facts)
    return f"""<section class="page cover" {_dir(lang)}>
  <img class="logo" src="__LOGO__" alt="SMAIL">
  <div class="middle"><div class="label">{kicker}</div><h1>{_title(title)}</h1>{f'<p class="sub">{sub}</p>' if sub else ''}</div>
  {f'<div class="facts">{tiles}</div>' if facts else ''}
  <div class="who"><span>{left}</span><span>{right}</span></div>
</section>"""


def page(label, title, *body, lead=None, side=False, cls="", top="", lang=None):
    """A content page: the logo bar, a red label, a big title, then the body parts.
    side=True puts the title block at the start and the body after it.
    top = HTML that stays right under the title, outside the centered body (a step bar, for example)."""
    head = (f'<div class="label">{label}</div>' if label else "") + f"<h2>{_title(title)}</h2>"
    head += f'<p class="lead">{lead}</p>' if lead else ""
    inner = "".join(body)
    d = _dir(lang)
    if side:
        return f'<section class="page {cls}" {d}>__BAR__<div class="side"><div class="head">{head}</div><div class="body">{inner}</div></div></section>'
    return f'<section class="page {cls}" {d}>__BAR__{head}{top}<div class="pbody">{inner}</div></section>'


def statement(big, sub="", kicker="", left="", right="conference.smail.org.sa", lang=None):
    """A closing or section page: one huge line and one sentence."""
    return f"""<section class="page statement" {_dir(lang)}>
  <img class="logo" src="__LOGO__" alt="SMAIL">
  <div class="middle">{f'<div class="label">{kicker}</div>' if kicker else ''}<div class="big">{_title(big)}</div>{f'<p class="sub">{sub}</p>' if sub else ''}</div>
  <div class="who"><span>{left}</span><span>{right}</span></div>
</section>"""


# ---------------------------------------------------------------- blocks
def card(t="", d="", n="", k="", lines=(), who="", cls="", extra=""):
    """A card. n = a red number, k = a red kicker, t = title, d = text, lines = a ruled list."""
    out = f'<div class="card {cls}">'
    out += f'<div class="n">{n}</div>' if n != "" else ""
    out += f'<div class="k">{k}</div>' if k else ""
    out += f'<div class="t">{t}</div>' if t else ""
    out += f'<div class="d">{d}</div>' if d else ""
    out += ("<ul>" + "".join(f"<li>{x}</li>" for x in lines) + "</ul>") if lines else ""
    out += extra
    out += f'<div class="who">{who}</div>' if who else ""
    return out + "</div>"


def _render(item):
    return item if isinstance(item, str) else card(**item)


def cards(items, cols=None, cls="", gap=None):
    """A row (or grid) of cards. Items are dicts for card(), or ready HTML strings."""
    return f'<div class="cards {cls}"{_style(cols=cols or len(items), gap=gap)}>' + "".join(_render(i) for i in items) + "</div>"


def flow(items, gap="7mm", arrows=None):
    """Cards in a row with an arrow between each pair. On an RTL page the arrows flip by themselves."""
    cols, parts = [], []
    for i, it in enumerate(items):
        if i:
            cols.append(gap)
            a = arrows[i - 1] if arrows else ARROW
            parts.append(f'<div class="arrow">{a}</div>')
        cols.append("1fr")
        parts.append(_render(it))
    return f'<div class="flow" style="grid-template-columns: {" ".join(cols)}">' + "".join(parts) + "</div>"


def two(left, right, ratio="1fr 1fr", cls=""):
    """Two columns: the first is at the start of the line (the right side on an RTL page)."""
    return f'<div class="two {cls}"{_style(two=ratio)}><div>{left}</div><div>{right}</div></div>'


def table(head, rows, widths=None, cls=""):
    """A ruled table. The first column is bold. A cell can be (text, small text)."""
    cg = "".join(f'<col style="width:{w}">' for w in widths) if widths else ""
    th = "".join(f"<th>{h}</th>" for h in head)

    def cell(c):
        return f"<td>{c[0]}<span class='s'>{c[1]}</span></td>" if isinstance(c, tuple) else f"<td>{c}</td>"
    trs = "".join("<tr>" + "".join(cell(c) for c in r) + "</tr>" for r in rows)
    return f'<table class="t {cls}"><colgroup>{cg}</colgroup><tr>{th}</tr>{trs}</table>'


def checklist(items, cols=1):
    """Empty square boxes, one per line. cols=2 fills the first column first."""
    def li(x):
        return f"<li><span>{x[0]}<span class='s'>{x[1]}</span></span></li>" if isinstance(x, tuple) else f"<li><span>{x}</span></li>"
    if cols == 2:
        rows = (len(items) + 1) // 2
        return f'<ul class="check c2" style="grid-template-rows: repeat({rows}, auto)">' + "".join(li(x) for x in items) + "</ul>"
    return '<ul class="check">' + "".join(li(x) for x in items) + "</ul>"


def numbered(items, big=False):
    """A list with red numbers (Arabic-Indic digits on an RTL page). An item can be (text, small text). big=True for 3 or 4 key lines."""
    def li(x):
        return f"<li><span>{x[0]}<span class='s'>{x[1]}</span></span></li>" if isinstance(x, tuple) else f"<li><span>{x}</span></li>"
    return f'<ol class="num{" lg" if big else ""}">' + "".join(li(x) for x in items) + "</ol>"


def timeline(items):
    """Dots on a line, start to end. Each item: w (when), t (title), lines (list), cls ('now' red, 'next' hollow)."""
    out = []
    for it in items:
        lines = "".join(f"<li>{x}</li>" for x in it.get("lines", ()))
        out.append(f'<div class="i {it.get("cls", "")}"><div class="w">{it["w"]}</div><div class="t">{it["t"]}</div>'
                   + (f"<ul>{lines}</ul>" if lines else "") + "</div>")
    return f'<div class="tl"{_style(cols=len(items))}>' + "".join(out) + "</div>"


def bigs(items, cols=None, stack=False):
    """Big numbers with a label under each. Items: (value, label) or (value, label, True) for red."""
    out = "".join(f'<div><div class="v{" red" if len(i) > 2 and i[2] else ""}">{i[0]}</div><div class="l">{i[1]}</div></div>' for i in items)
    return f'<div class="bigs{" stack" if stack else ""}"{_style(cols=None if stack else (cols or len(items)))}>{out}</div>'


def hbars(rows, heading="", label_w=None):
    """A simple bar chart. Rows: dict(l=label, v=value, note='', red=False). Bars scale to the biggest value."""
    top = max(r["v"] for r in rows)
    out = f'<div class="h">{heading}</div>' if heading else ""
    for r in rows:
        w = r["v"] / top
        note = f'<i>{r["note"]}</i>' if r.get("note") else ""
        out += (f'<div class="l">{r["l"]}</div><div class="r"><div class="f{" red" if r.get("red") else ""}" '
                f'style="width: calc((100% - 62mm) * {w:.3f})"></div><div class="v">{r["v"]:,}{note}</div></div>')
    return f'<div class="hbars"{_style(hb_l=label_w)}>{out}</div>'


def window(url, body):
    """A browser window for a high-level mock screen of the site. Use invented data only."""
    return (f'<div class="window"><div class="win-bar"><span class="d"></span><span class="d"></span><span class="d"></span>'
            f'<span class="url">{esc(url)}</span></div><div class="app">{body}</div></div>')


def pill(text, kind=""):
    return f'<span class="pill {kind}">{text}</span>'


def rule(text):
    """One key sentence with a red bar at its start."""
    return f'<div class="rule">{text}</div>'


def caption(text):
    return f'<p class="caption">{text}</p>'


def small(text):
    """A muted footnote: sources, how we counted, 'invented examples'."""
    return f'<p class="small">{text}</p>'


def h3(text):
    return f'<div class="h3">{text}</div>'


def kicker(text):
    return f'<div class="k">{text}</div>'


def gap(h="5mm"):
    return f'<div style="height:{h}"></div>'
