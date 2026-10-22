"""The Scholars' Quarter rooms: the kuttab (the letter school) and Ibrahim's library.

The kuttab: rows of low desks with cushions facing a slate board, Samira's own desk and a shelf of
reading boards. The library: shelves of books on every wall, three catalogue desks whose labels have
gone missing, a verse table with Ibrahim's notebook, and a globe on its own table.
Run: python3 scripts/revamp/places/scholars_rooms.py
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
import scholars_kit as Q               # noqa: E402
import build as LB                     # noqa: E402
from downstairs import put, glow       # noqa: E402
from souk_rooms import room            # noqa: E402

BASE = 57
INK = (44, 24, 21)


def board():
    """A slate board on the wall, 48x26, with chalk letters of the alphabet (not words)."""
    im = Image.new('RGBA', (48, 26), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 47, 25], fill=INK); d.rectangle([1, 1, 46, 24], fill=(150, 104, 64))
    d.rectangle([3, 3, 44, 22], fill=(52, 68, 64))
    for i, (x, y) in enumerate(((7, 7), (16, 8), (25, 7), (34, 8), (9, 15), (20, 16), (31, 15))):
        d.line([(x, y), (x + 3, y + (i % 2)), (x + 4, y + 3)], fill=(220, 226, 216))
    return im, {'bbox': (0, 0, 48, 26), 'anchor': 26}


def globe():
    """A globe of the world on a little stand, 14x18."""
    im = Image.new('RGBA', (14, 18), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([1, 0, 12, 11], fill=INK); d.ellipse([2, 1, 11, 10], fill=(70, 130, 180))
    d.polygon([(4, 3), (7, 2), (8, 5), (5, 7)], fill=(120, 170, 90)); d.polygon([(8, 6), (10, 7), (9, 9)], fill=(120, 170, 90))
    d.arc([0, -1, 13, 12], 300, 60, fill=(200, 170, 90))
    d.rectangle([6, 11, 7, 15], fill=INK); d.rectangle([3, 15, 10, 17], fill=INK); d.line([(4, 16), (9, 16)], fill=(150, 104, 64))
    return im, {'bbox': (0, 0, 14, 18), 'anchor': 18}


def kuttab():
    p = room('kuttab', 'The kuttab', 'الْكُتَّابُ', 10, 8, 5, 'scholars', (8, 13), shell='kitchen')
    put(p, 'slate board', 'board', board(), 56, 18)
    put(p, 'shelf', 'shelf', K.wall_shelf(), 8, 26)
    for r, y in enumerate((70, 94)):
        for c, x in enumerate((24, 104)):
            tx, ty, timg, _ = put(p, 'low desk', 'table', K.low_table(), x, y, solid=[(x // 16 + i, y // 16) for i in range(3)])
            p.obj('reading board', 'paper', Q.reading_stand()[0], tx + 13, ty - 8, solid=None, depth=ty + timg.height + 1)
    p.look('slate board', [(3, 3), (4, 3), (5, 3), (6, 3)], word=None, text='The letters of the alphabet in chalk, in order, every one of them.')
    p.look('low desk', [(1, 4), (2, 4), (3, 4), (6, 4), (7, 4), (8, 4), (1, 5), (2, 5), (3, 5), (6, 5), (7, 5), (8, 5)], word='madrasa',
           text="The school's desks, each with a reading board. This is where the Oasis learns its letters.")
    p.look('name pad', [(9, 3)], word='ism', text='A pad where each pupil writes their name on the first day.')
    p.person('pupil', 'yusravowels', 2, 6, 'up', 'Yusra', note='practising at a desk', talk=['Fatha, kasra, damma. The little marks are the hardest part.'])
    return p


def library():
    p = room('library', "Ibrahim's library", 'مَكْتَبَةُ إِبْرَاهِيم', 12, 9, 6, 'scholars', (37, 13))
    glow(p, 96, 40, 30, 50)
    shelf = LB.piece('bookshelves.png', 16, 0, 32, 32)
    for x in (2, 36, 136, 170):
        p.obj('bookshelf', 'shelf', shelf, x, BASE - shelf.height + 3, solid=[(x // 16, 3), ((x + 16) // 16, 3)])
    put(p, 'lantern', 'light', K.lantern(0), 92, 30, frames=[K.lantern(1)[0]], fps=3)
    # three catalogue desks with their missing labels, the verse table and the globe
    for i, x in enumerate((24, 80, 136)):
        put(p, 'catalogue desk', 'table', K.low_table(), x, 108, solid=[(x // 16 + k, 6) for k in range(3)])
    tx, ty, timg, _ = put(p, 'verse table', 'table', K.low_table(), 72, 72, solid=[(4, 4), (5, 4), (6, 4)])
    p.obj('notebook', 'paper', Q.reading_stand()[0], tx + 13, ty - 8, solid=None, depth=ty + timg.height + 1)
    put(p, 'globe', 'globe', globe(), 152, 76, solid=[(9, 4)])
    p.look('bookshelf', [(0, 3), (1, 3), (2, 3), (3, 3), (8, 3), (9, 3), (10, 3), (11, 3)], word='kitab', text='Shelf after shelf of books, some older than the village.')
    p.look('catalogue desk', [(1, 6), (2, 6), (3, 6), (5, 6), (6, 6), (7, 6), (8, 6), (9, 6), (10, 6)], word=None,
           text='A catalogue desk with an empty label holder.')
    p.look('verse table', [(4, 4), (5, 4), (6, 4)], word=None, text="Ibrahim's verse notebook, open on its stand.")
    p.look('globe', [(9, 4)], word='ard', text='A globe of the whole earth. The Oasis is too small to see on it.')
    p.person('ibrahim-in', 'ibrahim', 7, 5, 'down', 'Ibrahim', note='at the verse table')
    return p


if __name__ == '__main__':
    for b in (kuttab, library):
        b().export()
        print('built', b.__name__)
