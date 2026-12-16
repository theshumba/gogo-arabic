"""The home village outside Amal's house, one laptop view (30x19 squares), built from the exterior kit.

Centrepiece: the well in a small paved square with a kerb. Amal's house top left, Fatima's bakery and
stall to its right, a goat pen and date mats top right, a shaded sitting spot in the middle right, a
pond with an irrigation channel and palms bottom left, and the way out at the bottom right blocked
by a man loading a cart. Packed-earth paths lead from every door and the stall to the well square, and
from the square to the way out.
Run: python3 scripts/revamp/places/village_corner.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
from PIL import Image                                # noqa: E402
import exterior_kit as K                             # noqa: E402
import road_kit as R                                 # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 30, 19


def ellipse_squares(cx, cy, rx, ry):
    return [(x, y) for x in range(W) for y in range(H) if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0]


def rect_squares(x0, y0, x1, y1):
    return [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]


def blit(dst, img, x, y):
    """alpha_composite that clips at the edges of dst."""
    sx, sy = max(0, -x), max(0, -y)
    ex, ey = min(img.width, dst.width - x), min(img.height, dst.height - y)
    if ex <= sx or ey <= sy:
        return
    dst.alpha_composite(img.crop((sx, sy, ex, ey)), (x + sx, y + sy))


# palms: (trunk column, base row, young?)
PALMS = [(7, 5, False), (20, 5, False), (29, 5, False), (1, 13, False), (29, 11, False), (29, 16, False),
         (10, 17, False), (12, 18, True), (23, 18, True)]


def build():
    p = Place('village-corner', 'Your village', W, H, label_ar='قَرْيَتِي')
    g = K.base_sand(W, H, seed=3)
    shadows = []                                      # (image, x, y) painted last on the ground

    # ------------------------------------------------------------------ ground
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)
    # sand: a few large, soft, low contrast swells, like light and shade on dunes
    P(ellipse_squares(12, 10, 10, 6.5), 'sand_light', 11)
    P(ellipse_squares(24, 7.5, 6, 3.5), 'sand_light', 12)
    P(ellipse_squares(4, 8, 5, 3), 'sand_light', 13)
    P(ellipse_squares(21, 16.5, 5, 2.5), 'sand_light', 14)
    P(rect_squares(0, 0, 29, 1), 'sand_dark', 21)
    P(ellipse_squares(20, 11.5, 4.5, 2.4), 'sand_dark', 22)
    P(ellipse_squares(2.5, 12, 3.5, 1.8), 'sand_dark', 23)
    P(ellipse_squares(12, 15, 4, 2), 'sand_dark', 24)
    P(ellipse_squares(27.5, 9.5, 2.4, 1.6), 'sand_deep', 25)
    # green only where the water is: around the pond and channel, and a little under the acacia
    P(ellipse_squares(3.2, 16.4, 5.0, 3.0), 'grass', 31)
    P(ellipse_squares(8.2, 16.4, 3.6, 1.6), 'grass', 32)
    P(ellipse_squares(15.5, 16.2, 2.6, 1.1), 'grass', 33)
    # soft shade pools under every tree
    for i, (c, r, young) in enumerate(PALMS):
        P(ellipse_squares(c + 0.8, r + 0.3, 1.7, 0.85), 'shade', 40 + i, ripples=False)
    P(ellipse_squares(15.6, 16.3, 2.5, 0.9), 'shade', 60, ripples=False)
    P(ellipse_squares(20.6, 10.7, 2.7, 1.0), 'shade', 61, ripples=False)
    # straw: the goat pen, the hen yard and by the cart
    P(rect_squares(22, 1, 27, 4), 'straw', 51)
    P(rect_squares(6, 11, 8, 13), 'straw', 52, wobble=3.5)
    P(ellipse_squares(24.5, 16.5, 1.4, 1.8), 'straw', 53)
    # worn earth in front of the doors and the stall
    for i, sq in enumerate(([(1, 6), (2, 6), (3, 6)], [(10, 6), (11, 6), (12, 6)], [(15, 6), (16, 6), (17, 6), (18, 6)])):
        P(sq, 'earth', 70 + i, wobble=2.0)
    # packed-earth network: Amal's door, the bakery door and the stall all run to the square;
    # from the square one road runs out to the bottom right
    path_amal = [(2, 6), (3, 6)] + [(x, 7) for x in range(2, 9)] + [(x, 8) for x in range(2, 9)] + [(8, 9)]
    path_bakery = [(10, 6), (11, 6), (12, 6), (10, 7), (11, 7), (12, 7)]
    path_stall = [(15, 6), (16, 6), (17, 6), (18, 6)] + [(15, y) for y in range(7, 12)]
    path_out = [(15, 11)] + [(x, 12) for x in range(15, 29)] + [(x, 13) for x in range(15, 29)] + rect_squares(26, 14, 28, 18)
    P(path_amal, 'path', 80, wobble=1.6, soften=3)
    P(path_bakery, 'path', 81, wobble=1.6, soften=3)
    P(path_stall, 'path', 82, wobble=1.6, soften=3)
    P(path_out, 'path', 83, wobble=1.6, soften=3)
    # the paved square: flagstones inside, a kerb of edge stones around it
    plaza = rect_squares(9, 8, 14, 12)
    K.paving(g, plaza, seed=7)

    # ------------------------------------------------------------------ ground: little things
    mat, _ = K.door_mat()
    g.alpha_composite(mat, (2 * SQ - 4, 6 * SQ + 1))
    K.footprints(g, 2 * SQ + 5, 6 * SQ + 12, steps=7, direction='down', seed=3)
    K.footprints(g, 11 * SQ + 6, 6 * SQ + 12, steps=4, direction='down', seed=8)
    for sx, sy, w in ((17, 14, 20), (3, 5, 16)):
        K.sand_drift(g, sx * SQ + 2, sy * SQ + 9, w, seed=sx)
    K.pebbles(g, [(x, y) for x in range(19, 25) for y in range(8, 10)], seed=5, n=8)
    K.pebbles(g, [(x, y) for x in range(2, 8) for y in range(13, 14)], seed=7, n=4)
    K.pebbles(g, [(x, y) for x in range(24, 29) for y in range(11, 13)], seed=9, n=5)
    K.scatter_dots(g, [(6, 12), (7, 12), (7, 11), (8, 12)], (240, 212, 130), 26, 4)
    for i, (sx, sy) in enumerate(((5, 5), (13, 14), (18, 9), (23, 14), (1, 10), (27, 7), (10, 9 + 5), (4, 15))):
        t, _ = K.grass_tuft(i % 3)
        g.alpha_composite(t, (sx * SQ + 3 + (i * 5) % 7, sy * SQ + 4 + (i * 3) % 6))
    for i, (kind, sx, sy) in enumerate((('gold', 1, 7), ('gold', 7, 6), ('red', 6, 4), ('violet', 18, 14), ('white', 21, 16),
                                       ('red', 24, 9), ('violet', 4, 15), ('white', 27, 6))):
        f, _ = K.flowers(kind)
        g.alpha_composite(f, (sx * SQ + 2 + (i * 3) % 5, sy * SQ + 3 + (i * 2) % 6))
    p.ground = g
    # date mats: flat on the ground, dates drying in the sun
    for i, (mx, my) in enumerate(((22, 6), (25, 6))):
        m, mm = K.date_mat(3, 2, seed=i + 1)
        p.paint(m, mx * SQ, my * SQ, 'date drying mat', 'ground detail', 'dates drying in the sun')
    p.ground = g

    # ------------------------------------------------------------------ standing things
    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, note='', frames=None, fps=6, depth=None, when=None, **skw):
        img, m = piece
        if shadow and not when:
            if kind == 'building':
                skw = dict(dict(reach=0.52, drop=0.2, alpha=108), **skw)
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        if shadow and when:
            # a thing that comes and goes carries its shadow with it, drawn just under it
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            p.obj(name + ' shadow', 'shadow', sh, x, y, solid=None, flat=True, when=when)
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=note or m.get('notes', ''), frames=frames, fps=fps, depth=depth, when=when)

    def at(col, row):
        return col * SQ, row * SQ

    def abs_squares(piece_meta, x_px, y_px):
        return [(x_px // SQ + sx, y_px // SQ + sy) for sx, sy in piece_meta['solid']]

    # the village wall along the top edge: broken up by pilasters, drain spouts, a timber gate,
    # a patch of shade and palm crowns looking over it
    wa = K.low_wall_run(16, 0, specials={7: 'spout', 12: 'spout'})
    stand('village wall', 'wall', wa, 0, 0, solid=[(i, 0) for i in range(16)], shadow=False)
    wd = K.wall_door()
    stand('timber gate', 'gate', wd, 16 * SQ, 0, solid=[(16, 0), (17, 0)], shadow=False, note='closed gate in the village wall',
          when='!roadOpen', look={'word': 'bab', 'text': 'The gate in the village wall. It opens onto the road north, when Shaykh Tariq says you are ready.'})
    stand('open gate', 'gate', R.wall_door_open(), 16 * SQ, 0, solid=[], shadow=False, note='the gate standing open after the trial',
          when='roadOpen')
    # Leave the centre clear for travel. The timber posts still carry the smith's story.
    p.look('timber gate', [(15, 0), (18, 0)], word='bab', text='The outer posts still carry the old latch marks. There is room for two carts on the road now.', when='roadOpen')
    wb = K.low_wall_run(12, 1, specials={6: 'spout'})
    stand('village wall', 'wall', wb, 18 * SQ, 0, solid=[(18 + i, 0) for i in range(12)], shadow=False)
    shade, _ = K.wall_shade(5)
    p.obj('palm shade on the wall', 'shade', shade, 18 * SQ, 0, solid=None, depth=26)
    crown, _ = K.palm_crown()
    for col in (8, 19, 25, 29):
        p.obj('palm looking over the wall', 'tree', crown, (col - 1) * SQ, -4, solid=None, depth=30)

    # Amal's house, 5x5, and the bakery, 6x5
    home = K.home_big()
    hx, hy = at(1, 1)
    stand("Amal's house", 'building', home, hx, hy, solid=abs_squares(home[1], hx, hy), note='door square (2, 5)')
    bak = K.bakery()
    bx, by = at(9, 1)
    stand("Fatima's bakery", 'building', bak, bx, by, solid=abs_squares(bak[1], bx, by), note='door square (11, 5)')
    smoke, sm = K.chimney_smoke()
    p.obj('bakery chimney smoke', 'animation', smoke[0], bx + 53, by + 3 - 24, solid=None, depth=by + 200,
          frames=smoke[1:], fps=5, note='chimney smoke, 3 frames at 5 fps')
    p.door((2, 5), 'downstairs', (5, 7), 'up')
    p.door((11, 5), 'bakery', (5, 6), 'up')
    # after the trial: the north gate opens onto the road north, and the cart's way leads to the groves
    p.door((16, 0), 'north-road', (16, 24), 'up', kind='gate', when='roadOpen')
    p.door((17, 0), 'north-road', (17, 24), 'up', kind='gate', when='roadOpen')
    # the cart road leads on to the Souk, once the Spring trial is passed
    for c in (26, 27, 28):
        p.door((c, 18), 'souk', (c - 20, 1), 'down', kind='path', when='roadOpen&springPassed')
    p.start(2, 6, 'down')

    # palms
    for col, row, young in PALMS:
        pc = K.palm_young() if young else K.palm_date()
        stand('young palm' if young else 'date palm', 'tree', pc, (col - 1) * SQ, (row + 1) * SQ - pc[0].height, solid=[(col, row)])

    # the acacia, centre bottom
    ac = K.acacia()
    stand('acacia', 'tree', ac, 217, 17 * SQ - 48, solid=[(15, 16)], note='shade over the south of the square')

    # the well and its square
    wl = K.well()
    wx, wy = 11 * SQ, 11 * SQ - 40
    stand('well', 'well', wl, wx, wy, solid=[(11, 9), (12, 9), (11, 10), (12, 10)],
          look={'word': None, 'text': 'The well. The bucket is at the end of its rope.'})
    stand('stone bench', 'seat', K.bench(), 9 * SQ + 4, 12 * SQ - 6, solid=[(9, 12), (10, 12)])
    lp = K.lantern_post()
    stand('lantern', 'light', lp, 14 * SQ - 2, 9 * SQ - 16, solid=[(14, 9)])
    stand('lantern', 'light', lp, 9 * SQ + 1, 6 * SQ - 15, solid=[(9, 6)])
    stand('painted jar', 'jar', K.jar(2), 13 * SQ + 2, 12 * SQ - 12, solid=[])
    stand('basket of dates', 'basket', K.basket(2), 14 * SQ + 2, 11 * SQ + 8, solid=[])

    # Fatima's stall with bread, the broom, a crate and a banner
    st = K.market_stall()
    sx, sy = at(16, 3)
    stand("Fatima's stall", 'stall', st, sx, sy, solid=abs_squares(st[1], sx, sy),
          look={'word': None, 'text': "Fatima's bread: round loaves and flat bread, still warm."})
    stand('broom', 'tool', K.broom(), 12 * SQ + 8, 6 * SQ - 2, solid=[])
    stand('crate of dates', 'crate', K.crate(1), 19 * SQ + 2, 6 * SQ + 2, solid=[(19, 6)])
    stand('banner', 'banner', K.banner(), 15 * SQ, 4 * SQ - 20, solid=[(15, 3)])
    stand('basket of dates', 'basket', K.basket(2), 21 * SQ + 2, 8 * SQ - 3, solid=[], note='for the mats')

    # Amal's yard: jars by the door, the laundry line, hens
    stand('water jar', 'jar', K.jar(0), 1 * SQ + 1, 6 * SQ - 2, solid=[])
    stand('storage jar', 'jar', K.jar(1), 4 * SQ + 6, 6 * SQ - 1, solid=[])
    lx, ly = at(3, 9)
    stand('laundry line', 'laundry', K.laundry_line(0), lx, ly, solid=[(3, 10), (5, 10)],
          frames=[K.laundry_line(1)[0]], fps=3, look={'word': None, 'text': 'Washing, drying in the sun.'})
    for dx, dy, v, f in ((7 * SQ + 3, 11 * SQ + 6, 0, 0), (8 * SQ + 2, 12 * SQ + 9, 1, 1), (7 * SQ + 9, 13 * SQ + 1, 2, 0)):
        stand('hen', 'animal', K.hen(f, v), dx, dy, solid=[], frames=[K.hen(1 - f, v)[0]], fps=2)

    # the pond, a channel to a small palm grove, and a plank bridge. Water ripples lie flat on the ground.
    pnds = [K.pond(5, 3, f) for f in range(4)]
    p.obj('oasis pond', 'water', pnds[0][0], 0, 15 * SQ, solid=None, flat=True, frames=[q[0] for q in pnds[1:]], fps=4,
          note='water ripples, 4 frames at 4 fps')
    p.block(*[(sx_, 15 + sy_) for sx_, sy_ in pnds[0][1]['water']])
    chs = [K.channel(4, f) for f in range(4)]
    p.obj('irrigation channel', 'water', chs[0][0], 5 * SQ, 16 * SQ, solid=None, flat=True, frames=[q[0] for q in chs[1:]], fps=4)
    p.block((5, 16), (6, 16), (8, 16))
    bridge, _ = K.plank_bridge()
    p.obj('plank bridge', 'bridge', bridge, 7 * SQ, 16 * SQ, solid=None, flat=True, note='walkable')
    p.flowing(*[(sx_, 15 + sy_) for sx_, sy_ in pnds[0][1]['water']], (5, 16), (6, 16), (8, 16))
    stand('reeds', 'plant', K.reeds(0), 4 * SQ + 6, 14 * SQ + 8, solid=[], shadow=False)
    stand('reeds', 'plant', K.reeds(1), 1 * SQ + 2, 14 * SQ + 6, solid=[], shadow=False)

    # goat pen, top right
    stand('goat', 'animal', K.goat(0), 26 * SQ + 2, 3 * SQ + 2, solid=[], frames=[K.goat(1)[0]], fps=2)
    stand('trough', 'trough', K.trough(), 23 * SQ, 2 * SQ + 4, solid=[(23, 2), (24, 2)])
    for i, c in enumerate([22, 23, 24, 26, 27]):
        stand('palm-frond fence', 'fence', K.frond_fence(i % 3), c * SQ, 5 * SQ - 6, solid=[(c, 5)])
    stand('sack of feed', 'sack', K.sack(1), 22 * SQ + 2, 1 * SQ + 6, solid=[])

    # the shaded sitting spot: a cloth on two poles, a bench, two old men and a coffee pot
    sc = K.shade_cloth(4)
    scx, scy = 19 * SQ, 10 * SQ - 30
    stand('shade cloth', 'shade', sc, scx, scy, solid=[(19, 10), (22, 10)], note='shade over the bench')
    stand('bench in the shade', 'seat', K.bench(), 20 * SQ, 10 * SQ + 4, solid=[(20, 11), (21, 11)],
          note='bench drawn over the old men so they sit')
    stand('coffee pot on a brazier', 'brazier', K.coffee_brazier(), 22 * SQ, 11 * SQ - 2, solid=[(22, 11)])

    # raised ledge at the bottom with stones and tufts on top
    lg = K.ledge_big(4, 1)
    lgx, lgy = 18 * SQ, 19 * SQ - lg[0].height
    stand('raised ledge', 'ledge', lg, lgx, lgy, solid=[(x, y) for x in range(18, 22) for y in (17, 18)])
    for img_, dx, dy in ((K.rock_small(0), lgx + 6, lgy + 6), (K.rock_small(1), lgx + 40, lgy + 8)):
        p.obj('rock on the ledge', 'rock', img_[0], dx, dy, solid=None, depth=lgy + 60)
    p.obj('tuft on the ledge', 'plant', K.grass_tuft(2)[0], lgx + 24, lgy + 9, solid=None, depth=lgy + 61)
    p.obj('tuft on the ledge', 'plant', K.grass_tuft(0)[0], lgx + 54, lgy + 5, solid=None, depth=lgy + 61)

    # rocks and a few bushes where they have a reason to be
    stand('large rock', 'rock', K.rock_large(), 25 * SQ, 10 * SQ - 14, solid=[(25, 10), (26, 10)])
    stand('rock', 'rock', K.rock_small(1), 29 * SQ + 2, 15 * SQ + 5, solid=[(29, 15)])
    stand('bush', 'plant', K.bush(0), 29 * SQ, 17 * SQ, solid=[(29, 17)])
    for c, r, v in ((8, 5, 1), (0, 4, 1), (0, 8, 2), (11, 14, 0), (5, 14, 1)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])

    # the way out: a man loading a cart, his camel resting beside the sacks. Once the road opens,
    # Omar, the cart and the camel have gone ahead up the road north.
    ct = K.cart(True)
    cx_, cy_ = at(26, 15)
    stand('cart', 'cart', ct, cx_, cy_, solid=abs_squares(ct[1], cx_, cy_), when='!roadOpen',
          look={'word': None, 'text': 'A cart half loaded with sacks of flour.'})
    cm = R.camel_lying(0)
    stand("Omar's camel", 'animal', cm, 21 * SQ, 14 * SQ - 6, solid=[(22, 15), (23, 15)], when='!roadOpen',
          frames=[R.camel_lying(1)[0]], fps=1, look={'word': 'jamal', 'text': "Omar's camel, resting until the cart is loaded. It chews slowly and ignores you."})
    stand('sacks', 'sack', K.sack(0), 24 * SQ + 1, 16 * SQ - 2, solid=[(24, 16)])
    stand('sacks', 'sack', K.sack(1), 24 * SQ + 2, 15 * SQ + 4, solid=[])
    stand('crate', 'crate', K.crate(0), 24 * SQ + 1, 17 * SQ - 1, solid=[(24, 17)])
    stand('rock', 'rock', K.rock_small(0), 24 * SQ + 2, 18 * SQ - 6, solid=[(24, 18)])
    p.block((25, 17), (25, 18), (29, 18))

    # ------------------------------------------------------------------ people, each with a reason
    p.background(outdoor=True)
    p.sound('water', (2, 16), radius=9)
    p.sound('water', (7, 16), radius=6, volume=0.6)
    p.sound('hens', (7, 12), radius=7)
    p.person('khadija', 'khadija', 4, 11, 'up', 'Khadija', note='hanging the washing',
             talk=["Your mother's washing always dries before mine. She says the wind likes your side of the street."])
    p.person('noor', 'noor', 15, 5, 'right', 'Noor', note='selling raisins and bread at the stall')
    p.person('yasmin', 'yasmin', 13, 10, 'left', 'Yasmin', note='drawing water at the well',
             talk=['The well water is the coldest in the Oasis. My grandmother says it runs under the mountains to get here.'])
    p.person('sami', 'sami', 6, 12, 'right', 'Sami', wander=[5, 11, 8, 13], note='chasing the hens',
             talk=['The hens keep running away from me! One, two... where did the third one go?'])
    p.person('omar', 'omar', 25, 16, 'right', 'Omar', note='loading the cart, blocks the way out', when='!roadOpen',
             talk=['Careful, the cart is fully loaded. Nobody takes the road north until Shaykh Tariq says they are ready.'])
    p.person('maryam', 'maryam', 13, 6, 'left', 'Maryam', note='sweeping the bakery step',
             talk=['Fatima wants this step clean before the morning crowd. Mind the flour on your feet!'])
    p.person('tariq', 'tariq', 20, 10, 'right', 'Shaykh Tariq', note='sitting in the shade; he opens the road north')
    p.person('ibrahim', 'ibrahim', 21, 10, 'left', 'Ibrahim', note='sitting in the shade, talking',
             talk=['Sit with us one day, Amal. Tariq tells the best stories after the second cup of coffee.'])

    # shadows of people fall down and to the right like everything else, then every cast shadow
    # goes onto the ground layer
    for pe in p.people:
        fr = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)

    # Things to look at carry the village's words (DISTRICT in src/data/opening/learning.js).
    # Earlier entries win where squares overlap, so small things come before big ones.
    words = {'well': 'bir', "Fatima's stall": 'khubz'}
    for look in p.looks:
        look['word'] = look.get('word') or words.get(look['name'])
    extra = [
        ('water jar', [(1, 5), (1, 6)], 'jarra', 'A tall jar of water by your door, cool even at midday.'),
        ('storage jar', [(4, 5), (5, 6)], 'jarra', 'Mum keeps grain in this one. The lid is heavy.'),
        ('dates', [(14, 11), (21, 7), (19, 6), (20, 7)], 'tamr', 'Dates from the groves, drying sweet in the sun.'),
        ('your house', [(1, 5), (3, 5), (4, 5), (5, 5)], 'bayt', 'Your house. The roof is where everyone sleeps on hot nights.'),
        ('bakery oven', [(13, 5), (14, 5)], 'furn', "Fatima's oven. You can feel the heat from here."),
        ('date palm', [(6, 5), (7, 5), (19, 5), (20, 5), (28, 5), (29, 5), (0, 13), (1, 13), (9, 17), (10, 17)], 'nakhla',
         'A date palm, taller than any house in the village.'),
        ('pond', [(x, y) for x in range(0, 5) for y in range(15, 18)], 'birka', 'The pond that feeds the groves. Frogs sing here at night.'),
        ('large rock', [(25, 9), (26, 9), (27, 9), (25, 10), (26, 10), (27, 10)], 'sakhra', 'A great warm rock. Children dare each other to climb it.'),
    ]
    for name, squares, word, text in extra:
        p.look(name, squares, word=word, text=text)
    # flowers grow where they were painted on the ground: stand on them or face them
    p.look('desert flowers', [(18, 14), (7, 6), (24, 9), (1, 7), (21, 16), (4, 15)], word='zahra',
           text='Little desert flowers, open only in the morning.', walkable=True)
    return p


if __name__ == '__main__':
    pl = build()
    files = pl.export('amal', moments=[
        ('camel', "Omar's camel by the cart", (23, 14), ('amal', 22, 13, 'down')),
        ('road-open', 'after the trial: the gate open, the cart gone', (18, 6), ('amal', 17, 2, 'up'), {'roadOpen'}),
        ('road-open-south', 'after the trial: the way to the groves', (24, 14), ('amal', 27, 16, 'down'), {'roadOpen'}),
    ])
    print('wrote', files)
