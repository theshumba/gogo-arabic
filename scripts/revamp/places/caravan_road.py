"""The Caravan Road: the sixth and last district of the Oasis (from Codex's Caravan Road).

Open dunes beyond the Souk. Captain Rashid's camp sits in the middle round a compass rose set in the
ground, with his route board and his tent. To the north the standing stones mark the border of the
next world, and Nabil the Oasis master scholar waits at a desk beside them. Safiya's tent shelters
travellers on the west, Suhayb keeps the eastern stop with coils of rope, Amina tends the camel pens
and a horse in the south-east, and the old fort's ruins lie in the south-west with a way down into
its cellar.
Run: python3 scripts/revamp/places/caravan_road.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import road_kit as R                                 # noqa: E402
import caravan_kit as C                              # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 48, 32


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
    p = Place('caravan-road', 'The Caravan Road', W, H, label_ar='طَرِيقُ الْقَوَافِلِ')
    g = K.base_sand(W, H, seed=71)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)

    # ------------------------------------------------------------------ dunes: lit crests and shaded lee sides, framing the edges
    for i, (cx, cy, rx, ry) in enumerate(((11, 3, 6, 2), (40, 3, 7, 2), (4, 9, 3, 2), (44, 9, 3.5, 2), (14, 30, 6, 1.6), (24, 30, 4, 1.4),
                                          (45, 20, 2.5, 3), (2, 21, 2, 2.4))):
        P(ellipse_squares(cx, cy, rx, ry), 'sand_light', 10 + i)
        P(ellipse_squares(cx + rx * 0.3, cy + ry * 0.6, rx * 0.75, ry * 0.5), 'sand_deep', 20 + i)
    # roads: in from the Souk at the top left, through the camp, north to the stones, out east and west
    P(rect_squares(3, 0, 5, 13) + rect_squares(3, 12, 22, 13), 'path', 1, wobble=1.6, soften=3)
    P(rect_squares(23, 0, 26, 21), 'path', 2, wobble=1.6, soften=3)
    P(rect_squares(6, 18, 42, 19), 'path', 3, wobble=1.6, soften=3)
    P(ellipse_squares(24.5, 15.5, 6, 4), 'earth', 4)
    p.ground = g
    R.cart_tracks(g, 24 * SQ + 2, 0, 21 * SQ, seed=7)
    for sx, sy, w in ((14, 24, 20), (36, 27, 18), (16, 6, 16), (40, 12, 14)):
        K.sand_drift(g, sx * SQ + 2, sy * SQ + 9, w, seed=sx)
    K.pebbles(g, rect_squares(19, 12, 30, 20), seed=9, n=10)
    for i, (sx, sy) in enumerate(((9, 10), (32, 9), (38, 26), (17, 27), (45, 15), (6, 24))):
        t, _ = K.grass_tuft(i % 3)
        g.alpha_composite(t, (sx * SQ + 3, sy * SQ + 5))
    rose = C.compass_rose(48)
    p.paint(rose[0], 23 * SQ, 14 * SQ, 'compass rose', 'ground detail', 'north in red')

    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, frames=None, fps=6, depth=None, **skw):
        img, m = piece
        if shadow:
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=m.get('notes', ''), frames=frames, fps=fps, depth=depth)

    def structure(name, piece, col, row, to=None, at=None, look=None):
        img, m = piece
        stand(name, 'building', piece, col * SQ, row * SQ, solid=[(col + a, row + b) for a, b in m['solid']], look=look)
        if to:
            dx, dy = m['door']
            p.door((col + dx, row + dy), to, at, 'up')

    # ------------------------------------------------------------------ the camp: tents, fire, well, route board, compass
    structure("Rashid's tent", C.tent(5, 2), 16, 9, look={'word': 'khayma', 'text': "Captain Rashid's tent, its walls woven in red and cream."})
    structure('a caravan tent', C.tent(4, 1), 29, 9, look={'word': 'musafir', 'text': 'A caravan tent. A traveller inside is snoring.'})
    stand('route board', 'board', C.route_board(), 28 * SQ, 14 * SQ - 10, solid=[(28, 14), (29, 14)],
          look={'word': 'rihla', 'squares': [(28, 14), (29, 14)], 'text': "Rashid's route board: the next journey, pinned up with four arrows."})
    p.look('compass rose', [(24, 15), (25, 15), (24, 16), (25, 16)], word='jiha', text='A compass rose set into the ground. The red point shows north.', walkable=True)
    stand('coffee on the fire', 'brazier', K.coffee_brazier(), 20 * SQ, 16 * SQ - 2, solid=[(20, 16)])
    p.sound('fire', (20, 16), radius=5, volume=0.5)
    for i, (cx, cy) in enumerate(((19, 14), (30, 16), (31, 16))):
        stand('sacks', 'sack', K.sack(i % 2), cx * SQ + 1, cy * SQ - 1, solid=[(cx, cy)])
    stand('crate', 'crate', K.crate(1), 32 * SQ + 1, 13 * SQ - 1, solid=[(32, 13)])
    stand('rope', 'rope', C.rope_coil(), 27 * SQ + 2, 17 * SQ + 6, solid=[], look={'word': 'habl', 'squares': [(27, 17)], 'text': 'A coil of rope, for loads that will not stay put.'})
    wl = K.well()
    stand('the camp well', 'well', wl, 19 * SQ, 22 * SQ - 40, solid=[(19, 20), (20, 20), (19, 21), (20, 21)],
          look={'word': 'bir', 'text': 'The last well before the next world. Every caravan fills up here.'})
    for c, r in ((17, 22), (22, 23), (16, 25)):
        pc = K.palm_date()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    stand('shade cloth', 'shade', K.shade_cloth(4), 26 * SQ, 22 * SQ - 30, solid=[(26, 21), (29, 21)])
    p.look('shade', [(27, 21), (28, 21)], word='zill', text='Shade under the cloth: the only shade for a mile.', walkable=True)
    stand('camel', 'animal', R.camel_lying(0), 12 * SQ, 9 * SQ - 6, solid=[(13, 10), (14, 10)], frames=[R.camel_lying(1)[0]], fps=1,
          look={'word': 'jamal', 'text': 'A camel resting in the shade of the tent.'})

    # ------------------------------------------------------------------ north: the standing stones at the border, Nabil's desk
    for i, (c, r, hgt) in enumerate(((21, 3, 58), (28, 3, 62), (20, 6, 46), (29, 6, 48))):
        st = R.standing_stone(hgt, (i % 3) - 1, seed=40 + i)
        stand('standing stone', 'stone', st, c * SQ - 2, (r + 1) * SQ - st[0].height, solid=[(c, r)], reach=0.34,
              look={'word': 'shamal', 'text': 'The northern stones. Beyond them lies the next world.'})
    for c in (23, 24, 25, 26):
        p.door((c, 0), 'library-court', (c - 3, 28), 'up', kind='path', when='oasisMasterPassed')
    stand("Nabil's desk", 'table', K.bench(), 31 * SQ + 4, 6 * SQ, solid=[(31, 6), (32, 6)],
          look={'word': None, 'text': "Nabil's desk: a scholar's travelling table, with ink, pen and a sealed manuscript page."})

    # ------------------------------------------------------------------ west: Safiya's tent; south-west: the old fort
    structure("Safiya's tent", C.tent(4, 1), 2, 14, 'traveller-tent', (4, 6), look={'word': 'khayma', 'text': "Safiya's tent, where travellers shelter from the rain."})
    for x0, y0, w in ((2, 23, 3), (9, 23, 3), (2, 29, 3)):
        stand('ruined wall', 'wall', C.fort_wall(w, 34, seed=x0 + y0), x0 * SQ, y0 * SQ - 18, solid=[(x0 + i, y0) for i in range(w)])
    structure('the fort gate', C.fort_arch(), 5, 25, 'fort-cellar', (5, 6), look={'word': 'hisn', 'text': 'All that stands of the old fort: its gate, and a way down into the dark.'})
    for c, r in ((11, 27), (12, 28), (1, 26)):
        stand('fallen stone', 'rock', K.rock_small(c % 2), c * SQ + 1, r * SQ + 3, solid=[(c, r)])

    # ------------------------------------------------------------------ east: Suhayb's stop; south-east: the camel pens
    stand('crate', 'crate', K.crate(0), 42 * SQ + 1, 16 * SQ - 1, solid=[(42, 16)])
    for c in (41, 43):
        stand('rope', 'rope', C.rope_coil(), c * SQ + 2, 20 * SQ + 4, solid=[])
    stand('shade cloth', 'shade', K.shade_cloth(3), 43 * SQ, 17 * SQ - 30, solid=[(43, 16), (45, 16)])
    for c in range(32, 46):
        if c in (37, 38):
            continue
        stand('pen fence', 'fence', K.frond_fence(c % 3), c * SQ, 23 * SQ - 6, solid=[(c, 23)])
    for y in range(24, 31):
        stand('pen fence', 'fence', K.frond_fence(y % 3), 32 * SQ, y * SQ - 6, solid=[(32, y)], shadow=False)
    for i, (cx, cy) in enumerate(((33, 25), (37, 27), (41, 25))):
        stand('camel', 'animal', R.camel_lying(i % 2), cx * SQ, cy * SQ - 6, solid=[(cx + 1, cy + 1), (cx + 2, cy + 1)],
              frames=[R.camel_lying(1 - i % 2)[0]], fps=1, look={'word': 'jamal', 'text': 'A caravan camel, chewing, waiting for the road.'})
    stand('horse', 'animal', C.horse(0), 43 * SQ, 29 * SQ - 10, solid=[(43, 29), (44, 29)], frames=[C.horse(1)[0]], fps=1,
          look={'word': 'hisan', 'text': "Rashid's horse, the only one in the caravan. It is very proud of that."})
    stand('trough', 'trough', K.trough(), 35 * SQ, 30 * SQ, solid=[(35, 30), (36, 30)], look={'word': 'maa', 'text': 'Water for the animals, topped up every morning.'})
    stand('straw stack', 'straw', __import__('grove_kit').straw_stack(seed=7), 39 * SQ, 29 * SQ - 4, solid=[(39, 30), (40, 30)],
          look={'word': 'tibn', 'text': 'Straw for the camels, enough for the whole journey.'})

    # ------------------------------------------------------------------ rocks and scrub
    for c, r, v in ((12, 6, 0), (36, 6, 1), (14, 20, 2), (46, 12, 1), (1, 10, 0), (30, 27, 2), (8, 4, 1), (44, 4, 0), (38, 18, 1)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])
    stand('large rock', 'rock', K.rock_large(), 9 * SQ, 18 * SQ - 14, solid=[(9, 18), (10, 18)] if False else [(10, 16), (11, 16)],
          look={'word': 'sakhra', 'text': 'A rock worn smooth by the wind.'})
    p.look('sand', [(10, 3), (11, 3), (40, 3)], word='raml', text='Sand to the edge of the sky.', walkable=True)
    p.look('the road', [(3, 4), (4, 4), (5, 4)], word='tariq', text='The road from the Souk, joining the caravan road.', walkable=True)

    # ------------------------------------------------------------------ the way back to the Souk
    for c in (3, 4, 5):
        p.door((c, 0), 'souk', (min(c + 26, 31), 38), 'up', kind='path')
    p.start(4, 1, 'down')

    # ------------------------------------------------------------------ people
    p.background(outdoor=True)
    p.person('rashid', 'captainrashid', 26, 13, 'down', 'Captain Rashid', note='at the route board; gives the Caravan Road trial')
    p.person('nabil', 'nabilmaster', 33, 6, 'left', 'Nabil', note='the Oasis master scholar, at his desk by the stones')
    p.person('safiya', 'safiya', 6, 17, 'right', 'Safiya', note='outside her tent on the west')
    p.person('suhayb', 'suhayb', 42, 18, 'left', 'Suhayb', note='at the eastern stop with the rope')
    p.person('amina', 'amina', 38, 25, 'down', 'Amina', note='in the camel pens', wander=[34, 24, 42, 28])
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    return p


if __name__ == '__main__':
    pl = build()
    print('wrote', pl.export('amal', moments=[('camp', "Rashid's camp and the compass", (24, 15), ('amal', 24, 18, 'up')),
                                              ('stones', 'the northern stones and Nabil', (25, 5), ('amal', 24, 8, 'up'))]))
