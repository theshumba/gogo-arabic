#!/usr/bin/env python3
"""Writes self-contained copies of the complete game brief pages to the Desktop.

The pages in this folder load their stylesheet, stills and fonts from the repo. The
Desktop copies inline all of it, so they open anywhere:
python3 docs/complete-game-brief/build.py
"""
import base64
import pathlib
import re
from urllib.parse import quote

HERE = pathlib.Path(__file__).resolve().parent
DESKTOP = pathlib.Path.home() / "Desktop"
PAGES = {
    "index.html": "GoGo - Complete Game Brief.html",
    "answers.html": "GoGo - Your Questions Answered.html",
    "learning-journey.html": "GoGo - The Learning Journey.html",
}
MIME = {".png": "image/png", ".ttf": "font/ttf"}
STYLESHEET = '<link rel="stylesheet" href="style.css">'


def inline(match):
    prefix, mark, relative = match.groups()
    path = (HERE / relative).resolve()
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"{prefix}{mark}data:{MIME[path.suffix]};base64,{data}{mark}"


css = (HERE / "style.css").read_text(encoding="utf-8")
for source, desktop_name in PAGES.items():
    html = (HERE / source).read_text(encoding="utf-8")
    if STYLESHEET not in html:
        raise SystemExit(f"{source} does not link style.css")
    html = html.replace(STYLESHEET, f"<style>\n{css}</style>")
    html, count = re.subn(r"""(src=|url\()(["'])(\.\./[^"']+)\2""", inline, html)
    if re.search(r"""(src=|url\()["']\.\./""", html):
        raise SystemExit(f"{source}: a local file reference was left un-inlined.")
    for other_source, other_name in PAGES.items():
        html = re.sub(rf'href="{re.escape(other_source)}(#[^"]*)?"', lambda m: f'href="{quote(other_name)}{m.group(1) or ""}"', html)
    out = DESKTOP / desktop_name
    out.write_text(html, encoding="utf-8")
    print(f"{out.name}: {count} files inlined, {out.stat().st_size // 1024} KB")
