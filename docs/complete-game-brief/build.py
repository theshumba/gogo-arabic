#!/usr/bin/env python3
"""Writes a self-contained copy of the complete game brief page to the Desktop.

The page in this folder loads its stills and fonts from the repo. The Desktop copy
inlines them, so it opens anywhere: python3 docs/complete-game-brief/build.py
"""
import base64
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
DESKTOP_COPY = pathlib.Path.home() / "Desktop" / "GoGo - Complete Game Brief.html"
MIME = {".png": "image/png", ".ttf": "font/ttf"}


def inline(match):
    prefix, quote, relative = match.groups()
    path = (HERE / relative).resolve()
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"{prefix}{quote}data:{MIME[path.suffix]};base64,{data}{quote}"


html = (HERE / "index.html").read_text(encoding="utf-8")
html, count = re.subn(r"""(src=|url\()(["'])(\.\./[^"']+)\2""", inline, html)
if re.search(r"""(src=|url\()["']\.\./""", html):
    raise SystemExit("A local file reference was left un-inlined.")
DESKTOP_COPY.write_text(html, encoding="utf-8")
print(f"Inlined {count} files into {DESKTOP_COPY} ({DESKTOP_COPY.stat().st_size // 1024} KB)")
