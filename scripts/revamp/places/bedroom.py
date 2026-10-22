"""Amal's bedroom, from the Look Bible still (docs/stills-look-bible/build.py), as a playable place.

The room shell, window, painting, stairs and rug are flat and go in the ground layer.
Furniture stands on the floor and is drawn in order of its base line.
Run: python3 scripts/revamp/places/bedroom.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'docs/stills'))
sys.path.insert(0, str(ROOT / 'docs/stills-look-bible'))
import scenes as B          # noqa: E402
import build as LB          # noqa: E402
from placekit import Place, SQ  # noqa: E402

OX, OY = 80, 32             # where the Look Bible drew the room on its 320x192 canvas


def build():
    p = Place('bedroom', 'Your room', 10, 8, label_ar='غُرْفَتِي')

    # ---- flat layer, drawn exactly as the approved still, then cut to the room
    sc = LB.Scene(B.VOID)
    fy = LB.room_shell(sc, OX, OY, 10, 8)
    win = (OX + 98, OY + 10)
    LB.arch_window(sc, *win)
    LB.window_light(sc, win[0] + 2, fy, 16, 34)
    sc.ground(LB.painting(), OX + 48, OY + 11)
    well, mat = LB.stair_well('left')
    sx, sy = OX + 128, fy - 6
    sc.ground(well, sx, sy)
    sc.ground(mat, sx - mat.width - 1, sy + 3)
    B.rug(sc, 'green', OX + 56, OY + 80)
    bed = LB.bed_big()
    bx, by = 5, 120 - bed.height
    LB.shade(sc, [OX + bx + 2, OY + by + bed.height, OX + bx + bed.width + 1, OY + by + bed.height + 1], (40, 20, 16, 70))
    p.paint(sc.img.crop((OX, OY, OX + 160, OY + 128)), 0, 0)

    p.block_rect(0, 0, 9, 2)                       # the tall wall: three rows, never walkable
    p.look('window', [(6, 2)], word='nafidha', text='Morning light. You can hear the palms outside.')
    p.look('rug', [(4, 5), (5, 5), (4, 6), (5, 6)], word=None, text='The rug Grandmother wove. Soft under your feet.', walkable=True)

    # ---- standing things, positions relative to the room (from the Look Bible still)
    shelf = LB.piece('bookshelves.png', 16, 0, 32, 32)
    p.obj('bookshelf', 'shelf', shelf, 6, fy - OY + 6 - shelf.height, solid=[(0, 3), (1, 3), (2, 3)],
          look={'word': 'kitab', 'text': 'Your books. The one on top has a camel on the cover.'})
    desk = LB.desk_big()
    dx, dy = 46, 48 + 10 - desk.height
    p.obj('writing desk', 'table', desk, dx, dy, solid=[(3, 3), (4, 3), (5, 3)],
          look={'word': None, 'text': "Your writing desk, under Mum's painting of home. The book is open where you stopped last night."})
    for name, kind, ox, surface in (('open book', 'book', 8, 8), ('ink and pen', 'ink', 21, 7), ('candle', 'candle', 29, 7)):
        item = LB.small(kind)
        p.obj(name, 'item on desk', item, dx + ox, dy + surface - item.height, solid=None, depth=dy + desk.height + 1)
    p.obj('stool', 'chair', LB.piece('chairs.png', 160, 48, 16, 16), dx + 9, dy + desk.height - 4, solid=None)

    p.obj('bed', 'bed', bed, bx, by, solid=[(0, 5), (1, 5), (0, 6), (1, 6), (0, 7), (1, 7)],
          look={'word': 'sarir', 'text': 'Your bed. Still a little warm.'})
    drw = LB.drawers_small()
    rx, ry = bx + bed.width + 2, by
    p.obj('bedside drawers', 'drawers', drw, rx, ry, solid=[(2, 5)],
          look={'word': None, 'text': 'A jug of water and your cup, filled last night.'})
    for name, kind, ox in (('water jug', 'jug', 3), ('cup', 'cup', 10)):
        item = LB.small(kind)
        p.obj(name, 'item on drawers', item, rx + ox, ry + 4 - item.height, solid=None, depth=ry + drw.height + 1)
    chest = LB.piece('indoor-decor.png', 80, 16, 16, 16)
    p.obj('chest', 'chest', chest, 144, 78, solid=[(9, 5)],
          look={'word': 'khizana', 'text': 'Your clothes chest. Your things for the journey will go in here.'})
    tree = B.cut(B.DECOR, 32, 96, 16, 32)
    p.obj('potted tree', 'plant', tree, 144, 126 - tree.height, solid=[(9, 7)],
          look={'word': 'nabta', 'text': 'A plant you water every evening.'})

    # ---- the stairs: the mat leads into the well, the well is the way down
    p.block((9, 3))
    p.door((8, 3), to='downstairs', at=(7, 3), facing='down', kind='stairs')
    p.start(4, 5, 'up')
    return p


if __name__ == '__main__':
    for f in build().export():
        print(f)
