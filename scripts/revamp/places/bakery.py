"""Fatima's bakery (11x8), built from the interior kit.

Fatima stands behind the long counter, the domed oven burns on the back wall, shelves of bread and
goods, crates and flour sacks fill the corners, a loaf sign hangs over the water jar, one customer
waits at the counter and the door with its mat is at the bottom centre.
Run: python3 scripts/revamp/places/bakery.py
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
from downstairs import put, glow       # noqa: E402

BASE = 57


def build():
    p = Place('bakery', "Fatima's bakery", 11, 8, label_ar='مَخْبَزُ فَاطِمَةَ')
    shell, _ = K.bakery_shell(11, 8, door_col=5)
    p.paint(shell, 0, 0)

    spill = Image.new('RGBA', (176, 128), (0, 0, 0, 0))
    ImageDraw.Draw(spill).polygon([(80, 112), (96, 112), (112, 84), (64, 84)], fill=(255, 238, 190, 44))
    p.ground.alpha_composite(spill)
    glow(p, 137, 62, 28, 46)
    mat, _ = K.door_mat()
    p.paint(mat, 80, 114, name='door mat', kind='mat', note='in the doorway')

    # ---- back wall, left to right
    put(p, 'flour sacks', 'sack', K.sacks_pile(), 2, BASE, solid=[(0, 3), (1, 3)])
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 3, 44, note='jars of oil and grain')
    put(p, 'crate of dates', 'crate', K.crate('dates'), 34, BASE, solid=[(2, 3), (3, 3)])
    put(p, 'crate of onions', 'crate', K.crate('onions'), 52, BASE, solid=[(4, 3)])
    put(p, 'crate on top', 'crate', K.crate('onions'), 40, BASE - 13, depth=BASE + 1)
    put(p, 'bread shelf', 'shelf', K.bread_shelf(), 34, 34, note='loaves, flat bread and a basket of rolls')
    put(p, 'loaf sign', 'sign', K.bakery_sign(), 80, 26, note='one big loaf, no writing')
    put(p, 'water jar', 'water', K.water_station(), 86, BASE, solid=[(5, 3), (6, 3)])
    put(p, 'bread oven', 'oven', K.bread_oven(0), 114, BASE, solid=[(7, 3), (8, 3), (9, 3)],
        note='domed oven with a live fire', frames=[K.bread_oven(1)[0], K.bread_oven(2)[0]], fps=8)
    put(p, "baker's peel", 'tool', K.peel(), 164, BASE, solid=[(10, 3)], note='leaning beside the oven')

    # ---- the counter, trays on it, the dough table
    cx, cy, cimg, cmeta = put(p, 'counter', 'counter', K.bakery_counter(5), 40, 96, solid=[(i, 5) for i in range(2, 8)])
    tray = K.bread_tray_full()[0]
    p.obj('bread tray', 'food', tray, cx + 4, cy - 2, solid=None, depth=300, note='on the counter, never the floor')
    p.obj('bread tray', 'food', tray, cx + 36, cy - 2, solid=None, depth=300, note='on the counter, never the floor')
    p.obj('bread basket', 'food', K.bread_basket(), cx + 66, cy - 3, solid=None, depth=300, note='rolls in a cane basket')
    put(p, "baker's table", 'table', K.baker_table(), 128, 94, solid=[(8, 5), (9, 5)],
        note='dough, rolling pin and flour')

    # ---- the way out
    dimg, _dm = K.door_south()
    p.obj('door', 'door', dimg, 73, 111, solid=None, depth=140, note='the way out to the village')
    for x in range(11):
        for y in range(3):
            p.block((x, y))
    for x in range(11):
        if x != 5:
            p.block((x, 7))
    p.door((5, 7), to='village-corner', at=(11, 6), facing='down', kind='door')
    p.start(5, 6, 'up')

    # ---- things to look at (real NATIVE_WORDS ids)
    p.look('oven', [(7, 3), (8, 3), (9, 3)], word='furn', text='The oven has been lit since before dawn. The first loaves are always for the neighbours.')
    p.look('flour', [(0, 3), (1, 3)], word='daqiq', text='Sacks of flour, stacked the way Fatima likes them.')
    p.look('crates', [(2, 3), (3, 3)], word='sunduq', text='Crates of dates and onions waiting by the wall.')
    p.look('water', [(5, 3)], word='maa', text='A big jar of water. Dough needs it more than anyone.')
    p.look('sign', [(6, 3)], word='lawha', text='The board over the jar shows a loaf, so nobody has to ask what is sold here.')
    p.look('bread', [(4, 5), (5, 5)], word='khubz', text='Trays of warm bread, laid out in rows.')
    p.look('dough', [(8, 5), (9, 5)], word='ajin', text='Dough rising under a cloth, with the rolling pin ready beside it.')
    p.look('door', [(5, 7)], word='bab', text='The door back to the village.', walkable=True)

    # ---- people
    p.sound('fire', (8, 2), radius=8)
    p.person('fatima', 'fatima', 4, 4, 'down', 'Fatima', talk=['Bread is ready. Take what you need.'], note='behind the counter')
    p.person('customer', 'zahra', 1, 5, 'right', 'Zahra', talk=['I come every morning. Nothing else tastes like this.'],
             note='waiting at the counter')
    return p


if __name__ == '__main__':
    for f in build().export():
        print(f)
