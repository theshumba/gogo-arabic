#!/usr/bin/env python3
"""Cut single buildings and props out of the VectoRaith Medieval Arabian sheets.

Reads the bought pack from asset-library/ (gitignored) and writes one PNG per piece to
public/assets/vectoraith/. The game loads every file listed in CROPS as texture
`vr-<name>` (see VECTORAITH_ASSETS in src/data/zoneAssetManifests.js).

Crops are (sheet, x, y, w, h) in the 16x16 Original sheets.
Run: python3 scripts/asset-library/cut-vectoraith.py
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'asset-library/art/desert/vectoraith--vectoraiths-medieval-arabian-buildings-tileset-pack/full/Original/16x16'
OUT = ROOT / 'public/assets/vectoraith'

CROPS = {
    # Buildings
    'house-small':    ('1', 2, 21, 60, 75),
    'tavern':         ('1', 130, 0, 108, 112),
    'fruit-shop':     ('1', 0, 160, 78, 80),
    'big-house':      ('1', 130, 160, 108, 96),
    'house-b':        ('2', 2, 179, 76, 77),
    'mosque':         ('2', 176, 128, 80, 112),
    'minaret':        ('2', 136, 129, 32, 111),
    'shop-2story':    ('3', 130, 3, 92, 125),
    'house-2story-a': ('3', 18, 5, 76, 107),
    'house-2story-b': ('3', 2, 133, 76, 123),
    'fish-shop':      ('6', 0, 20, 78, 91),
    'arch-big':       ('2', 176, 64, 80, 60),
    # Market and street props
    'fountain':       ('1', 7, 98, 66, 61),
    'stall-blue':     ('1', 129, 115, 46, 45),
    'fruit-stall':    ('1', 84, 222, 38, 18),
    'lamp-post':      ('1', 81, 112, 13, 46),
    'jars':           ('1', 176, 113, 32, 16),
    'banner':         ('1', 80, 160, 16, 61),
    'potted-palm':    ('1', 112, 147, 16, 28),
    'bench':          ('1', 32, 0, 32, 16),
    'signboard':      ('1', 17, 0, 14, 16),
    'water-tub':      ('1', 241, 225, 14, 15),
    'bucket':         ('1', 241, 241, 14, 15),
    'hedge':          ('1', 225, 113, 31, 16),
    'crate-fruit-1':  ('1', 0, 240, 16, 16),
    'crate-fruit-2':  ('1', 16, 240, 16, 16),
    'crate-fruit-3':  ('1', 32, 240, 16, 16),
    'crate-fruit-4':  ('1', 48, 240, 16, 16),
    'crate-fruit-5':  ('1', 64, 240, 16, 16),
    'cart':           ('2', 80, 178, 48, 28),
    'cart-covered':   ('2', 80, 208, 48, 31),
    'pillar':         ('2', 145, 18, 14, 30),
    'signpost':       ('2', 208, 240, 16, 16),
    'bunting-1':      ('0', 193, 204, 46, 10),
    'bunting-2':      ('0', 193, 220, 46, 10),
    # Pool
    'jetty':          ('6', 72, 186, 28, 64),
    'boat':           ('6', 129, 198, 62, 26),
    'net-rack':       ('6', 213, 1, 38, 29),
    'fish-rack':      ('6', 98, 3, 30, 43),
}


# Crops whose rectangle catches a sliver of the neighbouring piece: keep only the
# largest connected shape.
KEEP_LARGEST = {'cart', 'cart-covered', 'jetty', 'fruit-stall'}


def keep_largest(im):
    w, h = im.size
    px = im.load()
    seen, best = set(), []
    for sy in range(h):
        for sx in range(w):
            if (sx, sy) in seen or px[sx, sy][3] < 10:
                continue
            stack, part = [(sx, sy)], []
            seen.add((sx, sy))
            while stack:
                x, y = stack.pop()
                part.append((x, y))
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in seen and px[nx, ny][3] >= 10:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
            if len(part) > len(best):
                best = part
    keep = set(best)
    for y in range(h):
        for x in range(w):
            if (x, y) not in keep:
                px[x, y] = (0, 0, 0, 0)
    return im.crop(im.getbbox())


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    sheets = {}
    sizes = {}
    for name, (sheet, x, y, w, h) in CROPS.items():
        if sheet not in sheets:
            sheets[sheet] = Image.open(SRC / f'vectoraith_tileset_buildings_arabian_medieval_{sheet}.png').convert('RGBA')
        piece = sheets[sheet].crop((x, y, x + w, y + h))
        if name in KEEP_LARGEST:
            piece = keep_largest(piece)
        w, h = piece.size
        piece.save(OUT / f'{name}.png')
        sizes[name] = [w, h]
    (OUT / 'SOURCE.txt').write_text(
        'Cut from VectoRaith Medieval Arabian Buildings v1.06 (bought 27 Sep 2026, commercial use OK, '
        'no AI training, no redistribution of the pack files).\n'
        'https://vectoraith.itch.io/vectoraiths-medieval-arabian-buildings-tileset-pack\n'
        'Regenerate with scripts/asset-library/cut-vectoraith.py\n')
    (OUT / 'sizes.json').write_text(json.dumps(sizes, indent=1) + '\n')
    print(f'{len(CROPS)} pieces -> {OUT}')


if __name__ == '__main__':
    main()
