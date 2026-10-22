"""The Catalogue hall: the third district of the Ancient Library (from Codex's Catalogue).

One great hall, much bigger than a screen: rows of shelves make aisles either side of a long carpet,
a line of columns marks the middle arch, Dima's index cabinet stands by the back wall, Basil keeps two
reading stands (one near, one far) for telling 'this' from 'that', and three readers wait at the
study tables by the door for the copies they asked for.
Run: python3 scripts/revamp/places/catalogue_hall.py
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
from placekit import Place, SQ, cast_frame   # noqa: E402
import interior_kit as K                      # noqa: E402
import library_kit as B                       # noqa: E402
import scholars_kit as Q                      # noqa: E402
import build as LB                            # noqa: E402
from downstairs import put, glow              # noqa: E402

W, H, DOOR = 36, 24, 18
BASE = 57
INK = (44, 24, 21)


def column(h=44):
    """A sandstone column with a capital and base, 12 wide."""
    im = Image.new('RGBA', (12, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle([2, 4, 9, h - 4], fill=INK); d.rectangle([3, 5, 8, h - 5], fill=B.SANDSTONE)
    d.line([(3, 5), (3, h - 5)], fill=B.SANDSTONE_L); d.line([(8, 5), (8, h - 5)], fill=B.SANDSTONE_D)
    for y0 in (0, h - 5):
        d.rectangle([0, y0, 11, y0 + 4], fill=INK); d.rectangle([1, y0 + 1, 10, y0 + 3], fill=B.SANDSTONE_L)
    return im


def build():
    p = Place('catalogue-hall', 'The Catalogue hall', W, H, label_ar='قَاعَةُ الْفِهْرِسِ')
    shell, _ = K.bakery_shell(W, H, door_col=DOOR)
    p.paint(shell, 0, 0)
    for gx, gy in ((60, 60), (288, 60), (520, 60), (160, 200), (420, 200)):
        glow(p, gx, gy, 40, 40)
    runner, _ = K.rug_big(80, (H - 5) * SQ)
    p.paint(runner, (DOOR - 2) * SQ + 8, 4 * SQ, name='carpet', kind='rug')
    shelf = LB.piece('bookshelves.png', 16, 0, 32, 32)
    # the back wall: shelves the whole way along, Dima's cabinet, lanterns
    for x in list(range(0, 13 * SQ, 32)) + list(range(23 * SQ, W * SQ - 31, 32)):
        p.obj('bookshelf', 'shelf', shelf, x, BASE - shelf.height + 3, solid=[(x // 16, 3), (x // 16 + 1, 3)])
    put(p, 'index cabinet', 'cabinet', K.goods_shelf(), 14 * SQ, 44)
    p.block((14, 3), (15, 3))
    for lx in (8 * SQ, 27 * SQ):
        put(p, 'lantern', 'light', K.lantern(0), lx, 30, frames=[K.lantern(1)[0]], fps=3)
    # aisles: rows of freestanding shelves either side of the carpet
    for row in (7, 11, 15):
        for x0 in (2, 6, 10, 22, 26, 30):
            p.obj('bookshelf', 'shelf', shelf, x0 * SQ, (row + 1) * SQ - shelf.height + 3, solid=[(x0, row), (x0 + 1, row)])
    # the middle arch: a line of columns across the hall
    for c in (13, 23):
        for r in (5, 10):
            col = column(44)
            p.obj('column', 'column', col, c * SQ + 2, (r + 1) * SQ - 44, solid=[(c, r)])
    # Basil's two stands: one near the middle, one far back
    for name, (c, r) in (('near stand', (19, 9)), ('far stand', (19, 5))):
        p.obj(name, 'stand', Q.reading_stand()[0], c * SQ + 1, r * SQ + 2, solid=[(c, r)])
    # study tables by the door where the readers wait
    for x in (5 * SQ, 26 * SQ):
        tx, ty, timg, _ = put(p, 'study table', 'table', K.low_table(), x, 20 * SQ, solid=[(x // 16 + i, 19) for i in range(3)])
        p.obj('book', 'paper', B.goods('books')[0], tx + 12, ty - 4, solid=None, depth=ty + timg.height + 1)
    put(p, 'card cabinet', 'cabinet', K.goods_shelf(), 31 * SQ, 20 * SQ)
    p.block((31, 19), (32, 19))
    # walls, doors
    p.block_rect(0, 0, W - 1, 2)
    for x in range(W):
        if x not in (DOOR, 33):
            p.block((x, H - 1))
    dimg, _ = K.door_south()
    p.obj('door', 'door', dimg, DOOR * SQ - 7, H * SQ - 17, solid=None, depth=H * SQ + 12)
    p.obj('door', 'door', dimg, 33 * SQ - 7, H * SQ - 17, solid=None, depth=H * SQ + 12)
    p.door((DOOR, H - 1), 'binders-yard', (1, 13), 'right')
    p.door((33, H - 1), 'script-court', (20, 1), 'down', when='cataloguePassed')
    p.start(DOOR, H - 2, 'up')
    # things to look at
    p.look('index cabinet', [(14, 3), (15, 3)], word='fihris', text='The index: a card for every book in the hall, in hundreds of tiny drawers.')
    p.look('bookshelf', [(2, 7), (6, 7), (10, 7), (22, 7), (26, 7), (30, 7)], word='mujallad', text='Volume after volume, each with a number on its spine.')
    p.look('dictionaries', [(2, 11), (3, 11), (6, 11), (7, 11)], word='mujam', text='The dictionaries: a whole shelf of them, heavy as stones.')
    p.look('stories', [(22, 11), (23, 11), (26, 11), (27, 11)], word='qissa', text='The story shelves. Children are not supposed to sit and read here, but they do.')
    p.look('magazines', [(10, 15), (11, 15), (30, 15), (31, 15)], word='majalla', text='Magazines from every world, the newest at the front.')
    p.look('copies', [(2, 15), (3, 15), (22, 15), (23, 15)], word='nuskha', text='Several copies of the same book, side by side.')
    p.look('card cabinet', [(31, 19), (32, 19)], word='bitaqa', text='Blank cards for the catalogue, cut to the same size.')
    p.look('near stand', [(19, 9)], word=None, text='')
    p.look('far stand', [(19, 5)], word=None, text='')
    p.look('column', [(13, 5), (23, 5), (13, 10), (23, 10)], word='ishara', text='A painted sign on the column points the way to each section.')
    # people
    p.person('dima', 'dimacataloguer', 16, 4, 'down', 'Dima', note='the cataloguer at her index cabinet; gives the trial')
    p.person('basil', 'basilindexer', 18, 7, 'down', 'Basil', note='between the near and far stands')
    p.person('reader-a', 'nadimreader', 4, 20, 'up', 'Nadim', note='wants a dictionary')
    p.person('reader-b', 'saharreader', 9, 20, 'up', 'Sahar', note='wants a story')
    p.person('reader-c', 'amirreader', 28, 20, 'up', 'Amir', note='wants a magazine')
    return p


if __name__ == '__main__':
    pl = build()
    print('wrote', pl.export('amal', moments=[('aisles', 'the aisles and the middle arch', (18, 9), ('amal', 18, 12, 'up'))]))
