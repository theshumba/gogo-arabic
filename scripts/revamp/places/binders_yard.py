"""The binders' yard: the second district of the Ancient Library (from Codex's Binders' Lane).

A working lane west of the library. Along the north side: Nasma's paper store, Farid's binding
workshop and Muna's drying room, with Salwa's house at the end. In the yard to the south: rows of
racks with sheets drying in the sun, Rafiq's table beside the great book press, stacked leather and
pots of glue, and a flag over the yard gate. The road from the library court comes in from the east;
the way on to the Catalogue hall opens after Farid's trial.
Run: python3 scripts/revamp/places/binders_yard.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import souk_kit as U                                 # noqa: E402
import library_kit as B                              # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 44, 30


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
    p = Place('binders-yard', "The binders' yard", W, H, label_ar='سَاحَةُ الْمُجَلِّدِينَ')
    g = K.base_sand(W, H, seed=91)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)
    P(rect_squares(0, 12, 43, 14), 'path', 1, wobble=1.6, soften=3)
    P(rect_squares(4, 16, 38, 26), 'earth', 2, wobble=3.0)
    P(ellipse_squares(22, 8, 18, 5), 'sand_light', 3)
    p.ground = g
    K.paving(p.ground, rect_squares(17, 17, 25, 21), seed=41)
    K.footprints(g, 43 * SQ, 13 * SQ + 4, steps=10, direction='left', seed=90)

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

    # the workshops along the north of the lane
    building("Nasma's paper store", U.shop(5, 'gold', 'letter', door_col=1, seed=31), 3, 6, 'paper-store', (5, 6),
             look={'word': 'safha', 'text': "Nasma's paper store. Pages are stacked to the ceiling inside."})
    building("Farid's binding workshop", U.shop(6, 'red', 'book', door_col=2, seed=32), 12, 6, 'binding-workshop', (5, 6),
             look={'word': 'tajlid', 'text': "Farid's binding workshop: where loose pages become books."})
    building("Muna's drying room", U.shop(5, 'teal', 'spice', door_col=1, seed=33), 22, 6, 'drying-room', (5, 6),
             look={'word': None, 'text': "Muna's drying room. Warm air comes out of the door."})
    building("Salwa's house", K.home_big(), 30, 5, look={'word': 'bayt', 'text': "Salwa's house. She writes at her table by the window."})
    building('house', K.home_small(), 37, 6, look={'word': 'bayt', 'text': "A bookbinder's house."})
    # the back wall and the houses behind the workshops
    stand('wall', 'wall', K.low_wall_run(44, 5, specials={10: 'spout', 30: 'spout'}), 0, 0, solid=[(i, 0) for i in range(44)], shadow=False)
    for col, big in ((2, False), (8, True), (19, False), (24, False)):
        building('house', K.home_big() if big else K.home_small(), col, 1, look={'word': 'bayt', 'text': "A binder's house behind the workshops."})
    for c in (9, 20, 29):
        stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 11 * SQ - 15, solid=[(c, 11)])

    # the yard: rows of drying racks, the press, Rafiq's table, leather and glue, the flag
    for i, (rx, ry) in enumerate(((5, 17), (9, 17), (5, 21), (9, 21), (29, 17), (33, 17), (29, 21), (33, 21), (13, 21))):
        fr = [B.drying_rack(f)[0] for f in range(2)]
        stand('drying rack', 'rack', (fr[0], {'anchor': 29}), rx * SQ, ry * SQ - 14, solid=[(rx, ry), (rx + 2, ry)], frames=fr[1:], fps=1)
    p.look('rows of racks', [(6, 17), (10, 17), (6, 21), (10, 21), (30, 17), (34, 17), (30, 21)], word='saff',
           text='Rows of racks, sheet after sheet drying in the sun.')
    stand('book press', 'press', B.book_press(), 19 * SQ, 19 * SQ - 18, solid=[(19, 18), (20, 18)],
          look={'word': 'mikbas', 'text': 'The great book press. Books come out of it flat as stone.'})
    stand("Rafiq's table", 'table', K.bench(), 22 * SQ, 19 * SQ - 2, solid=[(22, 19), (23, 19)],
          look={'word': 'tawila', 'text': "Rafiq's yard table, with his practice book lying open on it."})
    p.obj('practice book', 'book', B.goods('books')[0], 22 * SQ + 9, 19 * SQ - 4, solid=None, depth=20 * SQ)
    stand('leather', 'leather', B.leather_stack(), 15 * SQ + 1, 18 * SQ + 2, solid=[(15, 18)],
          look={'word': 'jild', 'text': 'Hides for book covers, soft and smelling of the tannery.'})
    stand('glue pot', 'glue', B.glue_pot(), 26 * SQ + 3, 18 * SQ + 2, solid=[(26, 18)],
          look={'word': 'samgh', 'text': 'A pot of glue with its brush standing in it.'})
    fl = [B.flag_pole(f)[0] for f in range(2)]
    stand('flag', 'flag', (fl[0], {'anchor': 40}), 21 * SQ, 16 * SQ - 40 + 16, solid=[(21, 15)], frames=fl[1:], fps=2,
          look={'word': 'alam', 'text': "The binders' flag, green as a new leaf."})
    for i, (cx, cy) in enumerate(((14, 23), (15, 23), (27, 23))):
        stand('crate of books', 'crate', K.crate(i % 2), cx * SQ + 1, cy * SQ - 1, solid=[(cx, cy)])
    stand('cart', 'cart', K.cart(False), 34 * SQ, 24 * SQ, solid=[(x, y) for x in range(34, 37) for y in (24, 25)])

    # edges
    palms = [(1, 17), (1, 27), (10, 28), (20, 28), (30, 28), (42, 27), (42, 19)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    for c, r, v in ((3, 25, 1), (39, 23, 0), (17, 26, 2), (25, 26, 1)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])

    for r in (12, 13, 14):
        p.door((W - 1, r), 'library-court', (1, r + 1), 'right', kind='path')
        p.door((0, r), 'catalogue-hall', (20, 26), 'up', kind='path', when='bindersPassed')
    p.start(W - 2, 13, 'left')
    p.background(outdoor=True)
    p.person('rafiq', 'rafiqapprentice', 23, 20, 'up', 'Rafiq', note='the apprentice at his yard table')
    p.person('farid', 'faridbinder', 16, 12, 'down', 'Farid', note='the binder, outside his workshop; gives the trial')
    p.person('salwa', 'salwabinder', 31, 12, 'down', 'Salwa', talk=['A book is only as good as its binding. Ask any binder.'])
    p.person('worker', 'munadryer', 8, 19, 'right', 'Muna', wander=[7, 19, 12, 20], note='turning the drying sheets',
             talk=['Turn them every hour, or they curl like leaves.'])
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    return p


if __name__ == '__main__':
    pl = build()
    print('wrote', pl.export('amal', moments=[('yard', 'the press and the drying racks', (20, 18), ('amal', 21, 21, 'up'))]))
