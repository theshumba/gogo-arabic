"""The Ancient Library entrance court: the first district of the second world.

Centrepiece: the great library front with its columns and tall arched door, at the head of a paved
court with a reading tree and benches. Basim's bookstall stands on the west, Rima's tea room in the
middle of the south side and Adil's courier desk on the east. Huda welcomes arrivals at a desk in the
court. Three visitors wait to be shown to the right rooms. The road from the Oasis stones comes in at
the bottom; the western road to the binders' yard opens after Huda's trial.
Run: python3 scripts/revamp/places/library_court.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import souk_kit as U                                 # noqa: E402
import library_kit as B                              # noqa: E402
import scholars_kit as Q                             # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 44, 30
COURT = (10, 11, 33, 19)


def ellipse_squares(cx, cy, rx, ry):
    return [(x, y) for x in range(W) for y in range(H) if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0]


def rect_squares(x0, y0, x1, y1):
    return [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]


def blit(dst, img, x, y):
    sx, sy = max(0, -x), max(0, -y)
    ex, ey = min(img.width, dst.width - x), min(img.height, dst.height - y)
    if ex <= sx or ey <= sy:
        return
    dst.alpha_composite(img.crop((sx, sy, ex, ey)), (x + sx, y + sy))


def build():
    p = Place('library-court', 'The Ancient Library', W, H, label_ar='الْمَكْتَبَةُ الْقَدِيمَةُ')
    g = K.base_sand(W, H, seed=81)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)
    P(ellipse_squares(22, 16, 18, 10), 'sand_light', 1)
    P(rect_squares(20, 19, 23, 29), 'path', 2, wobble=1.6, soften=3)
    P(rect_squares(0, 13, 9, 15) + rect_squares(34, 13, 43, 15), 'path', 3, wobble=1.6, soften=3)
    P(rect_squares(2, 21, 12, 27) + rect_squares(33, 26, 42, 28), 'grass', 4, wobble=4.0, soften=8)
    p.ground = g
    K.paving(p.ground, rect_squares(*COURT[:2], *COURT[2:]), seed=31)
    K.footprints(g, 21 * SQ + 4, 29 * SQ, steps=8, direction='up', seed=80)

    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, frames=None, fps=6, depth=None, **skw):
        img, m = piece
        if shadow:
            if kind == 'building':
                skw = dict(dict(reach=0.5, drop=0.2, alpha=108), **skw)
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=m.get('notes', ''), frames=frames, fps=fps, depth=depth)

    def building(name, piece, col, row, to=None, at=None, look=None):
        img, m = piece
        stand(name, 'building', piece, col * SQ, row * SQ, solid=[(col + a, row + b) for a, b in m['solid']], look=look)
        if to:
            dx, dy = m['door']
            p.door((col + dx, row + dy), to, at, 'up')

    # the library at the head of the court, reading halls and scholars' houses either side
    building('the Ancient Library', B.great_library(11, 5), 16, 2, 'library-welcome', (6, 7),
             look={'word': 'maktaba', 'text': 'The Ancient Library. It holds more books than anyone has ever counted.'})
    hall = {'word': 'ghurfa', 'text': 'A reading hall. Every room in it is full of desks and lamps.'}
    building('reading hall', Q.library(7, 3, seed=21), 8, 3, look=hall)
    building('reading hall', Q.library(6, 2, seed=22), 28, 3, look=hall)
    building('house', K.home_small(), 3, 5, look={'word': 'bayt', 'text': "A copyist's house, its windows open to catch the light."})
    building('house', K.home_big(), 35, 4, look={'word': 'bayt', 'text': "A scholar's house with a reading room on the roof."})
    building('house', K.home_small(), 40, 6, look={'word': 'bayt', 'text': 'A small house squeezed in beside the scholars.'})
    # shops close round the court
    building("Basim's bookstall", U.shop(5, 'red', 'book', door_col=1, seed=12), 2, 10, 'bookstall', (5, 6),
             look={'word': 'kitab', 'text': "Basim's bookstall: big books, small books, new and very old."})
    building("Adil's courier desk", U.shop(5, 'gold', 'letter', door_col=1, seed=14), 37, 10, 'courier-desk', (5, 6),
             look={'word': 'risala', 'text': "Adil's courier desk, where letters come and go from every world."})
    building("Rima's tea room", U.shop(5, 'teal', 'tea', door_col=2, seed=13), 26, 20, 'tea-room', (5, 6),
             look={'word': 'shay', 'text': "Rima's tea room. The smell of mint drifts out of the door."})
    # the court: a reading tree, benches, lanterns, Huda's welcome desk, a cart of books
    ac = K.acacia()
    stand('reading tree', 'tree', ac, 18 * SQ, 16 * SQ - 48, solid=[(20, 15)])
    for c, r in ((12, 18), (15, 18), (27, 18), (30, 18)):
        stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)],
              look={'word': 'kursi', 'text': 'A stone seat in the shade, worn smooth by readers.'} if c == 12 else None)
    for c in (11, 32):
        stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 12 * SQ - 15, solid=[(c, 12)])
    stand('welcome desk', 'table', K.bench(), 24 * SQ, 13 * SQ - 2, solid=[(24, 13), (25, 13)],
          look={'word': 'tawila', 'text': "Huda's welcome desk, with the arrivals book open on it."})
    p.obj('arrivals book', 'paper', B.goods('books')[0], 24 * SQ + 9, 13 * SQ - 4, solid=None, depth=14 * SQ)
    for c, r in ((13, 12), (30, 12)):
        stand('reading stand', 'stand', Q.reading_stand(), c * SQ + 1, r * SQ + 2, solid=[(c, r)],
              look={'word': 'qiraa', 'text': 'A book open on a stand. Reading is free in the court.'})
    stand('cart of books', 'cart', K.cart(False), 6 * SQ, 16 * SQ, solid=[(x, y) for x in range(6, 9) for y in (16, 17)],
          look={'word': 'kitab', 'text': 'A cart heaped with books, waiting to be shelved.'})
    for k in range(3):
        p.obj('books', 'goods', B.goods('books')[0], 6 * SQ + 6 + k * 12, 16 * SQ + 6, solid=None, depth=18 * SQ)
    for i, (c, r) in enumerate(((35, 17), (36, 17), (35, 16))):
        stand('crate of books', 'crate', K.crate(i % 2), c * SQ + 1, r * SQ - 1, solid=[(c, r)])
    # gardens and palms
    for bx, by in ((3, 23), (8, 23)):
        stand('garden bed', 'garden', Q.hedge(3), bx * SQ, by * SQ - 6, solid=[(bx, by), (bx + 1, by), (bx + 2, by)])
    palms = [(1, 3), (1, 18), (1, 28), (12, 28), (17, 25), (33, 24), (42, 18), (42, 28), (14, 2), (27, 2), (6, 27), (38, 24)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    for c, r, v in ((14, 22, 1), (25, 26, 0), (35, 21, 2), (10, 26, 1)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])
    # ways in and out
    for c in (20, 21, 22, 23):
        p.door((c, H - 1), 'caravan-road', (c + 3, 1), 'down', kind='path')
    for r in (13, 14, 15):
        p.door((0, r), 'binders-yard', (42, r - 1), 'left', kind='path', when='libraryEntrancePassed')
    p.start(21, H - 2, 'up')
    p.background(outdoor=True)
    p.person('huda', 'hudaregistrar', 25, 14, 'up', 'Huda', note='the registrar at the welcome desk; gives the trial')
    p.person('leen', 'leenreader', 18, 20, 'up', 'Leen', note='a visitor who wants a quiet place to read', when='!sent_leen')
    p.person('ruba', 'rubavisitor', 25, 20, 'up', 'Ruba', note='a visitor who is thirsty after the road', when='!sent_ruba')
    p.person('mazin', 'mazinwriter', 14, 14, 'right', 'Mazin', note='a visitor with a letter to send', when='!sent_mazin')
    p.person('reader1', 'saharreader', 13, 17, 'down', 'Sahar', talk=['I have read here every day for forty years and not reached the end of one shelf.'])
    p.person('reader2', 'amirreader', 31, 17, 'down', 'Amir', talk=['Shh. I am at the best part.'])
    p.person('copyist', 'hanacopyist', 33, 14, 'left', 'Hana', wander=[31, 13, 34, 15], talk=['I copy books by hand. One page a day, if the light is good.'])
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    p.look('the door', [(21, 10)], word='bab', text='The library door, taller than three people.', walkable=False)
    return p


if __name__ == '__main__':
    pl = build()
    print('wrote', pl.export('amal', moments=[('court', 'the library front and the court', (21, 13), ('amal', 21, 17, 'up'))]))
