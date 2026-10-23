"""The Scholars' Quarter: the fifth district of the Oasis (from the approved Opus still).

Centrepiece: the white-domed mosque and its minaret at the head of a paved courtyard with a washing
fountain. The kuttab (the letter school) stands on the left, Ibrahim's library on the right, Ibrahim's
small house beside it, and a garden of trimmed beds and palms to the south where a gazelle grazes.
The road from the Souk comes in at the bottom.
Run: python3 scripts/revamp/places/scholars_quarter.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import scholars_kit as Q                             # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 48, 36
COURT = (15, 13, 32, 20)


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
    p = Place('scholars', "The Scholars' Quarter", W, H, label_ar='حَيُّ الْعُلَمَاءِ')
    g = K.base_sand(W, H, seed=61)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)
    P(ellipse_squares(24, 17, 18, 10), 'sand_light', 1)
    P(rect_squares(22, 22, 25, 35), 'path', 2, wobble=1.6, soften=3)
    P(rect_squares(4, 24, 20, 33) + rect_squares(28, 24, 44, 33), 'grass', 3, wobble=4.0, soften=8)
    p.ground = g
    K.paving(p.ground, rect_squares(*COURT[:2], *COURT[2:]), seed=21)
    K.footprints(g, 23 * SQ + 4, 35 * SQ, steps=8, direction='up', seed=60)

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

    # the mosque and minaret at the head of the courtyard
    building('the mosque', Q.mosque(), 20, 6, look={'word': 'masjid', 'text': 'The mosque. Its white dome catches the light before anything else in the Oasis.'})
    stand('minaret', 'building', Q.minaret(), 28 * SQ, 5 * SQ, solid=[(28, 12), (29, 12)],
          look={'word': 'masjid', 'squares': [(28, 12), (29, 12)], 'text': 'The minaret, taller than any palm.'})
    # the school on the left, the library on the right, Ibrahim's house beside it
    building('the kuttab', Q.school(6, 2), 6, 8, 'kuttab', (5, 6), look={'word': 'madrasa', 'text': 'The kuttab, the letter school. You can hear children reciting the alphabet.'})
    building("Ibrahim's library", Q.library(7, 3), 34, 6, 'library', (6, 7), look={'word': 'maktaba', 'text': "Ibrahim's library. More books than there are people in the Oasis."})
    building("Ibrahim's house", K.home_small(), 42, 9, look={'word': 'bayt', 'text': "Ibrahim's house, small and quiet, right next to his books."})
    # the quarter's back wall and the houses behind the school and library
    for x0, n in ((0, 48),):
        stand('wall', 'wall', K.low_wall_run(n, 3, specials={6: 'spout', 30: 'spout'}), 0, 0, solid=[(i, 0) for i in range(n)], shadow=False)
    for col, row, big in ((1, 1, True), (8, 2, False), (13, 1, False), (37, 1, False), (43, 1, True)):
        building('house', K.home_big() if big else K.home_small(), col, row,
                 look={'word': 'bayt', 'text': "A scholar's house, its shutters half closed against the sun."})
    # the courtyard: fountain, lanterns, reading stands, planters
    fr = [Q.wash_fountain(f)[0] for f in range(3)]
    stand('fountain', 'fountain', (fr[0], {'anchor': 33}), 22 * SQ, 15 * SQ, solid=[(22, 16), (23, 16), (24, 16)], frames=fr[1:], fps=4,
          look={'word': 'maa', 'text': 'The washing fountain. Its water is always cool.'})
    p.sound('water', (23, 16), radius=8, volume=0.6)
    for c in (17, 30):
        stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 15 * SQ - 15, solid=[(c, 15)])
    for c, r in ((15, 13), (32, 13), (15, 20), (32, 20)):
        stand('planter', 'plant', K.bush(c % 3), c * SQ, r * SQ, solid=[(c, r)])
    stand('water jar', 'jar', K.jar(0), 26 * SQ + 2, 13 * SQ - 1, solid=[(26, 13)])
    for c, r in ((16, 18), (31, 18)):
        stand('reading stand', 'stand', Q.reading_stand(), c * SQ + 1, r * SQ + 2, solid=[(c, r)],
              look={'word': 'kitab', 'text': 'A book open on a folding stand, left for anyone who wants to read.'})
    stand('bench', 'seat', K.bench(), 18 * SQ, 20 * SQ - 2, solid=[(18, 20), (19, 20)])
    stand('bench', 'seat', K.bench(), 28 * SQ, 20 * SQ - 2, solid=[(28, 20), (29, 20)])
    # the garden: hedged beds, palms, a gazelle grazing
    for bx, by in ((5, 26), (10, 26), (5, 30), (10, 30), (30, 26), (35, 26), (30, 30), (35, 30)):
        stand('garden bed', 'garden', Q.hedge(3), bx * SQ, by * SQ - 6, solid=[(bx, by), (bx + 1, by), (bx + 2, by)])
    gz = Q.gazelle(0)
    stand('gazelle', 'animal', gz, 15 * SQ, 28 * SQ - 4, solid=[(15, 28)], frames=[Q.gazelle(1)[0]], fps=1,
          look={'word': 'ghazal', 'text': 'A gazelle from the dunes, nibbling the garden. Everyone pretends not to notice so it stays.'})
    palms = [(1, 9), (2, 15), (1, 21), (3, 34), (14, 34), (33, 34), (45, 34), (46, 27), (46, 20), (19, 28), (41, 30), (19, 4), (33, 4),
             (5, 12), (46, 14), (27, 3)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    for c, r, v in ((4, 22, 1), (43, 22, 0), (12, 22, 2), (36, 22, 1)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])
    # the way back to the Souk
    for c in (22, 23, 24, 25):
        p.door((c, H - 1), 'souk', (58, 15), 'left', kind='path')
    p.start(23, H - 2, 'up')
    p.background(outdoor=True)
    p.person('ibrahim', 'ibrahim', 39, 13, 'left', 'Ibrahim', note='the librarian, beside his door; gives the trial')
    p.person('samira', 'samira', 10, 13, 'down', 'Samira', note='the teacher, outside the kuttab')
    p.person('pupil1', 'salimlearner', 11, 15, 'up', 'Salim', wander=[9, 14, 13, 16], talk=['Alif, ba, ta, tha... I always forget what comes after tha.'])
    p.person('pupil2', 'wafalearner', 8, 15, 'up', 'Wafa', talk=['Teacher Samira says my letters are the neatest in the class.'])
    p.person('reader', 'leenreader', 30, 18, 'up', 'Leen', talk=['I come here every afternoon to read where it is quiet.'])
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    p.look('shade', [(21, 21), (26, 21)], word='zill', text='Cool shade from the mosque wall, even at noon.', walkable=True)
    p.look('the road', [(22, 33), (25, 33)], word='tariq', text='The road back down to the Souk.', walkable=True)
    return p


if __name__ == '__main__':
    pl = build()
    print('wrote', pl.export('amal', moments=[('courtyard', 'the mosque and courtyard', (23, 15), ('amal', 23, 19, 'up'))]))
