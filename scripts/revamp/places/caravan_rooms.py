"""The Caravan Road's two rooms: inside Safiya's tent, and the cellar under the old fort.

The tent: woven walls, a carpet, cushions, water jars and a coil of spare rope, Safiya's travel notes.
The cellar: cool stone, storage jars, a table with a compass and the return stairs.
Run: python3 scripts/revamp/places/caravan_rooms.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
from placekit import Place, SQ        # noqa: E402
import interior_kit as K               # noqa: E402
import caravan_kit as C                # noqa: E402
import exterior_kit as X               # noqa: E402
from downstairs import put, glow       # noqa: E402

BASE = 57


def kit(made):
    img, m = made
    return img, dict(m, bbox=(0, 0, img.width, img.height))


def tent_shell(w, h, door):
    """Inside a goat-hair tent: a dark sloping roof band, woven striped walls, a sand floor with a
    big carpet, and the open flap at the bottom."""
    im = Image.new('RGBA', (w * SQ, h * SQ), (0, 0, 0, 255))
    d = ImageDraw.Draw(im)
    for y in range(h * SQ):
        for x in range(w * SQ):
            if y < 14:
                c = (58, 46, 44) if X.hnoise(x, y, 3) > 0.08 else (40, 32, 32)
            elif y < 48:
                band = ((y - 14) // 4) % 3
                c = [(150, 54, 46), (230, 214, 186), (60, 50, 48)][band]
            else:
                c = (214, 180, 132) if X.hnoise(x // 2, y // 2, 8) < 0.7 else (206, 172, 124)
            d.point([(x, y)], fill=c)
    d.line([(0, 48), (w * SQ, 48)], fill=(120, 96, 70))
    d.rectangle([0, (h - 1) * SQ, w * SQ, h * SQ], fill=(58, 46, 44))
    d.rectangle([door * SQ, (h - 1) * SQ, door * SQ + 15, h * SQ], fill=(240, 220, 170))
    return im


def tent():
    w, h, door = 9, 8, 4
    p = Place('traveller-tent', "Safiya's tent", w, h, label_ar='خَيْمَةُ صَفِيَّة')
    p.paint(tent_shell(w, h, door), 0, 0)
    rug, _ = K.rug_big(96, 52)
    p.paint(rug, 24, 60, name='carpet', kind='rug')
    put(p, 'water jars', 'jar', K.storage_jars(), 6, BASE, solid=[(0, 3), (1, 3)])
    put(p, 'rope', 'rope', kit(C.rope_coil()), 120, BASE - 2, solid=[(7, 3)])
    tx, ty, timg, _ = put(p, 'low table', 'table', K.low_table(), 52, 96, solid=[(3, 5), (4, 5), (5, 5)])
    p.obj('travel notes', 'paper', Image.new('RGBA', (10, 7), (244, 232, 204, 255)), tx + 15, ty + 2, solid=None, depth=ty + timg.height + 1)
    for cx, col in ((36, 'teal'), (112, 'rust')):
        put(p, 'cushion', 'cushion', K.floor_cushion(col), cx, 104)
    p.block_rect(0, 0, w - 1, 2)
    for x in range(w):
        if x != door:
            p.block((x, h - 1))
    p.door((door, h - 1), 'caravan-road', (3, 16), 'down')
    p.start(door, h - 2, 'up')
    p.look('water jars', [(0, 3), (1, 3)], word='maa', text='Water for travellers, kept cool in clay.')
    p.look('rope', [(7, 3)], word='habl', text='Spare rope, coiled and ready.')
    p.look('low table', [(3, 5), (4, 5), (5, 5)], word='rihla', text="Safiya's travel notes: every journey she has sheltered, and the weather on the way.")
    p.look('tent', [(2, 3), (3, 3), (4, 3), (5, 3), (6, 3)], word='khayma', text='The woven wall of the tent, warm and dry even in rain.')
    p.person('traveller', 'hafsatraveller', 6, 5, 'left', 'Hafsa', note='a traveller sheltering',
             talk=['The rain caught us on the western road. Safiya always has a dry corner.'])
    return p


def cellar():
    w, h, door = 10, 8, 5
    p = Place('fort-cellar', 'The fort cellar', w, h, label_ar='سِرْدَابُ الْحِصْنِ')
    img, _ = K.bakery_shell(w, h, door_col=door)
    p.paint(img, 0, 0)
    dark = Image.new('RGBA', (w * SQ, h * SQ), (20, 12, 24, 110))
    p.ground.alpha_composite(dark)
    glow(p, 80, 50, 34, 70)
    put(p, 'storage jars', 'jar', K.storage_jars(), 6, BASE, solid=[(0, 3), (1, 3)])
    put(p, 'storage jars', 'jar', K.storage_jars(), 128, BASE, solid=[(8, 3), (9, 3)])
    put(p, 'lantern', 'light', K.lantern(0), 74, 30, frames=[K.lantern(1)[0]], fps=3)
    tx, ty, timg, _ = put(p, 'table', 'table', K.low_table(), 56, 96, solid=[(3, 5), (4, 5), (5, 5)])
    p.obj('compass', 'paper', C.compass_rose(14)[0], tx + 13, ty - 4, solid=None, depth=ty + timg.height + 1)
    p.block_rect(0, 0, w - 1, 2)
    for x in range(w):
        if x != door:
            p.block((x, h - 1))
    dimg, _ = K.door_south()
    p.obj('stairs up', 'door', dimg, door * SQ - 7, h * SQ - 17, solid=None, depth=h * SQ + 12)
    p.door((door, h - 1), 'caravan-road', (6, 28), 'down', kind='stairs')
    p.start(door, h - 2, 'up')
    p.look('table', [(3, 5), (4, 5), (5, 5)], word='jiha', text='A small compass on the table. Its needle swings round and settles on north.')
    p.look('storage jars', [(0, 3), (1, 3), (8, 3), (9, 3)], word=None, text='Jars older than the village, long since empty.')
    p.look('walls', [(4, 3), (5, 3)], word='hisn', text='The cellar walls of the old fort, cool and thick.')
    return p


if __name__ == '__main__':
    for b in (tent, cellar):
        b().export()
        print('built', b.__name__)
