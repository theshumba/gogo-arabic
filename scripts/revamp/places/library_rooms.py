"""The Ancient Library entrance court's rooms: the welcome reading room inside the library, Basim's
bookstall, Rima's tea room and Adil's courier desk. Visitors the player sends to the right room
appear in it (facts sent_leen, sent_ruba, sent_mazin).
Run: python3 scripts/revamp/places/library_rooms.py
"""
import sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
sys.path.insert(0, str(ROOT / 'docs/stills'))
sys.path.insert(0, str(ROOT / 'docs/stills-look-bible'))
from placekit import Place, SQ        # noqa: E402
import interior_kit as K               # noqa: E402
import library_kit as B                # noqa: E402
import build as LB                     # noqa: E402
from downstairs import put, glow       # noqa: E402
from souk_rooms import room, kit       # noqa: E402

BASE = 57
SHELF = None


def shelves(p, xs, row=3):
    global SHELF
    SHELF = SHELF or LB.piece('bookshelves.png', 16, 0, 32, 32)
    for x in xs:
        p.obj('bookshelf', 'shelf', SHELF, x, BASE - SHELF.height + 3, solid=[(x // 16, row), ((x + 16) // 16, row)])


def chair():
    return LB.piece('chairs.png', 160, 48, 16, 16)


def welcome():
    p = room('library-welcome', 'The welcome reading room', 'غُرْفَةُ الْقِرَاءَةِ', 12, 9, 6, 'library-court', (21, 11))
    glow(p, 96, 40, 30, 50)
    shelves(p, (2, 34, 140, 172))
    put(p, 'joined-word board', 'board', kit(B.join_board()), 74, 18)
    put(p, 'lantern', 'light', K.lantern(0), 120, 30, frames=[K.lantern(1)[0]], fps=3)
    for x, y in ((24, 96), (120, 96)):
        tx, ty, timg, _ = put(p, 'reading table', 'table', K.low_table(), x, y, solid=[(x // 16 + i, 5) for i in range(3)])
        p.obj('book', 'paper', B.goods('books')[0], tx + 12, ty - 4, solid=None, depth=ty + timg.height + 1)
        p.obj('chair', 'chair', chair(), tx + 12, ty + 14, solid=None, depth=ty + timg.height + 8)
    p.look('bookshelf', [(0, 3), (1, 3), (2, 3), (3, 3), (8, 3), (9, 3), (10, 3), (11, 3)], word='raff', text='Shelf on shelf, up to the ceiling.')
    p.look('joined-word board', [(4, 3), (5, 3), (6, 3), (7, 3)], word=None, text='')
    p.look('reading table', [(1, 5), (2, 5), (3, 5), (7, 5), (8, 5), (9, 5)], word='tawila', text='A reading table with a book left open.')
    p.look('chair', [(1, 6), (7, 6)], word='kursi', text='A chair pulled up to the table.', walkable=True)
    p.look('room', [(5, 6), (6, 6)], word='ghurfa', text='The welcome reading room: quiet, cool and full of light.', walkable=True)
    p.person('leen-in', 'leenreader', 3, 6, 'up', 'Leen', when='sent_leen', note='reading, once shown here')
    return p


def bookstall():
    p = room('bookstall', "Basim's bookstall", 'كُتُبُ بَاسِم', 10, 8, 5, 'library-court', (3, 15))
    shelves(p, (2, 34, 106, 138))
    cx, cy, _, _ = put(p, 'counter', 'counter', K.bakery_counter(4), 48, 96, solid=[(3, 5), (4, 5), (5, 5), (6, 5)])
    big = Image.new('RGBA', (16, 10), (0, 0, 0, 0)); big.paste((150, 54, 46, 255), (0, 2, 16, 10)); big.paste((244, 236, 214, 255), (1, 3, 15, 4))
    small = Image.new('RGBA', (8, 6), (0, 0, 0, 0)); small.paste((52, 98, 150, 255), (0, 1, 8, 6))
    old = Image.new('RGBA', (12, 8), (0, 0, 0, 0)); old.paste((120, 96, 70, 255), (0, 1, 12, 8)); old.paste((90, 70, 50, 255), (0, 6, 12, 8))
    new = Image.new('RGBA', (12, 8), (0, 0, 0, 0)); new.paste((70, 150, 90, 255), (0, 1, 12, 8)); new.paste((214, 170, 60, 255), (5, 1, 7, 8))
    for name, im, dx in (('big book', big, 4), ('small book', small, 24), ('old copy', old, 36), ('new copy', new, 52)):
        p.obj(name, 'book', im, cx + dx, cy - im.height + 3, solid=None, depth=300)
    p.look('big book', [(3, 5)], word='kabir', text='A big book, so heavy Basim uses both hands.')
    p.look('small book', [(4, 5)], word='saghir', text='A small book that fits in a pocket.')
    p.look('old copy', [(5, 5)], word='qadim', text='An old copy, its cover soft with age.')
    p.look('new copy', [(6, 5)], word='jadid', text='A new copy, the ink still bright.')
    p.look('bookshelf', [(0, 3), (1, 3), (2, 3), (6, 3), (7, 3), (8, 3)], word='kitab', text='Books, and more books.')
    p.person('basim', 'basimbookseller', 5, 4, 'down', 'Basim', note='behind his counter',
             talk=['Big or small, old or new, every book here has been read at least once. Usually by me.'])
    return p


def tea_room():
    p = room('tea-room', "Rima's tea room", 'مَقْهَى رِيمَا', 10, 8, 5, 'library-court', (28, 25), shell='kitchen')
    put(p, 'shelf', 'shelf', K.wall_shelf(), 8, 26)
    put(p, 'water station', 'water', K.water_station(), 40, BASE, solid=[(2, 3), (3, 3)])
    put(p, 'lantern', 'light', K.lantern(0), 120, 30, frames=[K.lantern(1)[0]], fps=3)
    for x, y in ((20, 96), (104, 96)):
        tx, ty, timg, _ = put(p, 'tea table', 'table', K.low_table(), x, y, solid=[(x // 16 + i, 5) for i in range(3)])
        p.obj('tea', 'food', B.goods('tea')[0], tx + 13, ty - 3, solid=None, depth=ty + timg.height + 1)
    p.look('water station', [(2, 3), (3, 3)], word='maa', text='Water first, always, for anyone who comes in from the road.')
    p.look('tea table', [(1, 5), (2, 5), (3, 5), (6, 5), (7, 5), (8, 5)], word='shay', text='Glasses of mint tea, too hot to hold yet.')
    p.person('rima', 'rimahost', 6, 3, 'down', 'Rima', talk=['Sit, sit. Tea first, books after.'])
    p.person('ruba-in', 'rubavisitor', 4, 6, 'up', 'Ruba', when='sent_ruba', note='drinking tea, once shown here')
    return p


def courier():
    p = room('courier-desk', "Adil's courier desk", 'مَكْتَبُ الْبَرِيدِ', 10, 8, 5, 'library-court', (38, 15))
    shelves(p, (2,))
    put(p, 'shelf', 'shelf', K.goods_shelf(), 106, 44)
    tx, ty, timg, _ = put(p, 'writing desk', 'table', K.low_table(), 56, 96, solid=[(3, 5), (4, 5), (5, 5)])
    p.obj('letters', 'paper', B.goods('letters')[0], tx + 4, ty - 2, solid=None, depth=ty + timg.height + 1)
    pen = Image.new('RGBA', (10, 3), (0, 0, 0, 0)); pen.paste((60, 40, 40, 255), (0, 1, 9, 2)); pen.paste((214, 170, 60, 255), (8, 0, 10, 3))
    p.obj('pen', 'paper', pen, tx + 22, ty + 1, solid=None, depth=ty + timg.height + 1)
    p.obj('paper', 'paper', Image.new('RGBA', (9, 7), (244, 236, 214, 255)), tx + 30, ty + 1, solid=None, depth=ty + timg.height + 1)
    p.look('letters', [(3, 5)], word='risala', text='Letters waiting for the next caravan, each tied with string.')
    p.look('pen', [(4, 5)], word='qalam', text='A reed pen, freshly cut.')
    p.look('paper', [(5, 5)], word='waraqa', text='A clean sheet of paper.')
    p.look('writing', [(6, 3), (7, 3)], word='kitaba', text='Pages of careful writing pinned to the shelf to dry.')
    p.person('adil', 'adilcourier', 7, 5, 'left', 'Adil', talk=['A letter can cross three worlds before you finish your tea.'])
    p.person('mazin-in', 'mazinwriter', 2, 5, 'right', 'Mazin', when='sent_mazin', note='writing his letter, once shown here')
    return p


if __name__ == '__main__':
    for b in (welcome, bookstall, tea_room, courier):
        b().export()
        print('built', b.__name__)
