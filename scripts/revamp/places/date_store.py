"""The date storehouse in the groves (12x8), built from the interior kit.

Cool, thick-walled and full: shelves of goods along the back wall, crates of dates stacked high,
sacks and storage jars in the corners, a long counter where counted orders wait to be sent, and
Husna the storekeeper checking them off.
Run: python3 scripts/revamp/places/date_store.py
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
W, H, DOOR = 12, 8, 1


def build():
    p = Place('date-store', 'The date storehouse', W, H, label_ar='مَخْزَنُ التَّمْرِ')
    shell, _ = K.bakery_shell(W, H, door_col=DOOR)
    p.paint(shell, 0, 0)
    spill = Image.new('RGBA', (W * SQ, H * SQ), (0, 0, 0, 0))
    ImageDraw.Draw(spill).polygon([(DOOR * SQ, 112), (DOOR * SQ + 16, 112), (DOOR * SQ + 32, 84), (DOOR * SQ - 16, 84)], fill=(255, 238, 190, 40))
    p.ground.alpha_composite(spill)
    glow(p, 100, 40, 24, 50)
    mat, _ = K.door_mat()
    p.paint(mat, DOOR * SQ, 114, name='door mat', kind='mat')

    # ---- back wall: shelves, crates stacked two high, sacks and jars
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 3, 44)
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 35, 44)
    for i, x in enumerate((66, 84, 102, 120)):
        put(p, 'crate of dates', 'crate', K.crate('dates'), x, BASE, solid=[(x // SQ, 3), ((x + 14) // SQ, 3)])
        if i % 2 == 0:
            put(p, 'crate on top', 'crate', K.crate('dates'), x + 4, BASE - 13, depth=BASE + 1)
    put(p, 'sacks', 'sack', K.sacks_pile(), 2, BASE + 10, solid=[(0, 3), (1, 3), (0, 4)])
    put(p, 'storage jars', 'jar', K.storage_jars(), 156, BASE, solid=[(9, 3), (10, 3)])
    put(p, 'lantern', 'light', K.lantern(0), 96, 30, frames=[K.lantern(1)[0]], fps=3)
    put(p, 'hanging herbs', 'wall detail', K.herb_bunch(), 176, 19)

    # ---- the order counter, with baskets of counted dates
    cx, cy, cimg, _ = put(p, 'order counter', 'counter', K.bakery_counter(4), 96, 96, solid=[(6, 5), (7, 5), (8, 5), (9, 5)])
    for dx in (2, 50):                     # the middle stays clear so Husna is seen behind it
        p.obj('counted order', 'food', K.crate('dates')[0], cx + dx, cy - 6, solid=None, depth=300)
    put(p, 'crate', 'crate', K.crate('onions'), 39, BASE, solid=[(2, 3), (3, 3)])

    # ---- the way out, bottom left
    dimg, _ = K.door_south()
    p.obj('door', 'door', dimg, DOOR * SQ - 7, 111, solid=None, depth=140)
    p.block_rect(0, 0, W - 1, 2)
    for x in range(W):
        if x != DOOR:
            p.block((x, H - 1))
    p.door((DOOR, H - 1), to='palm-groves', at=(34, 6), facing='down', kind='door')
    p.start(DOOR, H - 2, 'up')

    p.look('crates of dates', [(4, 3), (5, 3), (6, 3), (7, 3), (8, 3)], word='tamr', text='Crate on crate of dates, more than the village could eat in a year.')
    p.look('storage jars', [(9, 3), (10, 3)], word='jarra', text='Jars of date syrup, sealed with clay.')
    p.look('counted orders', [(6, 5), (7, 5), (8, 5), (9, 5)], word=None, text='Orders counted at the bench and waiting for the caravan.')
    p.person('husna', 'nahlacustodian', 8, 4, 'down', 'Husna', note='the storekeeper, behind the order counter',
             talk=['Every crate in, every crate out, written down. Omar counts, and I check his counting.'])
    return p


if __name__ == '__main__':
    for f in build().export():
        print(f)
