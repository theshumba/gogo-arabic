"""The Script School: the fourth district of the Ancient Library (from Codex's Script School).

A walled school court beyond the Catalogue hall: the long school house with its classroom, Najwa's
letter workshop, Yusra's vowel room, Tasnim's house, a practice garden with chalk boards on easels and
benches under a reading tree, and children practising their letters outside.
Run: python3 scripts/revamp/places/script_court.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import souk_kit as U                                 # noqa: E402
import scholars_kit as Q                             # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 40, 28
INK = (44, 24, 21)


def easel(clean=True):
    """A chalk board on an easel, 18x26: dark slate with chalk marks (or smudged), wooden legs."""
    im = Image.new('RGBA', (18, 26), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.line([(3, 25), (8, 2)], fill=INK); d.line([(14, 25), (9, 2)], fill=INK); d.line([(9, 25), (9, 14)], fill=INK)
    d.rectangle([1, 3, 16, 15], fill=INK); d.rectangle([2, 4, 15, 14], fill=(150, 104, 64)); d.rectangle([3, 5, 14, 13], fill=(52, 68, 64))
    if clean:
        for y in (7, 10):
            d.line([(5, y), (12, y)], fill=(220, 226, 216)); d.point([(7, y + 2)], fill=(220, 226, 216))
    else:
        for x in range(4, 14, 2):
            d.point([(x, 6 + x % 5), (x + 1, 9 + x % 3)], fill=(150, 160, 150))
    return im, {'name': 'easel', 'anchor': 26, 'notes': 'Chalk board on an easel.'}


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
    p = Place('script-court', 'The Script School', W, H, label_ar='مَدْرَسَةُ الْخَطِّ')
    g = K.base_sand(W, H, seed=101)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)
    P(rect_squares(18, 0, 21, 27), 'path', 1, wobble=1.6, soften=3)
    P(rect_squares(3, 15, 15, 25) + rect_squares(24, 15, 36, 25), 'grass', 2, wobble=4.0, soften=8)
    p.ground = g
    K.paving(p.ground, rect_squares(8, 10, 31, 13), seed=51)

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

    stand('wall', 'wall', K.low_wall_run(18, 7, specials={6: 'spout'}), 0, 0, solid=[(i, 0) for i in range(18)], shadow=False)
    stand('wall', 'wall', K.low_wall_run(18, 8, specials={10: 'spout'}), 22 * SQ, 0, solid=[(22 + i, 0) for i in range(18)], shadow=False)
    building('the school house', Q.school(8, 3, seed=61), 6, 4, 'script-class', (5, 6),
             look={'word': 'dars', 'text': 'The school house. A lesson is going on: you can hear twenty voices reading together.'})
    building("Najwa's letter workshop", U.shop(5, 'plum', 'letter', door_col=1, seed=62), 23, 4, 'letter-workshop', (5, 6),
             look={'word': 'satr', 'text': 'The letter workshop, where every line of writing is checked twice.'})
    building("Yusra's vowel room", U.shop(4, 'teal', 'book', door_col=0, seed=63), 29, 4, 'vowel-room', (2, 6),
             look={'word': 'nuqta', 'text': 'The vowel room. Inside, every dot and mark on a word is studied.'})
    building("Tasnim's house", K.home_small(), 34, 4, look={'word': 'bayt', 'text': "Tasnim's house, right beside the school."})
    building('house', K.home_small(), 1, 5, look={'word': 'bayt', 'text': "A teacher's house."})
    for c in (8, 31):
        stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 10 * SQ - 15, solid=[(c, 10)])
    stand('lesson board', 'board', easel(True), 16 * SQ, 11 * SQ - 10, solid=[(16, 10)],
          look={'word': 'lawha', 'text': "Tasnim's lesson board, out in the court for everyone to see."})
    # the practice gardens: easels, benches, a reading tree, chalk and a dirty board waiting to be cleaned
    for i, (c, r, clean) in enumerate(((5, 17, True), (9, 17, False), (26, 17, True), (30, 17, True))):
        stand('practice board', 'board', easel(clean), c * SQ, r * SQ - 10, solid=[(c, r)],
              look={'word': 'nazif' if clean else 'wasikh', 'text': 'A clean board, ready for practice.' if clean else 'A dirty board, smudged with old chalk.'})
    stand('reading tree', 'tree', K.acacia(), 7 * SQ, 23 * SQ - 48, solid=[(9, 22)])
    stand('reading tree', 'tree', K.acacia(), 28 * SQ, 23 * SQ - 48, solid=[(30, 22)])
    for c, r in ((4, 21), (12, 21), (25, 21), (33, 21)):
        stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    chalk = Image.new('RGBA', (9, 4), (0, 0, 0, 0)); d = ImageDraw.Draw(chalk)
    for x in (0, 3, 6):
        d.rectangle([x, 1, x + 2, 3], fill=(244, 240, 230))
    p.obj('chalk', 'goods', chalk, 13 * SQ + 4, 17 * SQ + 6, solid=None, flat=True)
    p.look('chalk', [(13, 17)], word='tabashir', text='Sticks of chalk, left on a stone for anyone to use.', walkable=True)
    p.obj('eraser', 'goods', Image.new('RGBA', (7, 4), (196, 160, 110, 255)), 11 * SQ + 4, 17 * SQ + 7, solid=None, flat=True)
    p.look('eraser', [(11, 17)], word='mimha', text='A felt eraser, grey with chalk dust.', walkable=True)
    palms = [(1, 12), (1, 26), (14, 26), (25, 26), (38, 26), (38, 12), (16, 3), (23, 2)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    for c in (18, 19, 20, 21):
        p.door((c, 0), 'catalogue-hall', (33, 22), 'up', kind='path')
    for c in (18, 19, 20, 21):
        p.door((c, H - 1), 'observatory-court', (c, 1), 'down', kind='path', when='scriptPassed')
    p.start(19, 1, 'down')
    p.background(outdoor=True)
    p.person('tasnim', 'tasnimteacher', 17, 12, 'left', 'Tasnim', note='the teacher by the lesson board; gives the trial')
    p.person('najwa', 'najwawriter', 25, 10, 'down', 'Najwa', note='outside the letter workshop')
    p.person('yusra', 'yusravowels', 30, 10, 'down', 'Yusra', note='outside the vowel room')
    p.person('salim', 'salimlearner', 6, 19, 'up', 'Salim', note='a learner who needs a note')
    p.person('wafa', 'wafalearner', 27, 19, 'up', 'Wafa', note='a learner who needs a note')
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    return p


if __name__ == '__main__':
    pl = build()
    print('wrote', pl.export('amal', moments=[('court', 'the school court and the lesson board', (19, 11), ('amal', 19, 14, 'up'))]))
