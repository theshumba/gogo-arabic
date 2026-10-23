"""The Archives: the sixth district of the Ancient Library (from Codex's Archives), and Ilyas's study.

Outside: the archive gate in a high wall, a quiet court with a cistern, the conservation workshop and
the scholar's study, and Ilyas the Library master scholar waiting on the steps.
Inside the archive hall: shelves of registers, boxes of documents, the conservation bench where a torn
document's date edge is restored, a table with two accounts of the same event, and seals and signatures.
Run: python3 scripts/revamp/places/archives.py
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
import exterior_kit as K                             # noqa: E402
import souk_kit as U                                 # noqa: E402
import library_kit as B                              # noqa: E402
import scholars_kit as Q                             # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 40, 28
INK = (44, 24, 21)


def rect_squares(x0, y0, x1, y1):
    return [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]


def blit(dst, img, x, y):
    sx, sy = max(0, -x), max(0, -y)
    ex, ey = min(img.width, dst.width - x), min(img.height, dst.height - y)
    if ex <= sx or ey <= sy:
        return
    dst.alpha_composite(img.crop((sx, sy, ex, ey)), (x + sx, y + sy))


def doc(color=(244, 236, 214), seal=None, torn=False):
    """A small document, 12x9, with an optional coloured seal and a torn corner."""
    im = Image.new('RGBA', (12, 9), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pts = [(0, 0), (11, 0), (11, 8), (0, 8)] if not torn else [(0, 0), (8, 0), (11, 3), (9, 5), (11, 8), (0, 8)]
    d.polygon(pts, fill=INK); d.polygon([(1, 1), (pts[1][0] - 1, 1), (10, 7), (1, 7)], fill=color)
    for y in (3, 5):
        d.line([(2, y), (7, y)], fill=(150, 130, 110))
    if seal:
        d.ellipse([7, 4, 10, 7], fill=seal)
    return im


def build():
    p = Place('archive-gate', 'The Archives', W, H, label_ar='دَارُ الْمَحْفُوظَاتِ')
    g = K.base_sand(W, H, seed=121)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)
    P(rect_squares(18, 19, 21, 27), 'path', 1, wobble=1.6, soften=3)
    p.ground = g
    K.paving(p.ground, rect_squares(9, 13, 30, 19), seed=71)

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

    building('the archive', B.great_library(11, 5, seed=41), 14, 4, 'archive-hall', (8, 9),
             look={'word': 'hifz', 'text': 'The Archives: every record of the Library world, kept safe for a thousand years.'})
    building('the conservation workshop', U.shop(5, 'teal', 'book', door_col=1, seed=81), 4, 7, look={'word': None, 'text': 'The conservation workshop, where old pages are mended.'})
    building("the scholar's study", Q.school(6, 2, seed=82), 29, 7, look={'word': None, 'text': "The scholar's study: four short records are pinned on its wall."})
    for x0, n in ((0, 14), (25, 15)):
        stand('wall', 'wall', K.low_wall_run(n, x0 + 11, specials={}), x0 * SQ, 2 * SQ, solid=[(x0 + i, 2) for i in range(n)], shadow=False)
    stand('cistern', 'well', K.well(), 11 * SQ, 18 * SQ - 40, solid=[(11, 16), (12, 16), (11, 17), (12, 17)])
    for c in (10, 29):
        stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 13 * SQ - 15, solid=[(c, 13)])
    for c, r in ((24, 18), (27, 18)):
        stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    for i, (c, r) in enumerate(((6, 13), (7, 13), (33, 13))):
        stand('box of documents', 'crate', K.crate(i % 2), c * SQ + 1, r * SQ - 1, solid=[(c, r)],
              look={'word': 'sunduq', 'text': 'A sealed box of documents, waiting to be catalogued.'} if i == 0 else None)
    palms = [(1, 14), (1, 26), (14, 26), (25, 26), (38, 26), (38, 14), (3, 22), (36, 22)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    for c in (18, 19, 20, 21):
        p.door((c, H - 1), 'observatory-court', (c, 26), 'down', kind='path')
    p.start(19, H - 2, 'up')
    # north through the archive court to the Desert Marketplace, once Ilyas's challenge is passed
    for c in (18, 19, 20, 21):
        p.door((c, 0), 'market-arrival', (c, 1), 'down', kind='path', when='libraryMasterPassed')
    p.background(outdoor=True)
    p.person('latif', 'latifkeeper', 21, 14, 'down', 'Latif', note='the archive keeper; gives the trial')
    p.person('ilyas', 'ilyasscholar', 17, 13, 'down', 'Ilyas', note='the Library master scholar, on the archive steps')
    p.person('abir', 'abirconservator', 6, 15, 'up', 'Abir', talk=['A torn page is not lost. It is only waiting for a careful hand.'])
    p.person('farah', 'faraharchivist', 32, 15, 'up', 'Farah', talk=['Yesterday, today, before, after. Every record needs its day.'])
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    return p


def hall():
    import interior_kit as IK
    import build as LB
    from downstairs import put, glow
    from souk_rooms import room
    p = room('archive-hall', 'The archive hall', 'قَاعَةُ الْمَحْفُوظَاتِ', 16, 10, 8, 'archive-gate', (19, 12))
    for gx in (60, 200):
        glow(p, gx, 50, 34, 50)
    shelf = LB.piece('bookshelves.png', 16, 0, 32, 32)
    for x in (2, 34, 66, 160, 192, 224):
        p.obj('registers', 'shelf', shelf, x, 57 - shelf.height + 3, solid=[(x // 16, 3), (x // 16 + 1, 3)])
    for i, (c, r) in enumerate(((7, 3), (8, 3))):
        put(p, 'box', 'crate', IK.crate('dates'), c * SQ, 57, solid=[(c, r)])
    # the conservation bench, the two accounts, seals, the four short records
    for name, x in (('conservation bench', 24), ('accounts table', 104), ('seal table', 184)):
        tx, ty, timg, _ = put(p, name, 'table', IK.low_table(), x, 112, solid=[(x // 16 + i, 7) for i in range(3)])
        items = {'conservation bench': [doc(torn=True), doc((236, 220, 180))], 'accounts table': [doc(), doc((236, 226, 200))],
                 'seal table': [doc(seal=(52, 102, 186)), doc(seal=(196, 58, 50))]}[name]
        for k, it in enumerate(items):
            p.obj(name + ' item', 'paper', it, tx + 6 + k * 16, ty + 1, solid=None, depth=ty + timg.height + 1)
    p.look('registers', [(0, 3), (1, 3), (2, 3), (3, 3), (4, 3), (10, 3), (11, 3), (12, 3), (13, 3), (14, 3), (15, 3)], word='sijill', text='Registers: every arrival, every book, every year, in order.')
    p.look('boxes', [(7, 3), (8, 3)], word='wathiqa', text='Boxes of documents, each tied with a ribbon.')
    p.look('conservation bench', [(1, 7), (2, 7), (3, 7)], word=None, text='')
    p.look('accounts table', [(6, 7), (7, 7), (8, 7)], word=None, text='')
    p.look('seal table', [(11, 7), (12, 7), (13, 7)], word=None, text='')
    p.look('short records', [(5, 3), (6, 3)], word=None, text='')
    p.person('latif-in', 'latifkeeper', 9, 5, 'down', 'Latif', note='in the hall')
    return p


if __name__ == '__main__':
    print(build().export('amal', moments=[('gate', 'the archive and its court', (19, 12), ('amal', 19, 18, 'up'))]))
    print(hall().export())
