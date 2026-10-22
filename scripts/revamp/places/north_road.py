"""The road north, outside the village gate: the last place of the opening.

Centrepiece: two tall standing stones at the top that frame the road like a gateway, with Omar,
his cart and his camel waiting beside them for the caravan. The road climbs from the village gate
at the bottom, bends past a milestone, and runs up through the stones. On the way: a shaded rest
stop with a traveller and a water trough, a girl herding goats among the rocks on the raised ground
to the right, palms along the lower road, and ledges and rock lines framing the edges.
Run: python3 scripts/revamp/places/north_road.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import road_kit as R                                 # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 36, 26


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


# the road: up from the gate (bottom), a soft bend to the left at the milestone, then up through the stones.
# Built from a centre line so it curves instead of stepping.
ROAD_LINE = [(17.0, 25.5), (17.0, 20.0), (16.2, 17.2), (14.2, 14.8), (12.9, 12.0), (12.6, 8.0), (12.6, -0.5)]


def road_squares(width=1.55):
    out = set()
    for (x0, y0), (x1, y1) in zip(ROAD_LINE, ROAD_LINE[1:]):
        n = int(max(abs(x1 - x0), abs(y1 - y0)) * 4) + 1
        for i in range(n + 1):
            cx, cy = x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n
            for x in range(W):
                for y in range(H):
                    if (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= width ** 2:
                        out.add((x, y))
    return sorted(out)


ROAD = road_squares()
PALMS = [(15, 22, False), (21, 21, False), (14, 19, True), (22, 24, False), (9, 15, False), (21, 13, True), (2, 22, False),
         (33, 23, False), (7, 4, False), (4, 9, True),
         # thick groves framing the left and right edges, like the approved first-road still
         (0, 4, False), (1, 7, False), (0, 10, True), (1, 12, False), (0, 15, False), (1, 18, True), (0, 21, False), (2, 24, False),
         (2, 5, True), (3, 13, False), (34, 2, False), (33, 5, False), (35, 7, True), (34, 18, False), (35, 21, False),
         (32, 20, True), (35, 24, False), (31, 23, True), (29, 1, False), (26, 2, True)]


def build():
    p = Place('north-road', 'The road north', W, H, label_ar='الطَّرِيقُ إِلَى الشَّمَالِ')
    g = K.base_sand(W, H, seed=17)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)

    # ------------------------------------------------------------------ ground
    P(ellipse_squares(8, 18, 8, 5), 'sand_light', 1)
    P(ellipse_squares(26, 8, 9, 5), 'sand_light', 2)
    P(ellipse_squares(5, 5, 5, 3.5), 'sand_dark', 3)
    P(ellipse_squares(28, 20, 7, 4), 'sand_dark', 4)
    P(ellipse_squares(19, 4, 4, 2.5), 'sand_deep', 5)
    P(rect_squares(0, 0, 35, 1), 'sand_dark', 6)
    # green only around the trough, where water spills
    P(ellipse_squares(5.5, 19.5, 3.4, 1.8), 'grass', 7)
    # the raised ground on the right: straw-coloured scrub where the goats graze
    P(rect_squares(25, 9, 34, 14), 'straw', 8, wobble=3.0)
    for i, (c, r, young) in enumerate(PALMS):
        P(ellipse_squares(c + 0.8, r + 0.3, 1.7, 0.85), 'shade', 20 + i, ripples=False)
    P(ellipse_squares(5.2, 16.6, 2.6, 1.0), 'shade', 40, ripples=False)
    P(ROAD, 'path', 50, wobble=1.6, soften=3)
    # worn, packed ground where people stop: under the shade cloth and where the cart stands
    P(ellipse_squares(5.2, 17.4, 2.8, 1.6), 'earth', 51, wobble=2.0)
    P(ellipse_squares(17.4, 5.6, 2.6, 1.6), 'earth', 52, wobble=2.0)
    R.cart_tracks(g, 12 * SQ + 6, 0, 12 * SQ, seed=4)
    R.cart_tracks(g, 16 * SQ + 10, 19 * SQ, 7 * SQ, seed=5)
    # the old caravan stop at the top left: a ring of hearth stones with ash, and sun-bleached bones
    cx0, cy0 = 5 * SQ + 8, 4 * SQ + 8
    import math
    px = g.load()
    for yy in range(-9, 10):
        for xx in range(-11, 12):
            d = (xx / 11) ** 2 + (yy / 8) ** 2
            if d <= 0.55:
                c = (120, 104, 96) if K.hnoise(xx, yy, 3) < 0.5 else (98, 86, 82)
                if d < 0.15 and K.hnoise(xx, yy, 5) < 0.3:
                    c = (70, 58, 54)
                px[cx0 + xx, cy0 + yy] = (*c, 255)
    for i in range(9):
        a = i / 9 * 2 * math.pi
        sx_, sy_ = int(cx0 + 12 * math.cos(a)) - 2, int(cy0 + 9 * math.sin(a)) - 2
        # a hearth stone: a 5x4 rounded grey stone, lit top left, ink outline
        for yy, row in enumerate((' kkk ', 'kllsk', 'klssk', ' kkk ')):
            for xx, ch in enumerate(row):
                if ch != ' ':
                    px[sx_ + xx, sy_ + yy] = ({'k': (60, 44, 40), 'l': (214, 200, 184), 's': (160, 146, 134)}[ch], 255)[0] + (255,)
    for bx, by, ln in ((25 * SQ + 4, 20 * SQ + 6, 7), (26 * SQ + 2, 20 * SQ + 10, 5), (31 * SQ, 2 * SQ + 9, 6)):
        for k in range(ln):
            px[bx + k, by] = (246, 238, 220, 255)
            px[bx + k, by + 1] = (210, 196, 176, 255)
        for e in (0, ln - 1):
            px[bx + e, by - 1] = (246, 238, 220, 255); px[bx + e, by + 2] = (210, 196, 176, 255)
    K.footprints(g, 16 * SQ + 10, 24 * SQ, steps=9, direction='up', seed=11)
    K.footprints(g, 12 * SQ + 9, 11 * SQ, steps=8, direction='up', seed=12)
    for sx, sy, w in ((24, 18, 22), (3, 12, 18), (29, 4, 20), (7, 24, 16)):
        K.sand_drift(g, sx * SQ + 2, sy * SQ + 9, w, seed=sx)
    K.pebbles(g, rect_squares(20, 15, 24, 17), seed=3, n=7)
    K.pebbles(g, rect_squares(1, 6, 6, 8), seed=4, n=6)
    K.pebbles(g, rect_squares(16, 1, 22, 3), seed=5, n=6)
    for i, (sx, sy) in enumerate(((6, 13), (23, 19), (27, 16), (2, 18), (9, 9), (31, 7), (20, 10), (8, 21), (25, 23))):
        t, _ = K.grass_tuft(i % 3)
        g.alpha_composite(t, (sx * SQ + 3 + (i * 5) % 7, sy * SQ + 4 + (i * 3) % 6))
    for i, (kind, sx, sy) in enumerate((('gold', 7, 20), ('white', 3, 20), ('violet', 24, 21), ('red', 26, 17), ('gold', 30, 11),
                                       ('white', 9, 6), ('violet', 20, 8))):
        f, _ = K.flowers(kind)
        g.alpha_composite(f, (sx * SQ + 2 + (i * 3) % 5, sy * SQ + 3 + (i * 2) % 6))
    p.ground = g

    # ------------------------------------------------------------------ standing things
    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, note='', frames=None, fps=6, depth=None, **skw):
        img, m = piece
        if shadow:
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=note or m.get('notes', ''), frames=frames, fps=fps, depth=depth)

    # the village wall along the bottom edge, with the open gate the player came through
    wa = K.low_wall_run(16, 0, specials={5: 'spout', 11: 'spout'})
    stand('village wall', 'wall', wa, 0, 25 * SQ, solid=[(i, 25) for i in range(16)], shadow=False)
    stand('village gate', 'gate', R.wall_door_open(), 16 * SQ, 25 * SQ, solid=[], shadow=False, note='the open gate back to the village')
    wb = K.low_wall_run(18, 1, specials={8: 'spout'})
    stand('village wall', 'wall', wb, 18 * SQ, 25 * SQ, solid=[(18 + i, 25) for i in range(18)], shadow=False)
    p.door((16, 25), 'village-corner', (16, 1), 'down', kind='gate')
    p.door((17, 25), 'village-corner', (17, 1), 'down', kind='gate')
    p.start(16, 24, 'up')

    # the gateway: two tall stones either side of the road at the top, the centrepiece
    gate_look = {'word': 'bawwaba', 'text': 'Standing stones, older than the village. Travellers call them the gate of the north.'}
    for (c, r, hgt, lean, seed) in ((10, 3, 58, 1, 1), (15, 3, 62, -1, 3), (10, 7, 46, 0, 5), (15, 7, 48, 1, 7)):
        st = R.standing_stone(hgt, lean, seed=seed)
        stand('standing stone', 'stone', st, c * SQ - 2, (r + 1) * SQ - st[0].height, solid=[(c, r)], look=gate_look, reach=0.34)
    # one stone has fallen long ago and lies in the sand beside the avenue
    from PIL import Image
    fallen = R.standing_stone(40, 0, seed=9)[0].transpose(Image.Transpose.ROTATE_90)
    stand('fallen stone', 'stone', (fallen, {'anchor': fallen.height}), 6 * SQ, 9 * SQ - fallen.height + 2,
          solid=[(6, 8), (7, 8), (8, 8)], look={'word': 'sakhra', 'text': 'A standing stone that fell before anyone can remember. Children sit on it.'})
    # small stones lining the road between them
    for c, r, v in ((10, 5, 0), (15, 5, 1), (10, 1, 1), (15, 0, 0), (10, 9, 1), (15, 9, 0)):
        stand('stone', 'rock', K.rock_small(v), c * SQ + 1, r * SQ + 2, solid=[(c, r)])
    # a cairn the caravans add a stone to as they pass, top right
    for k, (dx, dy, v) in enumerate(((0, 8, 0), (8, 8, 1), (4, 2, 0))):
        stand('cairn', 'rock', K.rock_small(v), 30 * SQ + dx, 5 * SQ + dy - 6, solid=[(30, 5)] if k == 0 else [], shadow=k == 0)

    # Omar, his cart and his camel, waiting for the caravan just inside the stones
    ct = K.cart(True)
    stand("Omar's cart", 'cart', ct, 16 * SQ, 4 * SQ, solid=[(x, y) for x in range(16, 19) for y in (4, 5)],
          look={'word': 'araba', 'text': "Omar's cart, loaded with flour for the caravan."})
    cm = R.camel_lying(0)
    stand("Omar's camel", 'animal', cm, 18 * SQ, 6 * SQ - 6, solid=[(19, 7), (20, 7)], frames=[R.camel_lying(1)[0]], fps=1,
          look={'word': 'jamal', 'text': 'The camel has walked this road a hundred times. It does not look impressed.'})
    stand('sacks', 'sack', K.sack(1), 19 * SQ + 2, 4 * SQ + 3, solid=[(19, 4)])
    stand('sack', 'sack', K.sack(2), 20 * SQ + 1, 5 * SQ - 1, solid=[])

    # the milestone at the bend, its arrow pointing up the road
    ms = R.milestone()
    stand('milestone', 'stone', ms, 10 * SQ + 1, 13 * SQ + 16 - ms[0].height, solid=[(10, 13)],
          look={'word': 'shamal', 'text': 'A milestone. The arrow carved into it points north, up the road.'})

    # the rest stop: shade cloth over a bench, a trough of water, a jar and a traveller's bundle
    sc = K.shade_cloth(4)
    stand('shade cloth', 'shade', sc, 3 * SQ, 17 * SQ - 30, solid=[(3, 16), (6, 16)], note='shade over the bench')
    stand('bench in the shade', 'seat', K.bench(), 4 * SQ, 16 * SQ + 4, solid=[(4, 17), (5, 17)])
    stand('water trough', 'trough', K.trough(), 4 * SQ, 19 * SQ + 4, solid=[(4, 19), (5, 19)],
          look={'word': 'hawd', 'text': 'A stone trough, kept full for travellers and their animals.'})
    stand('water jar', 'jar', K.jar(0), 6 * SQ + 4, 19 * SQ + 1, solid=[(6, 19)])
    stand('bundle', 'sack', K.sack(0), 7 * SQ + 2, 17 * SQ - 2, solid=[(7, 17)], note="the traveller's bundle")
    p.look('shade', [(4, 16), (5, 16)], word='zill', text='Cool shade under the cloth. The sand here is not hot at all.', walkable=True)

    # palms along the lower road and around the edges
    for col, row, young in PALMS:
        pc = K.palm_young() if young else K.palm_date()
        stand('young palm' if young else 'date palm', 'tree', pc, (col - 1) * SQ, (row + 1) * SQ - pc[0].height, solid=[(col, row)])
    ac = K.acacia()
    stand('acacia', 'tree', ac, 27 * SQ, 21 * SQ - 48, solid=[(29, 20)], note='a lone acacia by the road')

    # the raised ground on the right where the goats graze: a ledge face along its front
    for i, (lx, w) in enumerate(((24, 4), (28, 4), (32, 4))):
        lg = K.ledge_big(w, 1)
        stand('raised ground', 'ledge', lg, lx * SQ, 16 * SQ - lg[0].height,
              solid=[(x, y) for x in range(lx, lx + w) for y in (14, 15)])
    for c, r in ((25, 9), (31, 10), (34, 13)):
        stand('rock', 'rock', K.rock_small(c % 2), c * SQ + 1, r * SQ + 3, solid=[(c, r)])
    stand('large rock', 'rock', K.rock_large(), 28 * SQ, 8 * SQ - 14, solid=[(28, 8), (29, 8)],
          look={'word': 'sakhra', 'text': 'A rock warm from the sun. The goats like to stand on top of it.'})
    for i, (gx, gy) in enumerate(((26, 11), (30, 12), (32, 9))):
        stand('goat', 'animal', K.goat(i % 2), gx * SQ + 1, gy * SQ + 1, solid=[(gx, gy)], frames=[K.goat(1 - i % 2)[0]], fps=2)

    # clusters of rocks lining the road, two or three together
    for k, (c, r) in enumerate(((9, 11), (14, 10), (7, 6), (11, 16), (19, 18), (14, 22), (20, 22), (15, 13))):
        for j, (dx, dy) in enumerate(((0, 0), (9, 5), (3, 9))[: 2 + k % 2]):
            stand('rocks by the road', 'rock', K.rock_small((k + j) % 2), c * SQ + dx, r * SQ + dy - 4,
                  solid=[(c, r)] if j == 0 else [], shadow=j == 0)

    # a bag someone dropped beside the road, with a balloon over it until it is picked up
    bag = R.travel_bag()
    p.obj('dropped bag', 'bag', bag[0], 11 * SQ + 1, 19 * SQ + 2, solid=None, when='!foundBag',
          look={'squares': [(11, 19)], 'word': None, 'text': ''})
    bl = R.balloon('!')
    p.obj('balloon over the bag', 'balloon', bl[0], 11 * SQ + 3, 18 * SQ + 2, solid=None, depth=40 * SQ, when='!foundBag')

    # a small planted field by the lower road: rows of young barley
    for fr in range(3):
        for fc in range(5):
            t, _ = K.grass_tuft(1)
            p.ground.alpha_composite(t, ((23 + fc) * SQ + 4, (16 + fr) * SQ + 6))

    # rocks and bushes framing the left edge and the top
    stand('large rock', 'rock', K.rock_large(), 1 * SQ, 2 * SQ - 14, solid=[(1, 2), (2, 2)])
    stand('large rock', 'rock', K.rock_large(), 22 * SQ, 1 * SQ - 14, solid=[(22, 1), (23, 1)])
    # the ruin of an old caravan shelter beside the hearth ring
    rw = K.low_wall_run(4, 2, specials={})
    stand('ruined wall', 'wall', rw, 2 * SQ, 2 * SQ, solid=[(2, 2), (3, 2), (4, 2), (5, 2)],
          look={'word': None, 'text': 'All that is left of an old shelter, where caravans once slept the night.'})
    for c, r, v in ((2, 11, 1), (2, 16, 2), (3, 7, 0), (20, 18, 0), (24, 2, 2), (27, 3, 1), (33, 3, 0), (8, 1, 2),
                    (34, 18, 1), (12, 21, 0), (25, 24, 2), (20, 11, 1), (22, 9, 2), (19, 14, 0), (23, 6, 1), (33, 7, 2),
                    (26, 5, 0), (21, 23, 1), (29, 17, 2)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])

    # ------------------------------------------------------------------ people, each with a reason
    p.background(outdoor=True)
    p.sound('water', (5, 19), radius=5, volume=0.5)
    p.person('omar', 'omar', 17, 7, 'left', 'Omar', note='waiting for the caravan by his cart')
    p.person('hassan', 'hassan', 5, 18, 'up', 'Hassan', note='a traveller resting in the shade',
             talk=['I walked all night from the groves. Rest in the shade while you can: past the stones there is not much of it.',
                   'The camels drink first, then the travellers. That is the rule of the road.'])
    p.person('zahra', 'zahra', 27, 12, 'left', 'Zahra', wander=[25, 10, 33, 13], note='herding goats on the raised ground',
             talk=['Three goats, and every one of them wants to go a different way!'])
    p.person('layla', 'layla', 7, 20, 'left', 'Layla', note='filling a jar at the trough for her family',
             talk=['Mum sends me out here for water when the village well is busy. The trough water is for the animals, but the spring above it is sweet.'])

    for pe in p.people:
        fr = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)

    # beyond the stones the road goes on north to the next part of the journey
    for c in (11, 12, 13, 14):
        p.door((c, 0), 'palm-groves', (min(c + 15, 28), 38), 'up', kind='path')

    # more things to look at
    p.look('the road north', [(16, 21), (17, 21), (18, 21), (19, 21)], word='tariq',
           text='The road north. Cart wheels have pressed two long lines into it.', walkable=True)
    p.look('date palm', [(c, r) for c, r, young in PALMS if not young], word='nakhla', text='A date palm, heavy with fruit.')
    return p


if __name__ == '__main__':
    pl = build()
    files = pl.export('amal', moments=[
        ('gateway', 'Omar waiting at the standing stones', (13, 5), ('amal', 13, 7, 'up')),
        ('rest-stop', 'the rest stop and the trough', (8, 18), ('amal', 8, 18, 'left')),
    ])
    print('wrote', files)
