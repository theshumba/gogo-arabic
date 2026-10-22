"""The Palm Groves: the second district of the Oasis, north of the standing stones.

One big outdoor map (56x40 squares, far bigger than any screen). The road from the stones comes in
at the bottom and runs up to Omar's date farm at the top: his hut, the storehouse, straw stacks, date
mats and a shaded counting bench where Grandma Jaddah sorts the harvest. A main channel crosses the
groves from the spring inlet on the east; branch channels run north between orchard rows of date
palms. The east branch is shut by a stuck wooden gate, so the seedling beds beyond it are bare until
the player opens it (fact channelOpen): then water runs and the beds turn green. On the west, a
sheltered path leads to the table where Jaddah rested and lost her ring.
Run: python3 scripts/revamp/places/palm_groves.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import road_kit as R                                 # noqa: E402
import grove_kit as G                                # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 56, 40
MAIN_ROW = 30                       # the main channel, west to east
WEST_COL, EAST_COL = 12, 42         # branch channels running north from it
PATH_COLS = (26, 28)                # the main path, bottom to the farm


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


# orchard rows: palms on a grid either side of each branch channel
WEST_ORCHARD = [(x, y) for y in range(13, 28, 4) for x in (4, 8, 16, 20)]
EAST_ORCHARD = [(x, y) for y in range(13, 26, 4) for x in (33, 37)]
EDGE_PALMS = [(1, 3), (0, 7), (2, 10), (54, 3), (55, 7), (53, 11), (55, 14), (1, 37), (5, 38), (10, 38), (20, 38), (34, 38),
              (40, 37), (46, 38), (52, 37), (55, 33), (16, 2), (12, 4), (44, 2), (49, 5), (22, 35), (33, 34),
              # wild palm groves filling the corners and the lower groves, leaving the paths clear
              (4, 1), (8, 3), (5, 6), (9, 8), (14, 7), (17, 5), (2, 5), (51, 1), (47, 3), (52, 8), (48, 14), (51, 16), (54, 19),
              (54, 24), (13, 36), (17, 34), (19, 37), (24, 37), (31, 37), (37, 35), (43, 34), (44, 38), (49, 36), (38, 33),
              (3, 33), (11, 32), (16, 32), (21, 33), (31, 33), (35, 31), (8, 37), (29, 35), (53, 35), (49, 32)]


def build():
    p = Place('palm-groves', 'The palm groves', W, H, label_ar='بَسَاتِينُ النَّخِيلِ')
    g = K.base_sand(W, H, seed=23)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)

    # ------------------------------------------------------------------ ground
    P(ellipse_squares(28, 20, 22, 14), 'sand_light', 1)
    P(ellipse_squares(46, 34, 9, 4), 'sand_dark', 2)
    P(ellipse_squares(6, 4, 7, 4), 'sand_dark', 3)
    # green wherever water reaches: the orchards and both banks of the main channel
    P(rect_squares(2, 11, 22, 29) + ellipse_squares(12, 11, 9, 2.2) + ellipse_squares(1.5, 20, 2.5, 7), 'grass', 4, wobble=4.5, soften=8)
    P(rect_squares(31, 11, 40, 29) + ellipse_squares(36, 11, 5, 2) + ellipse_squares(41, 22, 1.8, 6), 'grass', 5, wobble=4.5, soften=8)
    P(rect_squares(0, MAIN_ROW - 1, 55, MAIN_ROW + 1), 'grass', 6, wobble=2.4)
    P(ellipse_squares(48, 22, 7, 6), 'sand_deep', 7)               # the dry ground round the bare beds
    # the farmyard: packed earth
    P(ellipse_squares(30.5, 7, 12, 5.2), 'earth', 8, wobble=3.5)
    P(rect_squares(PATH_COLS[0], 11, PATH_COLS[1], 39), 'path', 9, wobble=1.6, soften=3)
    P(rect_squares(5, 31, 25, 33), 'path', 10, wobble=1.6, soften=3)       # path west to the shelter
    P(rect_squares(29, 18, 44, 19), 'path', 11, wobble=1.6, soften=3)      # path east to the beds
    P(ellipse_squares(7, 35, 4, 2.5), 'earth', 12)                         # the resting place
    for i, (c, r) in enumerate(EDGE_PALMS):
        P(ellipse_squares(c + 0.8, r + 0.3, 1.6, 0.8), 'shade', 30 + i, ripples=False)
    P(ellipse_squares(4, 35, 3, 2), 'sand_light', 13)
    K.footprints(g, 27 * SQ + 2, 38 * SQ, steps=12, direction='up', seed=31)
    R.cart_tracks(g, 26 * SQ + 4, 12 * SQ, 27 * SQ, seed=8)
    for sx, sy, w in ((45, 36, 22), (3, 6, 18), (50, 9, 20), (14, 36, 16)):
        K.sand_drift(g, sx * SQ + 2, sy * SQ + 9, w, seed=sx)
    K.pebbles(g, rect_squares(44, 33, 52, 36), seed=5, n=10)
    for i, (sx, sy) in enumerate(((10, 34), (30, 36), (45, 12), (50, 28), (24, 14), (2, 31), (36, 31), (18, 9))):
        t, _ = K.grass_tuft(i % 3)
        g.alpha_composite(t, (sx * SQ + 3, sy * SQ + 5))
    for i, (kind, sx, sy) in enumerate((('gold', 9, 33), ('white', 23, 36), ('violet', 36, 33), ('red', 3, 29), ('gold', 31, 28),
                                       ('white', 18, 31), ('violet', 45, 31))):
        f, _ = K.flowers(kind)
        g.alpha_composite(f, (sx * SQ + 3, sy * SQ + 4))
    p.ground = g

    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, note='', frames=None, fps=6, depth=None, when=None, **skw):
        img, m = piece
        if shadow:
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            if when:
                p.obj(name + ' shadow', 'shadow', sh, x, y, solid=None, flat=True, when=when)
            else:
                shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=note or m.get('notes', ''), frames=frames, fps=fps,
                     depth=depth, when=when)

    # ------------------------------------------------------------------ water
    # main channel west to east; the path crosses it on a plank bridge
    for x0, n in ((0, 26), (29, 27)):
        frames = [K.channel(n, f, end_cap=False)[0] for f in range(4)]
        p.obj('irrigation channel', 'water', frames[0], x0 * SQ, MAIN_ROW * SQ, solid=None, flat=True, frames=frames[1:], fps=4)
        p.block(*[(x0 + i, MAIN_ROW) for i in range(n)])
        p.flowing(*[(x0 + i, MAIN_ROW) for i in range(n)])
    for c in (26, 27, 28):
        br, _ = K.plank_bridge()
        p.obj('plank bridge', 'bridge', br.crop((0, 0, 16, 16)), c * SQ, MAIN_ROW * SQ, solid=None, flat=True)
    p.solid.difference_update({(26, MAIN_ROW), (27, MAIN_ROW), (28, MAIN_ROW)})
    p.water = [w for w in p.water if tuple(w) not in {(26, MAIN_ROW), (27, MAIN_ROW), (28, MAIN_ROW)}]
    # west branch, always running
    n = MAIN_ROW - 12
    fr = [G.channel_v(n, f)[0] for f in range(4)]
    p.obj('channel to the west orchard', 'water', fr[0], WEST_COL * SQ, 12 * SQ, solid=None, flat=True, frames=fr[1:], fps=4)
    p.block(*[(WEST_COL, 12 + i) for i in range(n)])
    p.flowing(*[(WEST_COL, 12 + i) for i in range(n)])
    # east branch: dry until the gate is opened
    n = MAIN_ROW - 16
    wet = [G.channel_v(n, f)[0] for f in range(4)]
    dry = G.channel_v(n, 0)[0]
    px = dry.load()
    for yy in range(dry.height):
        for xx in range(4, 12):
            px[xx, yy] = (178, 140, 104, 255) if K.hnoise(xx, yy, 2) < 0.6 else (160, 124, 92, 255)
    p.obj('dry channel', 'channel', dry, EAST_COL * SQ, 16 * SQ, solid=None, flat=True, when='!channelOpen')
    p.obj('channel to the seedlings', 'water', wet[0], EAST_COL * SQ, 16 * SQ, solid=None, flat=True, frames=wet[1:], fps=4, when='channelOpen')
    p.block(*[(EAST_COL, 16 + i) for i in range(n)])
    gate_look = {'word': None, 'text': ''}
    stand('water gate', 'gate', G.sluice(False), EAST_COL * SQ - 2, (MAIN_ROW - 1) * SQ - 8, solid=[(EAST_COL, MAIN_ROW - 1)],
          when='!channelOpen', look=gate_look)
    stand('open water gate', 'gate', G.sluice(True), EAST_COL * SQ - 2, (MAIN_ROW - 1) * SQ - 8, solid=[(EAST_COL, MAIN_ROW - 1)],
          when='channelOpen', look={'word': 'maa', 'text': 'The gate stands open. Water runs north to the seedling beds.'})
    p.sound('water', (27, MAIN_ROW), radius=8)
    p.sound('water', (WEST_COL, 20), radius=6, volume=0.5)

    # ------------------------------------------------------------------ the seedling beds east of the dry channel
    for i, (bx, by) in enumerate(((44, 17), (49, 17), (44, 21), (49, 21), (44, 25))):
        bare, _ = G.seedling_bed(4, 2, 0.12, seed=i + 2)
        green, _ = G.seedling_bed(4, 2, 1.0, seed=i + 2)
        p.obj('seedling bed', 'garden', bare, bx * SQ, by * SQ, solid=None, flat=True, when='!channelOpen')
        p.obj('seedling bed', 'garden', green, bx * SQ, by * SQ, solid=None, flat=True, when='channelOpen')
        p.block(*rect_squares(bx, by, bx + 3, by + 1))
    p.look('seedling beds', rect_squares(44, 17, 52, 18) + rect_squares(44, 21, 52, 22) + rect_squares(44, 25, 47, 26),
           word='nabta', text='Rows of young plants, green now that the water reaches them.', when='channelOpen')
    p.look('dry seedling beds', rect_squares(44, 17, 52, 18) + rect_squares(44, 21, 52, 22) + rect_squares(44, 25, 47, 26),
           word=None, text='Bare soil. A few seedlings have come up and wilted; the water does not reach this far.', when='!channelOpen')
    stand('planting table', 'table', G.planting_table(), 49 * SQ, 25 * SQ - 6, solid=[(49, 25), (50, 25)],
          look={'word': 'nabta', 'text': 'Seedlings in clay pots, waiting for wet ground.'})
    stand('water jar', 'jar', K.jar(0), 52 * SQ + 2, 25 * SQ - 2, solid=[(52, 25)], look={'word': 'jarra', 'text': 'An empty jar. The gardener has been carrying water by hand.'})

    # ------------------------------------------------------------------ orchards
    ladder = G.ladder_lean()
    for i, (c, r) in enumerate(WEST_ORCHARD + EAST_ORCHARD):
        pc = K.palm_date()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
        if i % 3 == 0:
            p.obj('ripe dates', 'fruit', G.date_bunch()[0], c * SQ + 3, (r + 1) * SQ - pc[0].height + 18, solid=None, depth=(r + 1) * SQ + 2)
    stand('ladder', 'tool', ladder, 37 * SQ + 9, 18 * SQ - 40 + 4, solid=[], depth=17 * SQ + 15)
    for x, y in ((6, 28), (18, 24), (35, 27), (39, 15)):
        stand('basket of dates', 'basket', K.basket(2), x * SQ + 2, y * SQ + 3, solid=[(x, y)],
              look={'word': 'tamr', 'text': 'A basket filling with ripe dates.'})

    # ------------------------------------------------------------------ the farm: hut, storehouse, straw, mats, counting bench
    hut = K.home_small()
    hx, hy = 21 * SQ, 2 * SQ
    stand("Omar's hut", 'building', hut, hx, hy, solid=[(hx // SQ + sx, hy // SQ + sy) for sx, sy in hut[1]['solid']],
          look={'word': 'bayt', 'text': "Omar's house, small and cool, with a palm-trunk ladder to the roof."}, reach=0.5, drop=0.2, alpha=108)
    store_ = K.home_big()
    sx0, sy0 = 33 * SQ, 1 * SQ
    stand('date storehouse', 'building', store_, sx0, sy0, solid=[(sx0 // SQ + a, sy0 // SQ + b) for a, b in store_[1]['solid']],
          look={'word': None, 'text': 'The storehouse. Its thick walls keep the harvest cool.'}, reach=0.5, drop=0.2, alpha=108)
    hut_door = (hx // SQ + 1, hy // SQ + 3)            # home_small's doorway square is (1, 3)
    store_door = (sx0 // SQ + 1, sy0 // SQ + 4)        # home_big's doorway square is (1, 4)
    for i, (sc, sr) in enumerate(((40, 7), (42, 5), (44, 8))):
        stand('straw stack', 'straw', G.straw_stack(seed=i + 1), sc * SQ, sr * SQ - 4, solid=[(sc, sr + 1), (sc + 1, sr + 1)],
              look={'word': 'tibn', 'text': 'Straw from last year, stacked for the animals and for mud bricks.'})
    for i, (mx, my) in enumerate(((21, 8), (36, 9))):
        m, _ = K.date_mat(3, 2, seed=i + 4)
        p.paint(m, mx * SQ, my * SQ, 'date drying mat', 'ground detail', 'dates drying in the sun')
    p.look('dates drying', rect_squares(21, 8, 23, 9) + rect_squares(36, 9, 38, 10), word='tamr', text='Dates drying in the sun, turning dark and sweet.', walkable=True)
    sc_ = K.shade_cloth(4)
    stand('shade cloth', 'shade', sc_, 29 * SQ, 9 * SQ - 30, solid=[(29, 8), (32, 8)])
    stand('counting bench', 'table', K.bench(), 30 * SQ, 8 * SQ + 4, solid=[(30, 9), (31, 9)],
          look={'word': 'tawila', 'text': 'The counting bench. Every order is counted here before it goes to the storehouse.'})
    for dx in (2, 17):
        p.obj('basket of dates', 'basket', K.basket(2)[0], 30 * SQ + dx, 8 * SQ - 1, solid=None, depth=9 * SQ + 6)
    stand('water jar', 'jar', K.jar(1), 25 * SQ + 4, 7 * SQ - 1, solid=[(25, 7)], look={'word': 'maa', 'text': 'Cool water for the harvesters.'})
    stand('crate', 'crate', K.crate(0), 39 * SQ + 2, 10 * SQ - 2, solid=[(39, 10)])
    stand('sacks', 'sack', K.sack(1), 20 * SQ + 2, 6 * SQ - 1, solid=[(20, 6)])
    stand('trough', 'trough', K.trough(), 45 * SQ, 11 * SQ + 4, solid=[(45, 11), (46, 11)])
    for i, (gx, gy) in enumerate(((47, 9), (49, 11))):
        stand('goat', 'animal', K.goat(i % 2), gx * SQ + 1, gy * SQ + 1, solid=[(gx, gy)], frames=[K.goat(1 - i % 2)[0]], fps=2)
    p.sound('hens', (24, 9), radius=6, volume=0.6)

    # ------------------------------------------------------------------ the sheltered resting place in the west
    stand('shade cloth', 'shade', K.shade_cloth(4), 5 * SQ, 35 * SQ - 30, solid=[(5, 34), (8, 34)])
    # the ring is looked at before the table it lies on, until it has been picked up
    p.look('something shining', [(6, 35), (7, 35)], word=None, text='', when='!foundRing')
    stand('resting table', 'table', K.bench(), 6 * SQ, 34 * SQ + 4, solid=[(6, 35), (7, 35)],
          look={'word': 'tawila', 'text': 'A low table in the shade, with a red runner on it.'})
    p.obj('ring on the table', 'ring', G.ring_glint()[0], 6 * SQ + 12, 34 * SQ + 8, solid=None, depth=36 * SQ, when='!foundRing')
    p.look('sand', rect_squares(2, 34, 4, 36), word='raml', text='Fine, soft sand, warm under your feet.', walkable=True)

    # ------------------------------------------------------------------ the grove well at the crossroads
    P(ellipse_squares(31, 21.5, 3.2, 2.2), 'earth', 14)
    K.paving(p.ground, rect_squares(29, 20, 32, 22), seed=11)
    wl = K.well()
    stand('grove well', 'well', wl, 30 * SQ, 22 * SQ - 40, solid=[(30, 20), (31, 20), (30, 21), (31, 21)],
          look={'word': 'maa', 'text': 'The grove well. Its water is colder than the channels and only for drinking.'})
    stand('bucket', 'bucket', K.bucket(), 32 * SQ + 2, 21 * SQ + 2, solid=[])
    old = K.palm_date()
    stand('the old palm', 'tree', old, 23 * SQ, 22 * SQ - old[0].height, solid=[(24, 21)],
          look={'word': 'nakhla', 'text': 'The oldest palm in the groves. Jaddah says her grandmother planted it.'})

    # ------------------------------------------------------------------ edges
    for c, r in EDGE_PALMS:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    for c, r, v in ((2, 14, 1), (24, 16, 0), (24, 24, 2), (30, 14, 1), (30, 24, 0), (53, 30, 2), (47, 31, 1), (41, 35, 0),
                    (15, 34, 2), (11, 6, 0), (49, 2, 1), (3, 20, 2), (52, 14, 0)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])
    stand('large rock', 'rock', K.rock_large(), 50 * SQ, 34 * SQ - 14, solid=[(50, 34), (51, 34)],
          look={'word': 'sakhra', 'text': 'A rock half buried in the sand at the edge of the groves.'})

    # ------------------------------------------------------------------ ways in and out
    for c in (26, 27, 28):
        p.door((c, H - 1), 'north-road', (c - 15, 1), 'down', kind='path')
    p.start(27, H - 2, 'up')
    p.door(hut_door, 'omar-hut', (5, 6), 'up')
    p.door(store_door, 'date-store', (1, 6), 'up')
    # once the Groves trial is passed, the path past the farm climbs to the Spring
    for c in (27, 28):
        p.door((c, 0), 'spring', (c - 3, 32), 'up', kind='path', when='grovesPassed')
    P(rect_squares(27, 0, 28, 3), 'path', 15, wobble=1.4, soften=3)

    # ------------------------------------------------------------------ people
    p.background(outdoor=True)
    p.person('omar', 'omar', 28, 10, 'down', 'Omar', note='the farmer; teaches the groves and counts orders')
    p.person('jaddah', 'jaddah', 31, 10, 'up', 'Jaddah', note='sorting dates at the counting bench')
    p.person('husam', 'husamorchardwalker', 38, 18, 'up', 'Husam', note='harvesting at the ladder',
             talk=['Ripe dates come down a bunch at a time. Mind your head!'])
    p.person('shafi', 'shafichannelkeeper', 41, 31, 'up', 'Shafi', note='the channel keeper, by the stuck gate')
    p.person('hanan', 'hanangardener', 48, 24, 'left', 'Hanan', note='the gardener, carrying water by hand')
    p.person('salim', 'salimlearner', 18, 30 - 1, 'down', 'Salim', wander=[14, 26, 22, 28], note='a boy counting palms',
             talk=['One, two, three... I keep losing count of the palms. Grandfather says there are a hundred.'])

    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)

    water = {tuple(w) for w in p.water} | {(EAST_COL, y) for y in range(16, MAIN_ROW)}
    wet_trees = [(c, r) for c, r in WEST_ORCHARD + EAST_ORCHARD + EDGE_PALMS if (c, r) in water]
    if wet_trees:
        raise SystemExit(f'palms standing in water: {wet_trees}')
    p.look('date palm', [(c, r) for c, r in WEST_ORCHARD + EAST_ORCHARD], word='nakhla', text='A date palm in its row, its feet in watered ground.')
    p.look('channel', [(WEST_COL, y) for y in range(14, MAIN_ROW)] + [(x, MAIN_ROW) for x in range(2, 24)], word='maa',
           text='Water running between the palm rows.')
    return p


if __name__ == '__main__':
    pl = build()
    files = pl.export('amal', moments=[
        ('farm', "Omar's farm and the counting bench", (29, 8), ('amal', 28, 12, 'up')),
        ('dry-beds', 'the stuck gate and the dry seedling beds', (45, 24), ('amal', 41, 28, 'up')),
        ('beds-watered', 'after the gate is opened', (45, 24), ('amal', 41, 28, 'up'), {'channelOpen'}),
        ('resting-place', "the table where Jaddah lost her ring", (8, 33), ('amal', 9, 35, 'left')),
    ])
    print('wrote', files)
