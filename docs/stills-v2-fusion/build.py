"""Rebuild every still in this folder: python3 docs/stills-v2-fusion/build.py

Each district module exposes KEY (str), build() -> Scene, SPOT = (cx, cy) and
MOMENTS = [(name, cx, cy), ...]. Missing districts are skipped so the folder can be
built while they are still being written.
"""
import importlib
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from PIL import Image
import sprites as S
from lib import OUT, SAND, render_full, render_sizes, render_moment

DISTRICTS = ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan']


def cast_sheet():
    keys = list(S.G_CAST)
    per = 12
    rows = (len(keys) + per - 1) // per
    img = Image.new('RGBA', (8 + per * 54, rows * 40 + 8), SAND)
    for i, k in enumerate(keys):
        x, y = 8 + (i % per) * 54, 8 + (i // per) * 40
        for j, dirn in enumerate(('down', 'side', 'up')):
            img.alpha_composite(S.cast_sprite(k, dirn), (x + j * 16, y))
    img.resize((img.width * 4, img.height * 4), Image.NEAREST).save(OUT / 'cast.png')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for key in DISTRICTS:
        try:
            m = importlib.import_module(key)
        except ModuleNotFoundError as e:
            if e.name == key:
                print(f'skip {key}')
                continue
            raise
        sc = m.build()
        render_full(sc, f'{m.KEY}-map')
        render_sizes(sc, m.KEY, *m.SPOT)
        for name, cx, cy in m.MOMENTS:
            render_moment(sc, f'{m.KEY}-{name}', cx, cy)
    try:
        overview = importlib.import_module('overview')
    except ModuleNotFoundError as e:
        if e.name != 'overview':
            raise
        print('skip overview')
    else:
        overview.overview()
    cast_sheet()
    print(sorted(p.name for p in OUT.iterdir()))
