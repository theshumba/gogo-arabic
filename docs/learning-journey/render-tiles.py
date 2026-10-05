#!/usr/bin/env python3
"""Writes the letter tiles on the learning journey page from letter-path.json.
python3 docs/learning-journey/render-tiles.py
"""
import html
import json
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
PAGE = HERE.parents[0] / "complete-game-brief" / "learning-journey.html"
steps = json.loads((HERE / "letter-path.json").read_text(encoding="utf-8"))["steps"]

rows = []
for district in dict.fromkeys(step["district"] for step in steps):
    tiles = []
    for number, step in enumerate(steps, 1):
        if step["district"] != district:
            continue
        new = "" if step["inData"] else ' <span class="tocheck">new</span>'
        tiles.append(
            f'        <div class="tile"><span class="tile-n">{number}</span>'
            f'<span class="ar tile-letter" lang="ar">{step["letter"]}</span>'
            f'<span class="ar tile-word" lang="ar">{step["word"]}</span>'
            f'<span class="tile-en">{html.escape(step["en"])}{new}</span></div>'
        )
    rows.append(f'    <div class="district-row">\n      <h3>{html.escape(district)}</h3>\n      <div class="tiles">\n' + "\n".join(tiles) + "\n      </div>\n    </div>")

page = PAGE.read_text(encoding="utf-8")
pattern = re.compile(r"(<!-- TILES START[^>]*-->\n).*?(<!-- TILES END -->)", re.S)
if not pattern.search(page):
    raise SystemExit("Tile markers not found in the page.")
PAGE.write_text(pattern.sub(lambda m: m.group(1) + "\n".join(rows) + "\n" + m.group(2), page), encoding="utf-8")
print(f"Wrote {len(steps)} tiles in {len(rows)} districts")
