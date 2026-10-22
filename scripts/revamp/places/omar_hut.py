"""Omar's house in the groves (10x8), built from the interior kit and the Look Bible bed.

A farmer's single room: his bed against the left wall, a low table on a carpet with his counting
notes, cushions, a shelf of jars, storage jars and hanging herbs, a lantern, and the door at the
bottom with the bright grove beyond.
Run: python3 scripts/revamp/places/omar_hut.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
sys.path.insert(0, str(ROOT / 'docs/stills'))
sys.path.insert(0, str(ROOT / 'docs/stills-look-bible'))
from placekit import Place, SQ        # noqa: E402
import interior_kit as K               # noqa: E402
import build as LB                     # noqa: E402
from downstairs import put, glow       # noqa: E402

BASE = 57
W, H, DOOR = 10, 8, 5


def build():
    p = Place('omar-hut', "Omar's house", W, H, label_ar='بَيْتُ عُمَر')
    shell, _ = K.kitchen_shell(W, H, door_col=DOOR, soot=(130, 50))
    p.paint(shell, 0, 0)
    spill = Image.new('RGBA', (W * SQ, H * SQ), (0, 0, 0, 0))
    ImageDraw.Draw(spill).polygon([(DOOR * SQ, 112), (DOOR * SQ + 16, 112), (DOOR * SQ + 32, 84), (DOOR * SQ - 16, 84)], fill=(255, 238, 190, 40))
    p.ground.alpha_composite(spill)
    glow(p, 128, 40, 22, 54)
    rug, _ = K.rug_big(72, 46)
    p.paint(rug, 56, 66, name='carpet', kind='rug', note='flat, walk-on')
    mat, _ = K.door_mat()
    p.paint(mat, DOOR * SQ, 114, name='door mat', kind='mat')

    # ---- back wall
    put(p, 'hanging herbs', 'wall detail', K.herb_bunch(), 2, 19)
    put(p, 'shelf of jars', 'shelf', K.wall_shelf(), 40, 26, note='jars, bowls and plates')
    put(p, 'storage jars', 'jar', K.storage_jars(), 82, BASE, solid=[(5, 3), (6, 3)])
    put(p, 'crate of dates', 'crate', K.crate('dates'), 116, BASE, solid=[(7, 3)])
    put(p, 'sacks', 'sack', K.sacks_pile(), 132, BASE, solid=[(8, 3), (9, 3)])
    put(p, 'lantern', 'light', K.lantern(0), 128, 30, frames=[K.lantern(1)[0]], fps=3)

    # ---- Omar's bed against the left wall (Look Bible size: a person fits lying down)
    bed = LB.bed_big()
    p.obj('bed', 'bed', bed, 4, 120 - bed.height - 8, solid=[(0, 4), (1, 4), (0, 5), (1, 5), (0, 6), (1, 6)],
          look={'word': None, 'text': "Omar's bed, the blanket folded square the way his mother taught him."})

    # ---- the low table with his counting notes, and cushions
    tx, ty, timg, _ = put(p, 'low table', 'table', K.low_table(), 64, 88, solid=[(4, 5), (5, 5), (6, 5)])
    note = Image.new('RGBA', (12, 8), (0, 0, 0, 0))
    d = ImageDraw.Draw(note)
    d.rectangle([0, 0, 11, 7], fill=(44, 24, 21)); d.rectangle([1, 1, 10, 6], fill=(244, 232, 204))
    for y in (2, 4):
        d.line([(2, y), (9, y)], fill=(150, 120, 100))
    p.obj('counting notes', 'paper', note, tx + 14, ty + 2, solid=None, depth=ty + timg.height + 1)
    for i, (cx, col) in enumerate(((52, 'teal'), (120, 'rust'))):
        put(p, 'cushion', 'cushion', K.floor_cushion(col), cx, 98)

    # ---- the way out
    dimg, _ = K.door_south()
    p.obj('door', 'door', dimg, DOOR * SQ - 7, 111, solid=None, depth=140)
    p.block_rect(0, 0, W - 1, 2)
    for x in range(W):
        if x != DOOR:
            p.block((x, H - 1))
    p.door((DOOR, H - 1), to='palm-groves', at=(22, 6), facing='down', kind='door')
    p.start(DOOR, H - 2, 'up')

    p.look('storage jars', [(5, 3), (6, 3)], word='jarra', text='Tall jars of grain and oil, sealed against the ants.')
    p.look('dates', [(7, 3)], word='tamr', text='The best of the harvest, kept back for guests.')
    p.look('low table', [(4, 5), (5, 5), (6, 5)], word='tawila', text="Omar's table, with his counting notes on it: the numbers one to ten, written large.")
    p.look('door', [(DOOR, H - 1)], word='bab', text='The door back out to the groves.', walkable=True)
    return p


if __name__ == '__main__':
    for f in build().export():
        print(f)
